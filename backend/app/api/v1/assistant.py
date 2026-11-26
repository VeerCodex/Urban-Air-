from fastapi import APIRouter, HTTPException
from typing import List
from app.services.gemini_service import GeminiService
from app.schemas.assistant import ChatRequest, ChatResponse

router = APIRouter(prefix="/assistant", tags=["AI Assistant"])

@router.post("/chat", response_model=ChatResponse)
async def chat_with_assistant(request: ChatRequest):
    """Context-aware AI conversation powered by Google Gemini with graceful fallback."""
    try:
        response = await GeminiService.generate_response(
            messages=request.messages,
            context=request.context
        )
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Assistant failed to generate response: {str(e)}")

@router.get("/suggested-questions", response_model=List[str])
async def get_suggested_questions():
    """Retrieve curated prompt suggestions relevant to severe smog and air pollution."""
    return [
        "Is it safe to go outside and exercise today?",
        "What precautions should my family take during severe smog?",
        "How can I improve indoor air quality without expensive equipment?",
        "What should I do if AQI rises to the Hazardous (300+) level?",
        "How can I reduce my daily vehicular and household pollution footprint?",
        "What are practical alternatives to driving in winter smog?",
        "How do I protect newborn children and elderly relatives from PM2.5?"
    ]

