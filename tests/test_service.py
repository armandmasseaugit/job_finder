import pytest

from cv_analyzer.domain.models import Analysis, JobOffer, UnreadableCVError
from tests.conftest import ANALYSIS, CV_TEXT, OFFER


def test_analyzes_extracted_text(service, analyzer):
    result = service.analyze(CV_TEXT.encode(), "cv.txt")

    assert result == ANALYSIS
    assert analyzer.received == CV_TEXT


def test_finds_jobs_for_extracted_text(service, job_search):
    result = service.find_jobs(CV_TEXT.encode(), "cv.txt", "  Lyon ")

    assert result == (OFFER,)
    assert job_search.received == (CV_TEXT, "Lyon")


def test_rejects_cv_without_enough_text(service, analyzer, job_search):
    with pytest.raises(UnreadableCVError):
        service.analyze(b"   too short   ", "cv.txt")
    with pytest.raises(UnreadableCVError):
        service.find_jobs(b"   too short   ", "cv.txt")
    assert analyzer.received is None
    assert job_search.received is None


@pytest.mark.parametrize("score", [-1, 101])
def test_analysis_rejects_out_of_range_score(score):
    with pytest.raises(ValueError):
        Analysis(score=score, verdict="", strengths=(), advice=())


def test_job_offer_rejects_non_http_url():
    with pytest.raises(ValueError):
        JobOffer("t", "c", "l", "javascript:alert(1)", "f")
