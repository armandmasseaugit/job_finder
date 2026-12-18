import hashlib
import hmac
import json

import pytest
from fastapi.testclient import TestClient

from cv_analyzer.adapters import api
from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.adapters.stripe_webhook import (
    InvalidWebhookError,
    Purchase,
    read_purchase,
)
from cv_analyzer.domain.service import CVAnalysisService

SECRET = "whsec_test"  # noqa: S105
OTHER = "whsec_other"  # noqa: S105
NOW = 1_800_000_000


def _event(type_="checkout.session.completed", paid="paid", **session):
    object_ = {
        "id": "cs_1",
        "payment_status": paid,
        "client_reference_id": "user-1",
        "metadata": {"credits": "10"},
    } | session
    return json.dumps({"type": type_, "data": {"object": object_}}).encode()


def _sign(payload: bytes, timestamp: int = NOW, secret: str = SECRET) -> str:
    digest = hmac.new(
        secret.encode(), f"{timestamp}.".encode() + payload, hashlib.sha256
    ).hexdigest()
    return f"t={timestamp},v1={digest}"


def test_reads_a_paid_checkout_session():
    payload = _event()

    assert read_purchase(payload, _sign(payload), SECRET, NOW) == Purchase(
        "user-1", 10, "cs_1"
    )


@pytest.mark.parametrize(
    "payload",
    [_event(type_="invoice.paid"), _event(paid="unpaid")],
)
def test_ignores_other_events_and_unpaid_sessions(payload):
    assert read_purchase(payload, _sign(payload), SECRET, NOW) is None


@pytest.mark.parametrize(
    "header",
    ["", "garbage", "t=abc,v1=00", f"t={NOW}", f"t={NOW},v1=00"],
)
def test_rejects_a_bad_signature_header(header):
    with pytest.raises(InvalidWebhookError):
        read_purchase(_event(), header, SECRET, NOW)


def test_rejects_a_wrong_secret_and_an_old_event():
    payload = _event()

    with pytest.raises(InvalidWebhookError):
        read_purchase(payload, _sign(payload, secret=OTHER), SECRET, NOW)
    with pytest.raises(InvalidWebhookError):
        read_purchase(payload, _sign(payload, NOW - 3600), SECRET, NOW)


@pytest.mark.parametrize(
    "payload",
    [
        b"not json",
        _event(metadata={}),
        _event(metadata={"credits": "0"}),
        _event(client_reference_id=None),
    ],
)
def test_rejects_a_malformed_event(payload):
    with pytest.raises(InvalidWebhookError):
        read_purchase(payload, _sign(payload), SECRET, NOW)


class FakeLedger:
    def __init__(self) -> None:
        self.granted: dict[str, tuple[str, int]] = {}

    def grant_purchase(self, user_id, amount, reference) -> bool:
        if reference in self.granted:
            return False
        self.granted[reference] = (user_id, amount)
        return True


@pytest.fixture
def ledger() -> FakeLedger:
    return FakeLedger()


@pytest.fixture
def client(analyzer, job_search, quota, ledger):
    service = CVAnalysisService(
        FileTextExtractor(), analyzer, job_search, quota, ledger
    )
    return TestClient(api.create_app(service, stripe_webhook_secret=SECRET))


def _post(client, payload, header):
    return client.post(
        "/api/stripe/webhook", content=payload, headers={"stripe-signature": header}
    )


def test_webhook_grants_credits_once(client, ledger, monkeypatch):
    monkeypatch.setattr("time.time", lambda: NOW)
    payload = _event()

    assert _post(client, payload, _sign(payload)).status_code == 200
    assert _post(client, payload, _sign(payload)).status_code == 200

    assert ledger.granted == {"cs_1": ("user-1", 10)}


def test_webhook_rejects_a_forged_event(client, ledger, monkeypatch):
    monkeypatch.setattr("time.time", lambda: NOW)
    payload = _event()

    response = _post(client, payload, _sign(payload, secret=OTHER))

    assert response.status_code == 400
    assert ledger.granted == {}


def test_webhook_is_absent_without_a_secret(service):
    response = TestClient(api.create_app(service)).post("/api/stripe/webhook")

    assert response.status_code in (404, 405)
