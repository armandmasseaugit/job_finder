"""Verify and read Stripe webhook events (no SDK needed)."""

import hashlib
import hmac
import json
import time
from dataclasses import dataclass

# Stripe's default: reject events older than 5 minutes (replay protection).
TOLERANCE_SECONDS = 300


# A delayed payment method (e.g. SEPA debit) is confirmed by the second event.
PAID_EVENTS = (
    "checkout.session.completed",
    "checkout.session.async_payment_succeeded",
)


class InvalidWebhookError(Exception):
    """The payload is not a genuine, well-formed Stripe event."""


@dataclass(frozen=True)
class Purchase:
    user_id: str
    credits: int
    reference: str


def read_purchase(
    payload: bytes, signature_header: str, secret: str, now: float | None = None
) -> Purchase | None:
    """Return the paid purchase in a checkout session event.

    Return None for any other event, or a session that is not paid yet.
    Raise InvalidWebhookError if the signature or the payload is invalid.
    """
    _check_signature(payload, signature_header, secret, now)
    try:
        event = json.loads(payload)
        if event["type"] not in PAID_EVENTS:
            return None
        session = event["data"]["object"]
        if session["payment_status"] != "paid":
            return None
        credits = int(session["metadata"]["credits"])
        user_id = session["client_reference_id"]
        reference = session["id"]
    except (ValueError, KeyError, TypeError) as e:
        raise InvalidWebhookError("Malformed Stripe event.") from e
    if not (isinstance(user_id, str) and user_id and credits > 0):
        raise InvalidWebhookError("Malformed Stripe event.")
    return Purchase(user_id, credits, reference)


def _check_signature(
    payload: bytes, header: str, secret: str, now: float | None
) -> None:
    parts = [p.partition("=") for p in header.split(",")]
    timestamps = [v for k, _, v in parts if k.strip() == "t"]
    signatures = [v for k, _, v in parts if k.strip() == "v1"]
    if (
        len(timestamps) != 1
        or not (timestamps[0].isascii() and timestamps[0].isdigit())
        or not signatures
    ):
        raise InvalidWebhookError("Invalid Stripe signature header.")
    timestamp = timestamps[0]
    if abs((time.time() if now is None else now) - int(timestamp)) > TOLERANCE_SECONDS:
        raise InvalidWebhookError("Stripe event outside the tolerance window.")
    expected = hmac.new(
        secret.encode(), f"{timestamp}.".encode() + payload, hashlib.sha256
    ).hexdigest()
    if not any(hmac.compare_digest(expected, s) for s in signatures):
        raise InvalidWebhookError("Stripe signature does not match.")
