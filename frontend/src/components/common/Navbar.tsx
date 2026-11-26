import React, { useState } from 'react';
import {
  Wind,
  LayoutDashboard,
  Bot,
  CalendarCheck,
  Home,
  Users,
  Info,
  MapPin,
  Menu,
  X,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useAirQuality } from '../../context/AirQualityContext';
import { LocationPicker } from './LocationPicker';
import { AQIBadge } from './AQIBadge';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const { data, location, loading, refreshData } = useAirQuality();
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'air-quality', label: 'Air Quality', icon: Wind },
    { id: 'assistant', label: 'AI Assistant', icon: Bot, isAIFeature: true },
    { id: 'recommendations', label: 'Daily Routines', icon: CalendarCheck },
    { id: 'indoor', label: 'Indoor Air', icon: Home },
    { id: 'sustainability', label: 'Impact Tracker', icon: Sparkles },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'about', label: 'About', icon: Info },
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshData();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-border">
        {/* Top Info Bar */}
        <div className="bg-forest-950 text-white text-xs py-1.5 px-4 sm:px-8 border-b border-forest-900">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-forest-400 animate-pulse" />
              <span className="font-medium tracking-wide">
                PromptWars 6 • Urban Smog Navigation System
              </span>
              <span className="hidden md:inline text-forest-300">
                | Open-Meteo Verified Environmental Telemetry
              </span>
            </div>
            <div className="flex items-center gap-4">
              {data && (
                <span className="text-forest-200">
                  Updated: <span className="text-white">{data.last_updated.split(' ')[1] || 'Live'}</span>
                </span>
              )}
              <button
                onClick={handleRefresh}
                className="hover:text-forest-300 flex items-center gap-1 transition-colors"
                title="Refresh Air Quality Telemetry"
              >
                <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Sync</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-18 flex items-center justify-between">
          {/* Logo & Brand */}
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center p-1.5 shadow-md shadow-forest-900/10 group-hover:scale-105 transition-transform">
              <img src="/logo.svg" alt="Urban Air Quality Assistant Logo" className="w-full h-full" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold tracking-tight text-forest-950 font-serif">
                  Urban Air
                </span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-forest-100 text-forest-800 font-semibold tracking-wider uppercase">
                  Assistant
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-normal -mt-0.5 tracking-tight">
                Smog Protection & Environmental Intelligence
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-forest-900 text-white shadow-sm'
                      : 'text-navy-900 hover:text-forest-900 hover:bg-forest-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-forest-200' : 'text-forest-700'}`} />
                  <span>{item.label}</span>
                  {item.isAIFeature && (
                    <span className="text-[10px] font-bold px-1.5 py-0.2 bg-forest-700 text-forest-100 rounded-full">
                      GenAI
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Location & Mobile Action */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-2 py-1.5 px-3 rounded-xl border border-surface-border bg-surface-soft hover:bg-forest-50/70 hover:border-forest-300 transition-all text-left"
            >
              <MapPin className="w-4 h-4 text-forest-700 shrink-0" />
              <div className="hidden sm:block">
                <div className="text-xs font-semibold text-navy-950 leading-none">
                  {location.name}
                </div>
                <div className="text-[10px] text-gray-500 leading-none mt-0.5">
                  Click to change
                </div>
              </div>
              {data && (
                <div className="ml-1">
                  <AQIBadge
                    aqi={data.aqi}
                    category={data.category}
                    size="sm"
                    showNumber={true}
                  />
                </div>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-surface-border text-navy-900 hover:bg-surface-soft"
              aria-label="Toggle mobile navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-surface-border bg-white px-4 py-3 space-y-1 shadow-lg animate-fade-in">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-forest-900 text-white font-bold'
                      : 'text-navy-900 hover:bg-forest-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-forest-200' : 'text-forest-700'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.isAIFeature && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 bg-forest-800 text-forest-100 rounded-full">
                      Gemini
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Location Modal */}
      <LocationPicker
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </>
  );
};

