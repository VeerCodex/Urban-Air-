import {
  ComprehensiveAirQualityResponse,
  DailyRoutinePlan,
  IndoorAssessmentResponse,
  HomeCharacteristics,
  ImpactSummaryResponse,
  CommunityChallenge,
  CommunityPledge,
  SmogEducationalArticle,
  ChatMessage,
  LocationInfo
} from '../types';

const API_BASE = '/api/v1';

export const api = {
  async getAirQuality(lat: number, lon: number, city: string, country = '', admin1 = ''): Promise<ComprehensiveAirQualityResponse> {
    const params = new URLSearchParams({
      latitude: lat.toString(),
      longitude: lon.toString(),
      city: city || 'Detected Location',
      country,
      admin1,
    });
    const res = await fetch(`${API_BASE}/air-quality/current?${params.toString()}`);
    if (!res.ok) {
      throw new Error(`Air quality API returned HTTP ${res.status}`);
    }
    return res.json();
  },

  async searchLocations(q: string): Promise<LocationInfo[]> {
    const res = await fetch(`${API_BASE}/air-quality/search-locations?q=${encodeURIComponent(q)}`);
    if (!res.ok) {
      throw new Error('Failed to search locations');
    }
    return res.json();
  },

  async chatWithAssistant(messages: { role: string; content: string }[], context: any): Promise<{
    reply: string;
    safety_guidance?: string;
    action_items?: any[];
    model_mode?: string;
    is_live_ai?: boolean;
  }> {
    const res = await fetch(`${API_BASE}/assistant/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, context }),
    });
    if (!res.ok) {
      throw new Error('Assistant API call failed');
    }
    return res.json();
  },

  async getSuggestedQuestions(): Promise<string[]> {
    const res = await fetch(`${API_BASE}/assistant/suggested-questions`);
    if (!res.ok) {
      return [
        "Is it safe to go outside today?",
        "What precautions should my family take during severe smog?",
        "How can I improve indoor air quality?",
        "What should I do if AQI becomes very unhealthy?"
      ];
    }
    return res.json();
  },

  async getRoutine(aqi: number, city: string): Promise<DailyRoutinePlan> {
    const res = await fetch(`${API_BASE}/recommendations/routine?aqi=${aqi}&city=${encodeURIComponent(city)}`);
    if (!res.ok) {
      throw new Error('Routine generation failed');
    }
    return res.json();
  },

  async getIndoorAssessment(profile: HomeCharacteristics, outdoorAqi: number): Promise<IndoorAssessmentResponse> {
    const res = await fetch(`${API_BASE}/indoor/assessment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...profile, current_outdoor_aqi: outdoorAqi }),
    });
    if (!res.ok) {
      throw new Error('Indoor assessment failed');
    }
    return res.json();
  },

  async getSustainabilitySummary(): Promise<ImpactSummaryResponse> {
    const res = await fetch(`${API_BASE}/sustainability/summary`);
    if (!res.ok) {
      throw new Error('Sustainability summary failed');
    }
    return res.json();
  },

  async getCommunityChallenges(): Promise<CommunityChallenge[]> {
    const res = await fetch(`${API_BASE}/community/challenges`);
    if (!res.ok) {
      throw new Error('Community challenges failed');
    }
    return res.json();
  },

  async getCommunityPledges(): Promise<CommunityPledge[]> {
    const res = await fetch(`${API_BASE}/community/pledges`);
    if (!res.ok) {
      throw new Error('Community pledges failed');
    }
    return res.json();
  },

  async getEducationalArticles(): Promise<SmogEducationalArticle[]> {
    const res = await fetch(`${API_BASE}/community/articles`);
    if (!res.ok) {
      throw new Error('Educational articles failed');
    }
    return res.json();
  },
};

