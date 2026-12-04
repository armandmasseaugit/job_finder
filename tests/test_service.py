import pytest

from cv_analyzer.domain.models import (
    Analysis,
    JobOffer,
    QuotaExceededError,
    UnreadableCVError,
)
from cv_analyzer.domain.service import MAX_CV_LENGTH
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
