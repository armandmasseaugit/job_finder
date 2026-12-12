import io
import json

import pytest
from fastapi.testclient import TestClient

from cv_analyzer.adapters import api, turnstile
from cv_analyzer.adapters.turnstile import TurnstileBotCheck
from tests.conftest import CV_TEXT


class FakeBotCheck:
    def verify(self, token: str, client_ip: str) -> bool:
        return token == "good"  # noqa: S105


@pytest.fixture
def client(service):
    return TestClient(api.create_app(service, bot_check=FakeBotCheck()))


@pytest.mark.parametrize("endpoint", ["/api/analyze", "/api/jobs"])
@pytest.mark.parametrize("data", [{}, {"turnstile_token": "bad"}])
def test_rejects_invalid_token(client, endpoint, data):
    response = client.post(
        endpoint, files={"file": ("cv.txt", CV_TEXT.encode())}, data=data
    )

    assert response.status_code == 403


@pytest.mark.parametrize("endpoint", ["/api/analyze", "/api/jobs"])
def test_accepts_valid_token(client, endpoint):
    response = client.post(
        endpoint,
        files={"file": ("cv.txt", CV_TEXT.encode())},
        data={"turnstile_token": "good"},
    )

    assert response.status_code == 200


def test_verifies_with_cloudflare(monkeypatch):
    sent = {}

    def fake_urlopen(request, timeout):
        sent["body"] = request.data.decode()
        return io.BytesIO(json.dumps({"success": True}).encode())

    monkeypatch.setattr(turnstile.urllib.request, "urlopen", fake_urlopen)

    assert TurnstileBotCheck("secret").verify("tok", "1.2.3.4") is True
    assert "secret=secret" in sent["body"]
    assert "response=tok" in sent["body"]


def test_fails_closed(monkeypatch):
    def failing_urlopen(request, timeout):
        raise OSError("network down")

    monkeypatch.setattr(turnstile.urllib.request, "urlopen", failing_urlopen)

    assert TurnstileBotCheck("secret").verify("tok", "1.2.3.4") is False
    assert TurnstileBotCheck("secret").verify("", "1.2.3.4") is False


def test_token_field_is_hidden_from_the_openapi_schema(client):
    assert "turnstile_token" not in client.get("/openapi.json").text
