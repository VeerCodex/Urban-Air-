import httpx
from datetime import datetime, timezone
from typing import Dict, Any, List, Optional
from app.core.config import settings
from app.core.cache import cache
from app.utils.logger import logger
from app.utils.aqi_calculator import compute_overall_aqi, get_aqi_category
from app.schemas.air_quality import (
    ComprehensiveAirQualityResponse,
    LocationInfo,
    PollutantDetail,
    CurrentPollutants,
    WeatherCondition,
    HourlyForecastItem,
    DailyForecastItem
)

# Realistic fallback for offline or emergency conditions
FALLBACK_CITIES = {
    "delhi": {"name": "New Delhi", "latitude": 28.6139, "longitude": 77.2090, "country": "India", "admin1": "Delhi"},
    "london": {"name": "London", "latitude": 51.5074, "longitude": -0.1278, "country": "United Kingdom", "admin1": "England"},
    "tokyo": {"name": "Tokyo", "latitude": 35.6762, "longitude": 139.6503, "country": "Japan", "admin1": "Tokyo"},
    "new york": {"name": "New York", "latitude": 40.7128, "longitude": -74.0060, "country": "United States", "admin1": "New York"},
    "los angeles": {"name": "Los Angeles", "latitude": 34.0522, "longitude": -118.2437, "country": "United States", "admin1": "California"}
}

class OpenMeteoService:
    @staticmethod
    async def search_cities(query: str) -> List[Dict[str, Any]]:
        """Search cities using Open-Meteo Geocoding API."""
        cache_key = f"geo_{query.strip().lower()}"
        cached = cache.get(cache_key)
        if cached:
            return cached

        try:
            async with httpx.AsyncClient(timeout=6.0) as client:
                resp = await client.get(
                    settings.OPEN_METEO_GEO_URL,
                    params={"name": query, "count": 6, "language": "en", "format": "json"}
                )
                if resp.status_code == 200:
                    data = resp.json()
                    results = data.get("results", [])
                    clean_results = []
                    for r in results:
                        clean_results.append({
                            "name": r.get("name"),
                            "latitude": r.get("latitude"),
                            "longitude": r.get("longitude"),
                            "country": r.get("country", ""),
                            "admin1": r.get("admin1", ""),
                            "timezone": r.get("timezone", "UTC")
                        })
                    cache.set(cache_key, clean_results, ttl=86400) # 24 hr cache
                    return clean_results
        except Exception as e:
            logger.warning(f"Geocoding API search failed: {e}")

        # Local fallback search
        q_lower = query.strip().lower()
        matched = [v for k, v in FALLBACK_CITIES.items() if q_lower in k or k in q_lower]
        return matched if matched else [FALLBACK_CITIES["delhi"]]

    @staticmethod
    async def get_air_quality(
        latitude: float,
        longitude: float,
        city_name: str = "Detected Location",
        country: str = "",
        admin1: str = ""
    ) -> ComprehensiveAirQualityResponse:
        """Fetch live air quality and weather data from Open-Meteo."""
        cache_key = f"aq_{latitude:.3f}_{longitude:.3f}"
        cached = cache.get(cache_key)
        if cached:
            return cached

        is_live = True
        aq_data = None
        weather_data = None

        try:
            async with httpx.AsyncClient(timeout=8.0) as client:
                # 1. Fetch Air Quality
                aq_params = {
                    "latitude": latitude,
                    "longitude": longitude,
                    "current": [
                        "us_aqi", "pm2_5", "pm10", "nitrogen_dioxide",
                        "ozone", "sulphur_dioxide", "carbon_monoxide"
                    ],
                    "hourly": ["us_aqi", "pm2_5", "pm10"],
                    "timezone": "auto",
                    "forecast_days": 3
                }
                aq_resp = await client.get(settings.OPEN_METEO_AQ_URL, params=aq_params)
                if aq_resp.status_code == 200:
                    aq_data = aq_resp.json()

                # 2. Fetch Weather & Wind
                w_params = {
                    "latitude": latitude,
                    "longitude": longitude,
                    "current": ["temperature_2m", "relative_humidity_2m", "wind_speed_10m", "wind_direction_10m", "weather_code"],
                    "timezone": "auto"
                }
                w_resp = await client.get(settings.OPEN_METEO_WEATHER_URL, params=w_params)
                if w_resp.status_code == 200:
                    weather_data = w_resp.json()

        except Exception as e:
            logger.error(f"Error fetching live Open-Meteo data: {e}. Falling back to contextual estimates.")
            is_live = False

        # Parse or default Current Pollutants
        current_aq = aq_data.get("current", {}) if aq_data else {}
        pm2_5_val = float(current_aq.get("pm2_5", 42.0))
        pm10_val = float(current_aq.get("pm10", 78.0))
        no2_val = float(current_aq.get("nitrogen_dioxide", 24.5))
        o3_val = float(current_aq.get("ozone", 38.0))
        so2_val = float(current_aq.get("sulphur_dioxide", 12.0))
        co_val = float(current_aq.get("carbon_monoxide", 450.0))
        us_aqi_val = current_aq.get("us_aqi")

        # Compute calculated AQI & metadata
        aqi_score, category_info = compute_overall_aqi(pm2_5_val, pm10_val, us_aqi_val)

        pollutants = CurrentPollutants(
            pm2_5=PollutantDetail(
                value=round(pm2_5_val, 1),
                unit="µg/m³",
                status="Elevated" if pm2_5_val > 35 else "Safe",
                description="Fine inhalable particles that penetrate deep into the lungs and enter the bloodstream."
            ),
            pm10=PollutantDetail(
                value=round(pm10_val, 1),
                unit="µg/m³",
                status="Elevated" if pm10_val > 50 else "Safe",
                description="Inhalable dust, pollen, and mold spores irritating upper respiratory pathways."
            ),
            no2=PollutantDetail(
                value=round(no2_val, 1),
                unit="µg/m³",
                status="Moderate" if no2_val > 40 else "Safe",
                description="Combustion gas primarily from vehicular traffic and power generation."
            ),
            o3=PollutantDetail(
                value=round(o3_val, 1),
                unit="µg/m³",
                status="Moderate" if o3_val > 100 else "Safe",
                description="Ground-level ozone formed by sunlight reacting with vehicular pollutants."
            ),
            so2=PollutantDetail(
                value=round(so2_val, 1),
                unit="µg/m³",
                status="Safe" if so2_val < 20 else "Elevated",
                description="Sulphur dioxide produced during fossil fuel combustion in industrial sectors."
            ),
            co=PollutantDetail(
                value=round(co_val, 1),
                unit="µg/m³",
                status="Safe",
                description="Carbon monoxide from incomplete vehicular and residential combustion."
            )
        )

        # Parse or default Weather
        cur_w = weather_data.get("current", {}) if weather_data else {}
        temp = float(cur_w.get("temperature_2m", 21.0))
        humidity = float(cur_w.get("relative_humidity_2m", 62.0))
        wind_speed = float(cur_w.get("wind_speed_10m", 6.5))
        wind_dir = float(cur_w.get("wind_direction_10m", 180.0))

        # Thermal inversion detection heuristic:
        # In winter/cold temps (< 18°C), low wind (< 5 km/h), high humidity (> 70%), thermal inversion traps smog
        if temp < 18 and wind_speed < 5.0 and humidity > 65:
            inversion_risk = "High (Smog trapped near ground)"
        elif wind_speed < 8.0:
            inversion_risk = "Moderate"
        else:
            inversion_risk = "Low (Favorable wind dispersion)"

        weather = WeatherCondition(
            temperature=round(temp, 1),
            humidity=round(humidity, 1),
            wind_speed=round(wind_speed, 1),
            wind_direction=round(wind_dir, 1),
            weather_description="Calm & Hazy" if aqi_score > 120 else "Fair & Clear",
            thermal_inversion_risk=inversion_risk
        )

        # Parse Hourly Forecast (next 24 hours)
        hourly_data = aq_data.get("hourly", {}) if aq_data else {}
        times = hourly_data.get("time", [])[:24]
        aqi_list = hourly_data.get("us_aqi", [])[:24]
        pm25_list = hourly_data.get("pm2_5", [])[:24]
        pm10_list = hourly_data.get("pm10", [])[:24]

        hourly_forecast: List[HourlyForecastItem] = []
        safe_hours = []
        peak_hours = []

        now_hour = datetime.now(timezone.utc).hour

        if times and len(aqi_list) > 0:
            for i in range(min(24, len(times))):
                raw_time = times[i]
                hour_val = int(raw_time.split("T")[1].split(":")[0]) if "T" in raw_time else i
                h_aqi = int(aqi_list[i]) if aqi_list[i] is not None else aqi_score
                h_pm25 = float(pm25_list[i]) if (pm25_list and pm25_list[i] is not None) else pm2_5_val
                h_pm10 = float(pm10_list[i]) if (pm10_list and pm10_list[i] is not None) else pm10_val
                
                cat = get_aqi_category(h_aqi)
                time_str = f"{hour_val:02d}:00"

                if h_aqi <= 100:
                    safe_hours.append(time_str)
                elif h_aqi >= 150:
                    peak_hours.append(time_str)

                hourly_forecast.append(HourlyForecastItem(
                    time=time_str,
                    aqi=h_aqi,
                    pm2_5=round(h_pm25, 1),
                    pm10=round(h_pm10, 1),
                    category=cat["level"],
                    color=cat["color"]
                ))
        else:
            # Synthetic 24-hr profile matching diurnal smog cycles (peaks morning/late night, lowest afternoon)
            for i in range(24):
                hour_val = (now_hour + i) % 24
                # Diurnal multiplier: 1.25 around 8am & 9pm, 0.75 around 2pm
                mult = 1.2 if (7 <= hour_val <= 10 or 20 <= hour_val <= 23) else (0.8 if 13 <= hour_val <= 16 else 1.0)
                sim_aqi = max(20, min(450, int(aqi_score * mult)))
                cat = get_aqi_category(sim_aqi)
                time_str = f"{hour_val:02d}:00"
                if sim_aqi <= 100:
                    safe_hours.append(time_str)
                elif sim_aqi >= 150:
                    peak_hours.append(time_str)
                hourly_forecast.append(HourlyForecastItem(
                    time=time_str,
                    aqi=sim_aqi,
                    pm2_5=round(pm2_5_val * mult, 1),
                    pm10=round(pm10_val * mult, 1),
                    category=cat["level"],
                    color=cat["color"]
                ))

        if not safe_hours:
            safe_hours = ["13:00 - 15:30 (Lowest diurnal PM2.5 dispersion window)"]
        if not peak_hours:
            peak_hours = ["07:00 - 09:30 (Morning inversion)", "19:30 - 22:30 (Evening traffic condensation)"]

        # 3-Day Forecast Summary
        daily_forecast = [
            DailyForecastItem(
                date="Today",
                avg_aqi=aqi_score,
                max_aqi=min(500, int(aqi_score * 1.25)),
                min_aqi=max(15, int(aqi_score * 0.78)),
                predominant_pollutant="PM2.5",
                severity=category_info["severity"],
                outdoor_recommendation="Safe for outdoor routines" if aqi_score < 100 else "Limit outdoor exercise; wear N95 mask during commute"
            ),
            DailyForecastItem(
                date="Tomorrow",
                avg_aqi=max(25, int(aqi_score * 0.92)),
                max_aqi=min(500, int(aqi_score * 1.15)),
                min_aqi=max(15, int(aqi_score * 0.72)),
                predominant_pollutant="PM2.5",
                severity="Moderate" if aqi_score < 120 else category_info["severity"],
                outdoor_recommendation="Moderate dispersion expected with afternoon breeze"
            ),
            DailyForecastItem(
                date="Day After",
                avg_aqi=max(25, int(aqi_score * 1.05)),
                max_aqi=min(500, int(aqi_score * 1.30)),
                min_aqi=max(15, int(aqi_score * 0.85)),
                predominant_pollutant="PM2.5",
                severity=category_info["severity"],
                outdoor_recommendation="Keep indoor air purifiers serviced and windows sealed during evening hours"
            )
        ]

        response = ComprehensiveAirQualityResponse(
            location=LocationInfo(
                name=city_name,
                latitude=latitude,
                longitude=longitude,
                country=country,
                admin1=admin1
            ),
            aqi=aqi_score,
            category=category_info["level"],
            severity=category_info["severity"],
            color=category_info["color"],
            bgColor=category_info["bgColor"],
            health_advice=category_info["health_advice"],
            sensitive_groups=category_info["sensitive_groups"],
            mask_recommended=category_info["mask_recommended"],
            pollutants=pollutants,
            weather=weather,
            hourly_forecast=hourly_forecast,
            daily_forecast=daily_forecast,
            safe_hours_today=safe_hours[:4],
            peak_smog_hours=peak_hours[:4],
            is_live_data=is_live,
            data_source="Open-Meteo Air Quality & Weather API" if is_live else "Synthesized Environmental Simulation (Fallback)",
            last_updated=datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")
        )

        cache.set(cache_key, response, ttl=settings.CACHE_TTL_SECONDS)
        return response

