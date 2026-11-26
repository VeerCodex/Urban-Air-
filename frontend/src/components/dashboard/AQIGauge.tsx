import React from 'react';
import { ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';
import { AQIBadge } from '../common/AQIBadge';

interface AQIGaugeProps {
  aqi: number;
  category: string;
  severity: string;
  color: string;
  healthAdvice: string;
  sensitiveGroups: string;
  maskRecommended: boolean;
}

export const AQIGauge: React.FC<AQIGaugeProps> = ({
  aqi,
  category,
  severity,
  color,
  healthAdvice,
  sensitiveGroups,
  maskRecommended,
}) => {
  // SVG gauge calculations
  // Max AQI on meter = 500
  const percentage = Math.min(100, Math.max(0, (aqi / 500) * 100));
  const strokeDashoffset = 251.2 - (251.2 * percentage) / 100;

  return (
    <div className="subtle-card p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-navy-950 font-serif">
              Current Air Quality Index
            </h3>
            <p className="text-xs text-gray-500">
              US EPA 40 CFR standard calculation
            </p>
          </div>
          <AQIBadge aqi={aqi} category={category} size="md" />
        </div>

        {/* Circular Gauge Representation */}
        <div className="flex flex-col sm:flex-row items-center gap-6 my-4">
          <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#E2E8E4"
                strokeWidth="9"
              />
              {/* Progress arc */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke={color}
                strokeWidth="9"
                strokeDasharray="251.2"
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-bold font-serif text-navy-950 leading-none">
                {aqi}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 mt-1">
                US AQI
              </span>
              <span
                className="text-xs font-bold mt-0.5"
                style={{ color }}
              >
                {severity}
              </span>
            </div>
          </div>

          {/* Severity & Contextual Health Guidance */}
          <div className="space-y-3 flex-1 text-sm">
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Health Advisory
              </div>
              <p className="text-navy-900 leading-relaxed font-medium">
                {healthAdvice}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-surface-soft border border-surface-border text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-navy-900">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Sensitive Population Alert</span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {sensitiveGroups}
              </p>
            </div>

            {/* Mask Recommendation */}
            <div className="flex items-center gap-2 pt-1">
              {maskRecommended ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-50 text-red-800 text-xs font-semibold border border-red-200">
                  <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                  N95 / FFP2 Respirator Recommended Outdoors
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-forest-50 text-forest-800 text-xs font-semibold border border-forest-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-forest-600" />
                  No Respiratory Protection Required
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AQI Scale Bar Legend */}
      <div className="pt-4 border-t border-surface-border mt-2">
        <div className="flex items-center justify-between text-[10px] text-gray-500 font-medium mb-1.5">
          <span>0 Good</span>
          <span>50 Mod</span>
          <span>100 Sensitive</span>
          <span>150 Unhealthy</span>
          <span>200 Very Unhealthy</span>
          <span>300+ Haz</span>
        </div>
        <div className="h-2 w-full rounded-full flex overflow-hidden">
          <div className="flex-1 bg-emerald-600" title="Good (0-50)" />
          <div className="flex-1 bg-yellow-500" title="Moderate (51-100)" />
          <div className="flex-1 bg-amber-600" title="Unhealthy for Sensitive (101-150)" />
          <div className="flex-1 bg-red-600" title="Unhealthy (151-200)" />
          <div className="flex-1 bg-purple-700" title="Very Unhealthy (201-300)" />
          <div className="flex-1 bg-purple-950" title="Hazardous (301-500)" />
        </div>
      </div>
    </div>
  );
};

