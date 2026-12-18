"""HTTP API (FastAPI) and static front end."""

from collections.abc import Iterator, Sequence
from contextlib import contextmanager
from dataclasses import asdict
from pathlib import Path
from typing import Annotated

from fastapi import FastAPI, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from cv_analyzer.domain.models import (
    AnalysisFailedError,
    AuthUnavailableError,
    JobSearchFailedError,
    QuotaExceededError,
    UnreadableCVError,
    UnsupportedFormatError,
)
from cv_analyzer.domain.ports import BotCheck, TokenVerifier
from cv_analyzer.domain.service import CVAnalysisService

MAX_UPLOAD_BYTES = 5 * 1024 * 1024
STATIC_DIR = Path(__file__).parent / "static"


def create_app(
    service: CVAnalysisService,
    allowed_origins: Sequence[str] = (),
    bot_check: BotCheck | None = None,
    token_verifier: TokenVerifier | None = None,
) -> FastAPI:
    """Build the app. `allowed_origins` lists the front ends that may call the
    API from a browser (CORS); empty means same-origin only. With a `bot_check`,
    the paid endpoints require a valid `turnstile_token` form field. With a
    `token_verifier`, a request may carry a Bearer access token to sign in."""
    app = FastAPI(title="Red Pen")
    if allowed_origins:
        app.add_middleware(
            CORSMiddleware,
            # Browsers send the origin without a trailing slash.
            allow_origins=[origin.rstrip("/") for origin in allowed_origins],
            allow_methods=["GET", "POST"],
            allow_headers=["*"],
        )

    @app.get("/health")
    def health() -> dict:
        return {"status": "ok"}

    @app.get("/api/me")
    def me(request: Request) -> dict:
        return {"user_id": current_user(request)}

    def current_user(request: Request) -> str | None:
        """The signed-in user id, or None for an anonymous visitor.

        Raise 401 if a token is sent but is not valid.
        """
        scheme, _, token = request.headers.get("authorization", "").partition(" ")
        if not token_verifier or scheme.lower() != "bearer":
            return None
        try:
            user_id = token_verifier.verify(token.strip())
        except AuthUnavailableError as e:
            raise HTTPException(503, str(e)) from e
        if not user_id:
            raise HTTPException(401, "Invalid or expired session. Sign in again.")
        return user_id

    @app.get("/api/usage")
    def usage(request: Request) -> dict:
        return asdict(service.usage(client_ip(request), current_user(request)))

    def require_human(request: Request, token: str) -> None:
        if bot_check and not bot_check.verify(token, client_ip(request)):
            raise HTTPException(403, "Bot check failed. Reload the page and retry.")

    @app.post("/api/analyze")
    def analyze(
        request: Request,
        file: UploadFile,
        turnstile_token: Annotated[str, Form(max_length=2048)] = "",
    ) -> dict:
        require_human(request, turnstile_token)
        account_id = current_user(request)
        with _http_errors():
            analysis = service.analyze(
                _read(file), file.filename or "", client_ip(request), account_id
            )
        return asdict(analysis)

    @app.post("/api/jobs")
    def find_jobs(
        request: Request,
        file: UploadFile,
        location: Annotated[str, Form(max_length=100)] = "",
        turnstile_token: Annotated[str, Form(max_length=2048)] = "",
    ) -> dict:
        require_human(request, turnstile_token)
        account_id = current_user(request)
        with _http_errors():
            offers = service.find_jobs(
                _read(file),
                file.filename or "",
                client_ip(request),
                location,
                account_id,
            )
        return {"offers": [asdict(o) for o in offers]}

    default_openapi = app.openapi

    def openapi() -> dict:
        """The schema without the internal bot-check field."""
        if not app.openapi_schema:
            for body in default_openapi()["components"]["schemas"].values():
                body.get("properties", {}).pop("turnstile_token", None)
        return app.openapi_schema

    app.openapi = openapi
    app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="static")
    return app


def client_ip(request: Request) -> str:
    """The visitor's IP behind Render, which sits behind Cloudflare.

    Cloudflare always overwrites CF-Connecting-IP with the real client address.
    Without it, fall back to the last X-Forwarded-For entry, the only one a
    client cannot forge (behind Cloudflare it is an edge IP that changes).
    """
    if cloudflare_ip := request.headers.get("cf-connecting-ip", "").strip():
        return cloudflare_ip
    forwarded = request.headers.get("x-forwarded-for", "")
    if last := forwarded.rsplit(",", 1)[-1].strip():
        return last
    return request.client.host if request.client else "unknown"


def _read(file: UploadFile) -> bytes:
    content = file.file.read(MAX_UPLOAD_BYTES + 1)
    if len(content) > MAX_UPLOAD_BYTES:
        raise HTTPException(413, "File too large (5 MB maximum).")
    return content


@contextmanager
def _http_errors() -> Iterator[None]:
    try:
        yield
    except UnsupportedFormatError as e:
        raise HTTPException(415, str(e)) from e
    except UnreadableCVError as e:
        raise HTTPException(422, str(e)) from e
    except QuotaExceededError as e:
        raise HTTPException(429, str(e)) from e
    except (AnalysisFailedError, JobSearchFailedError) as e:
        raise HTTPException(502, str(e)) from e
