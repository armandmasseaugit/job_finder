import os

import psycopg
import pytest

from cv_analyzer.adapters.pg_quota import PostgresQuota
from cv_analyzer.domain.models import QuotaExceededError, Usage

URL = os.environ.get("TEST_DATABASE_URL")
pytestmark = pytest.mark.skipif(not URL, reason="TEST_DATABASE_URL is not set")


@pytest.fixture(autouse=True)
def clean_table():
    PostgresQuota(URL, per_user=1, total=1)
    with psycopg.connect(URL) as conn:
        conn.execute("TRUNCATE quota_usage")


def test_limits_each_user_and_survives_a_new_instance():
    PostgresQuota(URL, per_user=2, total=100).consume("a")
    quota = PostgresQuota(URL, per_user=2, total=100)

    quota.consume("a")
    with pytest.raises(QuotaExceededError, match="limit of 2"):
        quota.consume("a")
    quota.consume("b")
    assert quota.usage("a") == Usage(limit=2, remaining=0)
    assert quota.usage("c") == Usage(limit=2, remaining=2)


def test_limits_total_across_users():
    quota = PostgresQuota(URL, per_user=10, total=2)

    quota.consume("a")
    quota.consume("b")
    with pytest.raises(QuotaExceededError, match="busy"):
        quota.consume("c")
