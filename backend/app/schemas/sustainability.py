from typing import List, Dict, Any
from pydantic import BaseModel

class ActivityLogEntry(BaseModel):
    activity_type: str # "transit", "energy", "diet", "habit"
    title: str
    co2_saved_kg: float
    unit_description: str
    timestamp: str

class ImpactSummaryResponse(BaseModel):
    total_co2_saved_kg: float
    tree_equivalent: float
    fuel_saved_liters: float
    clean_air_hours_protected: float
    weekly_breakdown: List[Dict[str, Any]]
    category_savings: Dict[str, float]
    recent_activities: List[ActivityLogEntry]
    calculation_methodology: Dict[str, str]

