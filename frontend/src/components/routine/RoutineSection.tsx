import React, { useState, useEffect } from 'react';
import { DailyRoutinePlan, RoutineItem } from '../../types';
import { api } from '../../services/api';
import { useAirQuality } from '../../context/AirQualityContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { Sun, CloudSun, Moon, Check, Sparkles, AlertCircle, Leaf, Loader2 } from 'lucide-react';

export const RoutineSection: React.FC = () => {
  const { data, location } = useAirQuality();
  const { completedRoutines, toggleRoutineCompleted, logUserActivity } = useUserPreferences();
  const [plan, setPlan] = useState<DailyRoutinePlan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoutine = async () => {
      setLoading(true);
      try {
        const aqi = data ? data.aqi : 85;
        const res = await api.getRoutine(aqi, location.name);
        setPlan(res);
      } catch (err) {
        console.error('Failed to load routine:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoutine();
  }, [data, location]);

  const handleToggle = (item: RoutineItem) => {
    const isNowCompleted = !completedRoutines[item.id];
    toggleRoutineCompleted(item.id);

    if (isNowCompleted && item.co2_impact_kg > 0) {
      logUserActivity(
        `Completed: ${item.title}`,
        item.category.toLowerCase(),
        item.co2_impact_kg,
        item.action
      );
    }
  };

  if (loading) {
    return (
      <div className="subtle-card p-12 flex flex-col items-center justify-center gap-3 text-gray-500">
        <Loader2 className="w-6 h-6 animate-spin text-forest-700" />
        <span className="text-sm font-medium">
          Generating personalized smog-resilient daily routine...
        </span>
      </div>
    );
  }

  if (!plan) return null;

  const renderRoutineGroup = (title: string, icon: any, items: RoutineItem[], bgClass: string) => {
    const Icon = icon;
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${bgClass}`}>
            <Icon className="w-4 h-4" />
          </div>
          <h4 className="text-base font-bold text-navy-950 font-serif">{title}</h4>
          <span className="text-xs text-gray-400">({items.length} actions)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((item) => {
            const isDone = !!completedRoutines[item.id];
            return (
              <div
                key={item.id}
                className={`subtle-card p-5 flex flex-col justify-between transition-all ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : 'hover:border-forest-300 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-forest-100 text-forest-900 border border-forest-200">
                      {item.category}
                    </span>
                    <button
                      onClick={() => handleToggle(item)}
                      className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-colors ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-gray-300 hover:border-forest-600 bg-white'
                      }`}
                      title={isDone ? 'Mark as incomplete' : 'Mark as completed'}
                    >
                      {isDone && <Check className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <h5
                    className={`text-sm font-bold font-serif leading-snug mb-1 ${
                      isDone ? 'line-through text-gray-500' : 'text-navy-950'
                    }`}
                  >
                    {item.title}
                  </h5>

                  <p className="text-xs text-navy-900 leading-relaxed font-medium mb-3">
                    {item.action}
                  </p>

                  <div className="space-y-1.5 text-xs text-gray-600 bg-surface-soft p-3 rounded-xl border border-surface-border">
                    <div>
                      <strong className="text-forest-950">Why this matters: </strong>
                      <span>{item.reason}</span>
                    </div>
                    <div>
                      <strong className="text-forest-950">Expected Benefit: </strong>
                      <span>{item.expected_benefit}</span>
                    </div>
                  </div>

                  {/* Practical steps */}
                  <div className="mt-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                      Action Checklist:
                    </span>
                    <ul className="space-y-1">
                      {item.practical_steps.map((step, idx) => (
                        <li key={idx} className="text-[11px] text-gray-600 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-forest-600 shrink-0" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-surface-border flex items-center justify-between text-xs">
                  {item.co2_impact_kg > 0 ? (
                    <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold">
                      <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                      Avoids ~{item.co2_impact_kg} kg CO₂
                    </span>
                  ) : (
                    <span className="text-gray-400 text-[11px]">
                      Health Protection Protocol
                    </span>
                  )}
                  <span
                    className={`text-[11px] font-semibold ${
                      isDone ? 'text-emerald-700' : 'text-gray-400'
                    }`}
                  >
                    {isDone ? 'Completed' : 'Pending'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Routine Advisory Banner */}
      <div className="subtle-card p-6 bg-surface-soft border border-forest-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
                {plan.date} • Personalized Smog Plan
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-forest-100 text-forest-900 font-semibold">
                AQI {plan.aqi_level} ({plan.severity})
              </span>
            </div>
            <h3 className="text-lg font-bold font-serif text-navy-950">
              {plan.overall_advisory}
            </h3>
          </div>
          <div className="p-3.5 rounded-xl bg-forest-900 text-white shrink-0 text-center sm:text-right">
            <span className="text-xs text-forest-200 block">Total Potential Day Impact</span>
            <span className="text-xl font-bold font-serif text-emerald-300">
              {plan.total_potential_co2_saving_kg} kg CO₂
            </span>
            <span className="text-[10px] text-forest-300 block">
              via clean transit & energy conservation
            </span>
          </div>
        </div>
      </div>

      {/* Routine Blocks */}
      {renderRoutineGroup(
        'Morning Protocol & Commute (06:00 – 11:30)',
        Sun,
        plan.morning,
        'bg-amber-100 text-amber-800'
      )}

      {renderRoutineGroup(
        'Afternoon Energy & Indoor Air (12:00 – 17:00)',
        CloudSun,
        plan.afternoon,
        'bg-blue-100 text-blue-800'
      )}

      {renderRoutineGroup(
        'Evening Recovery & Filtration (17:30 – 22:30)',
        Moon,
        plan.evening,
        'bg-indigo-100 text-indigo-800'
      )}
    </div>
  );
};

