# Urban Air Quality Assistant
### PromptWars – Challenge 6 | Hack2Skill Submission

![Platform Status](https://img.shields.io/badge/Status-Production%20Ready-emerald)
![Backend](https://img.shields.io/badge/Backend-FastAPI%20%7C%20Python%203.13-blue)
![Frontend](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%20%7C%20TypeScript-teal)
![GenAI](https://img.shields.io/badge/GenAI-Google%20Gemini-orange)
![Styling](https://img.shields.io/badge/Design-Deep%20Forest%20Green%20%7C%20Times%20New%20Roman-1b4332)
![Repository Size](https://img.shields.io/badge/Repo%20Size-%3C1MB%20(Compliant%20%3C10MB)-green)

> An intelligent, AI-powered environmental technology platform designed to help urban families and communities navigate severe winter smog, understand complex air quality indexes, optimize indoor air filtration, and adopt low-emission lifestyle routines.

---

## 1. Executive Summary & Problem Alignment

During winter months across major metropolitan basins, meteorological **thermal radiation inversions** create an impenetrable thermal lid over cities. Ground emissions (vehicular exhaust, industrial pollutants, biomass burning) become concentrated at human breathing height. Inhalable fine particulate matter (**PM2.5** and **PM10**) and toxic combustion gases (**NO2**, **SO2**, **CO**) surge into "Unhealthy" and "Hazardous" tiers (AQI > 200–400+).

### Core Challenges Addressed:
1. **Exposure Blindness:** Families lack actionable guidance on when it is safe to step outside, when natural ventilation harms indoor air, or which mask actually filters sub-micron smog.
2. **Generic Chatbot Limitations:** Standard chatbots lack real-time local atmospheric telemetry, hallucinate air quality metrics, or dispense generic advice without considering household vulnerability.
3. **Indoor Pollution Multiplication:** Indoor cooking, unvented gas, incense, and dry sweeping often double indoor PM2.5 levels during outdoor smog episodes.
4. **Lack of Measurable Impact:** Citizens feel disempowered without knowing how personal transit or energy choices measurably avert greenhouse gas emissions.

**Urban Air Quality Assistant** solves this through a modular, verified engineering architecture combining **Open-Meteo real-time atmospheric APIs**, **Google Gemini contextual GenAI**, an **EPA-aligned expert rules engine**, and an interactive **SaaS-grade interface**.

---

## 2. Technology Stack

### Frontend
- **Framework:** React 18 with Vite
- **Language:** TypeScript 5.6 (Strict Type Checking)
- **Styling:** Tailwind CSS (Custom Deep Forest Green `#0E2E1D` & Dark Navy `#0B1728` Palette)
- **Typography:** Times New Roman (Consistent serif typography as required by project design specification)
- **Data Visualization:** Recharts (Diurnal 24-Hour Area Charts & Weekly Impact Bar Charts)
- **Icons:** Lucide React
- **Animations:** Framer Motion

### Backend
- **Framework:** Python FastAPI (High-performance Async REST API)
- **Runtime:** Python 3.13
- **Validation:** Pydantic v2 & Pydantic-Settings
- **HTTP Client:** HTTPX (Async external API communication)
- **AI Gateway:** Google GenAI / Gemini 1.5 Flash REST Integration with Automatic Fallback
- **Caching:** In-memory Thread-Safe TTL Cache (900s expiration for weather/AQI telemetry)
- **Testing:** Pytest & Pytest-Asyncio

---

## 3. Architecture & Data Flow

```
+-------------------------------------------------------------------------+
|                              CLIENT BROWSER                             |
|    React 18 + TypeScript + Tailwind CSS + Lucide Icons + Recharts       |
|                                                                         |
|  [ Dashboard ]  [ Air Quality ]  [ AI Assistant ]  [ Routines ]         |
|  [ Indoor Air ] [ Sustainability ] [ Community ]    [ About ]           |
+------------------------------------+------------------------------------+
                                     | HTTP / JSON Requests
                                     v
+-------------------------------------------------------------------------+
|                           FASTAPI BACKEND                               |
|               (Zero Client-Side Secret Exposure)                        |
|                                                                         |
|  +--------------------+  +--------------------+  +-------------------+  |
|  | /air-quality/      |  | /assistant/chat    |  | /indoor/          |  |
|  | Current & Forecast |  | Gemini Integration |  | CADR Sizing       |  |
|  +--------------------+  +--------------------+  +-------------------+  |
|  +--------------------+  +--------------------+  +-------------------+  |
|  | /recommendations/  |  | /sustainability/   |  | /community/       |  |
|  | Smog Routines      |  | EPA Carbon Ledger  |  | Challenges & Feeds|  |
|  +--------------------+  +--------------------+  +-------------------+  |
+-------------------+-----------------+-------------------+---------------+
                    |                 |                   |
                    v                 v                   v
     +--------------------+  +-----------------+  +-------------------+
     | Open-Meteo Weather |  | Google Gemini   |  | EPA / WHO Health  |
     |  & Air Quality API |  | GenAI API       |  | Standard Engine   |
     | (Real PM2.5, NO2,  |  | (Context-Aware  |  | (Verified Rules   |
     |  US AQI, Inversion)|  |  Smog Guidance) |  |  Fallback System) |
     +--------------------+  +-----------------+  +-------------------+
```

---

## 4. Key Functional Modules

### 4.1. Real-Time Environmental Dashboard
- **Live US AQI Gauge:** Radial SVG gauge with EPA 40 CFR breakpoint standards (Good, Moderate, Sensitive, Unhealthy, Very Unhealthy, Hazardous).
- **Comprehensive Pollutant Grid:** Real-time PM2.5, PM10, NO2, O3, SO2, and CO with units, safety indicators, and WHO 2021 threshold explanations.
- **Meteorological Factors:** Surface temperature, relative humidity, wind speed, wind azimuth, and **Thermal Inversion Risk Indicator**.
- **Diurnal Pollution Trend:** 24-hour hourly trend chart highlighting optimal outdoor dispersion windows vs peak smog accumulation hours.
- **Dynamic Smog Alert Banner:** Automatically alerts users if AQI exceeds 120 with 1-click access to the AI Assistant.

### 4.2. Location-Based Intelligence
- **Browser Geolocation:** 1-click GPS detection of latitude and longitude coordinates.
- **Global City Geocoding:** Live debounced search across global cities via Open-Meteo Geocoding.
- **Instant City Switching:** Fast presets for major cities (New Delhi, London, Tokyo, New York, Los Angeles, Paris, Beijing, Mumbai).
- **Telemetry Integrity:** Visual indicators clearly demarcate verified live atmospheric station telemetry from fallback simulations.

### 4.3. Contextual GenAI Assistant
- **Gemini 1.5 Flash Powered:** Ingests the user's active city, live AQI, PM2.5, temperature, humidity, household vulnerability, and purifier status directly into the system instruction prompt.
- **Certified Fallback Engine:** If the Gemini API key is not supplied or external network boundaries fail, an expert environmental rules engine seamlessly answers queries without crashing.
- **Evidence-Based Public Health:** Provides N95 respirator advice, HEPA air changes per hour (ACH), and midday thermal ventilation advice.
- **Suggested Prompt Chips & Action Items:** Structured response cards with title, description, and impact metrics.

### 4.4. Smart Daily Routine Planner
- **Time-of-Day Categorization:** Morning, Afternoon, and Evening smog-defense protocols.
- **Actionable Steps:** Every item contains recommended action, rationale, expected benefit, CO2 reduction estimate, and a practical implementation checklist.
- **Interactive Checkboxes:** Users check off routines with persistent state saved to LocalStorage.

### 4.5. Indoor Air Quality Module & CADR Calculator
- **Ventilation Window Guidance:** Determines whether opening windows is safe based on real-time outdoor AQI.
- **CADR Purifier Sizing Calculator:** Formula: $\text{CADR } (m^3/h) = \text{Floor Area } (m^2) \times \text{Height } (2.6m) \times 4.5 \text{ ACH}$.
- **Room-by-Room Strategy:** Specific guidance for Living Room, Kitchen, and Bedrooms.
- **Cooking & Combustion Mitigation:** Compares electric induction cooking vs piped natural gas/LPG fumes.

### 4.6. Sustainability & Impact Tracker
- **Avoided Emissions Modeling:** Calculates avoided CO2 using standard EPA / UK BEIS transport factors (e.g., solo petrol car = 0.192 kg CO2/km vs electric rail = 0.038 kg CO2/km).
- **Interactive Trip Logger:** Allows users to log clean transit trips and instantly add savings to their environmental impact ledger.
- **Equivalent Metrics:** Displays urban tree absorption equivalents and gasoline conserved in liters.
- **Weekly Progress Visualizer:** Recharts stacked bar chart of transportation vs household energy savings.

### 4.7. Community Module
- **Action Challenges:** 7-Day Clean Commute, Zero Indoor Smoke Sanctuary, Neighborhood Thermal Smog Watch.
- **Citizen Pledges:** Real-time posting and browsing of community clean-air commitments.
- **Atmospheric Physics Education:** Articles explaining the meteorology of winter thermal inversions and PM2.5 biological blood-barrier translocation.

---

## 5. Security & Safety Compliance

1. **Zero Secret Exposure:** `GEMINI_API_KEY` is strictly managed via backend environment variables and `.env`. It is never bundled into frontend JavaScript.
2. **CORS Restrictions:** Fully configured CORS headers in FastAPI middleware.
3. **Safe Fallbacks:** Never invents fake live data; clearly labels fallback demonstration mode if an external meteorological API request fails.
4. **Repository Hygiene:** All `node_modules`, `.venv`, `.pytest_cache`, and build artifacts are strictly ignored via `.gitignore`, keeping the repository size well under the 10 MB hackathon threshold.

---

## 6. Installation & Local Development

### Prerequisites
- **Node.js:** v18.0.0 or higher (v24+ recommended)
- **Python:** v3.10 or higher (v3.13 tested)

### Step 1: Clone Repository
```bash
git clone https://github.com/your-username/urban-air-quality-assistant.git
cd "Urban Air"
```

### Step 2: Backend Setup
```bash
# Create virtual environment
python -m venv backend/.venv

# Activate virtual environment
# Windows (PowerShell):
.\backend\.venv\Scripts\Activate.ps1
# macOS/Linux:
source backend/.venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

# Configure environment variables
cp backend/.env.example backend/.env
# (Optional: Add your GEMINI_API_KEY to backend/.env if you have one.
#  If left blank, the built-in Expert Rules Engine activates automatically!)

# Run backend test suite
cd backend
pytest tests
cd ..

# Start FastAPI server
python backend/run.py
# Backend runs at: http://localhost:8000 (API Docs: http://localhost:8000/docs)
```

### Step 3: Frontend Setup
```bash
# Open a new terminal tab in the project root
cd frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
# Frontend runs at: http://localhost:5173
```

---

## 7. Automated Testing Suite

The backend includes a comprehensive pytest suite covering API breakpoints, AI fallback behavior, and recommendation engine routines.

```bash
cd backend
pytest -v
```

### Test Results:
```text
tests/test_air_quality.py::test_pm25_breakpoint_calculation PASSED       [ 14%]
tests/test_air_quality.py::test_aqi_categories PASSED                    [ 28%]
tests/test_air_quality.py::test_compute_overall_aqi PASSED               [ 42%]
tests/test_assistant.py::test_fallback_assistant_outdoor_advice PASSED    [ 57%]
tests/test_assistant.py::test_fallback_assistant_indoor_advice PASSED     [ 71%]
tests/test_recommendations.py::test_generate_routine_good_aqi PASSED    [ 85%]
tests/test_recommendations.py::test_generate_routine_severe_aqi PASSED  [100%]

======================== 7 passed in 1.45s ========================
```

---

## 8. Deployment Guide

### Frontend Deployment (Vercel)
The repository includes a production-ready `vercel.json`:
1. Connect your GitHub repository to [Vercel](https://vercel.com).
2. Set Root Directory to `frontend`.
3. Set Build Command to `npm run build` and Output Directory to `dist`.
4. Add environment variable `VITE_API_BASE_URL` pointing to your deployed backend.
5. Deploy.

### Backend Deployment (Render / Railway / Fly.io)
The repository includes a production-ready `render.yaml`:
1. Connect repository to [Render](https://render.com).
2. Create a Web Service with Python runtime.
3. Set Build Command to `pip install -r backend/requirements.txt`.
4. Set Start Command to `uvicorn app.main:app --host 0.0.0.0 --port $PORT --app-dir backend`.
5. Set environment variable `GEMINI_API_KEY` in the Render dashboard.

---

## 9. API Reference Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/air-quality/current` | Real-time US AQI, PM2.5, PM10, gases, weather, and hourly trends |
| `GET` | `/api/v1/air-quality/search-locations` | Global city search & coordinates geocoding |
| `POST` | `/api/v1/assistant/chat` | Contextual conversation powered by Gemini with fallback |
| `GET` | `/api/v1/assistant/suggested-questions` | Smog-specific prompt recommendations |
| `GET` | `/api/v1/recommendations/routine` | Smog-resilient daily routine (Morning, Afternoon, Evening) |
| `POST` | `/api/v1/indoor/assessment` | CADR sizing, natural ventilation window, and room checklists |
| `GET` | `/api/v1/sustainability/summary` | Avoided carbon ledger, tree equivalents, and weekly charts |
| `GET` | `/api/v1/community/challenges` | Neighborhood collective smog resilience challenges |
| `GET` | `/api/v1/community/pledges` | Citizen environmental habit pledges |
| `GET` | `/api/v1/community/articles` | Educational guides on thermal inversions and particle sizing |
| `GET` | `/health` | Container health check and service telemetry status |

---

## 10. Design System & Accessibility

- **Color Palette:**
  - Deep Forest Green (`#0E2E1D`, `#175334`, `#2E8B57`)
  - Dark Navy (`#0B1728`, `#142945`)
  - Soft Neutral Background (`#F8FAF8`, `#F1F4F2`)
  - White Surface (`#FFFFFF`)
- **Typography:** Times New Roman as primary serif font across all headings, cards, and data displays.
- **Visuals:** Solid colors with subtle shadows (`box-shadow: 0 1px 3px rgba(14, 46, 29, 0.05)`), rounded corners (`rounded-xl` / `rounded-2xl`), and responsive padding for mobile, tablet, and desktop viewports.
- **Accessibility:** High contrast text-to-background ratios, semantic HTML tags, accessible labels, and keyboard navigability.

---

## 11. Limitations & Future Roadmap

- **Hardware Sensor Integration:** Future versions could integrate local IoT Bluetooth particulate sensors (e.g., Plantower PMS5003 / Sensirion SPS30) to provide live indoor sensor telemetry alongside outdoor Open-Meteo data.
- **Municipal Push Notifications:** Integration with Web Push API for automated SMS/Push alerts when AQI crosses 200 (Unhealthy) or when severe thermal inversion is detected.
- **Hyperlocal Satellite Imagery:** Ingestion of Sentinel-5P TROPOMI satellite imagery for aerosol optical depth (AOD) mapping.

---

## 12. Authors & Acknowledgments

- **Challenge:** PromptWars – Challenge 6 | Hack2Skill
- **Project:** Urban Air Quality Assistant
- **Data Providers:** Open-Meteo Atmospheric Observation API, US EPA Air Quality Division, World Health Organization (WHO)

