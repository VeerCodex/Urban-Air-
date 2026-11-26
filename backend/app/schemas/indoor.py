from typing import List, Optional
from pydantic import BaseModel

class HomeProfileRequest(BaseModel):
    home_type: str = "Apartment" # "Apartment", "Independent House", "Studio", "Villa"
    square_meters: int = 85
    floor_level: int = 3
    has_hepa_purifier: bool = False
    purifier_count: int = 0
    cooking_fuel: str = "Piped Gas" # "Induction / Electric", "LPG Cylinder", "Piped Gas", "Solid Fuel"
    has_exhaust_chimney: bool = True
    has_sensitive_residents: bool = False # Children, asthmatics, elderly
    has_pets: bool = False
    dust_prone_area: bool = True
    current_outdoor_aqi: int = 120

class RoomAdvice(BaseModel):
    room_name: str
    risk_level: str
    primary_pollutant_source: str
    key_recommendation: str
    checklist: List[str]

class IndoorAssessmentResponse(BaseModel):
    can_open_windows: bool
    recommended_ventilation_window: str
    ventilation_duration_minutes: int
    overall_indoor_risk: str
    purifier_status: str
    recommended_cadr_m3h: int
    purifier_sizing_explanation: str
    cooking_guidance: str
    dust_management: str
    rooms: List[RoomAdvice]
    daily_action_checklist: List[str]

