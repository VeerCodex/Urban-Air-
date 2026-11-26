from typing import Dict, Any, Tuple

# Breakpoint table for US AQI calculation based on PM2.5 (µg/m³)
# (C_low, C_high, I_low, I_high)
PM25_BREAKPOINTS = [
    (0.0, 12.0, 0, 50),
    (12.1, 35.4, 51, 100),
    (35.5, 55.4, 101, 150),
    (55.5, 150.4, 151, 200),
    (150.5, 250.4, 201, 300),
    (250.5, 500.4, 301, 500)
]

# Breakpoints for PM10 (µg/m³)
PM10_BREAKPOINTS = [
    (0, 54, 0, 50),
    (55, 154, 51, 100),
    (155, 254, 101, 150),
    (255, 354, 151, 200),
    (355, 424, 201, 300),
    (425, 604, 301, 500)
]

def calculate_sub_index(conc: float, breakpoints: list) -> int:
    """Calculate EPA standard sub-index for a given concentration."""
    for c_low, c_high, i_low, i_high in breakpoints:
        if c_low <= conc <= c_high:
            aqi = ((i_high - i_low) / (c_high - c_low)) * (conc - c_low) + i_low
            return round(aqi)
    if conc > breakpoints[-1][1]:
        return 500
    return 0

def get_aqi_category(aqi: int) -> Dict[str, Any]:
    """Return category name, color codes, description, and health guidance for AQI."""
    if aqi <= 50:
        return {
            "level": "Good",
            "code": "good",
            "color": "#1E7E34",
            "bgColor": "#F2F7F4",
            "severity": "Low",
            "description": "Air quality is considered satisfactory, and air pollution poses little or no risk.",
            "health_advice": "Ideal conditions for outdoor exercise, walks, and open ventilation.",
            "sensitive_groups": "No special precautions needed.",
            "mask_recommended": False
        }
    elif aqi <= 100:
        return {
            "level": "Moderate",
            "code": "moderate",
            "color": "#B58900",
            "bgColor": "#FFFDF5",
            "severity": "Moderate",
            "description": "Air quality is acceptable; however, very sensitive individuals may experience minor symptoms.",
            "health_advice": "Generally safe for outdoor activities. Highly sensitive individuals should observe symptoms.",
            "sensitive_groups": "People unusually sensitive to ozone or particulate matter should consider reducing prolonged outdoor exertion.",
            "mask_recommended": False
        }
    elif aqi <= 150:
        return {
            "level": "Unhealthy for Sensitive Groups",
            "code": "sensitive",
            "color": "#C86800",
            "bgColor": "#FFF9F2",
            "severity": "Moderate-High",
            "description": "Members of sensitive groups may experience health effects. The general public is less likely to be affected.",
            "health_advice": "Reduce prolonged or heavy outdoor exertion. Keep windows closed during rush hour.",
            "sensitive_groups": "Children, elderly, and individuals with respiratory/cardiac conditions should limit outdoor time.",
            "mask_recommended": False
        }
    elif aqi <= 200:
        return {
            "level": "Unhealthy",
            "code": "unhealthy",
            "color": "#C92A2A",
            "bgColor": "#FFF5F5",
            "severity": "High",
            "description": "Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.",
            "health_advice": "Avoid prolonged outdoor exertion. Wear an N95/KN95 respirator if stepping outside.",
            "sensitive_groups": "Children, elderly, and people with heart/lung disease must avoid outdoor exertion.",
            "mask_recommended": True
        }
    elif aqi <= 300:
        return {
            "level": "Very Unhealthy",
            "code": "veryUnhealthy",
            "color": "#6A1B9A",
            "bgColor": "#FAF5FF",
            "severity": "Severe",
            "description": "Health alert: The risk of health effects is increased for everyone. Smog conditions are intense.",
            "health_advice": "Remain indoors with doors and windows sealed. Run HEPA air purifiers at medium or high speed.",
            "sensitive_groups": "Sensitive groups must remain strictly indoors in clean-air rooms.",
            "mask_recommended": True
        }
    else:
        return {
            "level": "Hazardous",
            "code": "hazardous",
            "color": "#4A154B",
            "bgColor": "#F5F0F5",
            "severity": "Emergency",
            "description": "Health warning of emergency conditions: The entire population is likely to be affected.",
            "health_advice": "Emergency conditions. Cease outdoor activities. Keep indoor air sealed and continuously purified.",
            "sensitive_groups": "Severe risk to vulnerable family members. Keep emergency medications accessible.",
            "mask_recommended": True
        }

def compute_overall_aqi(pm25: float = 0.0, pm10: float = 0.0, us_aqi: int = None) -> Tuple[int, Dict[str, Any]]:
    """Determine final AQI and corresponding metadata."""
    if us_aqi is not None and us_aqi > 0:
        calculated_aqi = us_aqi
    else:
        aqi_pm25 = calculate_sub_index(pm25, PM25_BREAKPOINTS) if pm25 else 0
        aqi_pm10 = calculate_sub_index(pm10, PM10_BREAKPOINTS) if pm10 else 0
        calculated_aqi = max(aqi_pm25, aqi_pm10, 10)
        
    category_info = get_aqi_category(calculated_aqi)
    return calculated_aqi, category_info

