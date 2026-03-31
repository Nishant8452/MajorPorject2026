import os
import requests
from typing import Dict, Optional

YOUTUBE_API_KEY = os.getenv("YOUTUBE_API_KEY")

def get_youtube_video(topic: str) -> Optional[Dict[str, str]]:
    """
    Fetch a relevant YouTube tutorial video for a given topic.
    """
    if not YOUTUBE_API_KEY:
        print("WARNING: YOUTUBE_API_KEY not found in environment variables.")
        return None

    search_url = "https://www.googleapis.com/youtube/v3/search"
    query = f"{topic} tutorial algorithm"
    
    params = {
        "part": "snippet",
        "maxResults": 1,
        "q": query,
        "type": "video",
        "key": YOUTUBE_API_KEY
    }
    
    try:
        response = requests.get(search_url, params=params)
        response.raise_for_status()
        data = response.json()
        
        if data.get("items"):
            video_item = data["items"][0]
            return {
                "videoId": video_item["id"]["videoId"],
                "title": video_item["snippet"]["title"],
                "channel": video_item["snippet"]["channelTitle"]
            }
        return None
    except Exception as e:
        print(f"Error fetching YouTube video: {e}")
        return None
