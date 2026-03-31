from fastapi import APIRouter
import subprocess
import sys
import os

router = APIRouter(
    prefix="/dev",
    tags=["Dev"]
)

@router.post("/reset")
async def reset_system():
    """
    Development-only endpoint.
    Runs the reset script to clear test data and reset the database to a clean state.
    """
    script_path = os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", "..", "scripts", "reset_system.py")
    )

    result = subprocess.run(
        [sys.executable, script_path],
        capture_output=True,
        text=True
    )

    if result.returncode != 0:
        return {
            "message": "Reset failed",
            "error": result.stderr.strip()
        }

    return {"message": "System reset successful"}
