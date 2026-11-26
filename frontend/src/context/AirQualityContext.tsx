import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ComprehensiveAirQualityResponse, LocationInfo } from '../types';
import { api } from '../services/api';

interface AirQualityContextType {
  data: ComprehensiveAirQualityResponse | null;
  location: LocationInfo;
  loading: boolean;
  error: string | null;
  setLocation: (loc: LocationInfo) => void;
  refreshData: () => Promise<void>;
  detectBrowserLocation: () => Promise<void>;
  searchLocations: (q: string) => Promise<LocationInfo[]>;
}

const DEFAULT_LOCATION: LocationInfo = {
  name: 'New Delhi',
  latitude: 28.6139,
  longitude: 77.2090,
  country: 'India',
  admin1: 'Delhi',
};

const AirQualityContext = createContext<AirQualityContextType | undefined>(undefined);

export const AirQualityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocationState] = useState<LocationInfo>(() => {
    try {
      const saved = localStorage.getItem('aura_preferred_location');
      return saved ? JSON.parse(saved) : DEFAULT_LOCATION;
    } catch {
      return DEFAULT_LOCATION;
    }
  });

  const [data, setData] = useState<ComprehensiveAirQualityResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (loc: LocationInfo) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getAirQuality(
        loc.latitude,
        loc.longitude,
        loc.name,
        loc.country,
        loc.admin1
      );
      setData(response);
    } catch (err: any) {
      console.error('Failed to load air quality:', err);
      setError('Could not connect to live air-quality backend. Using local environmental intelligence.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(location);
  }, [location, fetchData]);

  const setLocation = (newLoc: LocationInfo) => {
    setLocationState(newLoc);
    try {
      localStorage.setItem('aura_preferred_location', JSON.stringify(newLoc));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  };

  const detectBrowserLocation = async () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const newLoc: LocationInfo = {
          name: 'My Current Location',
          latitude: Number(lat.toFixed(4)),
          longitude: Number(lon.toFixed(4)),
          country: '',
          admin1: '',
        };
        setLocation(newLoc);
      },
      (err) => {
        console.warn('Geolocation denied or unavailable:', err.message);
        setError('Location permission denied or unavailable. Please search your city manually.');
        setLoading(false);
      },
      { timeout: 10000 }
    );
  };

  const searchLocations = async (q: string): Promise<LocationInfo[]> => {
    if (!q || q.trim().length < 2) return [];
    try {
      return await api.searchLocations(q.trim());
    } catch {
      return [];
    }
  };

  const refreshData = async () => {
    await fetchData(location);
  };

  return (
    <AirQualityContext.Provider
      value={{
        data,
        location,
        loading,
        error,
        setLocation,
        refreshData,
        detectBrowserLocation,
        searchLocations,
      }}
    >
      {children}
    </AirQualityContext.Provider>
  );
};

export const useAirQuality = () => {
  const context = useContext(AirQualityContext);
  if (!context) {
    throw new Error('useAirQuality must be used within an AirQualityProvider');
  }
  return context;
};

