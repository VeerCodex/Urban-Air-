import pytest
from app.services.gemini_service import GeminiService
from app.schemas.assistant import Message, AssistantContext

@pytest.mark.asyncio
async def test_fallback_assistant_outdoor_advice():
    messages = [Message(role="user", content="Is it safe to go outside for exercise?")]
    context = AssistantContext(city="Test City", aqi=180, pm2_5=65.0)
    
    response = await GeminiService.generate_response(messages=messages, context=context)
    assert response.reply is not None
    assert "Unhealthy" in response.reply or "safe" in response.reply.lower()
    assert response.safety_guidance is not None
    assert len(response.action_items) > 0

@pytest.mark.asyncio
async def test_fallback_assistant_indoor_advice():
    messages = [Message(role="user", content="How do I improve indoor air quality and manage air purifiers?")]
    context = AssistantContext(city="Test City", aqi=120, pm2_5=40.0)
    
    response = await GeminiService.generate_response(messages=messages, context=context)
    assert "HEPA" in response.reply or "purifier" in response.reply.lower()
    assert response.safety_guidance is not None

