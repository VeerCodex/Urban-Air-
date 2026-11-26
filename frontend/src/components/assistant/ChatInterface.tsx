import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle, CheckCircle, ShieldCheck, RefreshCw, Loader2 } from 'lucide-react';
import { useAirQuality } from '../../context/AirQualityContext';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { api } from '../../services/api';
import { ChatMessage } from '../../types';

export const ChatInterface: React.FC = () => {
  const { data, location } = useAirQuality();
  const { homeProfile } = useUserPreferences();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content: `Hello! I am your **Urban Air Quality Assistant**.\n\nI am currently analyzing live atmospheric data for **${location.name}** (Current AQI: **${data ? data.aqi : '--'}**). I can help you evaluate outdoor safety, configure room-wise indoor air filtration, identify low-emission commuting alternatives, or protect sensitive family members during winter smog episodes.\n\nHow can I support your environmental health today?`,
      timestamp: 'Just now',
      modelMode: 'Google Gemini Pro / Expert Rules Engine',
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      const q = await api.getSuggestedQuestions();
      setSuggestedQuestions(q);
    };
    fetchQuestions();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const contextPayload = {
        city: location.name,
        aqi: data?.aqi || 85,
        category: data?.category || 'Moderate',
        pm2_5: data?.pollutants.pm2_5.value || 35.0,
        pm10: data?.pollutants.pm10.value || 65.0,
        weather_temp: data?.weather.temperature || 20.0,
        weather_humidity: data?.weather.humidity || 60.0,
        sensitive_resident: homeProfile.has_sensitive_residents,
        has_children_or_elderly: homeProfile.has_sensitive_residents,
        has_purifier: homeProfile.has_hepa_purifier,
      };

      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await api.chatWithAssistant(history, contextPayload);

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: res.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        safetyGuidance: res.safety_guidance,
        actionItems: res.action_items,
        modelMode: res.model_mode,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          "I experienced a temporary communication hiccup with the GenAI gateway. However, based on today's air quality reading, please keep windows sealed if AQI exceeds 100, run your HEPA air purifier on continuous mode, and wear an N95 respirator if outdoor transit is mandatory.",
        timestamp: 'Just now',
        modelMode: 'Local Emergency Health Fallback',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'init-1',
        role: 'assistant',
        content: `Conversation restarted. Currently tracking **${location.name}** (AQI: **${data ? data.aqi : '--'}**). Ask any question regarding smog precautions or low-emission routines.`,
        timestamp: 'Just now',
        modelMode: 'Google Gemini Pro / Expert Rules Engine',
      },
    ]);
  };

  return (
    <div className="subtle-card flex flex-col h-[750px] overflow-hidden">
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-surface-border bg-surface-soft flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-forest-900 text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-navy-950 font-serif leading-none">
                AI Environmental Assistant
              </h3>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-forest-100 text-forest-800 border border-forest-200">
                Gemini GenAI
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Context: {location.name} • US AQI {data ? data.aqi : '--'} ({data ? data.category : 'Live'})
            </p>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="text-xs text-gray-500 hover:text-navy-900 px-3 py-1.5 rounded-lg border border-surface-border bg-white hover:bg-surface-soft transition-colors"
        >
          Clear Chat
        </button>
      </div>

      {/* Suggested Prompt Chips */}
      <div className="px-6 py-2.5 bg-surface-soft/60 border-b border-surface-border flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 shrink-0">
          Suggested:
        </span>
        {suggestedQuestions.slice(0, 4).map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            disabled={loading}
            className="text-xs whitespace-nowrap px-3 py-1 rounded-full bg-white border border-surface-border text-navy-900 hover:border-forest-600 hover:text-forest-900 hover:bg-forest-50 transition-all shadow-2xs shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-6 overflow-y-auto space-y-5 bg-surface-soft/30">
        {messages.map((m) => {
          const isUser = m.role === 'user';
          return (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  isUser
                    ? 'bg-navy-900 text-white'
                    : 'bg-forest-900 text-forest-100'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Content Bubble */}
              <div
                className={`max-w-[82%] rounded-2xl p-4 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-forest-900 text-white rounded-tr-xs'
                    : 'bg-white border border-surface-border text-navy-950 rounded-tl-xs shadow-xs'
                }`}
              >
                {/* Text Body */}
                <div className="whitespace-pre-wrap font-sans">
                  {m.content}
                </div>

                {/* Safety Guidance Box */}
                {m.safetyGuidance && (
                  <div className="mt-3 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold">Health & Safety Note: </strong>
                      <span>{m.safetyGuidance}</span>
                    </div>
                  </div>
                )}

                {/* Action Items */}
                {m.actionItems && m.actionItems.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-surface-border space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
                      Recommended Practical Actions
                    </span>
                    {m.actionItems.map((act, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg bg-forest-50/60 border border-forest-200/60 text-xs flex items-start gap-2 text-navy-900"
                      >
                        <CheckCircle className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-bold text-forest-950">{act.title}</div>
                          <div className="text-gray-600 mt-0.5">{act.description}</div>
                          <div className="text-[10px] text-forest-800 font-semibold mt-1">
                            Impact: {act.impact}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Metadata Footer */}
                <div
                  className={`mt-2 flex items-center justify-between text-[10px] ${
                    isUser ? 'text-forest-200' : 'text-gray-400'
                  }`}
                >
                  <span>{m.timestamp}</span>
                  {m.modelMode && (
                    <span className="italic">{m.modelMode}</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-forest-900 text-forest-100 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-surface-border rounded-2xl p-4 text-sm text-navy-900 shadow-xs flex items-center gap-3">
              <Loader2 className="w-4 h-4 animate-spin text-forest-700" />
              <span className="text-xs text-gray-500">
                Gemini is synthesizing live meteorological telemetry and safety protocols...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="p-4 border-t border-surface-border bg-white">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about outdoor safety, window airing, air purifier sizing, N95 masks..."
            className="flex-1 py-3 px-4 rounded-xl border border-surface-border bg-surface-soft text-sm text-navy-950 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-forest-600/20 focus:border-forest-600 transition-all font-sans"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-3 rounded-xl bg-forest-900 text-white hover:bg-forest-950 disabled:opacity-40 disabled:hover:bg-forest-900 transition-colors shadow-xs"
            aria-label="Send message to AI assistant"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10px] text-gray-400 text-center mt-2">
          Urban Air Quality Assistant provides environmental risk reduction guidance. Not a substitute for clinical medical diagnosis.
        </p>
      </div>
    </div>
  );
};

