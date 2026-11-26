import React, { createContext, useContext, useState, useEffect } from 'react';
import { HomeCharacteristics } from '../types';

interface ActivityLog {
  id: string;
  activity_type: string;
  title: string;
  co2_saved_kg: number;
  unit_description: string;
  timestamp: string;
}

interface UserPreferencesContextType {
  homeProfile: HomeCharacteristics;
  updateHomeProfile: (updates: Partial<HomeCharacteristics>) => void;
  completedRoutines: Record<string, boolean>;
  toggleRoutineCompleted: (id: string) => void;
  completedChallenges: string[];
  toggleChallengeJoined: (id: string) => void;
  customPledges: string[];
  addCustomPledge: (pledge: string) => void;
  userActivities: ActivityLog[];
  logUserActivity: (title: string, type: string, co2: number, desc: string) => void;
}

const DEFAULT_HOME_PROFILE: HomeCharacteristics = {
  home_type: 'Apartment',
  square_meters: 85,
  floor_level: 4,
  has_hepa_purifier: true,
  purifier_count: 1,
  cooking_fuel: 'Piped Gas',
  has_exhaust_chimney: true,
  has_sensitive_residents: true,
  has_pets: false,
  dust_prone_area: true,
};

const UserPreferencesContext = createContext<UserPreferencesContextType | undefined>(undefined);

export const UserPreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [homeProfile, setHomeProfile] = useState<HomeCharacteristics>(() => {
    try {
      const saved = localStorage.getItem('aura_home_profile');
      return saved ? JSON.parse(saved) : DEFAULT_HOME_PROFILE;
    } catch {
      return DEFAULT_HOME_PROFILE;
    }
  });

  const [completedRoutines, setCompletedRoutines] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('aura_completed_routines');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [completedChallenges, setCompletedChallenges] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('aura_challenges');
      return saved ? JSON.parse(saved) : ['c-1'];
    } catch {
      return ['c-1'];
    }
  });

  const [customPledges, setCustomPledges] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('aura_custom_pledges');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [userActivities, setUserActivities] = useState<ActivityLog[]>(() => {
    try {
      const saved = localStorage.getItem('aura_user_activities');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const updateHomeProfile = (updates: Partial<HomeCharacteristics>) => {
    setHomeProfile((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem('aura_home_profile', JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save home profile:', e);
      }
      return next;
    });
  };

  const toggleRoutineCompleted = (id: string) => {
    setCompletedRoutines((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem('aura_completed_routines', JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save routines:', e);
      }
      return next;
    });
  };

  const toggleChallengeJoined = (id: string) => {
    setCompletedChallenges((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((c) => c !== id) : [...prev, id];
      try {
        localStorage.setItem('aura_challenges', JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save challenges:', e);
      }
      return next;
    });
  };

  const addCustomPledge = (pledge: string) => {
    if (!pledge.trim()) return;
    setCustomPledges((prev) => {
      const next = [pledge.trim(), ...prev];
      try {
        localStorage.setItem('aura_custom_pledges', JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save pledge:', e);
      }
      return next;
    });
  };

  const logUserActivity = (title: string, type: string, co2: number, desc: string) => {
    const newEntry: ActivityLog = {
      id: Date.now().toString(),
      title,
      activity_type: type,
      co2_saved_kg: co2,
      unit_description: desc,
      timestamp: 'Just now',
    };
    setUserActivities((prev) => {
      const next = [newEntry, ...prev];
      try {
        localStorage.setItem('aura_user_activities', JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save user activity:', e);
      }
      return next;
    });
  };

  return (
    <UserPreferencesContext.Provider
      value={{
        homeProfile,
        updateHomeProfile,
        completedRoutines,
        toggleRoutineCompleted,
        completedChallenges,
        toggleChallengeJoined,
        customPledges,
        addCustomPledge,
        userActivities,
        logUserActivity,
      }}
    >
      {children}
    </UserPreferencesContext.Provider>
  );
};

export const useUserPreferences = () => {
  const context = useContext(UserPreferencesContext);
  if (!context) {
    throw new Error('useUserPreferences must be used within a UserPreferencesProvider');
  }
  return context;
};

