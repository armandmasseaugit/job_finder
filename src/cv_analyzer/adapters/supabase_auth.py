"""Token verifier for Supabase Auth access tokens (JWT)."""

import logging

import jwt

from cv_analyzer.domain.models import AuthUnavailableError

logger = logging.getLogger(__name__)


class SupabaseTokenVerifier:
    def __init__(self, supabase_url: str):
        base = supabase_url.rstrip("/")
        self._issuer = f"{base}/auth/v1"
        # Signatures are checked against the project's public keys (cached).
        self._keys = jwt.PyJWKClient(f"{self._issuer}/.well-known/jwks.json")

    def verify(self, token: str) -> str | None:
        try:
            key = self._keys.get_signing_key_from_jwt(token)
            claims = jwt.decode(
                token,
                key,
                algorithms=["ES256", "RS256"],
                audience="authenticated",
                issuer=self._issuer,
                options={"require": ["exp", "sub"]},
            )
        except (jwt.PyJWKClientConnectionError, ValueError) as e:
            # Not the user's fault: do not report it as a bad token.
            logger.warning("Cannot fetch the Supabase signing keys: %r", e)
            raise AuthUnavailableError("Sign-in is unavailable.") from e
        except jwt.PyJWTError as e:
            logger.info("Rejected access token: %r", e)
            return None
        return claims["sub"]
