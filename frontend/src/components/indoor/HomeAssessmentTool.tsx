import React, { useState, useEffect } from 'react';
import { useAirQuality } from '../../context/AirQualityContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { api } from '../../services/api';
import { IndoorAssessmentResponse, HomeCharacteristics } from '../../types';
import {
  Home,
  Wind,
  ShieldCheck,
  Flame,
  CheckCircle2,
  Sparkles,
  Info,
  Loader2,
} from 'lucide-react';

export const HomeAssessmentTool: React.FC = () => {
  const { data } = useAirQuality();
  const { homeProfile, updateHomeProfile } = useUserPreferences();
  const [assessment, setAssessment] = useState<IndoorAssessmentResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAssessment = async (profile: HomeCharacteristics) => {
    setLoading(true);
    try {
      const outdoorAqi = data ? data.aqi : 120;
      const res = await api.getIndoorAssessment(profile, outdoorAqi);
      setAssessment(res);
    } catch (err) {
      console.error('Failed to assess indoor air:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssessment(homeProfile);
  }, [homeProfile, data]);

  return (
    <div className="space-y-8">
      {/* Interactive Home Configuration Card */}
      <div className="subtle-card p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-border pb-4">
          <div>
            <h3 className="text-lg font-bold text-navy-950 font-serif">
              Indoor Environmental Assessment Tool
            </h3>
            <p className="text-xs text-gray-500">
              Customize your household parameters to generate personalized air filtration protocols
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-50 text-forest-800 text-xs font-semibold border border-forest-200 self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4 text-forest-600" />
            <span>Outdoor AQI Reference: {data ? data.aqi : 120}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Residence Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-navy-900 block">
              Residence Type
            </label>
            <select
              value={homeProfile.home_type}
              onChange={(e) => updateHomeProfile({ home_type: e.target.value })}
              className="w-full text-xs py-2 px-3 rounded-lg border border-surface-border bg-surface-soft text-navy-900 focus:outline-none focus:border-forest-600"
            >
              <option value="Apartment">Apartment / High-rise</option>
              <option value="Independent House">Independent House</option>
              <option value="Studio">Studio Flat</option>
              <option value="Villa">Suburban Villa</option>
            </select>
          </div>

          {/* Area (sq. meters) */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-navy-900 block">
              Living Area: <span className="text-forest-700">{homeProfile.square_meters} m²</span>
            </label>
            <input
              type="range"
              min="30"
              max="250"
              step="5"
              value={homeProfile.square_meters}
              onChange={(e) => updateHomeProfile({ square_meters: Number(e.target.value) })}
              className="w-full accent-forest-700 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>30 m²</span>
              <span>250 m²</span>
            </div>
          </div>

          {/* Cooking Fuel */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-navy-900 block">
              Primary Kitchen Fuel
            </label>
            <select
              value={homeProfile.cooking_fuel}
              onChange={(e) => updateHomeProfile({ cooking_fuel: e.target.value })}
              className="w-full text-xs py-2 px-3 rounded-lg border border-surface-border bg-surface-soft text-navy-900 focus:outline-none focus:border-forest-600"
            >
              <option value="Induction / Electric">Induction / Electric Cooktop</option>
              <option value="Piped Gas">Piped Natural Gas (PNG)</option>
              <option value="LPG Cylinder">LPG Cylinder</option>
              <option value="Solid Fuel">Biomass / Solid Fuel</option>
            </select>
          </div>

          {/* Air Purifier Equipment */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-navy-900 block">
              HEPA Purifier Installed?
            </label>
            <div className="flex items-center gap-3 pt-1">
              <label className="flex items-center gap-1.5 text-xs text-navy-900 cursor-pointer">
                <input
                  type="radio"
                  name="has_purifier"
                  checked={homeProfile.has_hepa_purifier}
                  onChange={() => updateHomeProfile({ has_hepa_purifier: true, purifier_count: 1 })}
                  className="accent-forest-700"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center gap-1.5 text-xs text-navy-900 cursor-pointer">
                <input
                  type="radio"
                  name="has_purifier"
                  checked={!homeProfile.has_hepa_purifier}
                  onChange={() => updateHomeProfile({ has_hepa_purifier: false, purifier_count: 0 })}
                  className="accent-forest-700"
                />
                <span>No</span>
              </label>
            </div>
          </div>
        </div>

        {/* Checkbox toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-surface-border text-xs">
          <label className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-soft border border-surface-border cursor-pointer hover:bg-forest-50/50">
            <input
              type="checkbox"
              checked={homeProfile.has_exhaust_chimney}
              onChange={(e) => updateHomeProfile({ has_exhaust_chimney: e.target.checked })}
              className="accent-forest-700"
            />
            <span className="font-semibold text-navy-950">Kitchen Exhaust Chimney Installed</span>
          </label>

          <label className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-soft border border-surface-border cursor-pointer hover:bg-forest-50/50">
            <input
              type="checkbox"
              checked={homeProfile.has_sensitive_residents}
              onChange={(e) => updateHomeProfile({ has_sensitive_residents: e.target.checked })}
              className="accent-forest-700"
            />
            <span className="font-semibold text-navy-950">Children, Asthmatics, or Seniors</span>
          </label>

          <label className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-soft border border-surface-border cursor-pointer hover:bg-forest-50/50">
            <input
              type="checkbox"
              checked={homeProfile.dust_prone_area}
              onChange={(e) => updateHomeProfile({ dust_prone_area: e.target.checked })}
              className="accent-forest-700"
            />
            <span className="font-semibold text-navy-950">High Dust / Roadside Exposure</span>
          </label>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center p-8 gap-2 text-gray-500">
          <Loader2 className="w-5 h-5 animate-spin text-forest-700" />
          <span className="text-sm">Calculating clean air exchange rates and CADR requirements...</span>
        </div>
      )}

      {/* Assessment Output */}
      {assessment && !loading && (
        <div className="space-y-6">
          {/* Key Insights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Ventilation Window */}
            <div className="subtle-card p-5 border-l-4 border-l-forest-700 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Natural Airing Guidance
                </span>
                <h4 className="text-base font-bold text-navy-950 font-serif">
                  {assessment.can_open_windows ? 'Safe to Aerate Today' : 'Keep Windows Sealed Today'}
                </h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {assessment.recommended_ventilation_window}
                </p>
              </div>
              <div className="mt-3 pt-2 text-xs font-semibold text-forest-800">
                Duration: {assessment.ventilation_duration_minutes > 0 ? `${assessment.ventilation_duration_minutes} minutes max` : '0 minutes (high outdoor smog)'}
              </div>
            </div>

            {/* Purifier Sizing */}
            <div className="subtle-card p-5 border-l-4 border-l-teal-700 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Air Purifier Sizing
                </span>
                <h4 className="text-base font-bold text-navy-950 font-serif">
                  Required CADR: ~{assessment.recommended_cadr_m3h} m³/h
                </h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {assessment.purifier_sizing_explanation}
                </p>
              </div>
              <div className="mt-3 pt-2 text-xs font-semibold text-teal-800">
                Status: {assessment.purifier_status}
              </div>
            </div>

            {/* Cooking Safety */}
            <div className="subtle-card p-5 border-l-4 border-l-amber-700 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Kitchen Combustion Risk
                </span>
                <h4 className="text-base font-bold text-navy-950 font-serif">
                  Indoor Emission Control
                </h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {assessment.cooking_guidance}
                </p>
              </div>
              <div className="mt-3 pt-2 text-xs font-semibold text-amber-800">
                Dust Strategy: Wet micro-fiber wiping
              </div>
            </div>
          </div>

          {/* Room-by-Room Recommendations */}
          <div className="space-y-3">
            <h4 className="text-base font-bold text-navy-950 font-serif">
              Room-Wise Smog Defense Strategy
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {assessment.rooms.map((room, idx) => (
                <div key={idx} className="subtle-card p-5 space-y-3 bg-white">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-navy-950 font-serif">
                      {room.room_name}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        room.risk_level === 'Critical'
                          ? 'bg-rose-50 text-rose-800 border-rose-200'
                          : room.risk_level === 'High'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      }`}
                    >
                      {room.risk_level} Risk
                    </span>
                  </div>

                  <p className="text-xs text-navy-900 font-semibold leading-relaxed">
                    {room.key_recommendation}
                  </p>

                  <div className="p-2.5 rounded-lg bg-surface-soft border border-surface-border text-[11px] text-gray-600">
                    <strong className="text-forest-900">Primary Source: </strong>
                    <span>{room.primary_pollutant_source}</span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                      Action Checklist:
                    </span>
                    <ul className="space-y-1">
                      {room.checklist.map((c, i) => (
                        <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-forest-600 shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Maintenance Checklist */}
          <div className="subtle-card p-6 bg-surface-soft border border-surface-border space-y-3">
            <h4 className="text-base font-bold text-navy-950 font-serif">
              Household Winter Smog Maintenance Checklist
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-navy-900">
              {assessment.daily_action_checklist.map((act, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-surface-border">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{act}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-gray-400 pt-2 border-t border-surface-border">
              * Note: Indoor air quality estimates are modeled from EPA Clean Air guidelines and building science metrics. Real indoor measurements require certified particulate sensors.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

