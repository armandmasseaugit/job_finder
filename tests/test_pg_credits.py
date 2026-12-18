import os
from concurrent.futures import ThreadPoolExecutor

import psycopg
import pytest

from cv_analyzer.adapters.pg_credits import PostgresCreditLedger

URL = os.environ.get("TEST_DATABASE_URL")
pytestmark = pytest.mark.skipif(not URL, reason="TEST_DATABASE_URL is not set")


@pytest.fixture
def ledger():
    ledger = PostgresCreditLedger(URL)
    with psycopg.connect(URL) as conn:
        conn.execute("TRUNCATE credit_balance, credit_movement, credit_purchase")
    return ledger


def test_spends_down_to_zero_and_survives_a_new_instance(ledger):
    ledger.add("a", 2, "purchase")
    ledger = PostgresCreditLedger(URL)

    assert ledger.spend("a")
    assert ledger.spend("a")
    assert not ledger.spend("a")
    assert ledger.balance("a") == 0
    assert ledger.balance("unknown") == 0
    assert not ledger.spend("unknown")


def test_parallel_spends_never_go_below_zero(ledger):
    ledger.add("a", 3, "purchase")

    with ThreadPoolExecutor(8) as pool:
        results = list(pool.map(lambda _: ledger.spend("a"), range(8)))

    assert results.count(True) == 3
    assert ledger.balance("a") == 0


def test_rejects_a_non_positive_amount(ledger):
    with pytest.raises(ValueError):
        ledger.add("a", 0, "purchase")


def test_a_purchase_is_granted_once_per_reference(ledger):
    assert ledger.grant_purchase("a", 10, "cs_1")
    assert not ledger.grant_purchase("a", 10, "cs_1")
    assert ledger.grant_purchase("a", 10, "cs_2")

    assert ledger.balance("a") == 20


def test_parallel_deliveries_of_one_payment_grant_it_once(ledger):
    with ThreadPoolExecutor(8) as pool:
        results = list(
            pool.map(lambda _: ledger.grant_purchase("a", 10, "cs_1"), range(8))
        )

    assert results.count(True) == 1
    assert ledger.balance("a") == 10
