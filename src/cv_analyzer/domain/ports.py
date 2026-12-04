"""Ports : ce dont le domaine a besoin, implémenté par les adaptateurs."""

from typing import Protocol

from cv_analyzer.domain.models import Analysis


class TextExtractor(Protocol):
    def extract(self, content: bytes, filename: str) -> str:
        """Retourne le texte du fichier.

        Lève UnsupportedFormatError ou UnreadableCVError.
        """
        ...


class CVAnalyzer(Protocol):
    def analyze(self, cv_text: str) -> Analysis:
        """Analyse le texte d'un CV. Lève AnalysisFailedError."""
        ...
