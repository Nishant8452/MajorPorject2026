import os
import uuid
from fastapi import UploadFile

UPLOAD_DIR = "uploads"


def save_pdf(file: UploadFile) -> str:
    """Save an uploaded PDF file to the uploads directory.

    Returns the file path where the PDF was saved.
    """
    os.makedirs(UPLOAD_DIR, exist_ok=True)

    # Generate a unique filename to avoid collisions
    unique_name = f"{uuid.uuid4().hex}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, unique_name)

    with open(file_path, "wb") as f:
        content = file.file.read()
        f.write(content)

    return file_path
