from fastapi import APIRouter
from typing import List
from app.schemas.community import CommunityChallenge, CommunityPledge, SmogEducationalArticle

router = APIRouter(prefix="/community", tags=["Community"])

@router.get("/challenges", response_model=List[CommunityChallenge])
async def get_challenges():
    """Retrieve community-wide environmental action challenges."""
    return [
        CommunityChallenge(
            id="c-1",
            title="7-Day Clean Commute Challenge",
            tagline="Ditch single-occupancy petrol drives for one solid week",
            difficulty="Intermediate",
            duration_days=7,
            participant_count=1420,
            co2_potential_per_user_kg=16.8,
            description="Replace your daily motorized commute with metro, cycling, carpooling, or walking. Every avoided kilometer spares our lungs from direct toxic nitrogen dioxide.",
            daily_actions=[
                "Day 1: Map your nearest metro or express bus line",
                "Day 2: Combine all errands into a single chained trip",
                "Day 3: Bike or walk for any journey under 3 km",
                "Day 4: Coordinate a neighborhood carpool with colleagues",
                "Day 5: Request one work-from-home day if permissible",
                "Day 6: Log your avoided vehicle kilometers in the app",
                "Day 7: Share your clean commute story with your neighborhood"
            ],
            badge_name="Urban Transit Champion"
        ),
        CommunityChallenge(
            id="c-2",
            title="Zero Indoor Smoke Sanctuary",
            tagline="Eliminate all internal combustion sources in your living space",
            difficulty="Beginner",
            duration_days=5,
            participant_count=2380,
            co2_potential_per_user_kg=4.2,
            description="Protect vulnerable family members by stopping indoor incense burning, scented paraffin candles, and open-flame mosquito coils during high-smog episodes.",
            daily_actions=[
                "Day 1: Replace paraffin candles with rechargeable LED lights",
                "Day 2: Switch to electric diffusers or essential oils instead of incense",
                "Day 3: Inspect kitchen exhaust chimney filter mesh and degrease",
                "Day 4: Test window weatherstripping for draft leaks",
                "Day 5: Damp-wipe all living room surfaces with a microfiber cloth"
            ],
            badge_name="Clean Air Guardian"
        ),
        CommunityChallenge(
            id="c-3",
            title="Neighborhood Thermal Smog Watch",
            tagline="Report and prevent open garbage and biomass burning",
            difficulty="Advanced",
            duration_days=14,
            participant_count=890,
            co2_potential_per_user_kg=28.5,
            description="Open leaf, waste, and plastic burning is a primary trigger for severe toxic ground-level smog in winter basins. Mobilize your community for safe civic composting.",
            daily_actions=[
                "Day 1: Educate your apartment society on leaf composting",
                "Day 2: Identify local civic grievance reporting hotlines",
                "Day 3: Encourage municipal waste segregation at source",
                "Day 4: Distribute electric warming blankets to security guards to prevent open bonfires"
            ],
            badge_name="Civic Air Sentinel"
        )
    ]

@router.get("/pledges", response_model=List[CommunityPledge])
async def get_pledges():
    """Retrieve community member pledges and sustainable habit sharing."""
    return [
        CommunityPledge(
            id="p-1",
            author_name="Aarav M.",
            city="New Delhi",
            pledge_text="Committed to taking the yellow-line metro 4 days a week this winter instead of driving my diesel car.",
            category="Transit",
            likes_count=64,
            created_at="2 hours ago"
        ),
        CommunityPledge(
            id="p-2",
            author_name="Sophia K.",
            city="London",
            pledge_text="Replaced gas burner boiling with an induction kettle and sealed all sash window drafts with silicone strips.",
            category="Home Energy",
            likes_count=42,
            created_at="5 hours ago"
        ),
        CommunityPledge(
            id="p-3",
            author_name="Takeshi Y.",
            city="Tokyo",
            pledge_text="Organized our residential building's HEPA filter cleaning drive and planted air-purifying snake plants in common lobbies.",
            category="Community Action",
            likes_count=89,
            created_at="1 day ago"
        )
    ]

@router.get("/articles", response_model=List[SmogEducationalArticle])
async def get_educational_articles():
    """Retrieve evidence-based educational articles explaining atmospheric smog dynamics."""
    return [
        SmogEducationalArticle(
            id="art-1",
            title="The Science of Winter Thermal Inversions",
            category="Atmospheric Physics",
            read_time_minutes=4,
            summary="Why does air pollution skyrocket during calm, cold winter nights even when emission rates remain steady?",
            key_takeaways=[
                "Normally, warm air near the ground rises, naturally carrying pollutants upward into the upper atmosphere.",
                "In winter, the ground cools rapidly overnight, creating a blanket of cold dense air trapped beneath a layer of warmer air.",
                "This thermal cap acts like an invisible lid over the city, trapping PM2.5, NO2, and smoke right at human breathing height.",
                "Pollution only clears once midday sunshine heats the surface or strong synoptic winds break the inversion lid."
            ],
            scientific_basis="Atmospheric boundary layer meteorology and nocturnal radiation inversion models (NOAA & WMO)."
        ),
        SmogEducationalArticle(
            id="art-2",
            title="Understanding PM2.5 vs. PM10: What Enters Your Bloodstream?",
            category="Health & Physiology",
            read_time_minutes=5,
            summary="A deep dive into particle sizing, aerodynamic diameters, and why microscopic PM2.5 is far more dangerous than ordinary visible dust.",
            key_takeaways=[
                "PM10 (diameter < 10 microns) is trapped by nasal hairs and mucus, causing throat and nasal irritation.",
                "PM2.5 (diameter < 2.5 microns, 30x smaller than a human hair) bypasses all upper respiratory filters.",
                "PM2.5 reaches terminal pulmonary alveoli, crosses the alveolar-capillary membrane, and enters the bloodstream.",
                "Inside the bloodstream, PM2.5 causes oxidative stress, arterial plaque instability, and systemic cardiovascular inflammation."
            ],
            scientific_basis="World Health Organization (WHO) Global Air Quality Guidelines (2021 update)."
        )
    ]

