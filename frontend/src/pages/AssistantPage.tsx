import React from 'react';
import { ChatInterface } from '../components/assistant/ChatInterface';
import { useAirQuality } from '../context/AirQualityContext';
import { useUserPreferences } from '../context/UserPreferencesContext';
import { Bot, Sparkles, ShieldCheck, MapPin, Wind, Thermometer, Info } from 'lucide-react';

export const AssistantPage: React.FC = () => {
  const { data, location } = useAirQuality();
  const { homeProfile } = useUserPreferences();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-surface-border pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Bot className="w-4 h-4 text-forest-700" />
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
            GenAI Smog Navigation & Public Health Advisory
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
          Intelligent AI Environmental Assistant
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Powered by Google Gemini with live meteorological ingestion and EPA environmental baselines
        </p>
      </div>

      {/* Context Infobar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="subtle-card p-3 flex items-center gap-2.5 bg-white">
          <MapPin className="w-4 h-4 text-forest-700 shrink-0" />
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Active City</span>
            <span className="font-bold text-navy-950">{location.name}</span>
          </div>
        </div>

        <div className="subtle-card p-3 flex items-center gap-2.5 bg-white">
          <Wind className="w-4 h-4 text-teal-700 shrink-0" />
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Ambient Telemetry</span>
            <span className="font-bold text-navy-950">
              AQI {data ? data.aqi : '--'} ({data ? data.category : 'Syncing'})
            </span>
          </div>
        </div>

        <div className="subtle-card p-3 flex items-center gap-2.5 bg-white">
          <Thermometer className="w-4 h-4 text-rose-700 shrink-0" />
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Surface Temp & Humidity</span>
            <span className="font-bold text-navy-950">
              {data ? `${data.weather.temperature}°C, ${data.weather.humidity}%` : '--'}
            </span>
          </div>
        </div>

        <div className="subtle-card p-3 flex items-center gap-2.5 bg-white">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Household Purifier</span>
            <span className="font-bold text-navy-950">
              {homeProfile.has_hepa_purifier ? 'HEPA Purifier Active' : 'No Purifier Installed'}
            </span>
          </div>
        </div>
      </div>

      {/* Chat Interface Container */}
      <ChatInterface />
    </div>
  );
};

