from app.services.recommendation_engine import RecommendationEngine

def test_generate_routine_good_aqi():
    plan = RecommendationEngine.generate_routine(aqi=35, city="Emerald City")
    assert plan.aqi_level == 35
    assert plan.severity == "Good"
    assert len(plan.morning) > 0
    assert len(plan.afternoon) > 0
    assert len(plan.evening) > 0
    assert plan.total_potential_co2_saving_kg >= 0.0

def test_generate_routine_severe_aqi():
    plan = RecommendationEngine.generate_routine(aqi=320, city="Smog Metropolis")
    assert plan.severity == "Severe"
    # Should recommend mask and staying indoors
    titles = [item.title for item in plan.morning + plan.afternoon + plan.evening]
    assert any("Outdoor" in t or "Seal" in t or "Purification" in t or "Mask" in t for t in titles)

