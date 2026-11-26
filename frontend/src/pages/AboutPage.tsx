import React from 'react';
import { Info, Shield, Sparkles, Database, Server, Code, CheckCircle, ExternalLink } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="border-b border-surface-border pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Info className="w-4 h-4 text-forest-700" />
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
            PromptWars – Challenge 6 | Hack2Skill
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
          About Urban Air Quality Assistant
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Engineering an intelligent, AI-powered environmental assistant for winter smog resilience
        </p>
      </div>

      {/* Mission & Problem Statement */}
      <div className="subtle-card p-6 space-y-4 bg-white">
        <h3 className="text-lg font-bold font-serif text-navy-950">
          The Problem: Severe Winter Smog & Urban Exposure
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed font-sans">
          During winter across major urban basins, cold nocturnal boundary layers produce <strong>thermal inversions</strong> that trap vehicular exhaust, industrial fumes, and particulate matter (PM2.5, PM10) close to ground level. Families and sensitive populations often face acute respiratory risks without clear, actionable guidance on when to aerate homes, which respirators actually work, or how to systematically reduce their own pollution footprints.
        </p>
        <p className="text-sm text-gray-700 leading-relaxed font-sans">
          <strong>Urban Air Quality Assistant</strong> was designed as a production-grade, AI-powered web platform that bridges atmospheric science with practical household defense: dynamically adapting daily routines, sizing HEPA filtration systems, and calculating tangible avoided carbon emissions.
        </p>
      </div>

      {/* Technical Architecture & Stack */}
      <div className="subtle-card p-6 space-y-4">
        <h3 className="text-lg font-bold font-serif text-navy-950">
          System Architecture & Modern Tech Stack
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Frontend */}
          <div className="p-4 rounded-xl bg-surface-soft border border-surface-border space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm text-navy-950">
              <Code className="w-4 h-4 text-forest-700" />
              <span>Frontend Architecture</span>
            </div>
            <ul className="space-y-1.5 text-gray-600">
              <li>• <strong>React 18 & Vite:</strong> Ultra-fast modern build tooling.</li>
              <li>• <strong>TypeScript:</strong> Comprehensive type safety and strict schema alignment.</li>
              <li>• <strong>Tailwind CSS:</strong> Deep forest green and dark navy palette with Times New Roman typography.</li>
              <li>• <strong>Recharts & Lucide:</strong> Diurnal area charts and crisp environmental telemetry icons.</li>
              <li>• <strong>LocalStorage Context:</strong> Offline-resilient persistence for home parameters and routines.</li>
            </ul>
          </div>

          {/* Backend */}
          <div className="p-4 rounded-xl bg-surface-soft border border-surface-border space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm text-navy-950">
              <Server className="w-4 h-4 text-forest-700" />
              <span>Backend Architecture</span>
            </div>
            <ul className="space-y-1.5 text-gray-600">
              <li>• <strong>Python FastAPI:</strong> High-performance async RESTful API architecture.</li>
              <li>• <strong>Pydantic v2 Validation:</strong> Strict validation of atmospheric payloads and chat models.</li>
              <li>• <strong>In-Memory TTL Caching:</strong> Throttles external API requests to reduce latency.</li>
              <li>• <strong>Modular Service Pattern:</strong> Clear separation between OpenMeteoService, GeminiService, and RecommendationEngine.</li>
              <li>• <strong>Automated Pytest Suite:</strong> Comprehensive unit and integration testing.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* AI & Security Principles */}
      <div className="subtle-card p-6 space-y-4 bg-white">
        <h3 className="text-lg font-bold font-serif text-navy-950">
          AI Engineering & Security Commitments
        </h3>
        <div className="space-y-3 text-xs text-gray-700 leading-relaxed">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-soft border border-surface-border">
            <Shield className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
            <div>
              <strong className="text-navy-950 block mb-0.5">Zero Frontend Secret Exposure:</strong>
              Google Gemini API keys are strictly confined to backend environment variables. The client communicates solely with backend proxy endpoints.
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-soft border border-surface-border">
            <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-navy-950 block mb-0.5">Certified Expert Rules Engine Fallback:</strong>
              If an external AI key is absent or third-party gateways experience downtime, the assistant seamlessly falls back to an expert environmental rules engine with clear transparency labeling.
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-soft border border-surface-border">
            <Database className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
            <div>
              <strong className="text-navy-950 block mb-0.5">Strictly Non-Fabricated Data:</strong>
              Measurements are ingested directly from Open-Meteo atmospheric observation networks. Calculated emissions are transparently cited using EPA emission factors.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

