import React from 'react';
import { CheckCircle2, Bike, Home, Shield, Sparkles, ArrowRight } from 'lucide-react';

interface QuickRecommendationsProps {
  aqi: number;
  onOpenAssistant: () => void;
  onOpenRoutines: () => void;
}

export const QuickRecommendations: React.FC<QuickRecommendationsProps> = ({
  aqi,
  onOpenAssistant,
  onOpenRoutines,
}) => {
  const recommendations = [
    {
      icon: Bike,
      title: 'Low-Emission Commute Alternative',
      action: aqi > 150 ? 'Electric Metro or Carpool (Windows sealed)' : 'Bicycle or Mass Transit',
      impact: '~2.4 kg CO2 avoided per 15 km trip',
      color: 'text-teal-700 bg-teal-50 border-teal-200',
    },
    {
      icon: Home,
      title: 'Indoor Air Strategy',
      action: aqi > 100 ? 'Run HEPA filter in bedrooms; keep windows closed' : 'Aerate home for 30 mins midday',
      impact: 'Reduces indoor PM2.5 infiltration by 70-85%',
      color: 'text-forest-700 bg-forest-50 border-forest-200',
    },
    {
      icon: Shield,
      title: 'Vulnerable Family Protection',
      action: aqi > 120 ? 'Equip seniors & children with N95 masks; avoid outdoor runs' : 'Safe for family outdoor recreation',
      impact: 'Averts acute bronchial inflammation and systemic stress',
      color: 'text-blue-700 bg-blue-50 border-blue-200',
    },
  ];

  return (
    <div className="subtle-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-navy-950 font-serif">
            Today's Pollution Reduction & Health Safeguards
          </h3>
          <p className="text-xs text-gray-500">
            Immediate low-emission practices tailored to current ambient air
          </p>
        </div>
        <button
          onClick={onOpenRoutines}
          className="text-xs font-semibold text-forest-700 hover:text-forest-900 flex items-center gap-1 transition-colors"
        >
          <span>Full Daily Routine</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {recommendations.map((rec, i) => {
          const Icon = rec.icon;
          return (
            <div
              key={i}
              className="p-4 rounded-xl border border-surface-border bg-surface-soft hover:bg-white hover:border-forest-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg border ${rec.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-semibold text-forest-800 bg-forest-100/70 px-2 py-0.5 rounded-full">
                    Recommended
                  </span>
                </div>
                <h4 className="text-sm font-bold text-navy-950 leading-snug font-serif">
                  {rec.title}
                </h4>
                <p className="text-xs text-navy-900 mt-1 font-medium leading-relaxed">
                  {rec.action}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-surface-border">
                <p className="text-[11px] text-gray-500 font-normal">
                  <strong className="text-forest-900">Impact:</strong> {rec.impact}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick AI Assistant Call-to-Action Bar */}
      <div className="mt-2 p-3.5 rounded-xl bg-forest-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-forest-800 text-amber-300 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold font-serif leading-tight">
              Have specific questions about today's smog or family health?
            </div>
            <div className="text-xs text-forest-200">
              The Gemini-powered environmental assistant is armed with your live local telemetry.
            </div>
          </div>
        </div>
        <button
          onClick={onOpenAssistant}
          className="self-start sm:self-auto px-4 py-2 rounded-lg bg-white text-forest-950 text-xs font-bold hover:bg-forest-50 transition-colors shrink-0"
        >
          Ask Assistant Now
        </button>
      </div>
    </div>
  );
};

