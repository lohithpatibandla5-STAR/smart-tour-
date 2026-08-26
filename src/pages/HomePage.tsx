import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS_DATA, CATEGORIES } from '../data/destinationsData';
import { DestinationCard } from '../components/DestinationCard';
import { DestinationMap } from '../components/DestinationMap';
import { CrowdBadge } from '../components/CrowdBadge';
import { FamousRoutesSection } from '../components/FamousRoutesSection';

export const HomePage: React.FC = () => {
  const { navigateTo, searchQuery, setSearchQuery, savedDestinationIds } = useApp();
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('All');

  const featuredDestinations = DESTINATIONS_DATA.filter(d =>
    activeCategoryTab === 'All' ? true : d.category === activeCategoryTab
  );

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('explore');
    }
  };

  return (
    <div className="space-y-10">
      {/* Hero Banner Section with Frosted Glass Backdrop & Floating Badges */}
      <section className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 group">
        {/* Background Image with Deep Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-indigo-950/60 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-103 opacity-40"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop')` }}
        />

        {/* Floating Destination Badges */}
        <div className="absolute top-8 right-8 hidden lg:flex flex-col gap-3 z-20 pointer-events-none">
          <div className="float-element bg-slate-900/80 backdrop-blur-xl border border-white/15 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3">
            <span className="text-xl">🗼</span>
            <div>
              <p className="text-xs font-bold text-white">Tokyo & Kyoto</p>
              <p className="text-[10px] text-cyan-300">Crowd: 42% (Optimal)</p>
            </div>
          </div>
          <div className="float-element [animation-delay:1.5s] bg-slate-900/80 backdrop-blur-xl border border-white/15 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 self-end">
            <span className="text-xl">✨</span>
            <div>
              <p className="text-xs font-bold text-white">Paris & Louvre</p>
              <p className="text-[10px] text-indigo-300">Fast-Track Entry</p>
            </div>
          </div>
        </div>

        <div className="relative z-20 p-6 md:p-12 lg:p-14 flex flex-col justify-between min-h-[460px]">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-200 text-xs font-semibold backdrop-blur-md self-start">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Next-Gen Smart Tourism Engine • Global & Incredible India</span>
          </div>

          {/* Core Hero Heading & Subtitle */}
          <div className="max-w-2xl my-6 space-y-3">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              Travel Smarter. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-400">
                Explore Better.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl font-normal">
              Plan personalized trips and escape tourist crowds with AI-powered crowd forecasting, real-time rerouting, and smart hidden gems across 35+ global destinations.
            </p>
          </div>

          {/* Interactive Search & Actions in Hero */}
          <div className="space-y-4 max-w-xl">
            <form onSubmit={handleHeroSearch} className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-white/20 backdrop-blur-xl shadow-2xl">
              <span className="pl-3 text-slate-400">🔍</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Where to? e.g. Tokyo, Paris, Rome, Tirupati, Bali..."
                className="flex-1 bg-transparent border-none text-white text-xs sm:text-sm px-2 py-2 focus:outline-none placeholder-slate-400"
              />
              <button
                type="submit"
                className="btn-primary !py-2 !px-5 !text-xs sm:!text-sm"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => navigateTo('ai-planner')}
                className="btn-primary !py-3 !px-6 !text-xs sm:!text-sm flex items-center gap-2"
              >
                <span>🤖</span>
                <span>Plan My Trip</span>
              </button>

              <button
                onClick={() => navigateTo('explore')}
                className="btn-secondary !py-3 !px-6 !text-xs sm:!text-sm flex items-center gap-2"
              >
                <span>🗺️</span>
                <span>Explore Destinations</span>
              </button>

              <button
                onClick={() => navigateTo('crowd-escape', { destinationId: 'taj-mahal-agra' })}
                className="px-4 py-3 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 font-semibold text-xs sm:text-sm transition-all duration-200 flex items-center gap-1.5 cursor-pointer hover:shadow-lg hover:shadow-rose-500/20 active:scale-95"
              >
                <span>🛡️</span>
                <span>Try Crowd Escape</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Frosted Metric Cards (Live Intel, Trip Budget, Saved, Crowd Hours) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-4.5 rounded-3xl flex items-center gap-3.5 shadow-lg card-interactive">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-2xl">
            🌤️
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Live Weather</p>
            <p className="text-sm font-bold text-white">24°C Pleasant</p>
            <p className="text-[10px] text-emerald-400">Great for sightseeing</p>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-4.5 rounded-3xl flex items-center gap-3.5 shadow-lg card-interactive">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-2xl">
            💰
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Smart Budget</p>
            <p className="text-sm font-bold text-white">Multi-Currency</p>
            <p className="text-[10px] text-cyan-300">Live AI Estimation</p>
          </div>
        </div>

        <div
          onClick={() => navigateTo('saved')}
          className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-4.5 rounded-3xl flex items-center gap-3.5 shadow-lg hover:border-indigo-500/40 transition-colors cursor-pointer card-interactive"
        >
          <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-2xl">
            📍
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Saved Places</p>
            <p className="text-sm font-bold text-white">{savedDestinationIds.length} Saved</p>
            <p className="text-[10px] text-rose-300">View Wishlist →</p>
          </div>
        </div>

        <div
          onClick={() => navigateTo('crowd-escape')}
          className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-4.5 rounded-3xl flex items-center gap-3.5 shadow-lg hover:border-indigo-500/40 transition-colors cursor-pointer card-interactive"
        >
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-2xl">
            🛡️
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Crowd Escape</p>
            <p className="text-sm font-bold text-white">18.5h Saved</p>
            <p className="text-[10px] text-indigo-300">Zero queue delays</p>
          </div>
        </div>
      </section>

      {/* Main Grid: Featured Destinations & Crowd Escape Innovation Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Category Filter & Featured Destination Cards */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Featured Destinations
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Handcrafted global & national tourism hubs with real-time crowd indexes
              </p>
            </div>

            <button
              onClick={() => navigateTo('explore')}
              className="text-cyan-400 hover:text-cyan-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1 self-start sm:self-auto cursor-pointer transition-colors"
            >
              <span>Explore All {DESTINATIONS_DATA.length} Places</span>
              <span>→</span>
            </button>
          </div>

          {/* Category Pills Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryTab(cat.id)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  activeCategoryTab === cat.id
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-bold shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featuredDestinations.slice(0, 4).map(dest => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>

        {/* Right 4 Cols: Crowd Escape Live Card (The Core Innovation) */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-white/15 p-6 shadow-2xl flex flex-col justify-between flex-1 space-y-5">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="text-cyan-400">🛡️</span> Crowd Escape Radar
                </h3>
                <span className="px-2.5 py-0.5 bg-rose-500/20 text-rose-300 rounded-full text-[10px] font-bold border border-rose-500/30 animate-pulse">
                  LIVE STATUS
                </span>
              </div>

              {/* Overcrowded Alert Card */}
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 mb-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-[10px] text-rose-300 font-semibold uppercase tracking-wider">Current High Congestion</p>
                    <h4 className="text-base font-bold text-white">Taj Mahal & Main Gate</h4>
                    <p className="text-[11px] text-slate-300">Agra, India</p>
                  </div>
                  <div className="bg-rose-500 text-white text-[10px] px-2.5 py-1 rounded-lg font-bold shadow-md">
                    HIGH 🔴 88%
                  </div>
                </div>

                <div className="w-full h-2 bg-slate-950/60 rounded-full overflow-hidden mb-2 border border-white/5">
                  <div className="h-full bg-rose-500 rounded-full w-[88%] shadow-[0_0_12px_#f43f5e]" />
                </div>

                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>Queue Wait: 3.5+ Hours</span>
                  <span>Peak Hours Now</span>
                </div>
              </div>

              {/* Smart Alternatives */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold text-cyan-400 uppercase tracking-widest">
                    Smart Uncrowded Alternatives
                  </p>
                  <span className="text-[10px] text-emerald-400 font-medium">Save ~2.5 hrs</span>
                </div>

                {/* Alternative 1 */}
                <div
                  onClick={() => navigateTo('destination-details', { destinationId: 'srivari-museum' })}
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/10 hover:border-indigo-500/50 hover:bg-white/10 transition-all cursor-pointer group"
                >
                  <img
                    src="https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=150&q=80"
                    alt="Mehtab Bagh"
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                      Mehtab Bagh Moonlight Garden
                    </p>
                    <p className="text-[10px] text-slate-300 mt-0.5">
                      Across River • <span className="text-emerald-400 font-bold">🟢 Low (22%)</span>
                    </p>
                  </div>
                  <span className="text-cyan-400 group-hover:translate-x-1 transition-transform text-sm">➔</span>
                </div>

                {/* Alternative 2 */}
                <div
                  onClick={() => navigateTo('destination-details', { destinationId: 'fatehpur-sikri' })}
                  className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/10 hover:border-indigo-500/50 hover:bg-white/10 transition-all cursor-pointer group"
                >
                  <img
                    src="https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=150&q=80"
                    alt="Fatehpur Sikri"
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                      Fatehpur Sikri Imperial Palace
                    </p>
                    <p className="text-[10px] text-slate-300 mt-0.5">
                      36 km away • <span className="text-emerald-400 font-bold">🟢 Low (32%)</span>
                    </p>
                  </div>
                  <span className="text-cyan-400 group-hover:translate-x-1 transition-transform text-sm">➔</span>
                </div>

                {/* AI Tip Callout */}
                <div className="p-3.5 bg-indigo-500/10 border border-indigo-500/25 rounded-2xl">
                  <p className="text-[10px] font-bold text-indigo-300 uppercase mb-1 flex items-center gap-1">
                    <span>💡</span> AI Recommendation
                  </p>
                  <p className="text-[11px] text-slate-200 leading-relaxed italic">
                    "Taj Mahal is experiencing midday peak congestion. We recommend visiting at sunrise (6:00 AM) tomorrow or taking the Mehtab Bagh sunset viewpoint today."
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigateTo('crowd-escape', { destinationId: 'taj-mahal-agra' })}
              className="w-full btn-primary !py-3 !text-xs !uppercase !tracking-widest"
            >
              Open Full Crowd Radar & Route
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Map Visualizer Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <span>🗺️</span> Interactive Live Map & Density Grid
            </h2>
            <p className="text-xs text-slate-400">
              Click any pin to inspect real-time crowd metrics and rerouting alternatives
            </p>
          </div>
          <button
            onClick={() => navigateTo('explore')}
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer transition-colors"
          >
            Expand Full Map View →
          </button>
        </div>

        <DestinationMap heightClass="h-[420px]" />
      </section>

      {/* Famous Routes Section */}
      <FamousRoutesSection />

      {/* How SmartTour AI Works Section */}
      <section className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/10 p-8 md:p-10 shadow-2xl space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest">
            Intelligent Travel Ecosystem
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            How SmartTour AI Works
          </h3>
          <p className="text-xs text-slate-300">
            Four seamless steps that transform tourist congestion into smooth, serene travel experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 hover:border-indigo-500/40 transition-colors card-interactive">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-300 font-black text-lg flex items-center justify-center border border-indigo-500/40">
              01
            </div>
            <h4 className="text-sm font-bold text-white">Discover & Search</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Explore hundreds of verified heritage sites, world landmarks, and eco-parks with comprehensive guides.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 hover:border-indigo-500/40 transition-colors card-interactive">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-300 font-black text-lg flex items-center justify-center border border-cyan-500/40">
              02
            </div>
            <h4 className="text-sm font-bold text-white">AI Itinerary Planning</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Enter your budget, days, and interests. Our algorithmic engine drafts timed day-wise schedules with hotels and meal stops.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 hover:border-indigo-500/40 transition-colors card-interactive">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-300 font-black text-lg flex items-center justify-center border border-rose-500/40">
              03
            </div>
            <h4 className="text-sm font-bold text-white">Crowd Escape Radar</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Live footfall analytics detect bottlenecks in advance and automatically prompt low-density alternatives.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 hover:border-indigo-500/40 transition-colors card-interactive">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 font-black text-lg flex items-center justify-center border border-emerald-500/40">
              04
            </div>
            <h4 className="text-sm font-bold text-white">Stress-Free Journeys</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Save an average of 4-6 hours per trip, bypass ticketing queues, and discover tranquil local gems.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="relative rounded-3xl overflow-hidden p-8 md:p-12 border border-indigo-500/30 bg-gradient-to-r from-indigo-950/70 via-slate-900 to-slate-950 backdrop-blur-2xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="text-cyan-400 font-bold text-xs uppercase tracking-wider">Ready for a better way to travel?</span>
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            Generate Your Smart Itinerary in Under 30 Seconds
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Free personalized planning with crowd prediction, customized budgets, and local hidden gems.
          </p>
        </div>

        <button
          onClick={() => navigateTo('ai-planner')}
          className="btn-primary !px-8 !py-4 !text-sm whitespace-nowrap"
        >
          Start AI Planner →
        </button>
      </section>
    </div>
  );
};
