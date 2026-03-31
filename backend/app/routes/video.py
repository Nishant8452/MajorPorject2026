from fastapi import APIRouter, HTTPException
from ..schemas import VideoRequest, VideoResponse
from ..services.youtube_service import get_youtube_video

router = APIRouter()

@router.post("/video", response_model=VideoResponse)
def fetch_video(request: VideoRequest):
    """
    Endpoint to fetch a relevant YouTube video for a given topic.
    """
    try:
        video_data = get_youtube_video(request.topic)
        
        if not video_data:
            raise HTTPException(status_code=404, detail="No relevant video found or API key missing.")
            
        return video_data
    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
