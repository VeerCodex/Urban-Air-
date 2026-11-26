import React from 'react';
import { WeatherCondition } from '../../types';
import { Thermometer, Droplets, Wind, Compass, AlertCircle } from 'lucide-react';

interface WeatherCardProps {
  weather: WeatherCondition;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  return (
    <div className="subtle-card p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-navy-950 font-serif">
            Meteorological Dynamics
          </h3>
          <span className="text-xs px-2.5 py-1 rounded-full bg-forest-100 text-forest-900 font-semibold">
            {weather.weather_description}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 my-2">
          {/* Temperature */}
          <div className="p-3 rounded-xl bg-surface-soft border border-surface-border">
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
              <Thermometer className="w-4 h-4 text-rose-600" />
              <span>Surface Temp</span>
            </div>
            <div className="text-2xl font-bold font-serif text-navy-950">
              {weather.temperature}°C
            </div>
          </div>

          {/* Humidity */}
          <div className="p-3 rounded-xl bg-surface-soft border border-surface-border">
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
              <Droplets className="w-4 h-4 text-blue-600" />
              <span>Relative Humidity</span>
            </div>
            <div className="text-2xl font-bold font-serif text-navy-950">
              {weather.humidity}%
            </div>
          </div>

          {/* Wind Speed */}
          <div className="p-3 rounded-xl bg-surface-soft border border-surface-border">
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
              <Wind className="w-4 h-4 text-teal-600" />
              <span>Surface Wind</span>
            </div>
            <div className="text-2xl font-bold font-serif text-navy-950">
              {weather.wind_speed} <span className="text-xs font-normal text-gray-500 font-sans">km/h</span>
            </div>
          </div>

          {/* Wind Direction */}
          <div className="p-3 rounded-xl bg-surface-soft border border-surface-border">
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
              <Compass className="w-4 h-4 text-purple-600" />
              <span>Wind Azimuth</span>
            </div>
            <div className="text-2xl font-bold font-serif text-navy-950">
              {weather.wind_direction ? `${weather.wind_direction}°` : 'Calm'}
            </div>
          </div>
        </div>
      </div>

      {/* Thermal Inversion Risk */}
      <div className="mt-4 pt-4 border-t border-surface-border">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-semibold text-gray-500">
            Thermal Inversion Risk
          </span>
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              weather.thermal_inversion_risk.includes('High')
                ? 'bg-rose-100 text-rose-800 border border-rose-300'
                : weather.thermal_inversion_risk.includes('Moderate')
                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
            }`}
          >
            {weather.thermal_inversion_risk}
          </span>
        </div>
        <p className="text-[11px] text-gray-600 leading-relaxed mt-1">
          {weather.wind_speed < 5 && weather.humidity > 60
            ? 'Stagnant boundary layer air and low wind speeds hinder horizontal pollutant advection, concentrating toxic PM2.5 near the ground.'
            : 'Sufficient ambient wind speed facilitates continuous atmospheric mixing and pollutant dilution.'}
        </p>
      </div>
    </div>
  );
};

