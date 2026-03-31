from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Progress, User
from ..schemas import PredictionResponse
from collections import defaultdict

router = APIRouter(
    prefix="/predict",
    tags=["Predict"]
)

@router.get("/{user_id}", response_model=PredictionResponse)
async def get_user_prediction(user_id: int, db: Session = Depends(get_db)):
    """
    Predict student performance and pinpoint weak learning modules.
    """
    # 1. Verify User
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # 2. Get all progress rows
    records = db.query(Progress).filter(Progress.user_id == user_id).all()
    
    if not records:
        return PredictionResponse(
            predicted_score=0.0,
            weak_topics=[],
            recommended_module=None
        )

    # 3. Calculate accuracies per topic to construct the prediction
    # Storing totals to compute aggregate averages per topic
    topic_scores = defaultdict(int)
    topic_questions = defaultdict(int)
    
    total_score_all = 0
    total_questions_all = 0
    
    for r in records:
        topic_scores[r.module_topic] += r.score
        topic_questions[r.module_topic] += r.total_questions
        
        total_score_all += r.score
        total_questions_all += r.total_questions

    # Overall predicted score based on historical accuracy
    predicted_score = (total_score_all / total_questions_all) * 100 if total_questions_all > 0 else 0.0

    # 4. Filter weak topics (< 60% accuracy)
    weak_topics = []
    lowest_topic = None
    lowest_accuracy = 1.0  # max 1.0 (100%)
    
    for topic, score in topic_scores.items():
        questions = topic_questions[topic]
        if questions == 0:
            continue
            
        topic_accuracy = score / questions
        
        # Determine if it's a weak topic
        if topic_accuracy < 0.6:
            weak_topics.append(topic)
            
            # Determine if it's the absolute lowest
            if topic_accuracy < lowest_accuracy:
                lowest_accuracy = topic_accuracy
                lowest_topic = topic

    return PredictionResponse(
        predicted_score=round(predicted_score, 2),
        weak_topics=weak_topics,
        recommended_module=lowest_topic
    )
