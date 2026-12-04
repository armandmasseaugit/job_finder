import io

import pytest
from docx import Document

from cv_analyzer.adapters.extraction import FileTextExtractor
from cv_analyzer.domain.models import UnreadableCVError, UnsupportedFormatError

extractor = FileTextExtractor()


def test_reads_utf8_and_cp1252_text():
    assert extractor.extract("Résumé".encode(), "cv.txt") == "Résumé"
    assert extractor.extract("Résumé".encode("cp1252"), "CV.TXT") == "Résumé"


def test_reads_docx_paragraphs_and_tables():
    doc = Document()
    doc.add_paragraph("Jane Doe")
    doc.add_table(rows=1, cols=1).cell(0, 0).text = "Python"
    buffer = io.BytesIO()
    doc.save(buffer)

    text = extractor.extract(buffer.getvalue(), "cv.docx")

    assert "Jane Doe" in text
    assert "Python" in text


def test_rejects_unsupported_format():
    with pytest.raises(UnsupportedFormatError):
        extractor.extract(b"...", "cv.odt")


def test_rejects_corrupted_pdf():
    with pytest.raises(UnreadableCVError):
        extractor.extract(b"not a pdf", "cv.pdf")
