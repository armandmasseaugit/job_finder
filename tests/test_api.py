import pytest
from fastapi.testclient import TestClient

from cv_analyzer.adapters import api
from tests.conftest import CV_TEXT


@pytest.fixture
def client(service):
    return TestClient(api.create_app(service))


def test_returns_analysis(client):
    response = client.post("/api/analyze", files={"file": ("cv.txt", CV_TEXT.encode())})

    assert response.status_code == 200
    assert response.json()["score"] == 72
    assert response.json()["advice"][0]["title"] == "Add a summary"


def test_returns_job_offers(client, job_search):
    response = client.post(
        "/api/jobs",
        files={"file": ("cv.txt", CV_TEXT.encode())},
        data={"location": "Lyon"},
    )

    assert response.status_code == 200
    assert response.json()["offers"][0]["url"] == "https://jobs.example.com/1"
    assert job_search.received == (CV_TEXT, "Lyon")


@pytest.mark.parametrize("endpoint", ["/api/analyze", "/api/jobs"])
@pytest.mark.parametrize(
    ("filename", "content", "status"),
    [
        ("cv.odt", CV_TEXT.encode(), 415),
        ("cv.txt", b"short", 422),
        ("cv.txt", b"x" * (api.MAX_UPLOAD_BYTES + 1), 413),
    ],
)
def test_maps_errors_to_http_status(client, endpoint, filename, content, status):
    response = client.post(endpoint, files={"file": (filename, content)})

    assert response.status_code == status
    assert response.json()["detail"]


def test_serves_frontend(client):
    response = client.get("/")

    assert response.status_code == 200
    assert "CV Analyzer" in response.text


def test_health(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
