"""Bot check backed by Cloudflare Turnstile."""

import json
import logging
import urllib.parse
import urllib.request

logger = logging.getLogger(__name__)

VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"


class TurnstileBotCheck:
    def __init__(self, secret: str, timeout: float = 5.0):
        self._secret = secret
        self._timeout = timeout

    def verify(self, token: str, client_ip: str) -> bool:
        if not token:
            return False
        data = urllib.parse.urlencode(
            {"secret": self._secret, "response": token, "remoteip": client_ip}
        ).encode()
        try:
            request = urllib.request.Request(VERIFY_URL, data=data)  # noqa: S310
            with urllib.request.urlopen(request, timeout=self._timeout) as response:  # noqa: S310
                result = json.load(response)
            return isinstance(result, dict) and result.get("success") is True
        except (OSError, ValueError) as e:
            # Fail closed: without an answer, the request is not let through.
            logger.warning("Turnstile verification failed: %r", e)
            return False
