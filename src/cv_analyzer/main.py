"""Composition root: wires the adapters into the domain.

Run: uvicorn cv_analyzer.main:app
"""

import os

import anthropic

from cv_analyzer.adapters.api import create_app
from cv_analyzer.adapters.claude import DEFAULT_MODEL as DEFAULT_ANALYSIS_MODEL
from cv_analyzer.adapters.claude import ClaudeCVAnalyzer
from cv_analyzer.adapters.claude_jobs import DEFAULT_MODEL as DEFAULT_JOBS_MODEL
from cv_analyzer.adapters.claude_jobs import ClaudeJobSearch
from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.adapters.quota import DailyQuota
from cv_analyzer.domain.service import CVAnalysisService

client = anthropic.Anthropic()
analysis_model = os.environ.get("ANALYSIS_MODEL", DEFAULT_ANALYSIS_MODEL)
jobs_model = os.environ.get("JOBS_MODEL", DEFAULT_JOBS_MODEL)
service = CVAnalysisService(
    FileTextExtractor(),
    ClaudeCVAnalyzer(client, model=analysis_model),
    ClaudeJobSearch(client, model=jobs_model),
    # Each request calls Claude: cap the daily spend per visitor and overall.
    DailyQuota(
        per_user=int(os.environ.get("DAILY_LIMIT_PER_USER", "10")),
        total=int(os.environ.get("DAILY_LIMIT_TOTAL", "300")),
    ),
)
# Comma-separated front-end origins allowed to call the API, e.g.
# "https://cv-analyzer.example.com". Unset: same-origin only.
allowed_origins = [
    origin.strip()
    for origin in os.environ.get("ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]
app = create_app(service, allowed_origins)
