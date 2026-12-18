"""Credits rule: a user with credits spends one per request, else the free quota."""

from cv_analyzer.domain.models import Usage
from cv_analyzer.domain.ports import CreditLedger, UsageQuota


class CreditsQuota:
    """A UsageQuota that spends paid credits first and falls back to `free`."""

    def __init__(self, ledger: CreditLedger, free: UsageQuota) -> None:
        self._ledger = ledger
        self._free = free

    def consume(self, user_id: str) -> None:
        if not self._ledger.spend(user_id):
            self._free.consume(user_id)

    def usage(self, user_id: str) -> Usage:
        return self._free.usage(user_id)
