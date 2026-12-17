import time

import jwt
import pytest
from cryptography.hazmat.primitives.asymmetric import ec
from fastapi.testclient import TestClient

from cv_analyzer.adapters import api
from cv_analyzer.adapters.supabase_auth import SupabaseTokenVerifier
from cv_analyzer.domain.models import AuthUnavailableError

URL = "https://project.supabase.co"


class FakeVerifier:
    def verify(self, token: str) -> str | None:
        return "user-1" if token == "good" else None  # noqa: S105


def test_me_is_anonymous_without_token(service):
    client = TestClient(api.create_app(service, token_verifier=FakeVerifier()))

    assert client.get("/api/me").json() == {"user_id": None}


def test_me_returns_the_user_of_a_valid_token(service):
    client = TestClient(api.create_app(service, token_verifier=FakeVerifier()))

    response = client.get("/api/me", headers={"Authorization": "Bearer good"})

    assert response.json() == {"user_id": "user-1"}


def test_me_rejects_an_invalid_token(service):
    client = TestClient(api.create_app(service, token_verifier=FakeVerifier()))

    response = client.get("/api/me", headers={"Authorization": "Bearer bad"})

    assert response.status_code == 401


@pytest.fixture
def private_key():
    return ec.generate_private_key(ec.SECP256R1())


@pytest.fixture
def verifier(private_key, monkeypatch):
    verifier = SupabaseTokenVerifier(URL)
    monkeypatch.setattr(
        verifier._keys,
        "get_signing_key_from_jwt",
        lambda token: private_key.public_key(),
    )
    return verifier


def token(private_key, **overrides):
    claims = {
        "sub": "user-1",
        "aud": "authenticated",
        "iss": f"{URL}/auth/v1",
        "exp": time.time() + 60,
    } | overrides
    return jwt.encode(claims, private_key, algorithm="ES256")


def test_verifies_a_valid_token(verifier, private_key):
    assert verifier.verify(token(private_key)) == "user-1"


@pytest.mark.parametrize(
    "overrides",
    [
        {"exp": time.time() - 10},
        {"aud": "other"},
        {"iss": "https://evil.example/auth/v1"},
    ],
)
def test_rejects_bad_claims(verifier, private_key, overrides):
    assert verifier.verify(token(private_key, **overrides)) is None


def test_rejects_a_token_signed_by_another_key(verifier):
    other = ec.generate_private_key(ec.SECP256R1())

    assert verifier.verify(token(other)) is None


def test_rejects_garbage(verifier):
    assert verifier.verify("not-a-token") is None


def test_signing_keys_outage_is_not_a_bad_token(verifier, monkeypatch):
    def fail(token):
        raise jwt.PyJWKClientConnectionError("down")

    monkeypatch.setattr(verifier._keys, "get_signing_key_from_jwt", fail)

    with pytest.raises(AuthUnavailableError):
        verifier.verify("a.b.c")


def test_me_answers_503_when_sign_in_is_unavailable(service):
    class Down:
        def verify(self, token):
            raise AuthUnavailableError("Sign-in is unavailable.")

    client = TestClient(api.create_app(service, token_verifier=Down()))

    response = client.get("/api/me", headers={"Authorization": "Bearer x"})

    assert response.status_code == 503
