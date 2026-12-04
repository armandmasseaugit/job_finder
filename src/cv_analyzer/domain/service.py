"""Use cases: analyze a CV, find job offers matching it."""

from cv_analyzer.domain.models import Analysis, JobOffer, UnreadableCVError, Usage
from cv_analyzer.domain.ports import CVAnalyzer, JobSearch, TextExtractor, UsageQuota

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
    ) -> None:
        self._extractor = extractor
        self._analyzer = analyzer
        self._job_search = job_search
        self._quota = quota

    def analyze(self, content: bytes, filename: str, user_id: str) -> Analysis:
        text = self._read(content, filename)
        self._quota.consume(user_id)
        return self._analyzer.analyze(text)

    def find_jobs(
        self, content: bytes, filename: str, user_id: str, location: str = ""
    ) -> tuple[JobOffer, ...]:
        text = self._read(content, filename)
        self._quota.consume(user_id)
        return self._job_search.search(text, location.strip())

    def usage(self, user_id: str) -> Usage:
        return self._quota.usage(user_id)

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
