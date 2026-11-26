from fastapi import APIRouter, Query, HTTPException
from typing import List, Dict, Any
from app.services.open_meteo_service import OpenMeteoService
from app.schemas.air_quality import ComprehensiveAirQualityResponse

router = APIRouter(prefix="/air-quality", tags=["Air Quality"])

@router.get("/current", response_model=ComprehensiveAirQualityResponse)
async def get_current_air_quality(
    latitude: float = Query(..., description="Latitude coordinate"),
    longitude: float = Query(..., description="Longitude coordinate"),
    city: str = Query("Detected Location", description="Display name of city"),
    country: str = Query("", description="Country name"),
    admin1: str = Query("", description="State or province name")
):
    """Fetch real-time comprehensive air quality metrics and forecast."""
    try:
        data = await OpenMeteoService.get_air_quality(
            latitude=latitude,
            longitude=longitude,
            city_name=city,
            country=country,
            admin1=admin1
        )
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch air quality data: {str(e)}")

@router.get("/search-locations", response_model=List[Dict[str, Any]])
async def search_locations(
    q: str = Query(..., min_length=2, description="City or location name to search")
):
    """Search global cities and coordinates via geocoding."""
    try:
        results = await OpenMeteoService.search_cities(q)
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Location search failed: {str(e)}")

