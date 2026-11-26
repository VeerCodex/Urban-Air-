from datetime import datetime
from typing import List, Dict, Any
from app.schemas.recommendations import DailyRoutinePlan, RoutineItem

class RecommendationEngine:
    @staticmethod
    def generate_routine(aqi: int, city: str = "your area") -> DailyRoutinePlan:
        """Generate a personalized, smog-aware daily routine based on current AQI."""
        today_str = datetime.now().strftime("%A, %B %d, %Y")
        morning_items: List[RoutineItem] = []
        afternoon_items: List[RoutineItem] = []
        evening_items: List[RoutineItem] = []

        if aqi <= 50:
            # Good Air Quality Routine
            overall = f"Excellent atmospheric conditions in {city}. Take full advantage of clean outdoor air for cardiovascular exercise and household natural ventilation."
            
            morning_items.append(RoutineItem(
                id="m-1",
                time_of_day="Morning",
                category="Exercise",
                title="Outdoor Cardio / Brisk Walk",
                action="Enjoy a 30-45 minute run or brisk walk in the park.",
                reason="PM2.5 concentrations are minimal, making deep lung ventilation healthy and refreshing.",
                expected_benefit="Elevated oxygenation, mental clarity, and cardiovascular stimulus.",
                co2_impact_kg=0.0,
                practical_steps=["No mask needed", "Hydrate normally", "Best before direct sun"]
            ))
            morning_items.append(RoutineItem(
                id="m-2",
                time_of_day="Morning",
                category="Commute",
                title="Active Commute (Bicycle or Walking)",
                action="Walk or cycle for trips under 5 kilometers.",
                reason="Zero-emission transit preserves clean urban air quality for your neighborhood.",
                expected_benefit="Burns calories and saves vehicle operating expenses.",
                co2_impact_kg=1.8,
                practical_steps=["Check tire pressure", "Plan safe pedestrian or bike lane route"]
            ))
            morning_items.append(RoutineItem(
                id="m-3",
                time_of_day="Morning",
                category="Indoor Air",
                title="Deep Natural Ventilation",
                action="Open opposing windows for 45 minutes to purge indoor CO2 and cooking vapors.",
                reason="Outdoor ambient air is cleaner than stagnant indoor air.",
                expected_benefit="Refreshes indoor oxygen levels and reduces airborne moisture.",
                co2_impact_kg=0.4,
                practical_steps=["Open windows in bedrooms and kitchen simultaneously"]
            ))

            afternoon_items.append(RoutineItem(
                id="a-1",
                time_of_day="Afternoon",
                category="Energy Saving",
                title="Daylight Utilization",
                action="Keep artificial lights switched off and utilize solar daylighting.",
                reason="Reduces residential electricity draw from local power grids.",
                expected_benefit="Lowers monthly utility costs and reduces peak power grid demand.",
                co2_impact_kg=0.6,
                practical_steps=["Draw back curtains and work near natural light sources"]
            ))

            evening_items.append(RoutineItem(
                id="e-1",
                time_of_day="Evening",
                category="Energy Saving",
                title="Smart Appliance Scheduling",
                action="Run heavy wash cycles during off-peak evening hours.",
                reason="Spreads urban electricity grid load, avoiding peaker diesel/coal plant dispatch.",
                expected_benefit="Cuts indirect grid emission factor.",
                co2_impact_kg=0.9,
                practical_steps=["Run full laundry loads", "Use cold water wash setting"]
            ))

        elif aqi <= 100:
            # Moderate Air Quality Routine
            overall = f"Moderate air quality in {city}. Generally acceptable, but sensitive family members should be mindful during peak morning traffic hours."
            
            morning_items.append(RoutineItem(
                id="m-1",
                time_of_day="Morning",
                category="Exercise",
                title="Low-Intensity Outdoor Exercise",
                action="Opt for steady jogging or brisk walking away from major arterial highways.",
                reason="Vehicle exhaust creates local NO2 and fine dust spikes along congested roadways.",
                expected_benefit="Cardiovascular exercise without acute exhaust inhalation.",
                co2_impact_kg=0.0,
                practical_steps=["Choose interior greenways or tree-lined residential streets"]
            ))
            morning_items.append(RoutineItem(
                id="m-2",
                time_of_day="Morning",
                category="Commute",
                title="Mass Transit or Metro Commuting",
                action="Take metro, bus, or organize a 3-person carpool.",
                reason="Substantially reduces vehicular emissions per passenger-kilometer.",
                expected_benefit="Avoids traffic fatigue and prevents ~2.2 kg CO2 per 15km trip.",
                co2_impact_kg=2.2,
                practical_steps=["Board metro during non-crush minutes if flexible"]
            ))

            afternoon_items.append(RoutineItem(
                id="a-1",
                time_of_day="Afternoon",
                category="Indoor Air",
                title="Midday Window Airing",
                action="Aerate living spaces between 1:00 PM and 3:00 PM for 20 minutes.",
                reason="Solar convection thins surface-level particulate concentrations midday.",
                expected_benefit="Prevents indoor VOC accumulation without introducing morning smog.",
                co2_impact_kg=0.2,
                practical_steps=["Check AQI dashboard before opening windows"]
            ))

            evening_items.append(RoutineItem(
                id="e-1",
                time_of_day="Evening",
                category="Nutrition & Health",
                title="Hydration & Antioxidant Support",
                action="Drink warm herbal infusions and stay well-hydrated.",
                reason="Proper systemic hydration maintains respiratory mucous membrane ciliary clearance.",
                expected_benefit="Assists bronchial cilia in expelling inhaled particulate matter.",
                co2_impact_kg=0.0,
                practical_steps=["Warm ginger tea or lemon water before bedtime"]
            ))

        elif aqi <= 200:
            # Unhealthy Air Quality Routine
            overall = f"⚠️ Unhealthy air alert for {city} (AQI {aqi}). Ground-level particulate matter is significantly elevated. Implement respiratory defense routines."

            morning_items.append(RoutineItem(
                id="m-1",
                time_of_day="Morning",
                category="Indoor Air",
                title="Indoor Morning Yoga / Workout",
                action="Shift your morning workout entirely indoors. Avoid outdoor jogging.",
                reason="Heavy aerobic breathing outdoors draws up to 10x more PM2.5 deep into alveolar sacs.",
                expected_benefit="Maintains physical fitness without acute respiratory lung damage.",
                co2_impact_kg=0.0,
                practical_steps=["Exercise in a closed room with HEPA purifier running"]
            ))
            morning_items.append(RoutineItem(
                id="m-2",
                time_of_day="Morning",
                category="Commute",
                title="Sealed Commute with N95 Respirator",
                action="Wear a certified N95/FFP2 mask when walking outside and keep car ventilation on 'Recirculate'.",
                reason="Surgical and cloth masks allow 70%+ of fine PM2.5 to bypass edges.",
                expected_benefit="Filters >95% of fine particulate matter, protecting vascular lining.",
                co2_impact_kg=2.5,
                practical_steps=["Pinch nasal metal clip firmly", "Select bus/metro over open two-wheeler"]
            ))

            afternoon_items.append(RoutineItem(
                id="a-1",
                time_of_day="Afternoon",
                category="Indoor Air",
                title="Selective Controlled Airing",
                action="Keep windows strictly sealed during peak smog. Run purifiers at steady speed.",
                reason="Thermal inversion traps emissions near the ground; indoor sealing stops infiltration.",
                expected_benefit="Cuts indoor PM2.5 by 60-80% compared to ambient outdoor air.",
                co2_impact_kg=0.3,
                practical_steps=["Check rubber door sweeps and window frame weatherstripping"]
            ))
            afternoon_items.append(RoutineItem(
                id="a-2",
                time_of_day="Afternoon",
                category="Energy Saving",
                title="Eco-Cooking: Lid & Electric Induction",
                action="Use covered cooking pans and induction boiling instead of gas flames.",
                reason="Unvented gas stoves emit NO2, carbon monoxide, and ultrafine particles.",
                expected_benefit="Eliminates primary indoor source of combustion gases.",
                co2_impact_kg=0.8,
                practical_steps=["Always run exhaust hood on medium/high while cooking"]
            ))

            evening_items.append(RoutineItem(
                id="e-1",
                time_of_day="Evening",
                category="Indoor Air",
                title="Nighttime Clean-Air Sanctuary",
                action="Move your air purifier to the bedroom 45 minutes before sleep.",
                reason="We spend 7-8 hours sleeping where prolonged PM2.5 exposure causes nocturnal heart strain.",
                expected_benefit="Restorative sleep without airway irritation or morning coughing.",
                co2_impact_kg=0.0,
                practical_steps=["Close bedroom door", "Set purifier to whisper/night mode"]
            ))

        else:
            # Severe / Hazardous Air Quality Routine
            overall = f"🚨 CRITICAL SMOG EMERGENCY in {city} (AQI {aqi}). Atmospheric dispersion is halted by severe winter thermal inversion. Prioritize absolute exposure prevention."

            morning_items.append(RoutineItem(
                id="m-1",
                time_of_day="Morning",
                category="Health Defense",
                title="Zero Outdoor Exertion Protocol",
                action="Cancel all outdoor activities, morning walks, and outdoor school sports.",
                reason="Air pollution at this tier causes acute systemic inflammation and bronchial spasms.",
                expected_benefit="Prevents emergency asthma attacks and cardiovascular stress.",
                co2_impact_kg=0.0,
                practical_steps=["Keep vulnerable children and seniors strictly indoors"]
            ))
            morning_items.append(RoutineItem(
                id="m-2",
                time_of_day="Morning",
                category="Commute",
                title="Work from Home or Sealed Transit",
                action="Request remote work if feasible. If transit is unavoidable, wear N95/N99 respirator.",
                reason="Eliminates personal commute exposure while reducing urban vehicular smog contribution.",
                expected_benefit="Prevents ~3.5 kg CO2 emission and avoids inhaling toxic road fumes.",
                co2_impact_kg=3.5,
                practical_steps=["Ensure airtight seal around nose and chin", "Never use loose scarves"]
            ))

            afternoon_items.append(RoutineItem(
                id="a-1",
                time_of_day="Afternoon",
                category="Indoor Air",
                title="Total Window & Door Seal",
                action="Do not open any windows today. Place damp towels at bottom door gaps.",
                reason="Smog infiltration rapidly equals ambient outdoor hazardous levels within 90 minutes.",
                expected_benefit="Maintains an indoor particle barrier.",
                co2_impact_kg=0.4,
                practical_steps=["Seal exhaust vents when not actively cooking"]
            ))
            afternoon_items.append(RoutineItem(
                id="a-2",
                time_of_day="Afternoon",
                category="Indoor Air",
                title="Continuous HEPA Filtration",
                action="Operate true HEPA air purifiers continuously on auto/turbo setting.",
                reason="Hazardous PM2.5 infiltrates through micro-crevices and requires rapid air changes (ACH > 4).",
                expected_benefit="Removes over 99% of particulate matter down to 0.3 microns.",
                co2_impact_kg=0.0,
                practical_steps=["Inspect pre-filters and clean surface dust with vacuum"]
            ))

            evening_items.append(RoutineItem(
                id="e-1",
                time_of_day="Evening",
                category="Health Defense",
                title="Saline Nasal Irrigation & Eye Wash",
                action="Rinse nasal passages with sterile saline and wash eyes with clean cool water.",
                reason="Clears trapped toxic particulates and irritants from upper mucosal membranes.",
                expected_benefit="Reduces sinus inflammation, congestion, and burning sensation.",
                co2_impact_kg=0.0,
                practical_steps=["Use distilled or boiled-cooled water with isotonic saline"]
            ))

        total_co2 = sum(i.co2_impact_kg for i in morning_items + afternoon_items + evening_items)

        return DailyRoutinePlan(
            date=today_str,
            overall_advisory=overall,
            aqi_level=aqi,
            severity="Severe" if aqi > 200 else ("Unhealthy" if aqi > 150 else ("Moderate" if aqi > 50 else "Good")),
            morning=morning_items,
            afternoon=afternoon_items,
            evening=evening_items,
            total_potential_co2_saving_kg=round(total_co2, 2)
        )

