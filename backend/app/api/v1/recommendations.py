from fastapi import APIRouter, Query
from app.services.recommendation_engine import RecommendationEngine
from app.schemas.recommendations import DailyRoutinePlan

router = APIRouter(prefix="/recommendations", tags=["Smart Routine Planner"])

@router.get("/routine", response_model=DailyRoutinePlan)
async def get_daily_routine(
    aqi: int = Query(75, ge=0, le=500, description="Current AQI level"),
    city: str = Query("your area", description="User's city name")
):
    """Generate dynamic, smog-aware daily routine across morning, afternoon, and evening."""
    return RecommendationEngine.generate_routine(aqi=aqi, city=city)

