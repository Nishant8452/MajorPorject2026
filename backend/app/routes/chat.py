from fastapi import APIRouter, HTTPException
from ..schemas import ChatRequest, ChatResponse
from ..services.vector_service import search_similar_chunks
from ..services.llm_service import generate_answer

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    """
    Chat endpoint that retrieves relevant context and generates an answer using Gemini.
    """
    try:
        print("\n=========== NEW REQUEST ===========\n")
        print("=== CHAT START ===")
        print("Question:", request.question)
        query = request.question
        
        # 1. Call vector search to retrieve chunks
        chunks = search_similar_chunks(query)
        print("Chunks found:", len(chunks))
        
        if not chunks:
            return {"answer": "I don't have enough context"}
            
        # 2. Extract string context and pass to generate_answer()
        context = " ".join(chunks[:5])
        
        prompt = f"""
        Based on the following content:
        {context}

        Generate an answer for: {request.question}
        """
        
        answer = generate_answer(request.question, chunks[:5])
        
        # 3. Return Gemini response
        return {"answer": answer}
    except Exception as e:
        print("ERROR:", e)
        return {"answer": "Sorry, try again"}
