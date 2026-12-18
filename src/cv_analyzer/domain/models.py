"""Domain entities and errors. No external dependencies."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Advice:
    title: str
    detail: str


@dataclass(frozen=True)
class Analysis:
    score: int
    verdict: str
    strengths: tuple[str, ...]
    advice: tuple[Advice, ...]

    def __post_init__(self) -> None:
        if not 0 <= self.score <= 100:
            raise ValueError(f"score must be between 0 and 100, got {self.score}")


@dataclass(frozen=True)
class JobOffer:
    title: str
    company: str
    location: str
    url: str
    fit: str

    def __post_init__(self) -> None:
        if not self.url.startswith(("https://", "http://")):
            raise ValueError(f"url must be an http(s) link, got {self.url!r}")


class CVError(Exception):
    """The provided CV cannot be analyzed (user error)."""


class UnsupportedFormatError(CVError):
    pass


class UnreadableCVError(CVError):
    pass


@dataclass(frozen=True)
class Usage:
    """A user's daily allowance (requests allowed and left) and paid credits."""

    limit: int
    remaining: int
    credits: int = 0


class QuotaExceededError(Exception):
    """The user, or the service as a whole, has used up its quota."""


class AnalysisFailedError(Exception):
    """The analyzer could not produce an analysis (system error)."""


class JobSearchFailedError(Exception):
    """The job search could not produce results (system error)."""


class AuthUnavailableError(Exception):
    """The sign-in service could not be reached to check an access token."""


class CheckoutFailedError(Exception):
    """The payment provider could not create a checkout session."""
