import os
import shutil
from app.database import SessionLocal
from app.models import Document, DocumentChunk, User

UPLOAD_DIR = "uploads"
CHROMA_DIR = "chroma_db"

def reset_system():
    print("\n===== RESET START =====")

    db = SessionLocal()

    try:
        # 1. Delete DB data
        print("Deleting document chunks...")
        db.query(DocumentChunk).delete()

        print("Deleting documents...")
        db.query(Document).delete()

        print("Deleting users...")
        db.query(User).delete()

        db.commit()

        # 2. Recreate default user
        print("Creating default user...")
        user = User(name="Test User", email="test@example.com")
        db.add(user)
        db.commit()

        # 3. Delete uploaded files
        if os.path.exists(UPLOAD_DIR):
            print("Deleting uploads folder...")
            shutil.rmtree(UPLOAD_DIR)
            os.makedirs(UPLOAD_DIR)

        # 4. Reset Chroma DB
        if os.path.exists(CHROMA_DIR):
            print("Deleting vector DB...")
            shutil.rmtree(CHROMA_DIR)

        print("===== RESET COMPLETE =====\n")

    except Exception as e:
        print("❌ RESET ERROR:", str(e))
        db.rollback()

    finally:
        db.close()

if __name__ == "__main__":
    reset_system()
