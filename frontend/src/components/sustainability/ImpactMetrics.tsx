import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { ImpactSummaryResponse } from '../../types';
import {
  Leaf,
  TreeDeciduous,
  Fuel,
  ShieldCheck,
  TrendingUp,
  Info,
  Plus,
  Bike,
  Zap,
  Loader2,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const ImpactMetrics: React.FC = () => {
  const { userActivities, logUserActivity } = useUserPreferences();
  const [summary, setSummary] = useState<ImpactSummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);

  // Quick Trip Calculator state
  const [transitKm, setTransitKm] = useState(12);
  const [transitMode, setTransitMode] = useState('metro');
  const [calculatedSaving, setCalculatedSaving] = useState(1.85);

  useEffect(() => {
    const fetchSummary = async () => {
      setLoading(true);
      try {
        const res = await api.getSustainabilitySummary();
        setSummary(res);
      } catch (err) {
        console.error('Failed to load sustainability summary:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  // Update calculator preview
  useEffect(() => {
    // 0.192 kg CO2 / km solo car, 0.038 metro, 0 walk/bike
    if (transitMode === 'metro' || transitMode === 'bus') {
      setCalculatedSaving(Number((transitKm * (0.192 - 0.038)).toFixed(2)));
    } else {
      setCalculatedSaving(Number((transitKm * 0.192).toFixed(2)));
    }
  }, [transitKm, transitMode]);

  const handleLogTrip = () => {
    const modeName = transitMode === 'metro' ? 'Metro / Train' : transitMode === 'bus' ? 'Electric Bus' : 'Cycling / Walking';
    logUserActivity(
      `${modeName} Journey (${transitKm} km)`,
      'transit',
      calculatedSaving,
      `Avoided solo vehicle driving`
    );
  };

  if (loading) {
    return (
      <div className="subtle-card p-12 flex flex-col items-center justify-center gap-3 text-gray-500">
        <Loader2 className="w-6 h-6 animate-spin text-forest-700" />
        <span className="text-sm">Loading sustainability impact models...</span>
      </div>
    );
  }

  if (!summary) return null;

  // Add custom user activity savings to total
  const additionalCo2 = userActivities.reduce((acc, curr) => acc + curr.co2_saved_kg, 0);
  const totalCo2 = Number((summary.total_co2_saved_kg + additionalCo2).toFixed(2));
  const treeEquivalent = Number((totalCo2 / 21.77).toFixed(2));
  const fuelSaved = Number((totalCo2 / 2.31).toFixed(1));

  return (
    <div className="space-y-8">
      {/* Top Level Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total CO2 Avoided */}
        <div className="subtle-card p-5 border-l-4 border-l-emerald-600 bg-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500">
              Estimated CO₂ Avoided
            </span>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
              <Leaf className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-serif text-navy-950">
            {totalCo2} <span className="text-sm font-normal text-gray-500 font-sans">kg</span>
          </div>
          <p className="text-[11px] text-emerald-800 font-medium mt-1">
            Modeled from personal transit & energy choices
          </p>
        </div>

        {/* Tree Equivalent */}
        <div className="subtle-card p-5 border-l-4 border-l-forest-800 bg-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500">
              Urban Tree Absorption
            </span>
            <div className="p-2 rounded-lg bg-forest-50 text-forest-800">
              <TreeDeciduous className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-serif text-navy-950">
            {treeEquivalent} <span className="text-sm font-normal text-gray-500 font-sans">trees/yr</span>
          </div>
          <p className="text-[11px] text-forest-800 font-medium mt-1">
            Annualized biological carbon equivalent
          </p>
        </div>

        {/* Fuel Saved */}
        <div className="subtle-card p-5 border-l-4 border-l-teal-600 bg-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500">
              Gasoline Equivalent
            </span>
            <div className="p-2 rounded-lg bg-teal-50 text-teal-700">
              <Fuel className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-serif text-navy-950">
            {fuelSaved} <span className="text-sm font-normal text-gray-500 font-sans">liters</span>
          </div>
          <p className="text-[11px] text-teal-800 font-medium mt-1">
            Conserved fossil combustion volume
          </p>
        </div>

        {/* Clean Air Protected Hours */}
        <div className="subtle-card p-5 border-l-4 border-l-blue-600 bg-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500">
              Clean Air Hours Protected
            </span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold font-serif text-navy-950">
            {summary.clean_air_hours_protected} <span className="text-sm font-normal text-gray-500 font-sans">hrs</span>
          </div>
          <p className="text-[11px] text-blue-800 font-medium mt-1">
            Family breathing sanctuary maintenance
          </p>
        </div>
      </div>

      {/* Charts & Interactive Trip Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Chart */}
        <div className="subtle-card p-6 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-navy-950 font-serif">
                Weekly Avoided Emissions Trend
              </h4>
              <p className="text-xs text-gray-500">
                Modeled daily CO₂ reductions across transit and energy conservation
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
              Last 7 Days
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary.weekly_breakdown} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8E4" />
                <XAxis dataKey="day" tickLine={false} axisLine={{ stroke: '#E2E8E4' }} tick={{ fill: '#718096', fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={{ stroke: '#E2E8E4' }} tick={{ fill: '#718096', fontSize: 12 }} />
                <Tooltip
                  formatter={(val: any) => [`${val} kg CO₂`, 'Avoided']}
                  contentStyle={{ backgroundColor: '#0B1728', borderColor: '#1B2A4A', borderRadius: '0.75rem', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="transport_kg" name="Clean Transit" stackId="a" fill="#1E6B43" radius={[0, 0, 0, 0]} />
                <Bar dataKey="energy_kg" name="Household Energy" stackId="a" fill="#5EA781" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-6 text-xs text-gray-600 pt-2 border-t border-surface-border">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-forest-700" />
              <span>Clean Transit Choices</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-forest-400" />
              <span>Household Energy Savings</span>
            </div>
          </div>
        </div>

        {/* Interactive Trip Logging Calculator */}
        <div className="subtle-card p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Bike className="w-4 h-4 text-forest-700" />
              <h4 className="text-base font-bold text-navy-950 font-serif">
                Log a Clean Transit Choice
              </h4>
            </div>
            <p className="text-xs text-gray-500">
              Calculate instant emission savings by ditching single-occupancy driving
            </p>

            <div className="space-y-3.5 mt-4">
              <div>
                <label className="text-xs font-bold text-navy-900 block mb-1">
                  Trip Distance: <span className="text-forest-700">{transitKm} km</span>
                </label>
                <input
                  type="range"
                  min="2"
                  max="50"
                  step="1"
                  value={transitKm}
                  onChange={(e) => setTransitKm(Number(e.target.value))}
                  className="w-full accent-forest-700 cursor-pointer"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-navy-900 block mb-1">
                  Alternative Mode
                </label>
                <select
                  value={transitMode}
                  onChange={(e) => setTransitMode(e.target.value)}
                  className="w-full text-xs py-2 px-3 rounded-lg border border-surface-border bg-surface-soft text-navy-900 focus:outline-none focus:border-forest-600"
                >
                  <option value="metro">Metro / Electric Rail</option>
                  <option value="bus">Public Bus</option>
                  <option value="bike">Bicycle / Electric Bike</option>
                  <option value="walk">Walking</option>
                </select>
              </div>

              {/* Calculated Result Card */}
              <div className="p-3.5 rounded-xl bg-forest-50 border border-forest-200 text-center">
                <span className="text-[11px] font-semibold text-forest-800 block">
                  Avoided Greenhouse Emissions
                </span>
                <span className="text-2xl font-bold font-serif text-forest-950">
                  {calculatedSaving} kg CO₂
                </span>
                <span className="text-[10px] text-gray-500 block mt-0.5">
                  Compared to average petrol sedan
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogTrip}
            className="w-full py-2.5 px-4 rounded-xl bg-forest-900 text-white text-xs font-bold hover:bg-forest-950 transition-colors flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add to My Impact Ledger</span>
          </button>
        </div>
      </div>

      {/* Activity Ledger & Transparent Calculation Methodology */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="subtle-card p-6 space-y-3">
          <h4 className="text-base font-bold text-navy-950 font-serif">
            Recent Eco-Activity Ledger
          </h4>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {[...userActivities, ...summary.recent_activities].slice(0, 6).map((act, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl bg-surface-soft border border-surface-border text-xs"
              >
                <div>
                  <div className="font-bold text-navy-950">{act.title}</div>
                  <div className="text-[11px] text-gray-500">{act.unit_description}</div>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-emerald-800">+{act.co2_saved_kg} kg</span>
                  <div className="text-[10px] text-gray-400">{act.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Methodology & Assumptions (Strictly transparent) */}
        <div className="subtle-card p-6 space-y-3 bg-surface-soft">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-forest-700" />
            <h4 className="text-base font-bold text-navy-950 font-serif">
              Calculation Methodology & Scientific Baselines
            </h4>
          </div>
          <div className="space-y-2 text-xs text-gray-600 leading-relaxed">
            {Object.entries(summary.calculation_methodology).map(([k, v]) => (
              <div key={k} className="p-2 rounded-lg bg-white border border-surface-border">
                <strong className="text-navy-950">{k}: </strong>
                <span>{v}</span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-400 italic pt-1">
            All environmental impacts are calculated using standard emission coefficients and clearly labeled as estimates.
          </p>
        </div>
      </div>
    </div>
  );
};

