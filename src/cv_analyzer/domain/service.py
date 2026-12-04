"""Cas d'usage : analyser un CV."""

from cv_analyzer.domain.models import Analysis, UnreadableCVError
from cv_analyzer.domain.ports import CVAnalyzer, TextExtractor

# En dessous, c'est un PDF scanné (image) ou un fichier quasi vide.
MIN_CV_LENGTH = 200


class CVAnalysisService:
    def __init__(self, extractor: TextExtractor, analyzer: CVAnalyzer) -> None:
        self._extractor = extractor
        self._analyzer = analyzer

    def analyze(self, content: bytes, filename: str) -> Analysis:
        text = self._extractor.extract(content, filename).strip()
        if len(text) < MIN_CV_LENGTH:
            raise UnreadableCVError(
                "Pas assez de texte lisible dans ce fichier. "
                "S'il s'agit d'un scan, exporte ton CV en PDF texte."
            )
        return self._analyzer.analyze(text)
