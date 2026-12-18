import io
import json
import urllib.parse

import pytest
from fastapi.testclient import TestClient

from cv_analyzer.adapters import api, stripe_checkout
from cv_analyzer.adapters.stripe_checkout import StripeCheckout
from cv_analyzer.domain.models import CheckoutFailedError


class FakeVerifier:
    def verify(self, token: str) -> str | None:
        return "user-1" if token == "good" else None  # noqa: S105


class FakeGateway:
    def __init__(self):
        self.users = []

    def checkout_url(self, user_id: str) -> str:
        self.users.append(user_id)
        return "https://checkout.example/session"


class BrokenGateway:
    def checkout_url(self, user_id: str) -> str:
        raise CheckoutFailedError("Payment is unavailable right now.")


def _client(service, gateway):
    return TestClient(
        api.create_app(service, token_verifier=FakeVerifier(), payment_gateway=gateway)
    )


def test_checkout_returns_the_payment_url_of_the_signed_in_user(service):
    gateway = FakeGateway()

    response = _client(service, gateway).post(
        "/api/checkout", headers={"Authorization": "Bearer good"}
    )

    assert response.json() == {"url": "https://checkout.example/session"}
    assert gateway.users == ["user-1"]


def test_checkout_requires_sign_in(service):
    gateway = FakeGateway()

    response = _client(service, gateway).post("/api/checkout")

    assert response.status_code == 401
    assert gateway.users == []


def test_checkout_maps_gateway_failure_to_502(service):
    response = _client(service, BrokenGateway()).post(
        "/api/checkout", headers={"Authorization": "Bearer good"}
    )

    assert response.status_code == 502


def test_checkout_is_absent_without_a_gateway(service):
    client = TestClient(api.create_app(service, token_verifier=FakeVerifier()))

    assert client.post("/api/checkout").status_code in (404, 405)


def test_creates_a_stripe_session_for_the_pack(monkeypatch):
    sent = {}

    def fake_urlopen(request, timeout):
        sent["auth"] = request.get_header("Authorization")
        sent["form"] = dict(urllib.parse.parse_qsl(request.data.decode()))
        return io.BytesIO(json.dumps({"url": "https://pay.example/x"}).encode())

    monkeypatch.setattr(stripe_checkout.urllib.request, "urlopen", fake_urlopen)

    url = StripeCheckout("sk_test", "https://site.example/").checkout_url("user-1")

    assert url == "https://pay.example/x"
    assert sent["auth"] == "Bearer sk_test"
    assert sent["form"]["client_reference_id"] == "user-1"
    assert sent["form"]["metadata[credits]"] == "10"
    assert sent["form"]["line_items[0][price_data][unit_amount]"] == "299"
    assert sent["form"]["success_url"] == "https://site.example/?payment=success"


@pytest.mark.parametrize("body", [b"not json", b"{}", b'{"url": null}'])
def test_stripe_errors_become_checkout_failures(monkeypatch, body):
    monkeypatch.setattr(
        stripe_checkout.urllib.request, "urlopen", lambda r, timeout: io.BytesIO(body)
    )

    with pytest.raises(CheckoutFailedError):
        StripeCheckout("sk_test", "https://site.example").checkout_url("user-1")


def test_stripe_network_error_becomes_a_checkout_failure(monkeypatch):
    def failing(request, timeout):
        raise OSError("down")

    monkeypatch.setattr(stripe_checkout.urllib.request, "urlopen", failing)

    with pytest.raises(CheckoutFailedError):
        StripeCheckout("sk_test", "https://site.example").checkout_url("user-1")
