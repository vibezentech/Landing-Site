
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Document, DocumentChunk
from app.services.document_service import extract_text
from app.services.chunking_service import split_text
from app.services.embedding_service import generate_embedding

router = APIRouter(
    prefix="/documents",
    tags=["Documents"]
)

ALLOWED_EXTENSIONS = {".pdf", ".docx", ".txt"}


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    filename = file.filename

    if not filename:
        raise HTTPException(
            status_code=400,
            detail="Filename is required"
        )

    extension = "." + filename.rsplit(".", 1)[-1].lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, DOCX and TXT files are supported"
        )

    content = await file.read()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty"
        )

    try:
        extracted_text = extract_text(content, extension)
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not extract text from the uploaded document"
        )

    if not extracted_text:
        raise HTTPException(
            status_code=400,
            detail="No readable text found in the document"
        )

    chunks = split_text(extracted_text)

    try:
        document = Document(
            filename=filename,
            file_type=extension
        )

        db.add(document)
        db.flush()

        for index, chunk in enumerate(chunks):
            embedding = generate_embedding(chunk)

            document_chunk = DocumentChunk(
                document_id=document.id,
                content=chunk,
                embedding=embedding,
                chunk_index=index
            )

            db.add(document_chunk)

        db.commit()
        db.refresh(document)

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Failed to process and save document"
        )

    return {
        "message": "Document uploaded and processed successfully",
        "document_id": document.id,
        "filename": filename,
        "total_chunks": len(chunks)
    }
