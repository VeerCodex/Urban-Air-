from fastapi import APIRouter
from app.services.impact_calculator import ImpactCalculator
from app.schemas.sustainability import ImpactSummaryResponse

router = APIRouter(prefix="/sustainability", tags=["Sustainability & Impact"])

@router.get("/summary", response_model=ImpactSummaryResponse)
async def get_sustainability_summary():
    """Retrieve environmental impact metrics, avoided emissions, and weekly trend."""
    return ImpactCalculator.get_summary()

