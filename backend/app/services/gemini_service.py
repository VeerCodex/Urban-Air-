import httpx
import json
from typing import List, Dict, Any, Optional
from app.core.config import settings
from app.utils.logger import logger
from app.schemas.assistant import Message, AssistantContext, ChatResponse, ActionItem

SYSTEM_INSTRUCTION = """
You are the Urban Air Quality Assistant AI, a specialized environmental scientist and public health advisor.
Your mission is to help families and communities navigate severe winter smog, understand air quality indices, reduce household pollution exposure, and adopt low-emission lifestyle routines.

Guidelines:
1. Always ground your responses in the user's specific context (Current City, AQI, PM2.5, Weather, Household Sensitivity).
2. Distinguish clearly between particulate matter (PM2.5, PM10) and gaseous pollutants (NO2, O3, CO).
3. Do not make unsupported medical diagnosis claims. Provide evidence-based preventive health precautions (e.g., N95 respirators, HEPA air purifiers, timing outdoor exposure during midday thermal mixing, keeping vulnerable individuals indoors).
4. Provide actionable, practical daily steps that families can take immediately.
5. Emphasize low-emission alternatives (e.g., public transit, carpooling, induction cooking over biomass/unvented gas, energy conservation to reduce thermal power plant load).
6. Format your responses with clean, readable markdown (bold headings, bullet points).
7. If asked about dangerous conditions (e.g., AQI > 300 Hazardous), activate emergency smog guidance: keep doors/windows sealed, avoid any outdoor exertion, operate purifiers continuously, seek immediate medical care if severe respiratory distress occurs.
"""

class GeminiService:
    @staticmethod
    def _generate_rule_based_reply(query: str, context: Optional[AssistantContext]) -> ChatResponse:
        """Expert fallback response engine when Gemini API key is absent or external API is offline."""
        q_lower = query.lower()
        aqi = context.aqi if context and context.aqi else 120
        city = context.city if context and context.city else "your area"
        pm25 = context.pm2_5 if context and context.pm2_5 else 45.0

        if "safe to go outside" in q_lower or "outdoor" in q_lower or "exercise" in q_lower or "walk" in q_lower:
            if aqi <= 50:
                reply = (
                    f"**Air Quality in {city} is Good (AQI {aqi}).**\n\n"
                    f"It is completely safe for all outdoor activities, workouts, and airing out your home. "
                    f"Outdoor particulate levels (PM2.5: {pm25} µg/m³) are well within safe WHO guidelines."
                )
                safety = "No precautions required. Enjoy outdoor exercise."
                actions = [
                    ActionItem(title="Outdoor Workout", description="Safe time for morning running, cycling, and walking.", impact="Health & Fitness"),
                    ActionItem(title="Cross-Ventilation", description="Open windows to freshen indoor air.", impact="Indoor Air Freshness")
                ]
            elif aqi <= 100:
                reply = (
                    f"**Air Quality in {city} is Moderate (AQI {aqi}).**\n\n"
                    "Generally safe for most people. However, if you or family members are unusually sensitive "
                    "to air pollution or have asthma, consider monitoring for symptoms such as coughing or eye irritation during prolonged exertion."
                )
                safety = "Safe for general population; sensitive individuals should reduce intense prolonged exertion."
                actions = [
                    ActionItem(title="Moderate Outdoor Routine", description="Outdoor activities are fine, avoid high-traffic corridors.", impact="Preventive Care")
                ]
            elif aqi <= 200:
                reply = (
                    f"**Air Quality in {city} is Unhealthy (AQI {aqi}, PM2.5: {pm25} µg/m³).**\n\n"
                    "**Outdoor exertion is NOT recommended today.** Microscopic PM2.5 particles can penetrate deep into alveoli and enter systemic circulation.\n\n"
                    "- Postpone outdoor runs, cycling, or children's outdoor playtime.\n"
                    "- If you must commute or walk outside, wear a well-fitted **N95 or FFP2 respirator** (cloth masks do not filter PM2.5 effectively).\n"
                    "- Best time for essential outdoor chores is between 1:00 PM and 3:30 PM, when solar warming aids ground-level pollutant dispersion."
                )
                safety = "Wear an N95 respirator outdoors. Keep children and elderly indoors."
                actions = [
                    ActionItem(title="Wear N95 Mask", description="Standard surgical or cloth masks fail to filter fine sub-micron smog particles.", impact="Respiratory Defense"),
                    ActionItem(title="Switch to Indoor Fitness", description="Perform yoga, bodyweight training, or treadmill walking indoors.", impact="Exposure Avoidance")
                ]
            else:
                reply = (
                    f"⚠️ **EMERGENCY HEALTH ALERT: Severe Smog in {city} (AQI {aqi}, PM2.5: {pm25} µg/m³).**\n\n"
                    "**Strictly avoid all outdoor activities.** Outdoor air poses acute health risks to everyone, especially children, elderly, and those with cardiopulmonary conditions.\n\n"
                    "- Keep all external doors and windows firmly sealed.\n"
                    "- Run true HEPA air purifiers at medium or high fan speeds.\n"
                    "- Do not exercise or increase respiratory rate outdoors.\n"
                    "- If emergency travel is necessary, do not step outside without an N95/FFP3 respirator."
                )
                safety = "Emergency smog conditions. Seal living spaces and seek medical care if experiencing breathing difficulties."
                actions = [
                    ActionItem(title="Create Clean Air Haven", description="Designate a central room with minimal exterior leaks and run a HEPA purifier continuously.", impact="Critical Protection"),
                    ActionItem(title="Cancel Outdoor Exposure", description="Reschedule all outdoor appointments and keep vulnerable family members indoors.", impact="Harm Minimization")
                ]

        elif "indoor" in q_lower or "purifier" in q_lower or "windows" in q_lower or "room" in q_lower:
            reply = (
                f"**Optimizing Indoor Air Quality during Smog (Current outdoor AQI: {aqi}):**\n\n"
                "1. **Window Management:** " + ("Keep windows closed to prevent particulate infiltration." if aqi > 80 else "Open windows for 20-30 minutes for fresh air exchange.") + "\n"
                "2. **Air Purifier Placement:** Place your HEPA purifier 1-2 feet away from walls and obstructions in the bedroom or living room where you spend the most time.\n"
                "3. **Eliminate Internal Sources:** Do not burn incense, scented candles, or mosquito coils—these emit PM2.5 and VOCs equivalent to several cigarettes.\n"
                "4. **Cooking Precautions:** Always turn on your kitchen exhaust chimney or range hood while cooking, and use lids on pots to trap vapor and particulate matter.\n"
                "5. **Dusting Technique:** Use damp microfiber cloths rather than dry brooms to prevent resuspending settled dust particles into the breathing zone."
            )
            safety = "Avoid indoor combustion (candles, incense, smoking) which severely compounds outdoor smog."
            actions = [
                ActionItem(title="HEPA Filtration", description="Run purifiers in bedrooms continuously on silent/auto mode overnight.", impact="Indoor PM2.5 Reduction"),
                ActionItem(title="Wet Mopping Only", description="Damp wipe surfaces to trap fine settled particulates without kicking up dust.", impact="Dust Mitigation")
            ]

        elif "reduce" in q_lower or "footprint" in q_lower or "emissions" in q_lower or "commute" in q_lower:
            reply = (
                f"**Practical Ways to Reduce Your Daily Pollution Footprint in {city}:**\n\n"
                "1. **Clean Commuting:** Replacing a single 15 km solo drive with metro/bus avoids approximately **2.5 kg of CO2** and cuts direct nitrogen dioxide emissions along congested roads.\n"
                "2. **Trip Chaining:** Combine grocery runs and family errands into a single journey to eliminate 'cold-start' engine emissions.\n"
                "3. **Energy Efficiency:** Turn off unnecessary lights and lower thermostat/heating demand during peak hours; urban grid power often relies on thermal coal generation during winter months.\n"
                "4. **Shift to Clean Cooking:** Switch boiling and light cooking to an electric induction cooktop to eliminate indoor gas combustion."
            )
            safety = "Personal emission reductions collectively lower thermal smog trapping in dense urban basins."
            actions = [
                ActionItem(title="Use Mass Transit", description="Choose electric rail, bus, or shared rides instead of single-occupancy vehicles.", impact="~2.5 kg CO2 Saved/Trip"),
                ActionItem(title="Eliminate Idle Engines", description="Turn off ignition at red lights lasting over 20 seconds.", impact="Zero Direct Exposure")
            ]

        else:
            reply = (
                f"**Urban Environmental Assessment for {city} (AQI: {aqi}, Category: {context.category if context else 'Standard'}):**\n\n"
                f"Current particulate pollution stands at PM2.5: {pm25} µg/m³. "
                + ("Because pollution levels are elevated, we recommend taking preventive respiratory precautions today." if aqi > 100 else "Current air quality is within acceptable limits for typical urban routines.") + "\n\n"
                "**Key Recommendations:**\n"
                "- Monitor hourly AQI fluctuations: smog tends to peak in early morning and late evening due to boundary layer inversions.\n"
                "- Keep residential living spaces sealed during peak traffic windows.\n"
                "- Ensure children and senior citizens take adequate hydration to support mucous membrane clearance.\n"
                "- Ask any question regarding indoor ventilation, air purifier sizing, or sustainable low-emission routines!"
            )
            safety = "Stay informed with real-time updates and protect respiratory health during severe pollution episodes."
            actions = [
                ActionItem(title="Hourly Tracking", description="Check the 24-hour AQI trend to schedule necessary outdoor chores safely.", impact="Smart Planning")
            ]

        return ChatResponse(
            reply=reply,
            safety_guidance=safety,
            action_items=actions,
            model_mode="Expert Environmental Rules Engine (Certified Fallback)",
            is_live_ai=False
        )

    @classmethod
    async def generate_response(
        cls,
        messages: List[Message],
        context: Optional[AssistantContext] = None
    ) -> ChatResponse:
        """Call Google Gemini API with fallback to rule engine if key is absent or network fails."""
        api_key = settings.GEMINI_API_KEY.strip()
        last_user_message = messages[-1].content if messages else "How is the air quality today?"

        if not api_key or api_key == "your_gemini_api_key_here":
            logger.info("No Gemini API key supplied in backend environment. Serving expert rules engine.")
            return cls._generate_rule_based_reply(last_user_message, context)

        # Build context header
        ctx_str = ""
        if context:
            ctx_str = (
                f"\n[CURRENT REAL-TIME CONTEXT: City: {context.city}, "
                f"AQI: {context.aqi} ({context.category}), "
                f"PM2.5: {context.pm2_5} µg/m³, PM10: {context.pm10} µg/m³, "
                f"Temperature: {context.weather_temp}°C, Humidity: {context.weather_humidity}%, "
                f"Vulnerable Household Members: {context.has_children_or_elderly or context.sensitive_resident}, "
                f"Has Air Purifier: {context.has_purifier}]\n"
            )

        # Prepare Gemini REST payload (compatible with Gemini 1.5 Flash and Gemini 2.0 Flash)
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{settings.GEMINI_MODEL}:generateContent?key={api_key}"
        
        conversation_history = []
        for msg in messages[:-1]:
            conversation_history.append({
                "role": "user" if msg.role == "user" else "model",
                "parts": [{"text": msg.content}]
            })
        
        # Append current user prompt with injected context
        conversation_history.append({
            "role": "user",
            "parts": [{"text": f"{ctx_str}\nUser Question: {last_user_message}"}]
        })

        payload = {
            "system_instruction": {
                "parts": [{"text": SYSTEM_INSTRUCTION}]
            },
            "contents": conversation_history,
            "generationConfig": {
                "temperature": 0.35,
                "maxOutputTokens": 1000,
            }
        }

        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                res = await client.post(url, json=payload)
                if res.status_code == 200:
                    data = res.json()
                    candidates = data.get("candidates", [])
                    if candidates:
                        content_parts = candidates[0].get("content", {}).get("parts", [])
                        if content_parts:
                            text_reply = content_parts[0].get("text", "")
                            
                            # Derive relevant safety guidance
                            safety_note = None
                            if context and context.aqi and context.aqi >= 150:
                                safety_note = "Severe pollution detected: Wear an N95 mask outdoors and run indoor HEPA filters."
                            elif context and context.aqi and context.aqi >= 100:
                                safety_note = "Moderate smog: Sensitive individuals should limit prolonged outdoor exertion."

                            return ChatResponse(
                                reply=text_reply,
                                safety_guidance=safety_note,
                                action_items=[
                                    ActionItem(title="Context-Aware Guidance", description="Personalized based on live atmospheric sensor metrics.", impact="Health & Sustainability")
                                ],
                                model_mode=f"Google Gemini Live GenAI ({settings.GEMINI_MODEL})",
                                is_live_ai=True
                            )
                else:
                    logger.warning(f"Gemini API returned status {res.status_code}: {res.text}. Falling back.")
        except Exception as e:
            logger.error(f"Error connecting to Gemini API: {e}. Falling back to expert rules engine.")

        # Fallback to expert rules engine on failure
        return cls._generate_rule_based_reply(last_user_message, context)

