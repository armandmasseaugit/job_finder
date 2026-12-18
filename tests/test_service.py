import pytest

from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.domain.models import (
    Analysis,
    AnalysisFailedError,
    JobOffer,
    JobSearchFailedError,
    QuotaExceededError,
    UnreadableCVError,
    Usage,
)
from cv_analyzer.domain.service import MAX_CV_LENGTH, CVAnalysisService
from tests.conftest import ANALYSIS, CV_TEXT, OFFER


def test_analyzes_extracted_text(service, analyzer, quota):
    result = service.analyze(CV_TEXT.encode(), "cv.txt", "user-1")

    assert result == ANALYSIS
    assert analyzer.received == CV_TEXT
    assert quota.consumed == ["user-1"]


def test_finds_jobs_for_extracted_text(service, job_search, quota):
    result = service.find_jobs(CV_TEXT.encode(), "cv.txt", "user-1", "  Lyon ")

    assert result == (OFFER,)
    assert job_search.received == (CV_TEXT, "Lyon")
    assert quota.consumed == ["user-1"]


def test_does_not_call_llm_when_quota_exceeded(service, analyzer, job_search, quota):
    quota.error = QuotaExceededError("limit")

    with pytest.raises(QuotaExceededError):
        service.analyze(CV_TEXT.encode(), "cv.txt", "user-1")
    with pytest.raises(QuotaExceededError):
        service.find_jobs(CV_TEXT.encode(), "cv.txt", "user-1")
    assert analyzer.received is None
    assert job_search.received is None


def test_rejects_cv_without_enough_text(service, analyzer, job_search, quota):
    with pytest.raises(UnreadableCVError):
        service.analyze(b"   too short   ", "cv.txt", "user-1")
    with pytest.raises(UnreadableCVError):
        service.find_jobs(b"   too short   ", "cv.txt", "user-1")
    assert analyzer.received is None
    assert job_search.received is None
    assert quota.consumed == []


@pytest.mark.parametrize("score", [-1, 101])
def test_analysis_rejects_out_of_range_score(score):
    with pytest.raises(ValueError):
        Analysis(score=score, verdict="", strengths=(), advice=())


def test_job_offer_rejects_non_http_url():
    with pytest.raises(ValueError):
        JobOffer("t", "c", "l", "javascript:alert(1)", "f")


def test_rejects_too_long_cv_before_any_quota_or_llm_call(service, analyzer, quota):
    content = b"x" * (MAX_CV_LENGTH + 1)

    with pytest.raises(UnreadableCVError):
        service.analyze(content, "cv.txt", "user-1")

    assert analyzer.received is None
    assert quota.consumed == []


class FakeLedger:
    def __init__(self, balance: int) -> None:
        self.balances = {"acc": balance}

    def spend(self, user_id: str) -> bool:
        if self.balances.get(user_id, 0) <= 0:
            return False
        self.balances[user_id] -= 1
        return True

    def refund(self, user_id: str) -> None:
        self.balances[user_id] += 1

    def balance(self, user_id: str) -> int:
        return self.balances.get(user_id, 0)


class Failing:
    def analyze(self, cv_text):
        raise AnalysisFailedError("down")

    def search(self, cv_text, location):
        raise JobSearchFailedError("down")


def _with_credits(balance, analyzer, job_search, quota):
    ledger = FakeLedger(balance)
    service = CVAnalysisService(
        FileTextExtractor(), analyzer, job_search, quota, ledger
    )
    return service, ledger


def test_spends_a_credit_before_the_free_quota(analyzer, job_search, quota):
    service, ledger = _with_credits(1, analyzer, job_search, quota)

    service.analyze(CV_TEXT.encode(), "cv.txt", "1.2.3.4", "acc")

    assert ledger.balance("acc") == 0
    assert quota.consumed == []


def test_falls_back_to_the_free_quota_without_credits(analyzer, job_search, quota):
    service, _ = _with_credits(0, analyzer, job_search, quota)

    service.analyze(CV_TEXT.encode(), "cv.txt", "1.2.3.4", "acc")
    service.analyze(CV_TEXT.encode(), "cv.txt", "1.2.3.4")

    assert quota.consumed == ["1.2.3.4", "1.2.3.4"]


def test_gives_the_credit_back_when_the_llm_fails(analyzer, job_search, quota):
    service, ledger = _with_credits(1, Failing(), Failing(), quota)

    with pytest.raises(AnalysisFailedError):
        service.analyze(CV_TEXT.encode(), "cv.txt", "1.2.3.4", "acc")
    with pytest.raises(JobSearchFailedError):
        service.find_jobs(CV_TEXT.encode(), "cv.txt", "1.2.3.4", "", "acc")

    assert ledger.balance("acc") == 1


def test_usage_includes_the_credits_of_the_account(analyzer, job_search, quota):
    service, _ = _with_credits(5, analyzer, job_search, quota)

    assert service.usage("1.2.3.4", "acc") == Usage(3, 3, 5)
    assert service.usage("1.2.3.4") == Usage(3, 3, 0)
