"""Ports: what the domain needs, implemented by adapters."""

from typing import Protocol

from cv_analyzer.domain.models import Analysis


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
