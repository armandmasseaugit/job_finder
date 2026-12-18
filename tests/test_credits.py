import pytest

from cv_analyzer.domain.credits import CreditsQuota
from cv_analyzer.domain.models import QuotaExceededError, Usage


class FakeLedger:
    def __init__(self, balances: dict[str, int]) -> None:
        self.balances = balances

    def spend(self, user_id: str) -> bool:
        if self.balances.get(user_id, 0) <= 0:
            return False
        self.balances[user_id] -= 1
        return True

    def balance(self, user_id: str) -> int:
        return self.balances.get(user_id, 0)


def test_spends_a_credit_before_the_free_quota(quota):
    ledger = FakeLedger({"a": 1})
    credits = CreditsQuota(ledger, quota)

    credits.consume("a")

    assert ledger.balance("a") == 0
    assert quota.consumed == []


def test_falls_back_to_the_free_quota_without_credits(quota):
    credits = CreditsQuota(FakeLedger({}), quota)

    credits.consume("1.2.3.4")

    assert quota.consumed == ["1.2.3.4"]


def test_raises_when_no_credit_and_free_quota_is_used_up(quota):
    quota.error = QuotaExceededError("limit")

    with pytest.raises(QuotaExceededError):
        CreditsQuota(FakeLedger({"a": 0}), quota).consume("a")


def test_usage_is_the_free_allowance(quota):
    assert CreditsQuota(FakeLedger({}), quota).usage("a") == Usage(3, 3)
