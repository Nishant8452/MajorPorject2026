from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..database import get_db
from ..models import Progress, User
from ..schemas import AnalyticsResponse

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)

@router.get("/{user_id}", response_model=AnalyticsResponse)
async def get_user_analytics(user_id: int, db: Session = Depends(get_db)):
    """
    Retrieve learning analytics aggregated from a user's progress records.
    """
    # 1. Verify User
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # 2. Get all progress rows for the user
    records = db.query(Progress).filter(Progress.user_id == user_id).all()
    
    total_quizzes = len(records)
    
    if total_quizzes == 0:
        return AnalyticsResponse(
            user_id=user_id,
            total_quizzes=0,
            average_score=0.0,
            modules_completed=0,
            total_time_spent=0
        )

    # 3. Calculate metrics
    total_score = sum(r.score for r in records)
    total_questions = sum(r.total_questions for r in records)
    
    # Calculate average as a percentage
    average_score = 0.0
    if total_questions > 0:
        average_score = (total_score / total_questions) * 100
        average_score = round(average_score, 2)
        
    total_time_spent = sum(r.time_taken for r in records)
    
    # Modules completed is distinct module_topics
    modules_completed = len(set(r.module_topic for r in records))

    return AnalyticsResponse(
        user_id=user_id,
        total_quizzes=total_quizzes,
        average_score=average_score,
        modules_completed=modules_completed,
        total_time_spent=total_time_spent
    )
