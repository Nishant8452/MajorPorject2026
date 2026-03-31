"""
Reset script: clears uploads, chroma_db, and database tables.
Keeps a single default user (id=1, Test User).

Run from the backend/ directory:
    python scripts/reset_system.py
"""
import os
import sys
import shutil

# Make sure imports resolve from backend root
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.database import SessionLocal, engine
from app.models import Base, User, Document, DocumentChunk, Progress

BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

def clear_directory(path: str):
    """Delete all contents inside a directory without removing the directory itself.
    This avoids triggering Uvicorn's --reload watcher when the folder is deleted."""
    abs_path = os.path.join(BACKEND_DIR, path)
    os.makedirs(abs_path, exist_ok=True)
    
    for item in os.listdir(abs_path):
        item_path = os.path.join(abs_path, item)
        if os.path.isfile(item_path) or os.path.islink(item_path):
            os.unlink(item_path)
        elif os.path.isdir(item_path):
            shutil.rmtree(item_path)
    
    print(f"  ✓ Cleared contents of: {abs_path}")


def reset_database(db):
    """Delete all records from transactional tables and reset the default user."""
    # Delete in dependency order (children before parents)
    db.query(Progress).delete()
    db.query(DocumentChunk).delete()
    db.query(Document).delete()
    db.query(User).delete()
    db.commit()
    print("  ✓ Cleared tables: progress, document_chunks, documents, users")

    # Insert single default user
    default_user = User(id=1, name="Test User", email="test@example.com")
    db.add(default_user)
    db.commit()
    db.refresh(default_user)
    print(f"  ✓ Default user created: id={default_user.id}, email={default_user.email}")


def run_reset():
    print("=== System Reset Started ===")

    print("\n[1] Clearing uploads/")
    clear_directory("uploads")

    print("\n[2] Clearing chroma_db/")
    clear_directory("chroma_db")

    print("\n[3] Resetting database tables")
    db = SessionLocal()
    try:
        reset_database(db)
    finally:
        db.close()

    print("\n=== System Reset Complete ===")


if __name__ == "__main__":
    run_reset()
