"""Composition root: wires the adapters into the domain.

Run: uvicorn cv_analyzer.main:app
"""

import os

import anthropic

from cv_analyzer.adapters.api import create_app
from cv_analyzer.adapters.claude import DEFAULT_MODEL, ClaudeCVAnalyzer
from cv_analyzer.adapters.claude_jobs import ClaudeJobSearch
from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.domain.service import CVAnalysisService

client = anthropic.Anthropic()
model = os.environ.get("CLAUDE_MODEL", DEFAULT_MODEL)
service = CVAnalysisService(
    FileTextExtractor(),
    ClaudeCVAnalyzer(client, model=model),
    ClaudeJobSearch(client, model=model),
)
app = create_app(service)
