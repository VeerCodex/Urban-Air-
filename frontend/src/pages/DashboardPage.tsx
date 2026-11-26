import React from 'react';
import { useAirQuality } from '../context/AirQualityContext';
import { AQIGauge } from '../components/dashboard/AQIGauge';
import { PollutantGrid } from '../components/dashboard/PollutantGrid';
import { TrendChart } from '../components/dashboard/TrendChart';
import { WeatherCard } from '../components/dashboard/WeatherCard';
import { QuickRecommendations } from '../components/dashboard/QuickRecommendations';
import { SmogAlertBanner } from '../components/dashboard/SmogAlertBanner';
import { MapPin, ShieldCheck, Sparkles, RefreshCw, AlertTriangle, Loader2 } from 'lucide-react';

interface DashboardPageProps {
  setActiveTab: (tab: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ setActiveTab }) => {
  const { data, location, loading, error, refreshData } = useAirQuality();

  if (loading && !data) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-forest-700" />
        <p className="text-sm font-serif text-navy-900">
          Gathering live atmospheric telemetry for {location.name}...
        </p>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="max-w-xl mx-auto my-12 p-6 subtle-card text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-amber-600 mx-auto" />
        <h3 className="text-lg font-bold font-serif text-navy-950">Connection Advisory</h3>
        <p className="text-xs text-gray-600">{error}</p>
        <button
          onClick={refreshData}
          className="px-4 py-2 rounded-xl bg-forest-900 text-white text-xs font-bold hover:bg-forest-950 transition-colors"
        >
          Retry Meteorological Sync
        </button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome & Location Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-surface-border pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
              Live Environmental Telemetry
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-600 animate-ping" />
              {data.is_live_data ? 'Open-Meteo Verified' : 'Environmental Simulation'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 leading-tight">
            Air Quality & Smog Intelligence for <span className="text-forest-800">{location.name}</span>
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {[location.admin1, location.country].filter(Boolean).join(', ') || 'Global Atmospheric Observation Station'} • Coordinates: {location.latitude.toFixed(2)}°N, {location.longitude.toFixed(2)}°E
          </p>
        </div>

        {/* Quick Action Badges */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('assistant')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest-900 text-white text-xs font-bold hover:bg-forest-950 transition-colors shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Consult Assistant</span>
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className="px-4 py-2 rounded-xl border border-surface-border bg-white text-navy-950 text-xs font-semibold hover:bg-surface-soft transition-colors"
          >
            Daily Smog Plan
          </button>
        </div>
      </div>

      {/* Smog Episode Alert Banner (Triggers if AQI > 120) */}
      <SmogAlertBanner
        aqi={data.aqi}
        severity={data.severity}
        cityName={location.name}
        onOpenAssistant={() => setActiveTab('assistant')}
        onOpenRoutines={() => setActiveTab('recommendations')}
      />

      {/* Main Meter Grid: Current AQI + Meteorological Factors */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AQIGauge
            aqi={data.aqi}
            category={data.category}
            severity={data.severity}
            color={data.color}
            healthAdvice={data.health_advice}
            sensitiveGroups={data.sensitive_groups}
            maskRecommended={data.mask_recommended}
          />
        </div>
        <div>
          <WeatherCard weather={data.weather} />
        </div>
      </div>

      {/* Pollutant Spectrum Grid */}
      <PollutantGrid pollutants={data.pollutants} />

      {/* 24-Hour Trend Visualizer */}
      <TrendChart
        hourlyForecast={data.hourly_forecast}
        safeHours={data.safe_hours_today}
        peakSmogHours={data.peak_smog_hours}
      />

      {/* Quick Recommendations & Action Opportunities */}
      <QuickRecommendations
        aqi={data.aqi}
        onOpenAssistant={() => setActiveTab('assistant')}
        onOpenRoutines={() => setActiveTab('recommendations')}
      />
    </div>
  );
};

