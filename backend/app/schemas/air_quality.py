from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class PollutantDetail(BaseModel):
    value: float
    unit: str
    status: str
    description: str

class CurrentPollutants(BaseModel):
    pm2_5: PollutantDetail
    pm10: PollutantDetail
    no2: Optional[PollutantDetail] = None
    o3: Optional[PollutantDetail] = None
    so2: Optional[PollutantDetail] = None
    co: Optional[PollutantDetail] = None

class WeatherCondition(BaseModel):
    temperature: float
    humidity: float
    wind_speed: float
    wind_direction: Optional[float] = None
    weather_description: str
    thermal_inversion_risk: str = "Low"

class HourlyForecastItem(BaseModel):
    time: str
    aqi: int
    pm2_5: float
    pm10: float
    category: str
    color: str

class DailyForecastItem(BaseModel):
    date: str
    avg_aqi: int
    max_aqi: int
    min_aqi: int
    predominant_pollutant: str
    severity: str
    outdoor_recommendation: str

class LocationInfo(BaseModel):
    name: str
    latitude: float
    longitude: float
    country: Optional[str] = None
    admin1: Optional[str] = None  # State / Region

class ComprehensiveAirQualityResponse(BaseModel):
    location: LocationInfo
    aqi: int
    category: str
    severity: str
    color: str
    bgColor: str
    health_advice: str
    sensitive_groups: str
    mask_recommended: bool
    pollutants: CurrentPollutants
    weather: WeatherCondition
    hourly_forecast: List[HourlyForecastItem]
    daily_forecast: List[DailyForecastItem]
    safe_hours_today: List[str]
    peak_smog_hours: List[str]
    is_live_data: bool = True
    data_source: str = "Open-Meteo Air Quality & Weather API"
    last_updated: str

