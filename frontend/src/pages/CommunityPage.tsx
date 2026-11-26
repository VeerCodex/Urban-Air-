import React from 'react';
import { ChallengesList } from '../components/community/ChallengesList';
import { Users, Shield, Heart } from 'lucide-react';

export const CommunityPage: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-surface-border pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Users className="w-4 h-4 text-forest-700" />
          <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
            Collective Smog Resilience & Citizen Action
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950">
          Community Environmental Action Network
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Participate in practical neighborhood challenges, share low-emission pledges, and explore atmospheric smog science
        </p>
      </div>

      <ChallengesList />
    </div>
  );
};

