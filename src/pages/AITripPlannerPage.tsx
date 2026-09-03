import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { TripPlannerInput, Itinerary } from '../types';
import { generateAITripItinerary } from '../services/aiPlannerService';
import { CrowdBadge } from '../components/CrowdBadge';

interface GenerationStep {
  id: number;
  title: string;
  shortDesc: string;
  details: string;
  icon: string;
}

const GENERATION_STEPS: GenerationStep[] = [
  {
    id: 1,
    title: 'Route & Geo-Mapping',
    shortDesc: 'Calculating transit matrix & travel corridor',
    details: 'Analyzing departure route, travel duration, and geographical accessibility...',
    icon: '🗺️'
  },
  {
    id: 2,
    title: 'Crowd & Queue Analysis',
    shortDesc: 'Evaluating footfall patterns & peak hours',
    details: 'Cross-referencing real-time crowd indexes to schedule low-congestion visit windows...',
    icon: '🛡️'
  },
  {
    id: 3,
    title: 'Interest & Stays Matching',
    shortDesc: 'Curating attractions & accommodation style',
    details: 'Selecting verified attractions aligned with traveler style, preferences, and verified stays...',
    icon: '✨'
  },
  {
    id: 4,
    title: 'Budget & Cost Optimization',
    shortDesc: 'Allocating expenses across categories',
    details: 'Calculating balanced budget allocations across hotels, dining, entries, and transit...',
    icon: '💰'
  },
  {
    id: 5,
    title: 'Itinerary Synthesis & Verification',
    shortDesc: 'Finalizing day-by-day crowd-shield schedule',
    details: 'Structuring timeline hours, dining pauses, and generating instant offline trip plan...',
    icon: '🎯'
  }
];

export const AITripPlannerPage: React.FC = () => {
  const { activeItinerary, setActiveItinerary, saveItinerary, navigateTo, plannerPrefill, showToast } = useApp();

  // Form State
  const [formData, setFormData] = useState<TripPlannerInput>({
    startingLocation: 'Hyderabad',
    destination: plannerPrefill || 'Tokyo, Japan',
    travelDays: 3,
    travelDates: 'Oct 14 - Oct 17',
    travelersCount: 2,
    travelerType: 'family',
    budget: 'moderate',
    interests: ['Temples & Spiritual', 'Heritage & History', 'Local Street Food', 'Photography & Scenic'],
    preferredTransport: 'Train',
    accommodationPreference: 'Resort'
  });

  useEffect(() => {
    if (plannerPrefill) {
      setFormData(prev => ({ ...prev, destination: plannerPrefill }));
    }
  }, [plannerPrefill]);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationStepIndex, setGenerationStepIndex] = useState<number>(0);
  const [generationProgress, setGenerationProgress] = useState<number>(0);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);
  const [showGenerationSummary, setShowGenerationSummary] = useState<boolean>(false);

  const interestOptions = [
    'Temples & Spiritual',
    'Heritage & History',
    'Hill Stations',
    'Beaches & Coastline',
    'Waterfalls & Nature',
    'Local Street Food',
    'Photography & Scenic',
    'Coffee & Tea Plantations',
    'Adventure & Trekking'
  ];

  const handleToggleInterest = (interest: string) => {
    setFormData(prev => {
      const exists = prev.interests.includes(interest);
      if (exists) {
        return { ...prev, interests: prev.interests.filter(i => i !== interest) };
      }
      return { ...prev, interests: [...prev.interests, interest] };
    });
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setGenerationStepIndex(0);
    setGenerationProgress(5);

    try {
      const stepDuration = 500; // ms per step
      
      // Step 1
      setGenerationStepIndex(1);
      setGenerationProgress(20);
      await new Promise(r => setTimeout(r, stepDuration));

      // Step 2
      setGenerationStepIndex(2);
      setGenerationProgress(42);
      await new Promise(r => setTimeout(r, stepDuration));

      // Step 3
      setGenerationStepIndex(3);
      setGenerationProgress(65);
      await new Promise(r => setTimeout(r, stepDuration));

      // Step 4
      setGenerationStepIndex(4);
      setGenerationProgress(85);
      await new Promise(r => setTimeout(r, stepDuration));

      // Step 5
      setGenerationStepIndex(5);
      setGenerationProgress(98);
      await new Promise(r => setTimeout(r, 450));

      const itinerary = await generateAITripItinerary(formData);
      
      setGenerationProgress(100);
      await new Promise(r => setTimeout(r, 300));
      
      setActiveItinerary(itinerary);
      showToast(`Personalized itinerary for "${formData.destination}" generated!`, 'success');
      setActiveDayIndex(0);
    } catch (err) {
      showToast('Error building itinerary. Please try again.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToTrips = () => {
    if (activeItinerary) {
      saveItinerary(activeItinerary);
    }
  };

  // Questionnaire form completion calculation
  const getQuestionnaireProgress = () => {
    if (currentStep === 1) return 33;
    if (currentStep === 2) return 66;
    return 100;
  };

  return (
    <div className="space-y-8 page-enter">
      {/* Planner Header */}
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-bold mb-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>AI Itinerary Architect v2.5</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Personalized AI Trip Planner
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Custom-crafted schedules with dynamic crowd avoidance, budget allocations, hotel options, and authentic meal breaks.
          </p>
        </div>

        {activeItinerary && (
          <button
            onClick={() => setActiveItinerary(null)}
            className="btn-secondary !py-2 !px-4 !text-xs self-start md:self-auto"
          >
            + Create New Plan
          </button>
        )}
      </div>

      {/* Generation in Progress: Interactive Fullscreen-style Visual Progress Tracker */}
      {isGenerating && (
        <div className="max-w-3xl mx-auto bg-slate-900/90 backdrop-blur-2xl rounded-3xl border border-indigo-500/40 p-6 sm:p-10 shadow-2xl shadow-indigo-500/10 space-y-8 page-enter">
          {/* Header & Overall Status */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-3xl mx-auto shadow-xl shadow-indigo-500/30 animate-bounce">
              🤖
            </div>
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                Itinerary Generation in Progress
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-2">
                Crafting Your Trip to {formData.destination}
              </h2>
              <p className="text-xs text-slate-300 max-w-md mx-auto mt-1">
                Our multi-layer neural pipeline is assembling crowd-shield schedules, verified accommodations, and scenic routes.
              </p>
            </div>
          </div>

          {/* Primary Visual Progress Bar & % Indicator */}
          <div className="space-y-2.5 bg-slate-950/70 p-5 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-white flex items-center gap-2">
                <span className="text-cyan-400">⚡</span>
                <span>Generation Progress</span>
                <span className="text-indigo-300 font-mono">
                  ({Math.min(5, generationStepIndex)} of 5 Steps Complete)
                </span>
              </span>
              <span className="text-cyan-400 font-mono text-sm">{generationProgress}%</span>
            </div>

            <div className="w-full h-3.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-indigo-400 to-cyan-400 transition-all duration-500 shadow-md shadow-indigo-500/50"
                style={{ width: `${generationProgress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1">
              <span>Origin: {formData.startingLocation}</span>
              <span>{formData.travelDays} Days • {formData.travelersCount} Travelers</span>
              <span>Budget: {formData.budget}</span>
            </div>
          </div>

          {/* Step-by-Step Generation Tracker List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Neural Processing Pipeline:
            </h4>

            <div className="space-y-2.5">
              {GENERATION_STEPS.map((step) => {
                const isCompleted = generationStepIndex > step.id || (generationStepIndex === 5 && generationProgress === 100);
                const isCurrent = generationStepIndex === step.id && generationProgress < 100;
                const isPending = generationStepIndex < step.id;

                return (
                  <div
                    key={step.id}
                    className={`p-3.5 rounded-2xl border transition-all duration-300 flex items-start gap-3.5 ${
                      isCompleted
                        ? 'bg-indigo-500/10 border-indigo-500/40 text-slate-200'
                        : isCurrent
                        ? 'bg-slate-800/90 border-indigo-400 text-white ring-2 ring-indigo-500/30 shadow-lg'
                        : 'bg-white/5 border-white/5 text-slate-500 opacity-60'
                    }`}
                  >
                    {/* Status Icon / Badge */}
                    <div className="mt-0.5 flex-shrink-0">
                      {isCompleted ? (
                        <div className="w-7 h-7 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-black text-xs shadow-md">
                          ✓
                        </div>
                      ) : isCurrent ? (
                        <div className="w-7 h-7 rounded-xl bg-indigo-500/20 border border-indigo-400 flex items-center justify-center text-indigo-300 text-xs animate-spin">
                          ⚙️
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 text-xs font-mono">
                          {step.id}
                        </div>
                      )}
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold ${isCurrent ? 'text-cyan-300' : isCompleted ? 'text-white' : 'text-slate-400'}`}>
                          Step {step.id}: {step.title}
                        </span>
                        <span className="text-[10px] font-mono font-semibold">
                          {isCompleted && <span className="text-emerald-400">Done ✓</span>}
                          {isCurrent && <span className="text-cyan-300 animate-pulse">Processing...</span>}
                          {isPending && <span className="text-slate-500">Queued</span>}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                        {isCurrent ? step.details : step.shortDesc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Telemetry Footer */}
          <div className="p-3 bg-slate-950/60 rounded-xl border border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Applying SmartTour Crowd Shield Model...
            </span>
            <span>Est. ~1.5s remaining</span>
          </div>
        </div>
      )}

      {/* Main View: Questionnaire vs Generated Itinerary */}
      {!isGenerating && !activeItinerary && (
        <div className="max-w-4xl mx-auto bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-10 shadow-2xl space-y-8">
          {/* Questionnaire Visual Progress Tracker */}
          <div className="space-y-4 border-b border-white/10 pb-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white flex items-center gap-2">
                <span className="text-indigo-400">📝</span>
                <span>Itinerary Configuration</span>
              </span>
              <span className="text-indigo-300 font-mono font-bold">
                Step {currentStep} of 3 ({getQuestionnaireProgress()}% Completed)
              </span>
            </div>

            {/* Progress Track Bar */}
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300 rounded-full"
                style={{ width: `${getQuestionnaireProgress()}%` }}
              />
            </div>

            {/* Step Progress Indicators */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2 sm:gap-3 ${
                  currentStep === 1
                    ? 'bg-indigo-500/20 border-indigo-400 text-white shadow-md'
                    : currentStep > 1
                    ? 'bg-indigo-500/10 border-indigo-500/30 text-slate-200'
                    : 'bg-white/5 border-white/10 text-slate-500'
                }`}
              >
                <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-xl font-bold text-xs flex items-center justify-center flex-shrink-0 ${
                  currentStep > 1
                    ? 'bg-indigo-600 text-white'
                    : currentStep === 1
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-white/10 text-slate-400'
                }`}>
                  {currentStep > 1 ? '✓' : '1'}
                </div>
                <div className="min-w-0 hidden sm:block">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Step 1</p>
                  <p className="text-xs font-bold truncate">Destination & Route</p>
                </div>
                <span className="text-xs sm:hidden font-bold">Route</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2 sm:gap-3 ${
                  currentStep === 2
                    ? 'bg-indigo-500/20 border-indigo-400 text-white shadow-md'
                    : currentStep > 2
                    ? 'bg-indigo-500/10 border-indigo-500/30 text-slate-200'
                    : 'bg-white/5 border-white/10 text-slate-500'
                }`}
              >
                <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-xl font-bold text-xs flex items-center justify-center flex-shrink-0 ${
                  currentStep > 2
                    ? 'bg-indigo-600 text-white'
                    : currentStep === 2
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-white/10 text-slate-400'
                }`}>
                  {currentStep > 2 ? '✓' : '2'}
                </div>
                <div className="min-w-0 hidden sm:block">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Step 2</p>
                  <p className="text-xs font-bold truncate">Style & Budget</p>
                </div>
                <span className="text-xs sm:hidden font-bold">Style</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2 sm:gap-3 ${
                  currentStep === 3
                    ? 'bg-indigo-500/20 border-indigo-400 text-white shadow-md'
                    : 'bg-white/5 border-white/10 text-slate-500'
                }`}
              >
                <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-xl font-bold text-xs flex items-center justify-center flex-shrink-0 ${
                  currentStep === 3
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-white/10 text-slate-400'
                }`}>
                  3
                </div>
                <div className="min-w-0 hidden sm:block">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Step 3</p>
                  <p className="text-xs font-bold truncate">Interests & Tuning</p>
                </div>
                <span className="text-xs sm:hidden font-bold">Tuning</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleGenerate} className="space-y-6">
            {/* Step 1: Destination & Duration */}
            {currentStep === 1 && (
              <div className="space-y-5 page-enter">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 block">
                      Starting Location <span className="text-indigo-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.startingLocation}
                      onChange={(e) => setFormData({ ...formData, startingLocation: e.target.value })}
                      placeholder="e.g. Hyderabad, Chennai, Bangalore, Tokyo, London..."
                      className="w-full bg-slate-950/60 border border-white/15 rounded-2xl p-3.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 block">
                      Destination / Region <span className="text-indigo-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      placeholder="e.g. Tokyo, Paris, Dubai, Rome, Bali, New York, Tirupati..."
                      className="w-full bg-slate-950/60 border border-white/15 rounded-2xl p-3.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 block">
                      Duration (Days)
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5, 7].map(num => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setFormData({ ...formData, travelDays: num })}
                          className={`flex-1 py-3 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
                            formData.travelDays === num
                              ? 'bg-indigo-600 text-white font-black border-indigo-400 shadow-md shadow-indigo-500/25'
                              : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                          }`}
                        >
                          {num}d
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 block">
                      Approximate Dates
                    </label>
                    <input
                      type="text"
                      value={formData.travelDates}
                      onChange={(e) => setFormData({ ...formData, travelDates: e.target.value })}
                      placeholder="e.g. Next Weekend, Oct 14-17"
                      className="w-full bg-slate-950/60 border border-white/15 rounded-2xl p-3.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/60"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 block">
                      Travelers Count
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, travelersCount: Math.max(1, formData.travelersCount - 1) })}
                        className="btn-secondary !p-3 !w-12 !h-12 flex items-center justify-center font-bold"
                      >
                        -
                      </button>
                      <div className="flex-1 bg-slate-950/60 border border-white/15 rounded-2xl p-3 text-center text-sm font-bold text-white">
                        {formData.travelersCount} Person{formData.travelersCount > 1 ? 's' : ''}
                      </div>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, travelersCount: Math.min(12, formData.travelersCount + 1) })}
                        className="btn-secondary !p-3 !w-12 !h-12 flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="btn-primary !px-6 !py-3 !text-sm"
                  >
                    Next: Style & Budget →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Style, Budget & Accommodation */}
            {currentStep === 2 && (
              <div className="space-y-6 page-enter">
                {/* Traveler Style */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-300 block">
                    Travel Group Dynamic
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { id: 'solo', label: 'Solo Traveler', icon: '🎒' },
                      { id: 'couple', label: 'Couple / Romance', icon: '💑' },
                      { id: 'family', label: 'Family with Kids', icon: '👨‍👩‍👧‍👦' },
                      { id: 'friends', label: 'Friends Group', icon: '🧗‍♂️' }
                    ].map(type => (
                      <div
                        key={type.id}
                        onClick={() => setFormData({ ...formData, travelerType: type.id as any })}
                        className={`p-4 rounded-2xl border text-center cursor-pointer transition-all ${
                          formData.travelerType === type.id
                            ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/15'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="text-2xl mb-1">{type.icon}</div>
                        <p className="text-xs font-bold">{type.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Budget tier */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-300 block">
                    Budget Preference
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'budget', label: 'Budget Explorer', desc: 'Hostels, public transport, free attractions & local stalls', price: '~₹1,200/day' },
                      { id: 'moderate', label: 'Balanced Comfort', desc: '3-4★ Boutique hotels, cabs, mix of meals & popular sights', price: '~₹3,400/day' },
                      { id: 'luxury', label: 'Luxury & Heritage', desc: '5★ Resorts, chauffeur & fine dining experiences', price: '~₹7,500/day' }
                    ].map(b => (
                      <div
                        key={b.id}
                        onClick={() => setFormData({ ...formData, budget: b.id as any })}
                        className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                          formData.budget === b.id
                            ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/15'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-xs">{b.label}</span>
                          <span className="text-[10px] text-cyan-300 font-mono font-bold">{b.price}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-snug">{b.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Transport & Stay Preference */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 block">
                      Preferred Transport
                    </label>
                    <select
                      value={formData.preferredTransport}
                      onChange={(e) => setFormData({ ...formData, preferredTransport: e.target.value as any })}
                      className="w-full bg-slate-950/60 border border-white/15 rounded-2xl p-3.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                    >
                      <option value="Car">Private Car / Self-Drive</option>
                      <option value="Cab">Booked Taxi / Chauffeur</option>
                      <option value="Train">Train (Vistadome / Express)</option>
                      <option value="Flight">Flight (Aviation)</option>
                      <option value="Bus">Luxury AC Bus / Coach</option>
                      <option value="Bicycle">Bicycle / Cycling Expedition</option>
                      <option value="Walking">Walking / Foot Journey</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 block">
                      Accommodation Style
                    </label>
                    <select
                      value={formData.accommodationPreference}
                      onChange={(e) => setFormData({ ...formData, accommodationPreference: e.target.value as any })}
                      className="w-full bg-slate-950/60 border border-white/15 rounded-2xl p-3.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                    >
                      <option value="Resort">Nature Resort / Eco Lodge</option>
                      <option value="Budget Hotel">Comfort Hotel (3-Star)</option>
                      <option value="Heritage Stay">Heritage Palace / Haveli</option>
                      <option value="Luxury 5-Star">Luxury 5-Star Hotel</option>
                      <option value="Hostel">Boutique Hostel</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="btn-secondary !px-5 !py-3 !text-xs"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="btn-primary !px-6 !py-3 !text-xs sm:!text-sm"
                  >
                    Next: Interests & AI Tuning →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Interests & Generate */}
            {currentStep === 3 && (
              <div className="space-y-6 page-enter">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-300 block">
                    Travel Interests & Activities (Select all that apply)
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {interestOptions.map(interest => {
                      const isSelected = formData.interests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => handleToggleInterest(interest)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-600 text-white font-bold border-indigo-400 shadow-md shadow-indigo-500/25'
                              : 'bg-white/5 text-slate-300 hover:bg-white/10 border-white/10'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '}
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 bg-indigo-500/10 border border-indigo-500/25 rounded-2xl space-y-1">
                  <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                    <span>🛡️</span> Built-in Crowd Shield
                  </span>
                  <p className="text-xs text-slate-200">
                    SmartTour AI will automatically schedule popular spots during early low-crowd hours and insert scenic alternatives during afternoon rush periods.
                  </p>
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="btn-secondary !px-5 !py-3 !text-xs"
                  >
                    ← Back
                  </button>

                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="btn-primary !px-8 !py-3.5 !text-sm flex items-center gap-2 group cursor-pointer disabled:opacity-50"
                  >
                    <span className="group-hover:scale-125 transition-transform">✨</span>
                    <span>Generate Smart Itinerary</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      )}

      {/* Generated Itinerary Display with Staggered Animations */}
      {!isGenerating && activeItinerary && (
        <div className="space-y-8 page-enter">
          {/* AI Generation Process Verification Banner */}
          <div className="bg-slate-900/80 backdrop-blur-xl border border-indigo-500/30 rounded-3xl p-4 sm:p-5 shadow-xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-400 flex items-center justify-center text-cyan-300 font-black text-base shadow-sm">
                  ✓
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">
                      AI Generation Complete: 5 of 5 Processing Steps Verified
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      100% Complete
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Route mapped • Crowd shield applied • {activeItinerary.travelDays} days structured • Accommodations matched
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowGenerationSummary(!showGenerationSummary)}
                className="btn-secondary !py-1.5 !px-3 !text-xs self-start sm:self-auto"
              >
                {showGenerationSummary ? 'Hide Step Details ▲' : 'View Generation Steps ▼'}
              </button>
            </div>

            {/* Expandable Generation Step Recap */}
            {showGenerationSummary && (
              <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-5 gap-2.5 page-enter">
                {GENERATION_STEPS.map(step => (
                  <div key={step.id} className="p-3 bg-slate-950/60 rounded-2xl border border-indigo-500/20 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs">{step.icon}</span>
                      <span className="text-[9px] font-bold text-emerald-400 font-mono">Step {step.id} ✓</span>
                    </div>
                    <p className="text-[11px] font-bold text-white truncate">{step.title}</p>
                    <p className="text-[9px] text-slate-400 line-clamp-2">{step.shortDesc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Header Banner for Itinerary */}
          <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-white/15 shadow-2xl p-6 sm:p-10">
            <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${activeItinerary.coverImage})` }} />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent" />

            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="bg-indigo-500/25 text-cyan-300 border border-indigo-500/40 px-3 py-1 rounded-full text-xs font-bold">
                  ✓ AI Optimized Itinerary Ready
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSaveToTrips}
                    className="btn-primary !py-2 !px-4 !text-xs flex items-center gap-1.5"
                  >
                    <span>💾 Save to My Trips</span>
                  </button>
                  <button
                    onClick={() => {
                      window.print();
                      showToast('Print dialog triggered.', 'info');
                    }}
                    className="btn-secondary !py-2 !px-4 !text-xs flex items-center gap-1.5"
                  >
                    <span>🖨️ Print / PDF</span>
                  </button>
                </div>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-white">
                {activeItinerary.title}
              </h2>

              <div className="flex flex-wrap gap-4 text-xs text-slate-300">
                <span>📍 <strong>Route:</strong> {activeItinerary.startingLocation} ➔ {activeItinerary.destination}</span>
                <span>📅 <strong>Duration:</strong> {activeItinerary.travelDays} Days</span>
                <span>👥 <strong>Travelers:</strong> {activeItinerary.travelersCount} ({activeItinerary.travelerType})</span>
                <span>🚗 <strong>Transport:</strong> {activeItinerary.preferredTransport}</span>
              </div>
            </div>
          </div>

          {/* Budget Breakdown & Crowd Strategy Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left 7 Cols: Budget Breakdown */}
            <div className="md:col-span-7 bg-slate-900/60 backdrop-blur-xl border border-white/10 p-6 rounded-3xl space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span>💰</span> Estimated Budget Breakdown
                </h3>
                <span className="text-base font-black text-cyan-400 font-mono">
                  ₹{activeItinerary.totalEstimatedBudget.toLocaleString()} <span className="text-[10px] text-slate-400 font-normal">Total Est.</span>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 bg-slate-950/40 rounded-2xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">🏨 Stays</span>
                  <p className="text-xs font-bold text-white mt-1 font-mono">₹{activeItinerary.budgetBreakdown.accommodation.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-slate-950/40 rounded-2xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">🍛 Food</span>
                  <p className="text-xs font-bold text-white mt-1 font-mono">₹{activeItinerary.budgetBreakdown.foodAndDining.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-slate-950/40 rounded-2xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">🎟️ Activities</span>
                  <p className="text-xs font-bold text-white mt-1 font-mono">₹{activeItinerary.budgetBreakdown.activitiesAndEntry.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-slate-950/40 rounded-2xl border border-white/5">
                  <span className="text-[10px] text-slate-400 block">🚗 Travel</span>
                  <p className="text-xs font-bold text-white mt-1 font-mono">₹{activeItinerary.budgetBreakdown.transport.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Crowd Avoidance Strategies */}
            <div className="md:col-span-5 bg-indigo-500/10 backdrop-blur-xl border border-indigo-500/25 p-6 rounded-3xl space-y-3 shadow-xl">
              <h3 className="text-sm font-bold text-cyan-300 flex items-center gap-2">
                <span>🛡️</span> AI Crowd Avoidance Strategies
              </h3>
              <ul className="space-y-2 text-xs text-slate-200">
                {activeItinerary.crowdAvoidanceStrategies.map((strat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">✓</span>
                    <span>{strat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Day Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {activeItinerary.days.map((day, idx) => (
              <button
                key={day.dayNumber}
                onClick={() => setActiveDayIndex(idx)}
                className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeDayIndex === idx
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                    : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                Day {day.dayNumber}: {day.theme.split('&')[0]}
              </button>
            ))}
          </div>

          {/* Day Activities Timeline with Staggered Card Animation */}
          {activeItinerary.days[activeDayIndex] && (
            <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl page-enter">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                    Day {activeItinerary.days[activeDayIndex].dayNumber} Schedule
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    {activeItinerary.days[activeDayIndex].theme}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    {activeItinerary.days[activeDayIndex].morningSummary}
                  </p>
                </div>

                <div className="text-right self-start sm:self-auto">
                  <span className="text-[10px] text-slate-400 uppercase block">Daily Est. Cost</span>
                  <span className="text-sm font-bold text-white font-mono">₹{activeItinerary.days[activeDayIndex].dayBudget.toLocaleString()}</span>
                </div>
              </div>

              {/* Timeline Activity Cards */}
              <div className="space-y-4">
                {activeItinerary.days[activeDayIndex].activities.map((act, idx) => (
                  <div
                    key={act.id}
                    style={{ animationDelay: `${idx * 80}ms` }}
                    className="p-4 sm:p-5 bg-white/5 rounded-2xl border border-white/10 hover:border-indigo-500/40 card-interactive flex flex-col sm:flex-row sm:items-center justify-between gap-4 page-enter"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-950/60 border border-white/10 flex items-center justify-center text-xl flex-shrink-0">
                        {act.icon || '📍'}
                      </div>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-mono font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
                            {act.timeSlot}
                          </span>
                          <span className="text-[10px] uppercase font-bold text-slate-400">
                            {act.type}
                          </span>
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-white">
                          {act.title}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
                          {act.description}
                        </p>
                        {act.crowdNote && (
                          <p className="text-[11px] text-cyan-300 font-medium pt-1 flex items-center gap-1">
                            <span>🛡️</span> {act.crowdNote}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-white/5 gap-2">
                      <span className="text-xs font-mono font-semibold text-white">
                        ~₹{act.estimatedCost.toLocaleString()}
                      </span>
                      {act.crowdLevel && (
                        <CrowdBadge level={act.crowdLevel} size="sm" />
                      )}
                      {act.destinationId && (
                        <button
                          onClick={() => navigateTo('destination-details', { destinationId: act.destinationId })}
                          className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
                        >
                          View Place Guide →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
