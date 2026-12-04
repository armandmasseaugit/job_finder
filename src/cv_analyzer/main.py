"""Point d'assemblage : branche les adaptateurs sur le domaine.

Lancer : uvicorn cv_analyzer.main:app
"""

import os

import anthropic

from cv_analyzer.adapters.api import create_app
from cv_analyzer.adapters.claude import DEFAULT_MODEL, ClaudeCVAnalyzer
from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.domain.service import CVAnalysisService

analyzer = ClaudeCVAnalyzer(
    anthropic.Anthropic(), model=os.environ.get("CLAUDE_MODEL", DEFAULT_MODEL)
)
app = create_app(CVAnalysisService(FileTextExtractor(), analyzer))
