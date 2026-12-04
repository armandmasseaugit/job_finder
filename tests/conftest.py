import pytest

from cv_analyzer.domain.models import Advice, Analysis

CV_TEXT = (
    "Jane Doe - Python Developer\n"
    "Experience: 5 years at Acme, migrated an API to FastAPI, "
    "cut response time by 40%. Managed a team of 3 developers.\n"
    "Skills: Python, FastAPI, PostgreSQL, Docker, AWS.\n"
    "Education: MSc in Computer Science, University of Lyon."
)

ANALYSIS = Analysis(
    score=72,
    verdict="Solid CV, but undersold.",
    strengths=("Quantified results",),
    advice=(Advice("Add a summary", "Three lines at the top of the CV."),),
)


class FakeAnalyzer:
    def __init__(self) -> None:
        self.received: str | None = None

    def analyze(self, cv_text: str) -> Analysis:
        self.received = cv_text
        return ANALYSIS


@pytest.fixture
def analyzer() -> FakeAnalyzer:
    return FakeAnalyzer()
