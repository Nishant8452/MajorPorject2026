from fastapi import APIRouter
from ..schemas import SearchRequest, SearchResponse
from ..services.vector_service import search_similar_chunks

router = APIRouter()

@router.post("/search", response_model=SearchResponse)
def search(request: SearchRequest):
    """Search for similar document chunks based on query text."""
    matches = search_similar_chunks(request.query)
    return {"matches": matches}
