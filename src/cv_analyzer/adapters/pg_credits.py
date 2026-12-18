"""Credit balance per user and ledger of movements, stored in Postgres."""

import psycopg

_SCHEMA = """
CREATE TABLE IF NOT EXISTS credit_balance (
    user_id text PRIMARY KEY,
    balance integer NOT NULL CHECK (balance >= 0)
);
CREATE TABLE IF NOT EXISTS credit_movement (
    id bigserial PRIMARY KEY,
    user_id text NOT NULL,
    delta integer NOT NULL,
    reason text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS credit_purchase (
    reference text PRIMARY KEY,
    user_id text NOT NULL,
    amount integer NOT NULL CHECK (amount > 0),
    created_at timestamptz NOT NULL DEFAULT now()
)
"""


class PostgresCreditLedger:
    def __init__(self, database_url: str) -> None:
        self._url = database_url
        with self._connect() as conn:
            conn.execute(_SCHEMA)

    def _connect(self) -> psycopg.Connection:
        return psycopg.connect(self._url, prepare_threshold=None, connect_timeout=5)

    def add(self, user_id: str, amount: int, reason: str) -> None:
        """Give `user_id` `amount` credits (a purchase, a refund)."""
        if amount <= 0:
            raise ValueError(f"amount must be positive, got {amount}")
        with self._connect() as conn:
            conn.execute(
                "INSERT INTO credit_balance (user_id, balance) VALUES (%s, %s) "
                "ON CONFLICT (user_id) DO UPDATE "
                "SET balance = credit_balance.balance + EXCLUDED.balance",
                (user_id, amount),
            )
            self._record(conn, user_id, amount, reason)

    def grant_purchase(self, user_id: str, amount: int, reference: str) -> bool:
        """Give `amount` credits for a payment, once per payment `reference`.

        Return False, changing nothing, if that reference was already granted
        (a payment webhook is delivered at least once).
        """
        if amount <= 0:
            raise ValueError(f"amount must be positive, got {amount}")
        with self._connect() as conn:
            inserted = conn.execute(
                "INSERT INTO credit_purchase (reference, user_id, amount) "
                "VALUES (%s, %s, %s) ON CONFLICT (reference) DO NOTHING "
                "RETURNING reference",
                (reference, user_id, amount),
            ).fetchone()
            if inserted is None:
                return False
            conn.execute(
                "INSERT INTO credit_balance (user_id, balance) VALUES (%s, %s) "
                "ON CONFLICT (user_id) DO UPDATE "
                "SET balance = credit_balance.balance + EXCLUDED.balance",
                (user_id, amount),
            )
            self._record(conn, user_id, amount, "purchase")
            return True

    def spend(self, user_id: str) -> bool:
        with self._connect() as conn:
            # One atomic statement: parallel requests cannot spend the same credit.
            row = conn.execute(
                "UPDATE credit_balance SET balance = balance - 1 "
                "WHERE user_id = %s AND balance > 0 RETURNING balance",
                (user_id,),
            ).fetchone()
            if row is None:
                return False
            self._record(conn, user_id, -1, "spend")
            return True

    def refund(self, user_id: str) -> None:
        self.add(user_id, 1, "refund")

    def balance(self, user_id: str) -> int:
        with self._connect() as conn:
            row = conn.execute(
                "SELECT balance FROM credit_balance WHERE user_id = %s", (user_id,)
            ).fetchone()
        return row[0] if row else 0

    @staticmethod
    def _record(conn: psycopg.Connection, user_id: str, delta: int, reason: str):
        conn.execute(
            "INSERT INTO credit_movement (user_id, delta, reason) VALUES (%s, %s, %s)",
            (user_id, delta, reason),
        )
