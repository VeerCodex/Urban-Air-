from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class Message(BaseModel):
    role: str  # "user" | "assistant" | "system"
    content: str
    timestamp: Optional[str] = None

class AssistantContext(BaseModel):
    city: Optional[str] = "Current Location"
    aqi: Optional[int] = 75
    category: Optional[str] = "Moderate"
    pm2_5: Optional[float] = 23.5
    pm10: Optional[float] = 45.0
    weather_temp: Optional[float] = 18.0
    weather_humidity: Optional[float] = 65.0
    sensitive_resident: Optional[bool] = False
    has_children_or_elderly: Optional[bool] = False
    has_purifier: Optional[bool] = False

class ChatRequest(BaseModel):
    messages: List[Message]
    context: Optional[AssistantContext] = None

class ActionItem(BaseModel):
    title: str
    description: str
    impact: str  # e.g., "Health protection", "Low emission", "Indoor safety"

class ChatResponse(BaseModel):
    reply: str
    safety_guidance: Optional[str] = None
    action_items: Optional[List[ActionItem]] = None
    model_mode: str = "Gemini Pro / Live GenAI" # Or "Expert Rules Engine (Fallback)"
    is_live_ai: bool = True

