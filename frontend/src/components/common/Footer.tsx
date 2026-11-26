import React from 'react';
import { Shield, Sparkles, ExternalLink, Leaf } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-forest-950 text-white mt-20 border-t border-forest-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-forest-800 flex items-center justify-center p-1.5 shadow-sm">
                <img src="/logo.svg" alt="Urban Air" className="w-full h-full" />
              </div>
              <div>
                <span className="text-lg font-bold font-serif tracking-tight text-white">
                  Urban Air Quality Assistant
                </span>
                <span className="block text-xs text-forest-300">
                  Intelligent Winter Smog & Respiratory Defense Platform
                </span>
              </div>
            </div>
            <p className="text-sm text-forest-200/80 max-w-md leading-relaxed">
              Designed to help urban communities and vulnerable households navigate severe winter smog,
              reduce exposure to toxic particulates (PM2.5, PM10), optimize indoor air, and adopt high-impact low-emission routines.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-forest-900 text-forest-200 text-xs border border-forest-800">
                <Shield className="w-3.5 h-3.5 text-forest-400" />
                Evidence-Based Guidance
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-forest-900 text-forest-200 text-xs border border-forest-800">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Gemini GenAI Powered
              </span>
            </div>
          </div>

          {/* Platform Sections */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-forest-400 mb-3">
              Core Modules
            </h4>
            <ul className="space-y-2 text-sm text-forest-200">
              <li>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="hover:text-white transition-colors"
                >
                  Live AQI Dashboard
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('air-quality')}
                  className="hover:text-white transition-colors"
                >
                  Atmospheric Pollutants & Trends
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('assistant')}
                  className="hover:text-white transition-colors"
                >
                  GenAI Smog Assistant
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('recommendations')}
                  className="hover:text-white transition-colors"
                >
                  Smart Routine Planner
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('indoor')}
                  className="hover:text-white transition-colors"
                >
                  Indoor Air Quality & Purifiers
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('sustainability')}
                  className="hover:text-white transition-colors"
                >
                  Impact & Carbon Tracker
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('community')}
                  className="hover:text-white transition-colors"
                >
                  Community Action & Challenges
                </button>
              </li>
            </ul>
          </div>

          {/* Telemetry & Standards */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-forest-400 mb-3">
              Data & Verification
            </h4>
            <div className="space-y-2 text-xs text-forest-200/90 leading-relaxed">
              <p>
                <strong className="text-white">Meteorological Data:</strong> Provided live via Open-Meteo Air Quality & Forecasting APIs.
              </p>
              <p>
                <strong className="text-white">AQI Standard:</strong> US EPA 40 CFR Part 58 Breakpoint Table and European CAQI.
              </p>
              <p>
                <strong className="text-white">Health Baselines:</strong> WHO Global Air Quality Guidelines (2021).
              </p>
              <p>
                <strong className="text-white">Emissions Modeling:</strong> EPA & BEIS Greenhouse Gas Equivalencies.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-forest-900 flex flex-col sm:flex-row items-center justify-between text-xs text-forest-300 gap-4">
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4 text-forest-400" />
            <span>Urban Air Quality Assistant © {new Date().getFullYear()} • PromptWars Challenge 6 | Hack2Skill</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setActiveTab('about')}
              className="hover:text-white transition-colors"
            >
              Methodology & Architecture
            </button>
            <span className="text-forest-400">Strictly Non-Fabricated Data</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

