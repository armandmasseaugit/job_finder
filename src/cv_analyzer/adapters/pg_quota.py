"""Daily usage quota stored in Postgres.

Counts survive restarts and are shared by every instance. Days are UTC.
"""

import psycopg

from cv_analyzer.domain.models import QuotaExceededError, Usage

_SCHEMA = """
CREATE TABLE IF NOT EXISTS quota_usage (
    day date NOT NULL DEFAULT (now() AT TIME ZONE 'utc')::date,
    user_id text NOT NULL,
    count integer NOT NULL,
    PRIMARY KEY (day, user_id)
)
"""


class PostgresQuota:
    def __init__(self, database_url: str, per_user: int, total: int) -> None:
        self._url = database_url
        self._per_user = per_user
        self._total = total
        with psycopg.connect(
            database_url, prepare_threshold=None, connect_timeout=5
        ) as conn:
            conn.execute(_SCHEMA)

    def consume(self, user_id: str) -> None:
        with psycopg.connect(
            self._url, prepare_threshold=None, connect_timeout=5
        ) as conn:
            # Serialise concurrent checks so the limits cannot be overshot.
            conn.execute("SELECT pg_advisory_xact_lock(1)")
            total, used = conn.execute(
                "SELECT coalesce(sum(count), 0), "
                "coalesce(sum(count) FILTER (WHERE user_id = %s), 0) "
                "FROM quota_usage WHERE day = (now() AT TIME ZONE 'utc')::date",
                (user_id,),
            ).fetchone()
            if total >= self._total:
                raise QuotaExceededError(
                    "The service is very busy today. Please come back tomorrow."
                )
            if used >= self._per_user:
                raise QuotaExceededError(
                    f"You have reached today's limit of {self._per_user} requests. "
                    "Please come back tomorrow."
                )
            conn.execute(
                "INSERT INTO quota_usage (user_id, count) VALUES (%s, 1) "
                "ON CONFLICT (day, user_id) DO UPDATE "
                "SET count = quota_usage.count + 1",
                (user_id,),
            )

    def usage(self, user_id: str) -> Usage:
        with psycopg.connect(
            self._url, prepare_threshold=None, connect_timeout=5
        ) as conn:
            row = conn.execute(
                "SELECT count FROM quota_usage "
                "WHERE day = (now() AT TIME ZONE 'utc')::date AND user_id = %s",
                (user_id,),
            ).fetchone()
        used = row[0] if row else 0
        return Usage(limit=self._per_user, remaining=max(self._per_user - used, 0))
