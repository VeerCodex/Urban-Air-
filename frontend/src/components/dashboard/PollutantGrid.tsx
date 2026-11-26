import React from 'react';
import { CurrentPollutants } from '../../types';
import { Info } from 'lucide-react';

interface PollutantGridProps {
  pollutants: CurrentPollutants;
}

export const PollutantGrid: React.FC<PollutantGridProps> = ({ pollutants }) => {
  const cards = [
    {
      key: 'pm2_5',
      name: 'PM2.5',
      fullName: 'Fine Particulate Matter (< 2.5 µm)',
      data: pollutants.pm2_5,
      whoLimit: 'WHO Guideline: 15 µg/m³ (24h)',
      isPrimary: true,
    },
    {
      key: 'pm10',
      name: 'PM10',
      fullName: 'Inhalable Particulate Matter (< 10 µm)',
      data: pollutants.pm10,
      whoLimit: 'WHO Guideline: 45 µg/m³ (24h)',
      isPrimary: true,
    },
    {
      key: 'no2',
      name: 'NO₂',
      fullName: 'Nitrogen Dioxide',
      data: pollutants.no2,
      whoLimit: 'WHO Guideline: 25 µg/m³ (24h)',
      isPrimary: false,
    },
    {
      key: 'o3',
      name: 'O₃',
      fullName: 'Ground-Level Ozone',
      data: pollutants.o3,
      whoLimit: 'WHO Guideline: 100 µg/m³ (8h)',
      isPrimary: false,
    },
    {
      key: 'so2',
      name: 'SO₂',
      fullName: 'Sulphur Dioxide',
      data: pollutants.so2,
      whoLimit: 'WHO Guideline: 40 µg/m³ (24h)',
      isPrimary: false,
    },
    {
      key: 'co',
      name: 'CO',
      fullName: 'Carbon Monoxide',
      data: pollutants.co,
      whoLimit: 'WHO Guideline: 4 mg/m³ (24h)',
      isPrimary: false,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Safe':
        return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'Moderate':
        return 'text-yellow-800 bg-yellow-50 border-yellow-200';
      case 'Elevated':
        return 'text-amber-800 bg-amber-50 border-amber-200';
      case 'High':
      case 'Severe':
        return 'text-red-800 bg-red-50 border-red-200';
      default:
        return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-navy-950 font-serif">
          Atmospheric Pollutants Breakdown
        </h3>
        <span className="text-xs text-gray-500">
          World Health Organization Benchmarks
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {cards.map((c) => {
          if (!c.data) return null;
          return (
            <div
              key={c.key}
              className={`subtle-card p-4 flex flex-col justify-between ${
                c.isPrimary ? 'border-forest-200 bg-white' : 'bg-surface'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-bold text-navy-900 font-serif">
                    {c.name}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getStatusColor(
                      c.data.status
                    )}`}
                  >
                    {c.data.status}
                  </span>
                </div>
                <div className="text-2xl font-bold font-serif text-navy-950">
                  {c.data.value}{' '}
                  <span className="text-xs font-normal text-gray-500 font-sans">
                    {c.data.unit}
                  </span>
                </div>
                <div className="text-[11px] text-gray-600 font-medium mt-1 leading-snug line-clamp-2" title={c.fullName}>
                  {c.fullName}
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-surface-border">
                <p className="text-[10px] text-gray-500 leading-tight">
                  {c.whoLimit}
                </p>
                <p className="text-[10px] text-forest-800 mt-1 line-clamp-2" title={c.data.description}>
                  {c.data.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

