from fastapi import APIRouter
from app.schemas.indoor import HomeProfileRequest, IndoorAssessmentResponse, RoomAdvice

router = APIRouter(prefix="/indoor", tags=["Indoor Air Quality"])

@router.post("/assessment", response_model=IndoorAssessmentResponse)
async def assess_indoor_air(profile: HomeProfileRequest):
    """Analyze residential characteristics and generate tailored indoor air quality protocol."""
    # CADR (Clean Air Delivery Rate) formula: CADR (m³/h) = Room Volume (m³) * Desired Air Changes per Hour (ACH)
    # Typical ceiling height = 2.6m. Recommended ACH for smog protection = 4.0 to 5.0
    room_vol = profile.square_meters * 2.6
    recommended_cadr = int(room_vol * 4.5)
    
    can_open = profile.current_outdoor_aqi < 100
    vent_window = "1:00 PM – 3:30 PM (Midday convective mixing)" if can_open else "Keep windows sealed today (Outdoor AQI is elevated)"
    vent_duration = 20 if can_open else 0

    rooms = [
        RoomAdvice(
            room_name="Living Room",
            risk_level="Moderate" if profile.current_outdoor_aqi > 100 else "Low",
            primary_pollutant_source="Frequent external door openings, window drafts, settled dust",
            key_recommendation="Position HEPA air purifier away from walls and corner dead-zones.",
            checklist=[
                "Install weatherstripping on entrance door sweeps",
                "Damp wipe coffee tables and entertainment consoles",
                "Avoid burning scented candles or incense sticks"
            ]
        ),
        RoomAdvice(
            room_name="Kitchen",
            risk_level="High" if profile.cooking_fuel in ["LPG Cylinder", "Piped Gas", "Solid Fuel"] else "Low",
            primary_pollutant_source=f"Combustion fumes from {profile.cooking_fuel}, cooking oils, ultrafine oil aerosols",
            key_recommendation="Always switch on the exhaust chimney 2 minutes before igniting burners.",
            checklist=[
                "Cook with pan lids closed to trap greasy aerosol droplets",
                "Ensure kitchen door is closed to isolate fumes from bedrooms",
                "Consider switching boiling/frying tasks to an electric induction plate"
            ]
        ),
        RoomAdvice(
            room_name="Master & Children's Bedrooms",
            risk_level="Critical" if (profile.has_sensitive_residents and profile.current_outdoor_aqi > 150) else "Moderate",
            primary_pollutant_source="Mattress dust mites, nocturnal CO2 buildup, micro-particle infiltration",
            key_recommendation="Designate bedrooms as strict Clean Air Sanctuaries.",
            checklist=[
                "Operate bedroom air purifier at medium speed 1 hour prior to sleep",
                "Wash bed linens in warm water (>55°C) weekly to neutralize dust allergens",
                "Keep bedroom doors closed to contain filtered air volume"
            ]
        )
    ]

    action_checklist = [
        "Seal micro-crevices around window frames with silicone weather tape",
        "Use wet mop rather than dry sweeping to prevent particle resuspension",
        "Inspect and vacuum the mesh pre-filter of your air purifier weekly",
        "Run kitchen exhaust fan during all cooking and for 10 minutes post-cooking",
        "Avoid synthetic aerosol air fresheners and mosquito repellent coils"
    ]

    return IndoorAssessmentResponse(
        can_open_windows=can_open,
        recommended_ventilation_window=vent_window,
        ventilation_duration_minutes=vent_duration,
        overall_indoor_risk="Elevated Smog Infiltration Risk" if profile.current_outdoor_aqi > 150 else "Controlled",
        purifier_status="Adequately Filtered" if (profile.has_hepa_purifier and profile.purifier_count > 0) else "Air Purifier Needed for Smog Defense",
        recommended_cadr_m3h=recommended_cadr,
        purifier_sizing_explanation=f"For your {profile.square_meters} m² residence, an effective CADR of ~{recommended_cadr} m³/h ensures 4.5 complete air exchanges every hour.",
        cooking_guidance="Gas combustion creates high local spikes of NO2 and ultrafine particles. Run exhaust hood continuously." if "Gas" in profile.cooking_fuel else "Electric induction cooking produces zero combustion byproducts.",
        dust_management="Use microfiber damp cloths and HEPA-filtered vacuuming to trap PM2.5 without kicking particles into the breathing zone.",
        rooms=rooms,
        daily_action_checklist=action_checklist
    )

