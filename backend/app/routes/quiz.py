from fastapi import APIRouter, HTTPException
from ..schemas import QuizRequest, QuizResponse
from ..services.vector_service import search_similar_chunks
from ..services.llm_service import generate_quiz

router = APIRouter()

@router.post("/quiz", response_model=QuizResponse)
def get_quiz(request: QuizRequest):
    """
    Endpoint to generate a multiple-choice quiz based on a topic.
    """
    try:
        print("\n=========== NEW REQUEST ===========\n")
        print("=== QUIZ START ===")
        print("Topic:", request.topic)
        query = request.topic
        
        # 1. Use vector search to retrieve relevant chunks
        chunks = search_similar_chunks(query)
        print("Chunks found:", len(chunks))
        
        if not chunks:
            return {"questions": []}
            
        # 2. Extract string context and call generate_quiz from llm_service
        context = " ".join(chunks[:5])
        
        prompt = f"""
        Based on the following content:
        {context}

        Generate concise 5 multiple-choice questions for: {request.topic}
        """
        
        questions = generate_quiz(request.topic, chunks[:5])
        
        if not questions:
            return {"questions": []}
            
        # 3. Return the quiz
        return {"questions": questions}
    except Exception as e:
        print("ERROR:", e)
        return {"questions": []}
