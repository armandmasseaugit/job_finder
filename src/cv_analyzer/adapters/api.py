"""HTTP API (FastAPI) and static front end."""

from collections.abc import Iterator
from contextlib import contextmanager
from dataclasses import asdict
from pathlib import Path
from typing import Annotated

from fastapi import FastAPI, Form, HTTPException, UploadFile
from fastapi.staticfiles import StaticFiles

from cv_analyzer.domain.models import (
    AnalysisFailedError,
    JobSearchFailedError,
    UnreadableCVError,
    UnsupportedFormatError,
)
from cv_analyzer.domain.service import CVAnalysisService

MAX_UPLOAD_BYTES = 5 * 1024 * 1024
STATIC_DIR = Path(__file__).parent / "static"


def create_app(service: CVAnalysisService) -> FastAPI:
    app = FastAPI(title="CV Analyzer")

    @app.get("/health")
    def health() -> dict:
        return {"status": "ok"}

    @app.post("/api/analyze")
    def analyze(file: UploadFile) -> dict:
        with _http_errors():
            return asdict(service.analyze(_read(file), file.filename or ""))

    @app.post("/api/jobs")
    def find_jobs(
        file: UploadFile, location: Annotated[str, Form(max_length=100)] = ""
    ) -> dict:
        with _http_errors():
            offers = service.find_jobs(_read(file), file.filename or "", location)
        return {"offers": [asdict(o) for o in offers]}

    app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="static")
    return app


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
    except (AnalysisFailedError, JobSearchFailedError) as e:
        raise HTTPException(502, str(e)) from e
