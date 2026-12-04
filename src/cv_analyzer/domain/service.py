"""Use case: analyze a CV."""

from cv_analyzer.domain.models import Analysis, UnreadableCVError
from cv_analyzer.domain.ports import CVAnalyzer, TextExtractor

# Below this, the file is a scanned (image) PDF or nearly empty.
MIN_CV_LENGTH = 200


class CVAnalysisService:
    def __init__(self, extractor: TextExtractor, analyzer: CVAnalyzer) -> None:
        self._extractor = extractor
        self._analyzer = analyzer

    def analyze(self, content: bytes, filename: str) -> Analysis:
        text = self._extractor.extract(content, filename).strip()
        if len(text) < MIN_CV_LENGTH:
            raise UnreadableCVError(
                "Not enough readable text in this file. "
                "If it is a scan, export your CV as a text-based PDF."
            )
        return self._analyzer.analyze(text)
