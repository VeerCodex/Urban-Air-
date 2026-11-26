from typing import List, Optional
from pydantic import BaseModel

class RoutineItem(BaseModel):
    id: str
    time_of_day: str  # "Morning", "Afternoon", "Evening"
    category: str     # "Commute", "Exercise", "Indoor Air", "Energy Saving", "Nutrition & Health"
    title: str
    action: str
    reason: str
    expected_benefit: str
    co2_impact_kg: float = 0.0
    practical_steps: List[str]
    is_completed: bool = False

class DailyRoutinePlan(BaseModel):
    date: str
    overall_advisory: str
    aqi_level: int
    severity: str
    morning: List[RoutineItem]
    afternoon: List[RoutineItem]
    evening: List[RoutineItem]
    total_potential_co2_saving_kg: float

