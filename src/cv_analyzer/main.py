"""Composition root: wires the adapters into the domain.

Run: uvicorn cv_analyzer.main:app
"""

import os

import anthropic

from cv_analyzer.adapters.api import create_app
from cv_analyzer.adapters.claude import ClaudeCVAnalyzer
from cv_analyzer.adapters.claude_jobs import ClaudeJobSearch
from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.adapters.pg_credits import PostgresCreditLedger
from cv_analyzer.adapters.pg_quota import PostgresQuota
from cv_analyzer.adapters.quota import DailyQuota
from cv_analyzer.adapters.stripe_checkout import StripeCheckout
from cv_analyzer.adapters.supabase_auth import SupabaseTokenVerifier
from cv_analyzer.adapters.turnstile import TurnstileBotCheck
from cv_analyzer.domain.service import CVAnalysisService

client = anthropic.Anthropic()
analysis_model = os.environ["ANALYSIS_MODEL"]
jobs_model = os.environ["JOBS_MODEL"]
per_user = int(os.environ.get("DAILY_LIMIT_PER_USER", "10"))
total = int(os.environ.get("DAILY_LIMIT_TOTAL", "300"))
# Postgres URL for a quota that survives restarts. Unset: in-memory quota.
database_url = os.environ.get("DATABASE_URL")
quota = (
    PostgresQuota(database_url, per_user, total)
    if database_url
    else DailyQuota(per_user, total)
)
service = CVAnalysisService(
    FileTextExtractor(),
    ClaudeCVAnalyzer(client, model=analysis_model),
    ClaudeJobSearch(client, model=jobs_model),
    # Each request calls Claude: cap the daily spend per visitor and overall.
    quota,
    PostgresCreditLedger(database_url) if database_url else None,
)
# Comma-separated front-end origins allowed to call the API, e.g.
# "https://cv-analyzer.example.com". Unset: same-origin only.
allowed_origins = [
    origin.strip()
    for origin in os.environ.get("ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]
# Cloudflare Turnstile secret key. Unset: no bot check.
turnstile_secret = os.environ.get("TURNSTILE_SECRET_KEY")
# Supabase project URL, to verify sign-in tokens. Unset: nobody can sign in.
supabase_url = os.environ.get("SUPABASE_URL")
# Stripe secret key and the front-end URL to come back to. Unset: no purchases.
stripe_key = os.environ.get("STRIPE_SECRET_KEY")
site_url = os.environ.get("SITE_URL")
app = create_app(
    service,
    allowed_origins,
    TurnstileBotCheck(turnstile_secret) if turnstile_secret else None,
    SupabaseTokenVerifier(supabase_url) if supabase_url else None,
    # Stripe webhook signing secret. Unset: no webhook endpoint.
    os.environ.get("STRIPE_WEBHOOK_SECRET"),
    StripeCheckout(stripe_key, site_url) if stripe_key and site_url else None,
)
