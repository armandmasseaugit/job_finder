"""Composition root: wires the adapters into the domain.

Run: uvicorn cv_analyzer.main:app
"""

import os

import anthropic

from cv_analyzer.adapters.api import create_app
from cv_analyzer.adapters.claude import DEFAULT_MODEL, ClaudeCVAnalyzer
from cv_analyzer.adapters.claude_jobs import ClaudeJobSearch
from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.adapters.quota import DailyQuota
from cv_analyzer.domain.service import CVAnalysisService

client = anthropic.Anthropic()
model = os.environ.get("CLAUDE_MODEL", DEFAULT_MODEL)
service = CVAnalysisService(
    FileTextExtractor(),
    ClaudeCVAnalyzer(client, model=model),
    ClaudeJobSearch(client, model=model),
    # Each request calls Claude: cap the daily spend per visitor and overall.
    DailyQuota(
        per_user=int(os.environ.get("DAILY_LIMIT_PER_USER", "10")),
        total=int(os.environ.get("DAILY_LIMIT_TOTAL", "300")),
    ),
)
app = create_app(service)
