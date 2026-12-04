import pytest

from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.domain.models import Analysis, UnreadableCVError
from cv_analyzer.domain.service import CVAnalysisService
from tests.conftest import ANALYSIS, CV_TEXT


def test_analyzes_extracted_text(analyzer):
    service = CVAnalysisService(FileTextExtractor(), analyzer)

    result = service.analyze(CV_TEXT.encode(), "cv.txt")

    assert result == ANALYSIS
    assert analyzer.received == CV_TEXT


def test_rejects_cv_without_enough_text(analyzer):
    service = CVAnalysisService(FileTextExtractor(), analyzer)

    with pytest.raises(UnreadableCVError):
        service.analyze(b"   trop court   ", "cv.txt")
    assert analyzer.received is None


@pytest.mark.parametrize("score", [-1, 101])
def test_analysis_rejects_out_of_range_score(score):
    with pytest.raises(ValueError):
        Analysis(score=score, verdict="", strengths=(), advice=())
