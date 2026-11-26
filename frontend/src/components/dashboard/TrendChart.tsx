import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { HourlyForecastItem } from '../../types';
import { Clock, TrendingUp } from 'lucide-react';

interface TrendChartProps {
  hourlyForecast: HourlyForecastItem[];
  safeHours: string[];
  peakSmogHours: string[];
}

export const TrendChart: React.FC<TrendChartProps> = ({
  hourlyForecast,
  safeHours,
  peakSmogHours,
}) => {
  const [metric, setMetric] = useState<'aqi' | 'pm2_5'>('aqi');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-navy-950 text-white p-3 rounded-xl shadow-xl text-xs border border-navy-800 space-y-1">
          <div className="font-bold flex items-center gap-1.5 text-forest-200">
            <Clock className="w-3.5 h-3.5" />
            <span>Time: {label}</span>
          </div>
          <div>
            <span className="text-gray-400">US AQI: </span>
            <span className="font-bold text-white">{data.aqi}</span>
          </div>
          <div>
            <span className="text-gray-400">PM2.5: </span>
            <span className="font-bold text-emerald-400">{data.pm2_5} µg/m³</span>
          </div>
          <div className="pt-1 text-[11px] font-semibold text-amber-300">
            {data.category}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="subtle-card p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-forest-700" />
            <h3 className="text-base font-bold text-navy-950 font-serif">
              24-Hour Diurnal Pollution Trend
            </h3>
          </div>
          <p className="text-xs text-gray-500">
            Hourly particulate concentrations and atmospheric dispersion fluctuations
          </p>
        </div>

        {/* Metric Selector */}
        <div className="flex items-center gap-1 bg-surface-soft p-1 rounded-lg border border-surface-border text-xs">
          <button
            onClick={() => setMetric('aqi')}
            className={`px-3 py-1 rounded-md font-semibold transition-all ${
              metric === 'aqi'
                ? 'bg-forest-900 text-white shadow-xs'
                : 'text-gray-600 hover:text-navy-900'
            }`}
          >
            Air Quality Index
          </button>
          <button
            onClick={() => setMetric('pm2_5')}
            className={`px-3 py-1 rounded-md font-semibold transition-all ${
              metric === 'pm2_5'
                ? 'bg-forest-900 text-white shadow-xs'
                : 'text-gray-600 hover:text-navy-900'
            }`}
          >
            PM2.5 Concentration
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={hourlyForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="aqiColor" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="5%" stopColor="#1E6B43" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#1E6B43" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="pmColor" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="5%" stopColor="#C86800" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#C86800" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8E4" />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={{ stroke: '#E2E8E4' }}
              tick={{ fill: '#718096', fontSize: 11 }}
            />
            <YAxis
              tickLine={false}
              axisLine={{ stroke: '#E2E8E4' }}
              tick={{ fill: '#718096', fontSize: 11 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={metric}
              stroke={metric === 'aqi' ? '#1E6B43' : '#C86800'}
              strokeWidth={2.5}
              fillOpacity={1}
              fill={metric === 'aqi' ? 'url(#aqiColor)' : 'url(#pmColor)'}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Dispersion Windows Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
        <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/70 flex items-start gap-2.5">
          <div className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
          <div>
            <span className="font-bold text-emerald-950">Optimal Outdoor Hours Today:</span>
            <p className="text-emerald-900 mt-0.5">
              {safeHours.join(', ')} — Surface heating promotes vertical thermal dilution.
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/70 flex items-start gap-2.5">
          <div className="w-2 h-2 rounded-full bg-amber-600 mt-1.5 shrink-0" />
          <div>
            <span className="font-bold text-amber-950">Peak Inversion & Smog Risk:</span>
            <p className="text-amber-900 mt-0.5">
              {peakSmogHours.join(', ')} — Nocturnal boundary contraction traps vehicular exhaust.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

