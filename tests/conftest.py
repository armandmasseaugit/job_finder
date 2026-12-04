import pytest

from cv_analyzer.domain.models import Advice, Analysis

CV_TEXT = (
    "Jeanne Dupont - Développeuse Python\n"
    "Expérience : 5 ans chez Acme, migration d'une API vers FastAPI, "
    "réduction de 40 % du temps de réponse. Encadrement de 3 développeurs.\n"
    "Compétences : Python, FastAPI, PostgreSQL, Docker, AWS.\n"
    "Formation : Master informatique, Université de Lyon."
)

ANALYSIS = Analysis(
    score=72,
    verdict="CV solide mais peu mis en valeur.",
    strengths=("Résultats chiffrés",),
    advice=(Advice("Ajouter un résumé", "Trois lignes en tête du CV."),),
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
