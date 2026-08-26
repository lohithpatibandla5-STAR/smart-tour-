import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { analyzeDestinationCrowd, CrowdAnalysisResult } from '../services/crowdService';
import { CrowdBadge } from '../components/CrowdBadge';
import { CrowdIndicator } from '../components/CrowdIndicator';
import { DestinationMap } from '../components/DestinationMap';

export const CrowdEscapePage: React.FC = () => {
  const { selectedDestinationId, setSelectedDestinationId, navigateTo, simulatedHour, showToast } = useApp();
  const [currentSelectedId, setCurrentSelectedId] = useState<string>(selectedDestinationId || 'tokyo-shinjuku');
  const [analysis, setAnalysis] = useState<CrowdAnalysisResult | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const res = analyzeDestinationCrowd(currentSelectedId, simulatedHour);
      setAnalysis(res);
    }, 150);
    return () => clearTimeout(timer);
  }, [currentSelectedId, simulatedHour]);

  const handleSelectDestination = (id: string) => {
    setCurrentSelectedId(id);
    setSelectedDestinationId(id);
    const dest = DESTINATIONS_DATA.find(d => d.id === id);
    showToast(`Crowd Radar recalculated for "${dest?.name || 'Selected Spot'}"`, 'info');
  };

  const currentDest = analysis?.destination || DESTINATIONS_DATA[0];

  return (
    <div className="space-y-8 page-enter">
      {/* Page Header */}
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold mb-2">
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
            <span>AI Core Innovation • Crowd Avoidance System</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Crowd Escape Radar
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Real-time footfall forecasting, queue bottleneck detection, and automatic uncrowded alternative recommendations across global tourist hubs.
          </p>
        </div>

        {/* Quick Destination Switcher Dropdown */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-slate-950/70 p-2.5 rounded-2xl border border-white/15">
          <label htmlFor="destination-select" className="text-xs font-bold text-cyan-400 whitespace-nowrap pl-1">Inspect Spot:</label>
          <select
            id="destination-select"
            value={currentSelectedId}
            onChange={(e) => handleSelectDestination(e.target.value)}
            aria-label="Select destination to inspect crowd"
            className="bg-slate-900 border border-white/20 text-white rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            {DESTINATIONS_DATA.map(d => (
              <option key={d.id} value={d.id}>
                {d.flagEmoji ? `${d.flagEmoji} ` : ''}{d.name} ({d.city})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Analysis Section */}
      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 7 Cols: Primary Venue Real-Time Telemetry & Hourly Histogram */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl space-y-6">
              {/* Venue Title & Status Badge */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-white/10">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                    Selected Destination
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    {currentDest.name}
                  </h2>
                  <p className="text-xs text-slate-300">
                    📍 {currentDest.city}, {currentDest.country || currentDest.state} • Category: <strong className="text-white">{currentDest.category}</strong>
                  </p>
                </div>

                <div className="self-start">
                  <CrowdBadge
                    level={analysis.calculatedCrowdLevel}
                    score={analysis.calculatedCrowdScore}
                    showScore
                    size="lg"
                  />
                </div>
              </div>

              {/* Dynamic Status Callout */}
              <div className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                analysis.isOvercrowded
                  ? 'bg-rose-500/15 border-rose-500/40 text-rose-100 shadow-lg shadow-rose-500/10'
                  : analysis.calculatedCrowdLevel === 'moderate'
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-100'
                  : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-100'
              }`}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">
                    {analysis.isOvercrowded ? '🚨' : analysis.calculatedCrowdLevel === 'moderate' ? '⚡' : '✨'}
                  </span>
                  <div className="space-y-1 flex-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider">
                      {analysis.isOvercrowded ? 'High Crowd Alert' : 'Current Visitor Capacity Status'}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      "{analysis.statusMessage}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Crowd Indicator Progress Bar & Visualizer */}
              <CrowdIndicator
                score={analysis.calculatedCrowdScore}
                level={analysis.calculatedCrowdLevel}
                hourlyData={currentDest.hourlyCrowd}
              />

              {/* Peak Hours & Best Timing Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-slate-950/40 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block">
                    🟢 Recommended Visiting Window
                  </span>
                  <p className="text-xs font-semibold text-white">
                    {analysis.recommendedTime || currentDest.bestTimeToVisit}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Saves up to 70% in line waiting times.
                  </p>
                </div>

                <div className="p-4 bg-slate-950/40 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider block">
                    🔴 Peak Avoidance Window
                  </span>
                  <p className="text-xs font-semibold text-white">
                    {currentDest.peakVisitingHours}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    High footfall and ticketing bottlenecks.
                  </p>
                </div>
              </div>
            </div>

            {/* Geographic Route Map with Nearby Alternatives Pins */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <span>🗺️</span> Interactive Map & Alternatives
                </h3>
                <span className="text-[10px] text-cyan-300 font-medium">
                  Green pins (🌿) represent low-crowd alternative spots
                </span>
              </div>
              <DestinationMap
                selectedDest={currentDest}
                highlightedDestinationId={currentDest.id}
                showAlternatives={true}
                nearbyAlternatives={analysis.alternatives}
                onSelectAlternative={(altId) => handleSelectDestination(altId)}
                onSelectDestination={(dest) => handleSelectDestination(dest.id)}
                heightClass="h-80 sm:h-96"
                initialViewMode="local"
              />
            </div>
          </div>

          {/* Right 5 Cols: AI Smart Alternatives Engine */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-white/15 p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">
                    Smart Route Optimizer
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Recommended Alternatives
                  </h3>
                </div>
                <span className="px-2.5 py-1 bg-indigo-500/20 border border-indigo-500/40 text-cyan-300 rounded-full text-[10px] font-bold">
                  {analysis.alternatives.length} Suggested
                </span>
              </div>

              <p className="text-xs text-slate-300">
                Lesser-crowded spots matching similar travel vibes with minimal travel distance:
              </p>

              {/* Alternative Cards List */}
              <div className="space-y-3.5">
                {analysis.alternatives.map((alt, idx) => (
                  <div
                    key={alt.destinationId || idx}
                    className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-indigo-500/50 card-interactive space-y-3 group shadow-lg"
                  >
                    <div className="flex items-start gap-3.5">
                      <img
                        src={alt.image}
                        alt={alt.name}
                        className="w-16 h-16 rounded-xl object-cover border border-white/10 group-hover:scale-105 transition-transform"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                            {alt.name}
                          </h4>
                          <CrowdBadge level={alt.crowdLevel} score={alt.crowdPercentage} showScore size="sm" />
                        </div>
                        <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                          {alt.reason}
                        </p>
                      </div>
                    </div>

                    {/* Travel Metrics & Action */}
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3 text-slate-300 text-[11px]">
                        <span>🚗 <strong>{alt.distanceKm} km</strong> away</span>
                        <span>⏱️ ~<strong>{alt.travelTimeMins} mins</strong></span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSelectDestination(alt.destinationId)}
                          className="btn-primary !py-1 !px-2.5 !text-[11px]"
                        >
                          Switch Here ➔
                        </button>
                        <button
                          onClick={() => navigateTo('destination-details', { destinationId: alt.destinationId })}
                          className="btn-secondary !py-1 !px-2.5 !text-[11px]"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <button
                  onClick={() => {
                    navigateTo('ai-planner', { prefillDestination: currentDest.name });
                    showToast(`Loaded "${currentDest.name}" into AI Trip Planner with Crowd Shield!`, 'success');
                  }}
                  className="w-full btn-primary !py-3 !text-xs !uppercase !tracking-wider flex items-center justify-center gap-1.5"
                >
                  <span>🤖 Build Crowd-Optimized Itinerary</span>
                </button>
                <button
                  onClick={() => navigateTo('destination-details', { destinationId: currentDest.id })}
                  className="w-full btn-secondary !py-2.5 !text-xs"
                >
                  View Full {currentDest.name} Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
