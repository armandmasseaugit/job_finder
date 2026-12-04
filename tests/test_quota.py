from datetime import date

import pytest

from cv_analyzer.adapters.quota import DailyQuota
from cv_analyzer.domain.models import QuotaExceededError, Usage


class Clock:
    def __init__(self) -> None:
        self.day = date(2026, 1, 1)

    def __call__(self) -> date:
        return self.day


def test_limits_each_user_separately():
    quota = DailyQuota(per_user=2, total=100)

    quota.consume("a")
    quota.consume("a")
    with pytest.raises(QuotaExceededError, match="limit of 2"):
        quota.consume("a")
    quota.consume("b")


def test_limits_total_across_users():
    quota = DailyQuota(per_user=10, total=2)

    quota.consume("a")
    quota.consume("b")
    with pytest.raises(QuotaExceededError):
        quota.consume("c")


def test_resets_every_day():
    clock = Clock()
    quota = DailyQuota(per_user=1, total=1, today=clock)
    quota.consume("a")

    clock.day = date(2026, 1, 2)

    quota.consume("a")


def test_reports_usage_without_consuming():
    quota = DailyQuota(per_user=2, total=100)
    assert quota.usage("a") == Usage(limit=2, remaining=2)

    quota.consume("a")
    quota.consume("a")

    assert quota.usage("a") == Usage(limit=2, remaining=0)
    assert quota.usage("b") == Usage(limit=2, remaining=2)


def test_usage_resets_every_day():
    clock = Clock()
    quota = DailyQuota(per_user=1, total=1, today=clock)
    quota.consume("a")

    clock.day = date(2026, 1, 2)

    assert quota.usage("a") == Usage(limit=1, remaining=1)
