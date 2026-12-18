"""Create Stripe Checkout sessions for the credit pack (no SDK needed)."""

import json
import logging
import urllib.error
import urllib.parse
import urllib.request

from cv_analyzer.domain.models import CheckoutFailedError

logger = logging.getLogger(__name__)

SESSIONS_URL = "https://api.stripe.com/v1/checkout/sessions"
# The single pack on sale: 10 credits for 2.99 EUR (see issue #117).
PACK_CREDITS = 10
PACK_PRICE_CENTS = 299


class StripeCheckout:
    def __init__(self, secret_key: str, site_url: str, timeout: float = 10.0):
        self._secret_key = secret_key
        self._site_url = site_url.rstrip("/")
        self._timeout = timeout

    def checkout_url(self, user_id: str) -> str:
        data = urllib.parse.urlencode(
            {
                "mode": "payment",
                "client_reference_id": user_id,
                "metadata[credits]": PACK_CREDITS,
                "line_items[0][quantity]": 1,
                "line_items[0][price_data][currency]": "eur",
                "line_items[0][price_data][unit_amount]": PACK_PRICE_CENTS,
                "line_items[0][price_data][product_data][name]": (
                    f"{PACK_CREDITS} Red Pen credits"
                ),
                "success_url": f"{self._site_url}/?payment=success",
                "cancel_url": f"{self._site_url}/?payment=cancelled",
            }
        ).encode()
        request = urllib.request.Request(  # noqa: S310
            SESSIONS_URL,
            data=data,
            headers={"Authorization": f"Bearer {self._secret_key}"},
        )
        try:
            with urllib.request.urlopen(request, timeout=self._timeout) as response:  # noqa: S310
                url = json.load(response)["url"]
        except (OSError, ValueError, KeyError, TypeError) as e:
            logger.warning("Stripe checkout failed: %r", e)
            raise CheckoutFailedError(
                "Payment is unavailable right now. Try again later."
            ) from e
        if not isinstance(url, str) or not url:
            raise CheckoutFailedError("Payment is unavailable right now.")
        return url
