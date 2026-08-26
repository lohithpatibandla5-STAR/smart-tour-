import React, { useState } from 'react';
import { FAMOUS_INDIA_ROUTES, FamousRoute, RouteStop } from '../data/famousRoutesData';
import { useApp } from '../context/AppContext';

export const FamousRoutesSection: React.FC = () => {
  const { navigateTo, showToast, setPlannerPrefill } = useApp();
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [activeRouteId, setActiveRouteId] = useState<string>(FAMOUS_INDIA_ROUTES[0].id);
  const [expandedStopIndex, setExpandedStopIndex] = useState<number>(0);

  const filteredRoutes = FAMOUS_INDIA_ROUTES.filter(route =>
    selectedRegion === 'All' ? true : route.region === selectedRegion
  );

  const activeRoute = FAMOUS_INDIA_ROUTES.find(r => r.id === activeRouteId) || filteredRoutes[0] || FAMOUS_INDIA_ROUTES[0];

  const handlePlanRoute = (route: FamousRoute) => {
    setPlannerPrefill(`${route.startPoint} to ${route.endPoint}`);
    showToast(`Loaded "${route.title}" into AI Trip Planner!`, 'success');
    navigateTo('ai-planner', { prefillDestination: `${route.startPoint} to ${route.endPoint}` });
  };

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'Easy Scenic':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Moderate Highway':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Challenging Mountain':
        return 'bg-violet-500/20 text-violet-300 border-violet-500/40';
      case 'Coastal Cruise':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      default:
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
    }
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <span>🛣️</span>
            <span>All-India Famous Road Trips & Heritage Highways</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Iconic Indian Travel Routes & Scenic Byways
          </h2>
          <p className="text-xs text-slate-300">
            Engineered with smart crowd-avoidance checkpoints, best travel times, and fuel budget estimates.
          </p>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {['All', 'North', 'South', 'West', 'Himalayas'].map(region => (
            <button
              key={region}
              onClick={() => {
                setSelectedRegion(region);
                const matching = FAMOUS_INDIA_ROUTES.find(r => region === 'All' || r.region === region);
                if (matching) setActiveRouteId(matching.id);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedRegion === region
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-bold shadow-md shadow-indigo-500/25 border border-indigo-400/30'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
              }`}
            >
              {region === 'All' ? '🇮🇳 All India' : region}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Route Selector Carousel + Active Route Detailed Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 Cols: Route Selection Cards */}
        <div className="lg:col-span-5 space-y-3.5">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">
            Select Scenic Route ({filteredRoutes.length} Available)
          </p>

          <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
            {filteredRoutes.map(route => {
              const isSelected = route.id === activeRoute.id;
              return (
                <div
                  key={route.id}
                  onClick={() => {
                    setActiveRouteId(route.id);
                    setExpandedStopIndex(0);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group card-interactive ${
                    isSelected
                      ? 'bg-gradient-to-r from-indigo-950/70 to-slate-900 border-indigo-500/60 shadow-xl shadow-indigo-950/50 ring-1 ring-indigo-500/40'
                      : 'bg-slate-900/60 hover:bg-slate-900/90 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex gap-3.5">
                    <img
                      src={route.coverImage}
                      alt={route.title}
                      className="w-20 h-20 rounded-xl object-cover flex-shrink-0 shadow-md group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getDifficultyBadge(route.difficulty)}`}>
                          {route.difficulty}
                        </span>
                        <span className="text-[11px] text-amber-400 font-bold flex items-center gap-0.5">
                          ★ {route.scenicRating}
                        </span>
                      </div>

                      <h3 className={`text-sm font-bold truncate ${isSelected ? 'text-cyan-300' : 'text-white'}`}>
                        {route.title}
                      </h3>

                      <p className="text-[11px] text-slate-300 truncate">
                        {route.subtitle}
                      </p>

                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-medium pt-0.5">
                        <span>📏 {route.distanceKm} km</span>
                        <span>⏱️ {route.idealDurationDays} Days</span>
                        <span className="text-cyan-400 font-semibold">{route.stops.length} Stops</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 7 Cols: Detailed Route Stop-by-Stop View */}
        <div className="lg:col-span-7">
          <div className="bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-white/15 p-6 sm:p-7 shadow-2xl space-y-6">
            {/* Route Hero Header */}
            <div className="relative rounded-2xl overflow-hidden min-h-[160px] flex flex-col justify-end p-5 border border-white/15 shadow-inner">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent z-10" />
              <img
                src={activeRoute.coverImage}
                alt={activeRoute.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="relative z-20 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-black uppercase tracking-wider">
                    {activeRoute.region} India
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold border border-white/20">
                    {activeRoute.theme}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                    Est. Fuel ~ ₹{activeRoute.estimatedFuelBudgetINR.toLocaleString('en-IN')}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-white">
                  {activeRoute.title}
                </h3>
                <p className="text-xs text-slate-200 line-clamp-2">
                  {activeRoute.tagline}
                </p>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/70 p-3.5 rounded-2xl border border-white/10">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Total Distance</p>
                <p className="text-xs sm:text-sm font-black text-white">{activeRoute.distanceKm} km</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Ideal Duration</p>
                <p className="text-xs sm:text-sm font-black text-white">{activeRoute.idealDurationDays} Days</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Best Season</p>
                <p className="text-xs sm:text-sm font-black text-cyan-300 truncate">{activeRoute.bestSeason}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Crowd Score</p>
                <p className="text-xs sm:text-sm font-black text-emerald-400">{activeRoute.averageCrowdScore}% (Optimized)</p>
              </div>
            </div>

            {/* AI Crowd Avoidance Secret Callout */}
            <div className="p-3.5 bg-rose-500/10 border border-rose-500/25 rounded-2xl flex items-start gap-3">
              <span className="text-xl">🛡️</span>
              <div className="space-y-0.5">
                <p className="text-[10px] font-bold text-rose-300 uppercase tracking-wider">
                  Route Crowd-Avoidance Hack
                </p>
                <p className="text-xs text-slate-200 leading-relaxed font-normal">
                  {activeRoute.crowdAvoidanceSecret}
                </p>
              </div>
            </div>

            {/* Interactive Stop-by-Stop Itinerary Timeline */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Checkpoint Itinerary ({activeRoute.stops.length} Scenic Stops)
                </h4>
                <span className="text-[10px] text-cyan-400 font-medium">Click stops to inspect</span>
              </div>

              <div className="space-y-2.5">
                {activeRoute.stops.map((stop: RouteStop, index: number) => {
                  const isExpanded = expandedStopIndex === index;
                  return (
                    <div
                      key={stop.name}
                      onClick={() => setExpandedStopIndex(isExpanded ? -1 : index)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isExpanded
                          ? 'bg-slate-800/80 border-indigo-500/40 shadow-lg'
                          : 'bg-white/5 hover:bg-white/10 border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center flex-shrink-0">
                            {stop.stopNumber}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white">
                              {stop.name}
                            </p>
                            <p className="text-[10px] text-slate-300">
                              📍 {stop.location} • Ideal: <strong className="text-cyan-300">{stop.bestTimeOfDay}</strong>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                            stop.crowdLevel === 'low'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : stop.crowdLevel === 'moderate'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          }`}>
                            {stop.crowdScore}% Crowd
                          </span>
                          <span className="text-slate-400 text-xs font-bold">
                            {isExpanded ? '▲' : '▼'}
                          </span>
                        </div>
                      </div>

                      {/* Expanded Content */}
                      {isExpanded && (
                        <div className="mt-3 pt-3 border-t border-white/10 space-y-2.5 page-enter">
                          <div className="flex flex-col sm:flex-row gap-3">
                            <img
                              src={stop.image}
                              alt={stop.name}
                              className="w-full sm:w-32 h-20 rounded-xl object-cover shadow-md"
                            />
                            <div className="space-y-1 text-xs">
                              <p className="text-slate-200">
                                {stop.highlight}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                ⏳ Recommended duration: <strong className="text-white">{stop.recommendedDuration}</strong>
                              </p>
                              {stop.proTip && (
                                <p className="text-[11px] text-cyan-300 italic">
                                  💡 <strong>Tip:</strong> {stop.proTip}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handlePlanRoute(activeRoute)}
                className="flex-1 btn-primary !py-3.5 !text-xs sm:!text-sm flex items-center justify-center gap-2"
              >
                <span>🚀</span>
                <span>Auto-Plan This Route in AI Trip Planner</span>
              </button>

              <button
                onClick={() => navigateTo('explore')}
                className="btn-secondary !py-3.5 !px-5 !text-xs sm:!text-sm flex items-center justify-center gap-1.5"
              >
                <span>🗺️</span>
                <span>Explore Route Spots on Map</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
