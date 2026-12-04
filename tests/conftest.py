import pytest

from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.domain.models import Advice, Analysis, JobOffer, Usage
from cv_analyzer.domain.service import CVAnalysisService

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


OFFER = JobOffer(
    title="Backend Developer",
    company="Acme",
    location="Lyon",
    url="https://jobs.example.com/1",
    fit="Python and FastAPI.",
)


class FakeJobSearch:
    def __init__(self) -> None:
        self.received: tuple[str, str] | None = None

    def search(self, cv_text: str, location: str) -> tuple[JobOffer, ...]:
        self.received = (cv_text, location)
        return (OFFER,)


@pytest.fixture
def job_search() -> FakeJobSearch:
    return FakeJobSearch()


class FakeQuota:
    def __init__(self) -> None:
        self.consumed: list[str] = []
        self.error: Exception | None = None

    def consume(self, user_id: str) -> None:
        if self.error:
            raise self.error
        self.consumed.append(user_id)

    def usage(self, user_id: str) -> Usage:
        return Usage(limit=3, remaining=3 - self.consumed.count(user_id))


@pytest.fixture
def quota() -> FakeQuota:
    return FakeQuota()


@pytest.fixture
def service(analyzer, job_search, quota) -> CVAnalysisService:
    return CVAnalysisService(FileTextExtractor(), analyzer, job_search, quota)
