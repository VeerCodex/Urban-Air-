import React, { useState } from 'react';
import { useAirQuality } from '../context/AirQualityContext';
import { TrendChart } from '../components/dashboard/TrendChart';
import { PollutantGrid } from '../components/dashboard/PollutantGrid';
import { AQIBadge } from '../components/common/AQIBadge';
import { Wind, Calendar, Eye, ShieldAlert, ArrowRight, Compass } from 'lucide-react';

export const AirQualityPage: React.FC = () => {
  const { data, location } = useAirQuality();
  const [selectedPollutant, setSelectedPollutant] = useState<'pm2_5' | 'pm10' | 'no2' | 'o3'>('pm2_5');

  if (!data) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="border-b border-surface-border pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Wind className="w-4 h-4 text-forest-700" />
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
            Atmospheric Sciences & Forecasting
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
          Air Quality Analysis for {location.name}
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Detailed pollutant concentrations, 3-day meteorological projections, and health exposure limits
        </p>
      </div>

      {/* 3-Day Forecast Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-navy-950 font-serif flex items-center gap-2">
            <Calendar className="w-4 h-4 text-forest-700" />
            <span>3-Day Meteorological Air Quality Outlook</span>
          </h3>
          <span className="text-xs text-gray-500">
            Synoptic forecast based on atmospheric dispersion models
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.daily_forecast.map((df, i) => (
            <div
              key={i}
              className={`subtle-card p-5 space-y-3 ${
                i === 0 ? 'border-forest-600 bg-forest-50/20' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold font-serif text-navy-950">
                  {df.date}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200">
                  {df.severity}
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold font-serif text-navy-950">
                  {df.avg_aqi}
                </span>
                <span className="text-xs text-gray-500 font-sans">
                  Avg AQI (Range: {df.min_aqi} - {df.max_aqi})
                </span>
              </div>

              <div className="p-3 rounded-xl bg-surface-soft border border-surface-border text-xs space-y-1">
                <div className="font-semibold text-navy-950">
                  Predominant Pollutant: <span className="text-forest-800">{df.predominant_pollutant}</span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {df.outdoor_recommendation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hourly Trend Visualizer */}
      <TrendChart
        hourlyForecast={data.hourly_forecast}
        safeHours={data.safe_hours_today}
        peakSmogHours={data.peak_smog_hours}
      />

      {/* Comprehensive Pollutant Breakdown */}
      <PollutantGrid pollutants={data.pollutants} />

      {/* Educational Comparison Matrix */}
      <div className="subtle-card p-6 bg-surface-soft border border-surface-border space-y-4">
        <h3 className="text-base font-bold text-navy-950 font-serif">
          WHO Air Quality Guidelines (2021) vs. National Ambient Standards
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-navy-900">
            <thead className="border-b border-surface-border text-gray-500 uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-2.5 px-3">Pollutant</th>
                <th className="py-2.5 px-3">Averaging Time</th>
                <th className="py-2.5 px-3">WHO Guideline Level</th>
                <th className="py-2.5 px-3">Current in {location.name}</th>
                <th className="py-2.5 px-3">Health Significance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              <tr className="hover:bg-white transition-colors">
                <td className="py-2.5 px-3 font-bold">PM2.5</td>
                <td className="py-2.5 px-3">24-hour mean</td>
                <td className="py-2.5 px-3 text-emerald-700 font-semibold">15 µg/m³</td>
                <td className="py-2.5 px-3 font-bold text-forest-900">{data.pollutants.pm2_5.value} µg/m³</td>
                <td className="py-2.5 px-3 text-gray-600">Crosses alveolar barrier into bloodstream; induces arterial inflammation.</td>
              </tr>
              <tr className="hover:bg-white transition-colors">
                <td className="py-2.5 px-3 font-bold">PM10</td>
                <td className="py-2.5 px-3">24-hour mean</td>
                <td className="py-2.5 px-3 text-emerald-700 font-semibold">45 µg/m³</td>
                <td className="py-2.5 px-3 font-bold text-forest-900">{data.pollutants.pm10.value} µg/m³</td>
                <td className="py-2.5 px-3 text-gray-600">Deposits in upper respiratory tracts; triggers asthma and bronchitis.</td>
              </tr>
              <tr className="hover:bg-white transition-colors">
                <td className="py-2.5 px-3 font-bold">NO₂</td>
                <td className="py-2.5 px-3">24-hour mean</td>
                <td className="py-2.5 px-3 text-emerald-700 font-semibold">25 µg/m³</td>
                <td className="py-2.5 px-3 font-bold text-forest-900">{data.pollutants.no2 ? `${data.pollutants.no2.value} µg/m³` : '--'}</td>
                <td className="py-2.5 px-3 text-gray-600">Combustion gas from vehicular traffic; increases susceptibility to respiratory infections.</td>
              </tr>
              <tr className="hover:bg-white transition-colors">
                <td className="py-2.5 px-3 font-bold">O₃ (Ozone)</td>
                <td className="py-2.5 px-3">8-hour mean</td>
                <td className="py-2.5 px-3 text-emerald-700 font-semibold">100 µg/m³</td>
                <td className="py-2.5 px-3 font-bold text-forest-900">{data.pollutants.o3 ? `${data.pollutants.o3.value} µg/m³` : '--'}</td>
                <td className="py-2.5 px-3 text-gray-600">Photochemical smog oxidant; causes chest tightness and airway hyperreactivity.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

