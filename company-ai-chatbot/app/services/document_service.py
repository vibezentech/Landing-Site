from io import BytesIO

from docx import Document as DocxDocument
from pypdf import PdfReader


def extract_text(file_content: bytes, file_type: str) -> str:

    if file_type == ".pdf":
        reader = PdfReader(BytesIO(file_content))

        text = "\n".join(
            page.extract_text() or ""
            for page in reader.pages
        )

    elif file_type == ".docx":
        document = DocxDocument(BytesIO(file_content))

        text = "\n".join(
            paragraph.text
            for paragraph in document.paragraphs
        )

    elif file_type == ".txt":
        text = file_content.decode("utf-8")

    else:
        raise ValueError("Unsupported file type")

    return text.strip()