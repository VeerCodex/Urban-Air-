import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { CommunityChallenge, CommunityPledge, SmogEducationalArticle } from '../../types';
import {
  Users,
  Trophy,
  Check,
  Plus,
  BookOpen,
  MessageSquare,
  Shield,
  Heart,
  Loader2,
  Sparkles,
} from 'lucide-react';

export const ChallengesList: React.FC = () => {
  const {
    completedChallenges,
    toggleChallengeJoined,
    customPledges,
    addCustomPledge,
  } = useUserPreferences();

  const [challenges, setChallenges] = useState<CommunityChallenge[]>([]);
  const [pledges, setPledges] = useState<CommunityPledge[]>([]);
  const [articles, setArticles] = useState<SmogEducationalArticle[]>([]);
  const [loading, setLoading] = useState(true);

  // New Pledge input
  const [newPledgeText, setNewPledgeText] = useState('');
  const [activeTab, setActiveTab] = useState<'challenges' | 'pledges' | 'education'>('challenges');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [c, p, a] = await Promise.all([
          api.getCommunityChallenges(),
          api.getCommunityPledges(),
          api.getEducationalArticles(),
        ]);
        setChallenges(c);
        setPledges(p);
        setArticles(a);
      } catch (err) {
        console.error('Failed to load community data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCreatePledge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPledgeText.trim()) return;
    addCustomPledge(newPledgeText);
    setNewPledgeText('');
  };

  if (loading) {
    return (
      <div className="subtle-card p-12 flex flex-col items-center justify-center gap-3 text-gray-500">
        <Loader2 className="w-6 h-6 animate-spin text-forest-700" />
        <span className="text-sm">Connecting to community environmental network...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Navigation tabs within Community */}
      <div className="flex items-center gap-2 border-b border-surface-border pb-3">
        <button
          onClick={() => setActiveTab('challenges')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'challenges'
              ? 'bg-forest-900 text-white shadow-xs'
              : 'text-navy-900 hover:bg-forest-50'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Action Challenges</span>
        </button>

        <button
          onClick={() => setActiveTab('pledges')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'pledges'
              ? 'bg-forest-900 text-white shadow-xs'
              : 'text-navy-900 hover:bg-forest-50'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Citizen Pledges</span>
        </button>

        <button
          onClick={() => setActiveTab('education')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'education'
              ? 'bg-forest-900 text-white shadow-xs'
              : 'text-navy-900 hover:bg-forest-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Smog Science & Education</span>
        </button>
      </div>

      {/* Challenges Tab */}
      {activeTab === 'challenges' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {challenges.map((ch) => {
              const isJoined = completedChallenges.includes(ch.id);
              return (
                <div
                  key={ch.id}
                  className={`subtle-card p-6 flex flex-col justify-between transition-all ${
                    isJoined ? 'border-forest-600 bg-forest-50/20' : 'bg-white'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200">
                        {ch.difficulty} • {ch.duration_days} Days
                      </span>
                      <span className="text-xs text-gray-500 font-medium">
                        {ch.participant_count} participating
                      </span>
                    </div>

                    <h4 className="text-base font-bold font-serif text-navy-950 leading-snug">
                      {ch.title}
                    </h4>

                    <p className="text-xs text-forest-800 font-semibold italic">
                      "{ch.tagline}"
                    </p>

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {ch.description}
                    </p>

                    <div className="p-3 rounded-xl bg-surface-soft border border-surface-border space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                        Milestone Steps:
                      </span>
                      {ch.daily_actions.slice(0, 3).map((act, idx) => (
                        <div key={idx} className="text-xs text-gray-600 flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-forest-600 shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-surface-border flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-800">
                      ~{ch.co2_potential_per_user_kg} kg CO₂ target
                    </span>
                    <button
                      onClick={() => toggleChallengeJoined(ch.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        isJoined
                          ? 'bg-emerald-600 text-white'
                          : 'bg-forest-900 text-white hover:bg-forest-950'
                      }`}
                    >
                      {isJoined ? 'Joined ✓' : 'Join Challenge'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Citizen Pledges Tab */}
      {activeTab === 'pledges' && (
        <div className="space-y-6">
          {/* Create Pledge Form */}
          <div className="subtle-card p-6 bg-surface-soft border border-forest-200">
            <h4 className="text-base font-bold text-navy-950 font-serif mb-1">
              Make a Public Clean Air Pledge
            </h4>
            <p className="text-xs text-gray-500 mb-4">
              Commit to one tangible habit to help protect community air quality this winter
            </p>
            <form onSubmit={handleCreatePledge} className="flex gap-2">
              <input
                type="text"
                value={newPledgeText}
                onChange={(e) => setNewPledgeText(e.target.value)}
                placeholder="e.g., I commit to commuting by metro 3 days a week and wet-mopping floors daily..."
                className="flex-1 py-2.5 px-4 rounded-xl border border-surface-border bg-white text-xs text-navy-950 focus:outline-none focus:border-forest-600 font-sans"
              />
              <button
                type="submit"
                disabled={!newPledgeText.trim()}
                className="px-4 py-2.5 rounded-xl bg-forest-900 text-white text-xs font-bold hover:bg-forest-950 disabled:opacity-40 transition-colors shrink-0"
              >
                Post Pledge
              </button>
            </form>
          </div>

          {/* Pledges List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customPledges.map((txt, i) => (
              <div key={`custom-${i}`} className="subtle-card p-5 border-l-4 border-l-emerald-600 bg-white space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-forest-900">You (Local Resident)</span>
                  <span className="text-[10px] text-gray-400">Just now</span>
                </div>
                <p className="text-xs text-navy-950 italic">"{txt}"</p>
                <div className="text-[10px] font-semibold text-emerald-800 pt-1">
                  Verified Local Community Action
                </div>
              </div>
            ))}

            {pledges.map((p) => (
              <div key={p.id} className="subtle-card p-5 bg-white space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-navy-950">{p.author_name}</span>
                    <span className="text-gray-400 ml-1.5">• {p.city}</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-forest-50 text-forest-800 font-semibold">
                    {p.category}
                  </span>
                </div>
                <p className="text-xs text-navy-900 leading-relaxed italic">
                  "{p.pledge_text}"
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-surface-border text-[11px] text-gray-400">
                  <span>{p.created_at}</span>
                  <span className="flex items-center gap-1 text-rose-600 font-medium">
                    <Heart className="w-3 h-3 fill-rose-600" />
                    {p.likes_count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Smog Science & Education Tab */}
      {activeTab === 'education' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((art) => (
            <div key={art.id} className="subtle-card p-6 space-y-4 bg-white">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-forest-100 text-forest-900 border border-forest-200">
                  {art.category}
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  {art.read_time_minutes} min read
                </span>
              </div>

              <h4 className="text-lg font-bold font-serif text-navy-950 leading-snug">
                {art.title}
              </h4>

              <p className="text-xs text-gray-600 leading-relaxed">
                {art.summary}
              </p>

              <div className="p-4 rounded-xl bg-surface-soft border border-surface-border space-y-2">
                <span className="text-xs font-bold text-navy-950 block">
                  Key Scientific Takeaways:
                </span>
                <ul className="space-y-1.5">
                  {art.key_takeaways.map((takeaway, idx) => (
                    <li key={idx} className="text-xs text-gray-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-forest-700 shrink-0 mt-1.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-[11px] text-gray-400 pt-2 border-t border-surface-border">
                <strong className="text-forest-900">Source: </strong>
                {art.scientific_basis}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

