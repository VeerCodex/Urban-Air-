import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, Search, X, Loader2, Check } from 'lucide-react';
import { useAirQuality } from '../../context/AirQualityContext';
import { LocationInfo } from '../../types';

interface LocationPickerProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_CITIES: LocationInfo[] = [
  { name: 'New Delhi', latitude: 28.6139, longitude: 77.2090, country: 'India', admin1: 'Delhi' },
  { name: 'London', latitude: 51.5074, longitude: -0.1278, country: 'United Kingdom', admin1: 'England' },
  { name: 'New York', latitude: 40.7128, longitude: -74.0060, country: 'United States', admin1: 'New York' },
  { name: 'Tokyo', latitude: 35.6762, longitude: 139.6503, country: 'Japan', admin1: 'Tokyo' },
  { name: 'Los Angeles', latitude: 34.0522, longitude: -118.2437, country: 'United States', admin1: 'California' },
  { name: 'Paris', latitude: 48.8566, longitude: 2.3522, country: 'France', admin1: 'Île-de-France' },
  { name: 'Beijing', latitude: 39.9042, longitude: 116.4074, country: 'China', admin1: 'Beijing' },
  { name: 'Mumbai', latitude: 19.0760, longitude: 72.8777, country: 'India', admin1: 'Maharashtra' },
];

export const LocationPicker: React.FC<LocationPickerProps> = ({ isOpen, onClose }) => {
  const { location, setLocation, detectBrowserLocation, searchLocations } = useAirQuality();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationInfo[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const searchTimeoutRef = useRef<any>(null);

  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    setIsSearching(true);
    searchTimeoutRef.current = setTimeout(async () => {
      const searchRes = await searchLocations(query);
      setResults(searchRes);
      setIsSearching(false);
    }, 350);

    return () => {
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    };
  }, [query, searchLocations]);

  if (!isOpen) return null;

  const handleSelect = (loc: LocationInfo) => {
    setLocation(loc);
    onClose();
  };

  const handleDetect = async () => {
    setIsDetecting(true);
    await detectBrowserLocation();
    setIsDetecting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/40 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-surface-border overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-surface-border bg-surface-soft">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-forest-100 text-forest-800 rounded-lg">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-navy-900 leading-tight">Change Location</h2>
              <p className="text-xs text-forest-700">Real-time localized air quality intelligence</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-navy-900 rounded-lg hover:bg-surface transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search input & Geolocation */}
        <div className="p-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any global city or region..."
              className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-surface-border bg-surface-soft focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600/20 focus:border-forest-600 transition-all"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            onClick={handleDetect}
            disabled={isDetecting}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-forest-600 text-forest-800 bg-forest-50 hover:bg-forest-100 transition-colors text-sm font-semibold"
          >
            {isDetecting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Navigation className="w-4 h-4 text-forest-600" />
            )}
            <span>Use My Exact Geolocation</span>
          </button>

          {/* Search Results */}
          {isSearching && (
            <div className="flex items-center justify-center py-6 text-gray-400 gap-2 text-sm">
              <Loader2 className="w-4 h-4 animate-spin text-forest-600" />
              <span>Locating global meteorological stations...</span>
            </div>
          )}

          {!isSearching && results.length > 0 && (
            <div className="space-y-1 max-h-48 overflow-y-auto">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 px-2 py-1">
                Search Results
              </p>
              {results.map((r, i) => (
                <button
                  key={`${r.name}-${r.latitude}-${i}`}
                  onClick={() => handleSelect(r)}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg text-left hover:bg-forest-50 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-forest-600" />
                    <div>
                      <span className="text-sm font-semibold text-navy-900 group-hover:text-forest-800">
                        {r.name}
                      </span>
                      <span className="text-xs text-gray-500 ml-2">
                        {[r.admin1, r.country].filter(Boolean).join(', ')}
                      </span>
                    </div>
                  </div>
                  {location.name === r.name && (
                    <Check className="w-4 h-4 text-forest-600" />
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Popular Cities */}
          {results.length === 0 && !isSearching && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 px-1 mb-2">
                Major Monitored Cities
              </p>
              <div className="grid grid-cols-2 gap-2">
                {POPULAR_CITIES.map((c) => {
                  const isCurrent = location.name === c.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => handleSelect(c)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border text-left text-sm transition-all ${
                        isCurrent
                          ? 'border-forest-600 bg-forest-50 font-bold text-forest-900'
                          : 'border-surface-border bg-surface hover:bg-forest-50/50 hover:border-forest-200 text-navy-900'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{c.name}</div>
                        <div className="text-xs text-gray-500">{c.country}</div>
                      </div>
                      {isCurrent && <Check className="w-4 h-4 text-forest-600" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

