from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Progress, User
from ..schemas import ProgressRequest, ProgressResponse

router = APIRouter(
    prefix="/progress",
    tags=["Progress"]
)

@router.post("", response_model=ProgressResponse)
async def save_progress(request: ProgressRequest, db: Session = Depends(get_db)):
    """
    Save a student's quiz performance to the database.
    """
    print("Progress API HIT", flush=True)
    # Verify user exists before attributing progress to them
    user = db.query(User).filter(User.id == request.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail=f"User with ID {request.user_id} not found.")

    new_progress = Progress(
        user_id=request.user_id,
        module_topic=request.module_topic,
        score=request.score,
        total_questions=request.total_questions,
        time_taken=request.time_taken
    )
    
    db.add(new_progress)
    db.commit()
    db.refresh(new_progress)

    return ProgressResponse(message="Progress saved")
