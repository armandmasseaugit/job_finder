"""In-memory daily usage quota.

Counts reset at midnight UTC and on restart. Enough for a single instance;
a shared store (e.g. Redis) is needed once the app runs on several instances.
"""

from collections import Counter
from collections.abc import Callable
from datetime import UTC, date, datetime
from threading import Lock

from cv_analyzer.domain.models import QuotaExceededError, Usage


def _today() -> date:
    return datetime.now(UTC).date()


class DailyQuota:
    def __init__(
        self, per_user: int, total: int, today: Callable[[], date] = _today
    ) -> None:
        self._per_user = per_user
        self._total = total
        self._today = today
        self._lock = Lock()
        self._day = today()
        self._counts: Counter[str] = Counter()

    def consume(self, user_id: str) -> None:
        with self._lock:
            self._reset_if_new_day()
            if self._counts.total() >= self._total:
                raise QuotaExceededError(
                    "The service is very busy today. Please come back tomorrow."
                )
            if self._counts[user_id] >= self._per_user:
                raise QuotaExceededError(
                    f"You have reached today's limit of {self._per_user} requests. "
                    "Please come back tomorrow."
                )
            self._counts[user_id] += 1

    def usage(self, user_id: str) -> Usage:
        with self._lock:
            self._reset_if_new_day()
            used = self._counts[user_id]
        return Usage(limit=self._per_user, remaining=max(self._per_user - used, 0))

    def _reset_if_new_day(self) -> None:
        if (day := self._today()) != self._day:
            self._day, self._counts = day, Counter()
