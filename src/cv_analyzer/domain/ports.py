"""Ports: what the domain needs, implemented by adapters."""

from typing import Protocol

from cv_analyzer.domain.models import Analysis, JobOffer, Usage


class TextExtractor(Protocol):
    def extract(self, content: bytes, filename: str) -> str:
        """Return the text of the file.

        Raise UnsupportedFormatError or UnreadableCVError.
        """
        ...


class CVAnalyzer(Protocol):
    def analyze(self, cv_text: str) -> Analysis:
        """Analyze the text of a CV. Raise AnalysisFailedError."""
        ...


class JobSearch(Protocol):
    def search(self, cv_text: str, location: str) -> tuple[JobOffer, ...]:
        """Find job offers matching the CV, near `location` if not empty.

        Raise JobSearchFailedError.
        """
        ...


class UsageQuota(Protocol):
    def consume(self, user_id: str) -> None:
        """Use one unit of `user_id`'s quota. Raise QuotaExceededError."""
        ...

    def usage(self, user_id: str) -> Usage:
        """Return `user_id`'s allowance for today, without using any."""
        ...


class BotCheck(Protocol):
    def verify(self, token: str, client_ip: str) -> bool:
        """Return whether `token` proves the request comes from a human."""
        ...


class TokenVerifier(Protocol):
    def verify(self, token: str) -> str | None:
        """Return the user id `token` proves, or None if it is not valid.

        Raise AuthUnavailableError if the token cannot be checked.
        """
        ...


class CreditLedger(Protocol):
    def spend(self, user_id: str) -> bool:
        """Atomically spend one credit of `user_id`.

        Return False, spending nothing, if the balance is empty.
        """
        ...

    def grant_purchase(self, user_id: str, amount: int, reference: str) -> bool:
        """Give `user_id` `amount` credits for the payment `reference`, once.

        Return False, giving nothing, if that payment was already granted.
        """
        ...

    def refund(self, user_id: str) -> None:
        """Give one credit back to `user_id`, after a failed request."""
        ...

    def balance(self, user_id: str) -> int:
        """Return how many credits `user_id` has."""
        ...


class PaymentGateway(Protocol):
    def checkout_url(self, user_id: str) -> str:
        """Return the page where `user_id` pays for a pack of credits.

        Raise CheckoutFailedError.
        """
        ...
