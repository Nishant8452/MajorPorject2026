from fastapi import APIRouter, HTTPException, Depends
from typing import List

from ..schemas import ModulesRequest, ModulesResponse, ModuleTopic
from ..services.vector_service import get_document_chunks
from ..services.llm_service import generate_full_modules
from ..services.youtube_service import get_youtube_video

router = APIRouter(
    prefix="/modules",
    tags=["Modules"]
)

@router.post("", response_model=ModulesResponse)
async def generate_modules(request: ModulesRequest):
    """
    Generate learning modules for an uploaded document by:
    1. Looking up document chunks from ChromaDB
    2. Extracting main learning topics via Gemini
    3. Collecting a video, revision notes, and quiz for each topic
    """
    try:
        print("\n=========== NEW REQUEST ===========\n")
        print("=== MODULES START ===")
        print("Document ID:", request.document_id)

        # 1. Retrieve all chunks for the document
        chunks = get_document_chunks(request.document_id)
        if not chunks:
            return ModulesResponse(modules=[])
            
        print("Chunks retrieved:", len(chunks))

        # 2. Extract topics leveraging Gemini
        context = "\n".join([c for c in chunks])
        
        print("=== SINGLE CALL START ===")
        print("Context length:", len(context))
        
        response_data = generate_full_modules(context)
        raw_modules = response_data.get("modules", [])

        # 3. For each topic, build a sub-module
        modules_list = []
        
        for raw_mod in raw_modules:
            topic_title = raw_mod.get("title", "Fallback Topic")
            # The schema ModuleTopic expects notes to be a string
            notes_str = raw_mod.get("notes", "")
            
            # The schema expects quiz to be a list of QuizQuestion schema
            raw_quiz = raw_mod.get("quiz", [])
            
            # Get video
            video_info = get_youtube_video(topic_title)
            
            # Build topic object
            module_topic = ModuleTopic(
                title=topic_title,
                video=video_info,
                notes=notes_str,
                quiz=raw_quiz
            )
            
            modules_list.append(module_topic)

        return ModulesResponse(modules=modules_list)
    except Exception as e:
        print("MODULE ERROR:", str(e))
        return ModulesResponse(modules=[])
