from typing import List, Optional
from pydantic import BaseModel

class CommunityChallenge(BaseModel):
    id: str
    title: str
    tagline: str
    difficulty: str # "Beginner", "Intermediate", "Advanced"
    duration_days: int
    participant_count: int
    co2_potential_per_user_kg: float
    description: str
    daily_actions: List[str]
    badge_name: str

class CommunityPledge(BaseModel):
    id: str
    author_name: str
    city: str
    pledge_text: str
    category: str
    likes_count: int
    created_at: str

class SmogEducationalArticle(BaseModel):
    id: str
    title: str
    category: str
    read_time_minutes: int
    summary: str
    key_takeaways: List[str]
    scientific_basis: str

