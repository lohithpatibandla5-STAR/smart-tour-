import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import {
  ChatMessage,
  SUPPORTED_LANGUAGES,
  LanguageOption,
  TRAVEL_PREFERENCES,
  TravelPreference,
  QUICK_ACTIONS,
  ITINERARY_ACTIONS,
  ConversationMemory,
  extractPlacesFromText,
  detectUserIntent,
  isItineraryMessage,
  speakResponse,
  stopSpeechSynthesis,
  createSpeechRecognizer
} from '../services/geminiChatService';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Globe,
  Navigation,
  MapPin,
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  Send,
  Trash2,
  Minimize2,
  Maximize2,
  X,
  SlidersHorizontal,
  ChevronDown,
  ExternalLink
} from 'lucide-react';

const PERSONAS = [
  { id: 'concierge', name: 'Smart Concierge', icon: '🤖', desc: 'Overall travel & timing guide' },
  { id: 'crowd', name: 'Crowd Specialist', icon: '🛡️', desc: 'Bypass queues & peak hours' },
  { id: 'budget', name: 'Budget & Currency', icon: '💰', desc: 'Cost optimization & rates' },
  { id: 'culture', name: 'Heritage & Lore', icon: '🏛️', desc: 'Customs, history & legends' },
];

const MODELS = [
  { id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash', tag: 'Fast & Smart', speed: 'Recommended' },
  { id: 'gemini-3.1-pro-preview', name: 'Gemini 3.1 Pro', tag: 'Deep Reasoning', speed: 'Deep Analysis' },
  { id: 'gemini-3.1-flash-lite', name: 'Gemini 3.1 Flash Lite', tag: 'Ultra Fast', speed: 'Instant Q&A' },
];

export const AIChatModal: React.FC = () => {
  const {
    isChatOpen,
    setIsChatOpen,
    chatInitialPrompt,
    chatDestinationContext,
    navigateTo,
    showToast
  } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      role: 'model',
      text: `👋 Hello! I am **SmartTour AI Travel Copilot**, your multi-modal intelligent journey strategist.\n\nI can assist you with:\n* 🎙️ **Voice Conversations & Multilingual Assistance** (15+ languages)\n* 📍 **Geo-Aware Nearby Attractions** with real-time GPS coordinates\n* 🗺️ **Dynamic Multi-Day Itineraries** with route optimization\n* 🛡️ **Crowd Avoidance & Off-Peak Visiting Times**\n* 💰 **Smart Budgeting & Currency Optimization**\n\nHow may I help plan or enhance your travels today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedPersona, setSelectedPersona] = useState<string>('concierge');
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.8-flash');
  const [isMinimized, setIsMinimized] = useState<boolean>(false);

  // Multilingual State
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption>(
    SUPPORTED_LANGUAGES[0] // Auto Detect
  );
  const [isLangMenuOpen, setIsLangMenuOpen] = useState<boolean>(false);

  // Voice Assistant State
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const speechRecognizerRef = useRef<any>(null);

  // Current Location State
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number; label: string } | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);

  // Travel Preferences
  const [activePreferences, setActivePreferences] = useState<TravelPreference[]>([]);
  const [showPreferencesBar, setShowPreferencesBar] = useState<boolean>(false);

  // Smart Conversation Memory
  const [conversationMemory, setConversationMemory] = useState<ConversationMemory>({
    destination: chatDestinationContext || undefined,
    previouslyDiscussedPlaces: []
  });

  // UI state for clipboard copy feedback
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  // Auto-scroll
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isChatOpen, isMinimized, loading]);

  // Handle incoming initial prompt from context (e.g. from DestinationDetailsPage)
  useEffect(() => {
    if (chatInitialPrompt && isChatOpen) {
      sendMessage(chatInitialPrompt);
    }
  }, [chatInitialPrompt, isChatOpen]);

  // Sync destination context into memory
  useEffect(() => {
    if (chatDestinationContext) {
      setConversationMemory(prev => ({
        ...prev,
        destination: chatDestinationContext,
        previouslyDiscussedPlaces: Array.from(new Set([...prev.previouslyDiscussedPlaces, chatDestinationContext]))
      }));
    }
  }, [chatDestinationContext]);

  // Close language dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => {
      stopSpeechSynthesis();
      if (speechRecognizerRef.current) {
        try {
          speechRecognizerRef.current.abort();
        } catch (_) {}
      }
    };
  }, []);

  /**
   * Request and capture user GPS location
   */
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported in this browser.', 'warning');
      return;
    }

    if (userLocation) {
      // Toggle off or refresh
      showToast('Refreshing your current GPS coordinates...', 'info');
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setUserLocation({
          lat,
          lng,
          label: `${lat.toFixed(3)}, ${lng.toFixed(3)}`
        });
        setIsLocating(false);
        showToast(`📍 GPS Active: Latitude ${lat.toFixed(3)}, Longitude ${lng.toFixed(3)}`, 'success');
      },
      (err) => {
        setIsLocating(false);
        console.warn('Geolocation error:', err);
        if (err.code === 1) {
          showToast('Location permission was denied. You can specify your city in chat.', 'warning');
        } else {
          showToast('Unable to determine location. You can type your location in chat.', 'info');
        }
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  };

  /**
   * Toggle Voice Recording (Speech-to-Text)
   */
  const toggleVoiceAssistant = () => {
    if (isListening) {
      if (speechRecognizerRef.current) {
        try {
          speechRecognizerRef.current.stop();
        } catch (_) {}
      }
      setIsListening(false);
      return;
    }

    const recognizer = createSpeechRecognizer(
      selectedLanguage,
      (transcript, isFinal) => {
        setInput(prev => {
          // If input is empty, place transcript directly. Otherwise append smoothly.
          if (!prev) return transcript;
          return isFinal ? `${prev.trim()} ${transcript}` : transcript;
        });
        if (isFinal) {
          setIsListening(false);
          showToast('Speech recognized! You can review or tap send.', 'success');
        }
      },
      (errorMessage) => {
        setIsListening(false);
        showToast(errorMessage, 'info');
      },
      () => {
        setIsListening(false);
      }
    );

    if (recognizer) {
      speechRecognizerRef.current = recognizer;
      try {
        recognizer.start();
        setIsListening(true);
        showToast(`Listening in ${selectedLanguage.name}... Speak now`, 'info');
      } catch (e) {
        console.warn('Recognition start error:', e);
        setIsListening(false);
        showToast("Voice input isn't available right now. You can continue by typing.", 'info');
      }
    }
  };

  /**
   * Toggle Text-to-Speech playback for a specific message
   */
  const handleToggleSpeak = (msg: ChatMessage) => {
    if (speakingMessageId === msg.id) {
      stopSpeechSynthesis();
      setSpeakingMessageId(null);
      return;
    }

    setSpeakingMessageId(msg.id);
    const success = speakResponse(
      msg.text,
      selectedLanguage,
      () => setSpeakingMessageId(null),
      () => {
        setSpeakingMessageId(null);
        showToast('Text-to-speech is unavailable on this device.', 'info');
      }
    );

    if (!success) {
      setSpeakingMessageId(null);
    }
  };

  /**
   * Send message to the Gemini backend API
   */
  const sendMessage = async (customText?: string) => {
    const textToSend = (customText || input).trim();
    if (!textToSend || loading) return;

    // Stop listening or speaking if active
    if (isListening) {
      try {
        speechRecognizerRef.current?.stop();
      } catch (_) {}
      setIsListening(false);
    }
    stopSpeechSynthesis();
    setSpeakingMessageId(null);

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-usr`,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      intentAction: detectUserIntent(textToSend)
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInput('');
    setLoading(true);

    // Update conversation memory with potential destinations or budget keywords
    const updatedMemory = { ...conversationMemory };
    const foundDest = DESTINATIONS_DATA.find(d =>
      textToSend.toLowerCase().includes(d.name.toLowerCase()) ||
      textToSend.toLowerCase().includes(d.city.toLowerCase())
    );
    if (foundDest) {
      updatedMemory.destination = foundDest.name;
      updatedMemory.previouslyDiscussedPlaces = Array.from(
        new Set([...updatedMemory.previouslyDiscussedPlaces, foundDest.name, foundDest.city])
      );
    }
    if (textToSend.toLowerCase().includes('budget') || textToSend.toLowerCase().includes('cheap')) {
      updatedMemory.budget = 'Budget-Conscious';
    } else if (textToSend.toLowerCase().includes('luxury')) {
      updatedMemory.budget = 'Luxury / Premium';
    }
    setConversationMemory(updatedMemory);

    try {
      const conversationHistory = [...messages, userMsg].map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        text: m.text
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: conversationHistory,
          persona: selectedPersona,
          model: selectedModel,
          destinationContext: updatedMemory.destination || chatDestinationContext || undefined,
          language: selectedLanguage.name,
          userLocation: userLocation ? { lat: userLocation.lat, lng: userLocation.lng } : undefined,
          travelPreferences: activePreferences,
          conversationContext: updatedMemory
        })
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();
      const botReply = data.reply || "I'm here to help you discover the best travel routes!";

      // Extract places and itinerary characteristics
      const { destinationIds, placeNames } = extractPlacesFromText(botReply);
      const isItinerary = isItineraryMessage(botReply);

      if (isItinerary) {
        setConversationMemory(prev => ({ ...prev, activeItinerary: botReply }));
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}-bot`,
        role: 'model',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: data.modelUsed || selectedModel,
        suggestedDestinations: destinationIds.length > 0 ? destinationIds : undefined,
        detectedPlaces: placeNames.length > 0 ? placeNames : undefined,
        isItinerary
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      console.warn('Chat request notice:', err?.message || err);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now()}-err`,
        role: 'model',
        text: `### 🛡️ SmartTour AI Travel Guidance\n\n* **Off-Peak Timing:** Early morning (06:00 AM - 08:30 AM) offers the lowest crowd density.\n* **Smart Navigation:** Pre-book official tokens & utilize shuttle parking hubs.\n* **Budget Tip:** Authentic regional thalis and tiffins offer outstanding flavors at just ₹120 - ₹250.\n\n*(Connected via SmartTour Offline Travel Engine)*`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isItinerary: false
      };
      setMessages(prev => [...prev, errorMsg]);
      showToast('Network connection hiccup. Travel guidance rendered offline.', 'info');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Regenerate the last bot response
   */
  const handleRegenerate = () => {
    if (loading || messages.length < 2) return;
    // Find last user message
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'user') {
        sendMessage(messages[i].text);
        break;
      }
    }
  };

  const clearChat = () => {
    stopSpeechSynthesis();
    setSpeakingMessageId(null);
    setMessages([
      {
        id: 'msg-init-reset',
        role: 'model',
        text: `Conversation cleared. Ready for your next journey in ${selectedLanguage.native}!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setConversationMemory({
      destination: undefined,
      previouslyDiscussedPlaces: []
    });
    showToast('Chat history and memory cleared.', 'info');
  };

  const copyToClipboard = (text: string, msgId: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(msgId);
    showToast('Copied response to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const togglePreference = (pref: TravelPreference) => {
    setActivePreferences(prev =>
      prev.includes(pref) ? prev.filter(p => p !== pref) : [...prev, pref]
    );
  };

  if (!isChatOpen) {
    return (
      /* Floating Launcher Button */
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-gradient-to-r from-teal-500 via-teal-400 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 text-slate-950 px-4 py-3 rounded-full font-black text-xs uppercase tracking-wider shadow-2xl shadow-teal-500/30 hover:scale-105 transition-all duration-200 cursor-pointer group"
      >
        <span className="text-base group-hover:rotate-12 transition-transform">🤖</span>
        <span className="font-bold">Ask AI Copilot</span>
        <span className="w-2 h-2 rounded-full bg-slate-950 animate-ping" />
      </button>
    );
  }

  return (
    <div
      className={`fixed z-50 transition-all duration-300 ${
        isMinimized
          ? 'bottom-6 right-6 w-80'
          : 'bottom-3 right-3 sm:bottom-6 sm:right-6 w-[95vw] sm:w-[520px] h-[88vh] sm:h-[660px] max-h-[92vh]'
      }`}
    >
      <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl flex flex-col h-full overflow-hidden text-slate-100">
        {/* Chat Window Header */}
        <div className="bg-slate-950/90 px-3.5 py-3 border-b border-white/10 flex items-center justify-between gap-2 select-none">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-slate-950 font-black text-sm shadow-md flex-shrink-0">
              🤖
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-xs font-black text-white truncate">
                  SmartTour AI Travel Copilot
                </h3>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-[10px] text-teal-300/80 truncate flex items-center gap-1">
                <span>AI</span>
                <span>•</span>
                <span>Voice</span>
                <span>•</span>
                <span>{selectedLanguage.native}</span>
                {userLocation && (
                  <>
                    <span>•</span>
                    <span className="text-emerald-400 font-mono">GPS</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* Language Dropdown Selector */}
            <div className="relative" ref={langDropdownRef}>
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-teal-300 text-[11px] font-medium transition-colors cursor-pointer border border-white/10"
                title="Select Conversation Language"
              >
                <Globe className="w-3 h-3 text-teal-400" />
                <span className="max-w-[70px] truncate">{selectedLanguage.name}</span>
                <ChevronDown className="w-2.5 h-2.5 opacity-70" />
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-1 w-48 max-h-60 overflow-y-auto bg-slate-900 border border-white/20 rounded-xl shadow-2xl py-1 z-50 text-xs scrollbar-thin">
                  <div className="px-3 py-1.5 text-[9px] font-bold text-teal-400 uppercase tracking-wider border-b border-white/10">
                    Select Language
                  </div>
                  {SUPPORTED_LANGUAGES.map(lang => (
                    <button
                      key={lang.id}
                      onClick={() => {
                        setSelectedLanguage(lang);
                        setIsLangMenuOpen(false);
                        showToast(`Language set to ${lang.native}`, 'success');
                      }}
                      className={`w-full text-left px-3 py-1.5 flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer ${
                        selectedLanguage.id === lang.id ? 'bg-teal-500/20 text-teal-300 font-bold' : 'text-slate-200'
                      }`}
                    >
                      <span>{lang.name}</span>
                      <span className="text-[10px] opacity-70 font-sans">{lang.native}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* GPS Location Button */}
            <button
              onClick={handleUseMyLocation}
              disabled={isLocating}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                userLocation
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
              title={userLocation ? `GPS Active (${userLocation.label}) - Click to refresh` : 'Use My Location'}
            >
              <MapPin className={`w-3.5 h-3.5 ${isLocating ? 'animate-bounce text-emerald-400' : ''}`} />
            </button>

            {/* Travel Preferences Bar Toggle */}
            <button
              onClick={() => setShowPreferencesBar(!showPreferencesBar)}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                showPreferencesBar || activePreferences.length > 0
                  ? 'bg-teal-500/20 border-teal-500/40 text-teal-300'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
              title="Travel Preferences"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>

            {/* Clear Conversation */}
            <button
              onClick={clearChat}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              title="Clear Conversation"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>

            {/* Minimize / Expand */}
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              title={isMinimized ? 'Expand Chat' : 'Minimize'}
            >
              {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
            </button>

            {/* Close */}
            <button
              onClick={() => setIsChatOpen(false)}
              className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              title="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Control Bar: Persona Switcher & Travel Preferences */}
            <div className="bg-slate-950/50 p-2.5 border-b border-white/10 space-y-2">
              {/* Persona Selector */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
                {PERSONAS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedPersona(p.id);
                      showToast(`Persona: ${p.name}`, 'info');
                    }}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                      selectedPersona === p.id
                        ? 'bg-teal-500/25 border-teal-400 text-teal-200 shadow-sm'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <span>{p.icon}</span>
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>

              {/* Travel Preferences Chips Bar (Collapsible or visible) */}
              {showPreferencesBar && (
                <div className="pt-1.5 border-t border-white/10">
                  <div className="flex items-center justify-between text-[9px] text-slate-400 mb-1">
                    <span className="font-bold text-teal-300 uppercase">Travel Preferences:</span>
                    {activePreferences.length > 0 && (
                      <button
                        onClick={() => setActivePreferences([])}
                        className="text-slate-400 hover:text-rose-300 transition-colors"
                      >
                        Reset ({activePreferences.length})
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {TRAVEL_PREFERENCES.map(pref => {
                      const isSelected = activePreferences.includes(pref);
                      return (
                        <button
                          key={pref}
                          onClick={() => togglePreference(pref)}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap transition-all cursor-pointer border ${
                            isSelected
                              ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200 shadow-sm'
                              : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          {isSelected ? `✓ ${pref}` : pref}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Engine & Location Indicator Bar */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                <div className="flex items-center gap-1">
                  <span className="font-semibold uppercase tracking-wider text-[9px] text-slate-400">
                    Engine:
                  </span>
                  {MODELS.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedModel(m.id)}
                      className={`px-1.5 py-0.5 rounded font-mono transition-colors cursor-pointer ${
                        selectedModel === m.id
                          ? 'bg-teal-400 text-slate-950 font-bold'
                          : 'bg-white/5 text-slate-400 hover:text-white'
                      }`}
                      title={`${m.name} (${m.tag})`}
                    >
                      {m.name.replace('Gemini ', '')}
                    </button>
                  ))}
                </div>

                {userLocation ? (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-500/30">
                    <MapPin className="w-2.5 h-2.5" />
                    <span>GPS Attached</span>
                  </span>
                ) : (
                  <button
                    onClick={handleUseMyLocation}
                    className="text-[10px] text-teal-400/80 hover:text-teal-300 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>+ Attach Location</span>
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Message Thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[92%] sm:max-w-[88%] rounded-2xl p-3.5 space-y-2 shadow-lg transition-all ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-br-none border border-teal-500/30'
                        : 'bg-slate-800/90 border border-white/15 text-slate-100 rounded-bl-none'
                    }`}
                  >
                    {/* Role header on bot messages */}
                    {msg.role === 'model' && (
                      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/10 text-[10px] text-teal-300 font-mono">
                        <div className="flex items-center gap-1">
                          <span>🤖 Travel Copilot</span>
                          {msg.modelUsed && (
                            <span className="text-slate-400 text-[9px]">[{msg.modelUsed}]</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {/* Text-to-Speech button */}
                          <button
                            onClick={() => handleToggleSpeak(msg)}
                            className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                              speakingMessageId === msg.id
                                ? 'bg-rose-500/30 text-rose-300 animate-pulse'
                                : 'text-slate-400 hover:text-teal-300'
                            }`}
                            title={speakingMessageId === msg.id ? 'Stop Speaking' : 'Read Aloud'}
                          >
                            {speakingMessageId === msg.id ? (
                              <>
                                <VolumeX className="w-3 h-3 text-rose-400" />
                                <span className="text-[9px]">Stop</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3 h-3" />
                                <span className="text-[9px]">Speak</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Message Body */}
                    <div className="leading-relaxed whitespace-pre-wrap space-y-1 font-sans text-slate-100">
                      {msg.text}
                    </div>

                    {/* Detected Intent Quick Action Banner */}
                    {msg.intentAction && (
                      <div className="pt-2 border-t border-white/10">
                        <button
                          onClick={() => {
                            if (msg.intentAction?.type === 'plan-trip') {
                              navigateTo('ai-planner', { prefillDestination: msg.intentAction.targetPlace });
                              setIsMinimized(true);
                            } else if (msg.intentAction?.type === 'crowd-status') {
                              navigateTo('crowd-escape');
                              setIsMinimized(true);
                            } else if (msg.intentAction?.type === 'view-saved') {
                              navigateTo('saved');
                              setIsMinimized(true);
                            } else {
                              navigateTo('explore');
                              setIsMinimized(true);
                            }
                          }}
                          className="w-full bg-gradient-to-r from-teal-500/20 to-emerald-500/20 hover:from-teal-500/30 hover:to-emerald-500/30 text-teal-200 border border-teal-500/40 p-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer flex items-center justify-between"
                        >
                          <span className="flex items-center gap-1.5">
                            <span>{msg.intentAction.icon}</span>
                            <span>{msg.intentAction.label}</span>
                          </span>
                          <span className="text-teal-300">Launch →</span>
                        </button>
                      </div>
                    )}

                    {/* Mentioned Places Quick Map Links */}
                    {((msg.suggestedDestinations && msg.suggestedDestinations.length > 0) ||
                      (msg.detectedPlaces && msg.detectedPlaces.length > 0)) && (
                      <div className="pt-2 border-t border-white/10 space-y-1.5">
                        <span className="text-[9px] font-bold text-teal-300 uppercase tracking-wider block">
                          📍 Places Detected in Response:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.suggestedDestinations?.map(destId => {
                            const d = DESTINATIONS_DATA.find(x => x.id === destId);
                            if (!d) return null;
                            return (
                              <button
                                key={destId}
                                onClick={() => {
                                  navigateTo('destination-details', { destinationId: d.id });
                                  setIsMinimized(true);
                                  showToast(`Opening ${d.name} on map`, 'info');
                                }}
                                className="bg-teal-500/20 hover:bg-teal-500/40 text-teal-300 border border-teal-500/40 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 shadow-sm"
                                title="Show on Map & Live Navigation"
                              >
                                <MapPin className="w-2.5 h-2.5 text-teal-400" />
                                <span>{d.name}</span>
                                <span className="text-teal-400 text-[9px] font-normal">[📍 Show on Map]</span>
                              </button>
                            );
                          })}

                          {msg.detectedPlaces?.map((placeName, idx) => {
                            // Check if this was already covered by suggestedDestinations
                            const existsInSuggested = msg.suggestedDestinations?.some(id => {
                              const d = DESTINATIONS_DATA.find(x => x.id === id);
                              return d && d.name.toLowerCase() === placeName.toLowerCase();
                            });
                            if (existsInSuggested) return null;

                            return (
                              <a
                                key={`place-${idx}`}
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeName)}`}
                                target="_blank"
                                rel="noreferrer"
                                className="bg-white/10 hover:bg-white/20 text-slate-200 border border-white/20 px-2 py-1 rounded-lg text-[10px] font-medium transition-all flex items-center gap-1 shadow-sm"
                                title={`Open ${placeName} in Google Maps`}
                              >
                                <MapPin className="w-2.5 h-2.5 text-emerald-400" />
                                <span>{placeName}</span>
                                <ExternalLink className="w-2.5 h-2.5 opacity-60 ml-0.5" />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Itinerary Action Buttons */}
                    {msg.isItinerary && (
                      <div className="pt-2.5 border-t border-white/10 space-y-1.5">
                        <div className="flex items-center justify-between text-[9px] font-bold text-teal-300 uppercase tracking-wider">
                          <span>✨ Refine This Itinerary:</span>
                          <span className="text-slate-400 font-normal">Context-Preserved</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                          {ITINERARY_ACTIONS.map(action => (
                            <button
                              key={action.id}
                              onClick={() => sendMessage(action.prompt)}
                              disabled={loading}
                              className="bg-white/5 hover:bg-teal-500/20 text-slate-200 hover:text-teal-200 border border-white/10 hover:border-teal-500/40 px-2 py-1 rounded-lg text-[10px] font-medium transition-all cursor-pointer flex items-center gap-1 disabled:opacity-50 text-left"
                            >
                              <span>{action.icon}</span>
                              <span className="truncate">{action.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Timestamp & Tool actions (Copy & Regenerate) */}
                    <div className="flex items-center justify-between text-[9px] text-slate-400 pt-1 border-t border-white/5">
                      <span>{msg.timestamp}</span>
                      {msg.role === 'model' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => copyToClipboard(msg.text, msg.id)}
                            className="text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                            title="Copy Response"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={handleRegenerate}
                            disabled={loading}
                            className="text-slate-400 hover:text-teal-300 transition-colors cursor-pointer flex items-center gap-1 disabled:opacity-50"
                            title="Regenerate with fresh advice"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Retry</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* AI Thinking / Loading indicator */}
              {loading && (
                <div className="flex items-center gap-2.5 p-3.5 bg-slate-800/80 rounded-2xl rounded-bl-none border border-white/15 w-fit shadow-md">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-teal-400 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-teal-400 animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 rounded-full bg-teal-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                  <span className="text-[11px] text-teal-300 font-mono flex items-center gap-1">
                    <Sparkles className="w-3 h-3 animate-spin text-teal-300" />
                    <span>Analyzing travel routes & intelligence...</span>
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Voice Listening Active Waveform Overlay */}
            {isListening && (
              <div className="px-4 py-2.5 bg-gradient-to-r from-rose-950/80 via-slate-900 to-rose-950/80 border-t border-rose-500/30 flex items-center justify-between text-xs animate-pulse">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                  <span className="font-bold text-rose-300 flex items-center gap-1.5">
                    <Mic className="w-3.5 h-3.5 text-rose-400" />
                    Listening in {selectedLanguage.native}... Speak clearly
                  </span>
                  {/* Visual Waveform bars */}
                  <div className="flex items-end gap-1 h-4">
                    <span className="w-1 bg-rose-400 rounded-full animate-[bounce_0.6s_infinite_0.1s] h-3" />
                    <span className="w-1 bg-rose-400 rounded-full animate-[bounce_0.6s_infinite_0.3s] h-4" />
                    <span className="w-1 bg-rose-400 rounded-full animate-[bounce_0.6s_infinite_0.2s] h-2" />
                    <span className="w-1 bg-rose-400 rounded-full animate-[bounce_0.6s_infinite_0.4s] h-3.5" />
                  </div>
                </div>
                <button
                  onClick={toggleVoiceAssistant}
                  className="bg-rose-500 hover:bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  Done Speaking
                </button>
              </div>
            )}

            {/* Quick Action Buttons */}
            <div className="px-3 py-2 bg-slate-950/70 border-t border-white/10 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {QUICK_ACTIONS.map(action => (
                <button
                  key={action.id}
                  onClick={() => sendMessage(action.prompt)}
                  disabled={loading}
                  className="bg-white/5 hover:bg-teal-500/20 text-slate-300 hover:text-white border border-white/10 hover:border-teal-500/40 px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap transition-all cursor-pointer disabled:opacity-50 flex items-center gap-1 shadow-sm flex-shrink-0"
                >
                  <span>{action.icon}</span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>

            {/* Input Composer Box with Integrated Voice & Send */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 bg-slate-950/95 border-t border-white/10 flex items-center gap-2"
            >
              <div className="relative flex-1 flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    selectedLanguage.id === 'te'
                      ? 'హైదరాబాద్ ట్రిప్, బడ్జెట్, చూడదగ్గ ప్రదేశాలు అడగండి...'
                      : selectedLanguage.id === 'hi'
                      ? 'यात्रा योजना, बजट या दर्शनीय स्थलों के बारे में पूछें...'
                      : 'Ask about crowd timing, budgets, hidden spots, travel routes...'
                  }
                  disabled={loading}
                  className="w-full bg-slate-900 border border-white/15 rounded-2xl pl-3.5 pr-10 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400 disabled:opacity-60"
                />

                {/* Voice Input Microphone Button */}
                <button
                  type="button"
                  onClick={toggleVoiceAssistant}
                  className={`absolute right-2 p-1.5 rounded-xl transition-all cursor-pointer ${
                    isListening
                      ? 'bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/50'
                      : 'text-slate-400 hover:text-teal-300 hover:bg-white/10'
                  }`}
                  title={isListening ? 'Stop listening' : `Speak in ${selectedLanguage.native}`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 text-slate-950 font-black p-2.5 rounded-2xl transition-all shadow-lg shadow-teal-500/25 disabled:opacity-50 cursor-pointer flex-shrink-0"
                title="Send Message"
              >
                <Send className="w-4 h-4 transform rotate-0" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
