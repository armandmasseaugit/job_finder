"""API HTTP (FastAPI) et front statique."""

from dataclasses import asdict
from pathlib import Path

from fastapi import FastAPI, HTTPException, UploadFile
from fastapi.staticfiles import StaticFiles

from cv_analyzer.domain.models import (
    AnalysisFailedError,
    UnreadableCVError,
    UnsupportedFormatError,
)
from cv_analyzer.domain.service import CVAnalysisService

MAX_UPLOAD_BYTES = 5 * 1024 * 1024
STATIC_DIR = Path(__file__).parent / "static"


def create_app(service: CVAnalysisService) -> FastAPI:
    app = FastAPI(title="CV Analyzer")

    @app.post("/api/analyze")
    def analyze(file: UploadFile) -> dict:
        content = file.file.read(MAX_UPLOAD_BYTES + 1)
        if len(content) > MAX_UPLOAD_BYTES:
            raise HTTPException(413, "Fichier trop volumineux (5 Mo maximum).")
        try:
            analysis = service.analyze(content, file.filename or "")
        except UnsupportedFormatError as e:
            raise HTTPException(415, str(e)) from e
        except UnreadableCVError as e:
            raise HTTPException(422, str(e)) from e
        except AnalysisFailedError as e:
            raise HTTPException(502, str(e)) from e
        return asdict(analysis)

    app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="static")
    return app
