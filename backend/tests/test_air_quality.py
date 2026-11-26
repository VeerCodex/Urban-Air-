import pytest
from app.utils.aqi_calculator import calculate_sub_index, get_aqi_category, compute_overall_aqi, PM25_BREAKPOINTS

def test_pm25_breakpoint_calculation():
    # 0 ug/m3 -> 0 AQI
    assert calculate_sub_index(0.0, PM25_BREAKPOINTS) == 0
    # 12.0 ug/m3 -> 50 AQI (Good boundary)
    assert calculate_sub_index(12.0, PM25_BREAKPOINTS) == 50
    # 35.4 ug/m3 -> 100 AQI (Moderate boundary)
    assert calculate_sub_index(35.4, PM25_BREAKPOINTS) == 100
    # 55.4 ug/m3 -> 150 AQI (Sensitive boundary)
    assert calculate_sub_index(55.4, PM25_BREAKPOINTS) == 150

def test_aqi_categories():
    cat_good = get_aqi_category(35)
    assert cat_good["level"] == "Good"
    assert cat_good["mask_recommended"] is False

    cat_unhealthy = get_aqi_category(165)
    assert cat_unhealthy["level"] == "Unhealthy"
    assert cat_unhealthy["mask_recommended"] is True

    cat_hazardous = get_aqi_category(340)
    assert cat_hazardous["level"] == "Hazardous"
    assert cat_hazardous["severity"] == "Emergency"

def test_compute_overall_aqi():
    aqi, info = compute_overall_aqi(pm25=45.0, pm10=80.0)
    assert aqi > 50
    assert "description" in info

