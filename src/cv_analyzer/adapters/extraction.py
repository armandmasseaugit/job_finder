"""Text extraction from a CV file (PDF, DOCX, TXT)."""

import io
from collections.abc import Callable
from pathlib import Path

import pdfplumber
from docx import Document

from cv_analyzer.domain.models import UnreadableCVError, UnsupportedFormatError


def _read_pdf(content: bytes) -> str:
    with pdfplumber.open(io.BytesIO(content)) as pdf:
        return "\n".join(page.extract_text() or "" for page in pdf.pages)


def _read_docx(content: bytes) -> str:
    doc = Document(io.BytesIO(content))
    paragraphs = [p.text for p in doc.paragraphs]
    # Many Word CVs are laid out with tables.
    cells = [
        cell.text for table in doc.tables for row in table.rows for cell in row.cells
    ]
    return "\n".join(paragraphs + cells)


def _read_txt(content: bytes) -> str:
    try:
        return content.decode("utf-8")
    except UnicodeDecodeError:
        return content.decode("cp1252", errors="replace")


_READERS: dict[str, Callable[[bytes], str]] = {
    ".pdf": _read_pdf,
    ".docx": _read_docx,
    ".txt": _read_txt,
}


class FileTextExtractor:
    def extract(self, content: bytes, filename: str) -> str:
        suffix = Path(filename).suffix.lower()
        reader = _READERS.get(suffix)
        if reader is None:
            raise UnsupportedFormatError(
                "Unsupported format. Accepted formats: PDF, DOCX, TXT."
            )
        try:
            return reader(content)
        except Exception as e:  # parsing libraries raise various errors
            raise UnreadableCVError("Unable to read this file.") from e
