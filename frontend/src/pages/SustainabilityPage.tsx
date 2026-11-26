import React from 'react';
import { ImpactMetrics } from '../components/sustainability/ImpactMetrics';
import { Sparkles, Leaf, TrendingUp } from 'lucide-react';

export const SustainabilityPage: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-surface-border pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-forest-700" />
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
            Personal Environmental Impact & Carbon Accounting
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
          Sustainability & Emissions Avoided Tracker
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Empirical modeling of avoided greenhouse gas emissions through clean transit, energy efficiency, and low-smog routines
        </p>
      </div>

      <ImpactMetrics />
    </div>
  );
};

