import React from 'react';
import { AlertOctagon, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface SmogAlertBannerProps {
  aqi: number;
  severity: string;
  cityName: string;
  onOpenAssistant: () => void;
  onOpenRoutines: () => void;
}

export const SmogAlertBanner: React.FC<SmogAlertBannerProps> = ({
  aqi,
  severity,
  cityName,
  onOpenAssistant,
  onOpenRoutines,
}) => {
  if (aqi < 120) return null;

  const isSevere = aqi > 200;

  return (
    <div
      className={`p-5 rounded-2xl border mb-6 transition-all ${
        isSevere
          ? 'bg-rose-950/10 border-rose-300 text-rose-950 shadow-sm'
          : 'bg-amber-950/5 border-amber-300 text-amber-950 shadow-sm'
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`p-2.5 rounded-xl shrink-0 ${
              isSevere ? 'bg-rose-600 text-white' : 'bg-amber-600 text-white'
            }`}
          >
            <AlertOctagon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/80 border border-current">
                Smog Advisory Notice
              </span>
              <span className="text-xs font-semibold opacity-80">
                {cityName} • US AQI {aqi} ({severity})
              </span>
            </div>
            <h4 className="text-lg font-bold font-serif mt-1 leading-snug">
              {isSevere
                ? 'Severe Winter Smog Episode: Implement Immediate Exposure Safeguards'
                : 'Elevated Particulate Warning: Limit Prolonged Outdoor Exertion'}
            </h4>
            <p className="text-xs text-gray-700 max-w-2xl mt-1 leading-relaxed">
              Fine inhalable PM2.5 concentrations are significantly above safe WHO baseline. Keep living
              spaces sealed, operate certified HEPA purifiers, and wear a well-fitted N95 respirator if outdoor transit is mandatory.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenAssistant}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest-900 text-white text-xs font-bold hover:bg-forest-950 transition-colors shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-forest-200" />
            <span>Consult AI Assistant</span>
          </button>
          <button
            onClick={onOpenRoutines}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-surface-border text-navy-950 text-xs font-bold hover:bg-surface-soft transition-colors"
          >
            <span>Smog Routine</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

