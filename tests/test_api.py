import pytest
from fastapi.testclient import TestClient

from cv_analyzer.adapters import api
from cv_analyzer.domain.models import QuotaExceededError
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
    assert "Red Pen" in response.text


@pytest.mark.parametrize("endpoint", ["/api/analyze", "/api/jobs"])
def test_returns_429_when_quota_exceeded(client, quota, endpoint):
    quota.error = QuotaExceededError("Daily limit reached.")

    response = client.post(endpoint, files={"file": ("cv.txt", CV_TEXT.encode())})

    assert response.status_code == 429
    assert response.json()["detail"] == "Daily limit reached."


@pytest.mark.parametrize(
    ("forwarded", "expected"),
    [
        (None, "testclient"),
        ("203.0.113.7", "203.0.113.7"),
        # The client can forge the first entries, not the one the proxy appended.
        ("1.2.3.4, 203.0.113.7", "203.0.113.7"),
    ],
)
def test_uses_client_ip_as_user_id(client, quota, forwarded, expected):
    headers = {"X-Forwarded-For": forwarded} if forwarded else {}

    client.post(
        "/api/analyze", files={"file": ("cv.txt", CV_TEXT.encode())}, headers=headers
    )

    assert quota.consumed == [expected]


def test_prefers_the_cloudflare_client_ip_over_the_changing_edge_ip(client, quota):
    headers = {
        "CF-Connecting-IP": "198.51.100.9",
        "X-Forwarded-For": "198.51.100.9, 172.70.1.1",
    }

    client.post(
        "/api/analyze", files={"file": ("cv.txt", CV_TEXT.encode())}, headers=headers
    )

    assert quota.consumed == ["198.51.100.9"]


def test_health(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


FRONT_END = "https://front.example.com"


def _preflight(client, origin):
    return client.options(
        "/api/analyze",
        headers={"Origin": origin, "Access-Control-Request-Method": "POST"},
    )


def test_cors_allows_configured_origin(service):
    client = TestClient(api.create_app(service, [FRONT_END]))

    response = _preflight(client, FRONT_END)

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == FRONT_END


def test_cors_ignores_trailing_slash_in_configured_origin(service):
    client = TestClient(api.create_app(service, [FRONT_END + "/"]))

    response = _preflight(client, FRONT_END)

    assert response.headers["access-control-allow-origin"] == FRONT_END


def test_cors_rejects_other_origins(service):
    client = TestClient(api.create_app(service, [FRONT_END]))

    response = _preflight(client, "https://evil.example.com")

    assert "access-control-allow-origin" not in response.headers


def test_cors_is_off_by_default(client):
    response = client.post(
        "/api/analyze",
        files={"file": ("cv.txt", CV_TEXT.encode())},
        headers={"Origin": FRONT_END},
    )

    assert "access-control-allow-origin" not in response.headers


def test_returns_usage_of_the_caller(client):
    headers = {"X-Forwarded-For": "203.0.113.7"}
    client.post(
        "/api/analyze", files={"file": ("cv.txt", CV_TEXT.encode())}, headers=headers
    )

    assert client.get("/api/usage", headers=headers).json() == {
        "limit": 3,
        "remaining": 2,
        "credits": 0,
    }
    assert client.get("/api/usage").json() == {
        "limit": 3,
        "remaining": 3,
        "credits": 0,
    }
