import React from 'react';
import { HomeAssessmentTool } from '../components/indoor/HomeAssessmentTool';
import { Home, ShieldCheck, Wind } from 'lucide-react';
import { useAirQuality } from '../context/AirQualityContext';

export const IndoorAirPage: React.FC = () => {
  const { location } = useAirQuality();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-surface-border pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Home className="w-4 h-4 text-forest-700" />
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
            Indoor Air Improvement & Filtration
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
          Indoor Clean Air Sanctuary Protocol
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Tailored room-by-room interventions, purifier CADR sizing calculations, and cooking emission containment
        </p>
      </div>

      <HomeAssessmentTool />
    </div>
  );
};

