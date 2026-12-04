"""Use cases: analyze a CV, find job offers matching it."""

from cv_analyzer.domain.models import Analysis, JobOffer, UnreadableCVError
from cv_analyzer.domain.ports import CVAnalyzer, JobSearch, TextExtractor

# Below this, the file is a scanned (image) PDF or nearly empty.
MIN_CV_LENGTH = 200


class CVAnalysisService:
    def __init__(
        self, extractor: TextExtractor, analyzer: CVAnalyzer, job_search: JobSearch
    ) -> None:
        self._extractor = extractor
        self._analyzer = analyzer
        self._job_search = job_search

    def analyze(self, content: bytes, filename: str) -> Analysis:
        return self._analyzer.analyze(self._read(content, filename))

    def find_jobs(
        self, content: bytes, filename: str, location: str = ""
    ) -> tuple[JobOffer, ...]:
        return self._job_search.search(self._read(content, filename), location.strip())

    def _read(self, content: bytes, filename: str) -> str:
        text = self._extractor.extract(content, filename).strip()
        if len(text) < MIN_CV_LENGTH:
            raise UnreadableCVError(
                "Not enough readable text in this file. "
                "If it is a scan, export your CV as a text-based PDF."
            )
        return text
