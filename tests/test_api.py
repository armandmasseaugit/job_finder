import pytest
from fastapi.testclient import TestClient

from cv_analyzer.adapters import api
from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.domain.service import CVAnalysisService
from tests.conftest import CV_TEXT


@pytest.fixture
def client(analyzer):
    return TestClient(api.create_app(CVAnalysisService(FileTextExtractor(), analyzer)))


def test_returns_analysis(client):
    response = client.post("/api/analyze", files={"file": ("cv.txt", CV_TEXT.encode())})

    assert response.status_code == 200
    assert response.json()["score"] == 72
    assert response.json()["advice"][0]["title"] == "Ajouter un résumé"


@pytest.mark.parametrize(
    ("filename", "content", "status"),
    [
        ("cv.odt", CV_TEXT.encode(), 415),
        ("cv.txt", b"court", 422),
        ("cv.txt", b"x" * (api.MAX_UPLOAD_BYTES + 1), 413),
    ],
)
def test_maps_errors_to_http_status(client, filename, content, status):
    response = client.post("/api/analyze", files={"file": (filename, content)})

    assert response.status_code == status
    assert response.json()["detail"]


def test_serves_frontend(client):
    response = client.get("/")

    assert response.status_code == 200
    assert "Analyse de CV" in response.text
