import React from 'react';
import { RoutineSection } from '../components/routine/RoutineSection';
import { CalendarCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { useAirQuality } from '../context/AirQualityContext';

export const RecommendationsPage: React.FC = () => {
  const { location } = useAirQuality();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-surface-border pb-4">
        <div className="flex items-center gap-2 mb-1">
          <CalendarCheck className="w-4 h-4 text-forest-700" />
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
            Intelligent Routine Planning
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
          Smart Smog-Aware Daily Routine
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Dynamically adapted to diurnal air-quality variations and atmospheric boundary conditions in {location.name}
        </p>
      </div>

      <RoutineSection />
    </div>
  );
};

