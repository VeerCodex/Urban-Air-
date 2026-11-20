export interface LocationInfo {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

export interface PollutantDetail {
  value: number;
  unit: string;
  status: string;
  description: string;
}

export interface CurrentPollutants {
  pm2_5: PollutantDetail;
  pm10: PollutantDetail;
  no2?: PollutantDetail;
  o3?: PollutantDetail;
  so2?: PollutantDetail;
  co?: PollutantDetail;
}

export interface WeatherCondition {
  temperature: number;
  humidity: number;
  wind_speed: number;
  wind_direction?: number;
  weather_description: string;
  thermal_inversion_risk: string;
}

export interface HourlyForecastItem {
  time: string;
  aqi: number;
  pm2_5: number;
  pm10: number;
  category: string;
  color: string;
}

export interface DailyForecastItem {
  date: string;
  avg_aqi: number;
  max_aqi: number;
  min_aqi: number;
  predominant_pollutant: string;
  severity: string;
  outdoor_recommendation: string;
}

export interface ComprehensiveAirQualityResponse {
  location: LocationInfo;
  aqi: number;
  category: string;
  severity: string;
  color: string;
  bgColor: string;
  health_advice: string;
  sensitive_groups: string;
  mask_recommended: boolean;
  pollutants: CurrentPollutants;
  weather: WeatherCondition;
  hourly_forecast: HourlyForecastItem[];
  daily_forecast: DailyForecastItem[];
  safe_hours_today: string[];
  peak_smog_hours: string[];
  is_live_data: boolean;
  data_source: string;
  last_updated: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  safetyGuidance?: string;
  actionItems?: {
    title: string;
    description: string;
    impact: string;
  }[];
  modelMode?: string;
}

export interface RoutineItem {
  id: string;
  time_of_day: string;
  category: string;
  title: string;
  action: string;
  reason: string;
  expected_benefit: string;
  co2_impact_kg: number;
  practical_steps: string[];
  is_completed?: boolean;
}

export interface DailyRoutinePlan {
  date: string;
  overall_advisory: string;
  aqi_level: number;
  severity: string;
  morning: RoutineItem[];
  afternoon: RoutineItem[];
  evening: RoutineItem[];
  total_potential_co2_saving_kg: number;
}

export interface RoomAdvice {
  room_name: string;
  risk_level: string;
  primary_pollutant_source: string;
  key_recommendation: string;
  checklist: string[];
}

export interface IndoorAssessmentResponse {
  can_open_windows: boolean;
  recommended_ventilation_window: string;
  ventilation_duration_minutes: number;
  overall_indoor_risk: string;
  purifier_status: string;
  recommended_cadr_m3h: number;
  purifier_sizing_explanation: string;
  cooking_guidance: string;
  dust_management: string;
  rooms: RoomAdvice[];
  daily_action_checklist: string[];
}

export interface HomeCharacteristics {
  home_type: string;
  square_meters: number;
  floor_level: number;
  has_hepa_purifier: boolean;
  purifier_count: number;
  cooking_fuel: string;
  has_exhaust_chimney: boolean;
  has_sensitive_residents: boolean;
  has_pets: boolean;
  dust_prone_area: boolean;
}

export interface ImpactSummaryResponse {
  total_co2_saved_kg: number;
  tree_equivalent: number;
  fuel_saved_liters: number;
  clean_air_hours_protected: number;
  weekly_breakdown: {
    day: string;
    date: string;
    co2_saved_kg: number;
    transport_kg: number;
    energy_kg: number;
  }[];
  category_savings: Record<string, number>;
  recent_activities: {
    activity_type: string;
    title: string;
    co2_saved_kg: number;
    unit_description: string;
    timestamp: string;
  }[];
  calculation_methodology: Record<string, string>;
}

export interface CommunityChallenge {
  id: string;
  title: string;
  tagline: string;
  difficulty: string;
  duration_days: number;
  participant_count: number;
  co2_potential_per_user_kg: number;
  description: string;
  daily_actions: string[];
  badge_name: string;
}

export interface CommunityPledge {
  id: string;
  author_name: string;
  city: string;
  pledge_text: string;
  category: string;
  likes_count: number;
  created_at: string;
}

export interface SmogEducationalArticle {
  id: string;
  title: string;
  category: string;
  read_time_minutes: number;
  summary: string;
  key_takeaways: string[];
  scientific_basis: string;
}
