from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Document, User, DocumentChunk
from ..schemas import DocumentUploadResponse
from ..services.pdf_service import save_pdf
from ..services.parser_service import extract_text_from_pdf
from ..services.chunk_service import split_text_into_chunks
from ..services.vector_service import store_embedding

router = APIRouter()


@router.post("/upload", response_model=DocumentUploadResponse)
def upload_pdf(
    file: UploadFile = File(...),
    user_id: int = Form(...),
    db: Session = Depends(get_db),
):
    print("\n=========== NEW REQUEST ===========\n")
    print("=== UPLOAD START ===")
    print("Filename:", file.filename)
    print("User ID:", user_id)

    # Verify user exists
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Validate file type
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    # Save file to disk
    file_path = save_pdf(file)

    # Store metadata in database
    document = Document(
        user_id=user_id,
        filename=file.filename,
        file_path=file_path,
    )
    db.add(document)
    db.commit()
    db.refresh(document)

    # 1. Extract text from the PDF
    text = extract_text_from_pdf(file_path)
    print("Text extracted length:", len(text))

    # 2. Split the text into chunks
    chunks = split_text_into_chunks(text)
    print("Chunks created:", len(chunks))

    # 3. Store chunks in database
    embeddings_created = 0
    for i, chunk_text in enumerate(chunks):
        chunk = DocumentChunk(
            document_id=document.id,
            chunk_index=i,
            chunk_text=chunk_text,
        )
        db.add(chunk)
        db.commit() # Commit to get chunk ID
        db.refresh(chunk)
        
        # 4. Generate and store embeddings in vector DB
        store_embedding(chunk.id, document.id, i, chunk_text)
        embeddings_created += 1
    
    return {
        "document_id": document.id,
        "chunks_created": len(chunks),
        "embeddings_created": embeddings_created
    }
