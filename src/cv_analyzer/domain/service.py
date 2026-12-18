"""Use cases: analyze a CV, find job offers matching it."""

from cv_analyzer.domain.models import (
    Analysis,
    JobOffer,
    UnreadableCVError,
    Usage,
)
from cv_analyzer.domain.ports import (
    CreditLedger,
    CVAnalyzer,
    JobSearch,
    TextExtractor,
    UsageQuota,
)

# Below this, the file is a scanned (image) PDF or nearly empty.
MIN_CV_LENGTH = 200
# Above this, the file is not a CV; it would only inflate the LLM bill.
# A long, dense CV is around 15,000 characters.
MAX_CV_LENGTH = 30_000


class CVAnalysisService:
    def __init__(
        self,
        extractor: TextExtractor,
        analyzer: CVAnalyzer,
        job_search: JobSearch,
        quota: UsageQuota,
        credits: CreditLedger | None = None,
    ) -> None:
        self._extractor = extractor
        self._analyzer = analyzer
        self._job_search = job_search
        self._quota = quota
        self._credits = credits

    def analyze(
        self, content: bytes, filename: str, user_id: str, account_id: str | None = None
    ) -> Analysis:
        text = self._read(content, filename)
        paid = self._charge(user_id, account_id)
        try:
            return self._analyzer.analyze(text)
        except Exception:
            self._refund(account_id, paid)
            raise

    def find_jobs(
        self,
        content: bytes,
        filename: str,
        user_id: str,
        location: str = "",
        account_id: str | None = None,
    ) -> tuple[JobOffer, ...]:
        text = self._read(content, filename)
        paid = self._charge(user_id, account_id)
        try:
            return self._job_search.search(text, location.strip())
        except Exception:
            self._refund(account_id, paid)
            raise

    def usage(self, user_id: str, account_id: str | None = None) -> Usage:
        """The free daily allowance of `user_id` and the credits of the account."""
        free = self._quota.usage(user_id)
        credits = (
            self._credits.balance(account_id) if self._credits and account_id else 0
        )
        return Usage(free.limit, free.remaining, credits)

    def _charge(self, user_id: str, account_id: str | None) -> bool:
        """Spend a credit of the account if it has one, else the free quota.

        Return whether a credit was spent.
        """
        if self._credits and account_id and self._credits.spend(account_id):
            return True
        self._quota.consume(user_id)
        return False

    def _refund(self, account_id: str | None, paid: bool) -> None:
        if paid and self._credits and account_id:
            self._credits.refund(account_id)

    def _read(self, content: bytes, filename: str) -> str:
        """Validate the CV before any quota is used: a bad file costs nothing."""
        text = self._extractor.extract(content, filename).strip()
        if len(text) < MIN_CV_LENGTH:
            raise UnreadableCVError(
                "Not enough readable text in this file. "
                "If it is a scan, export your CV as a text-based PDF."
            )
        if len(text) > MAX_CV_LENGTH:
            raise UnreadableCVError(
                "This file is too long for a CV. Upload a CV of a few pages."
            )
        return text

    def grant_purchase(self, user_id: str, amount: int, reference: str) -> bool:
        """Give a buyer the credits of payment `reference`, once.

        Return False if that payment was already granted.
        """
        if not self._credits:
            raise RuntimeError("Credits are not configured.")
        return self._credits.grant_purchase(user_id, amount, reference)
