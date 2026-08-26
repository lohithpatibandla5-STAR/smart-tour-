import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS_DATA, CATEGORIES, REGIONS } from '../data/destinationsData';
import { DestinationCard } from '../components/DestinationCard';
import { DestinationMap } from '../components/DestinationMap';
import { FamousRoutesSection } from '../components/FamousRoutesSection';

export const ExplorePage: React.FC = () => {
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useApp();
  const [activeTab, setActiveTab] = useState<'destinations' | 'routes'>('destinations');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [crowdFilter, setCrowdFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'crowd_asc' | 'reviews'>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [presetFilter, setPresetFilter] = useState<string>('all');

  // Recommendation presets
  const presets = [
    { id: 'all', label: 'All Places' },
    { id: 'low_crowd', label: '🟢 Less Crowded Gems' },
    { id: 'top_rated', label: '⭐ Highest Rated' },
    { id: 'weekend', label: '🚗 Weekend Getaways' },
    { id: 'budget', label: '💰 Budget-Friendly' }
  ];

  // Filtering pipeline
  const filteredDestinations = DESTINATIONS_DATA.filter(dest => {
    // Search match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchSearch =
        dest.name.toLowerCase().includes(q) ||
        dest.city.toLowerCase().includes(q) ||
        dest.state.toLowerCase().includes(q) ||
        (dest.country && dest.country.toLowerCase().includes(q)) ||
        (dest.continent && dest.continent.toLowerCase().includes(q)) ||
        dest.tags.some(t => t.toLowerCase().includes(q)) ||
        dest.category.toLowerCase().includes(q);
      if (!matchSearch) return false;
    }

    // Region match
    if (selectedRegion !== 'All') {
      if (selectedRegion === 'India') {
        if (dest.country && dest.country !== 'India') return false;
      } else if (dest.continent !== selectedRegion && dest.country !== selectedRegion) {
        return false;
      }
    }

    // Category match
    if (selectedCategory !== 'All' && dest.category !== selectedCategory) {
      return false;
    }

    // Crowd filter match
    if (crowdFilter !== 'all' && dest.currentCrowdLevel !== crowdFilter) {
      return false;
    }

    // Preset match
    if (presetFilter === 'low_crowd') {
      return dest.currentCrowdLevel === 'low';
    }
    if (presetFilter === 'top_rated') {
      return dest.rating >= 4.8;
    }
    if (presetFilter === 'budget') {
      return dest.entryFee.toLowerCase().includes('free') || dest.entryFee.includes('₹20') || dest.entryFee.includes('₹25') || dest.entryFee.includes('₹40') || dest.entryFee.includes('$0') || dest.entryFee.includes('€0');
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'crowd_asc') return a.currentCrowdScore - b.currentCrowdScore;
    if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
    return 0;
  });

  return (
    <div className="space-y-8">
      {/* Page Header with Main Tab Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-2">
            <span>🗺️</span> Destination & Route Explorer
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Explore Global & Iconic Destinations
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Explore {DESTINATIONS_DATA.length} famous landmarks across Asia, Europe, Americas, Africa, Oceania, and India with real-time crowd forecasts.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-slate-950/80 p-1.5 rounded-2xl border border-white/15 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('destinations')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'destinations'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-500/25 font-black'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>📍</span> All Destinations ({DESTINATIONS_DATA.length})
          </button>
          <button
            onClick={() => setActiveTab('routes')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'routes'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-500/25 font-black'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>🛣️</span> Famous Routes
          </button>
        </div>
      </div>

      {/* If Famous Routes Tab is active */}
      {activeTab === 'routes' ? (
        <FamousRoutesSection />
      ) : (
        <>
          {/* Region Tabs Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none bg-slate-900/40 p-2 rounded-2xl border border-white/10">
            {REGIONS.map(reg => (
              <button
                key={reg.id}
                onClick={() => setSelectedRegion(reg.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  selectedRegion === reg.id
                    ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25 font-black'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                <span>{reg.icon}</span>
                <span>{reg.name}</span>
              </button>
            ))}
          </div>

          {/* View Mode & Smart Filter Presets */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {presets.map(p => (
                <button
                  key={p.id}
                  onClick={() => setPresetFilter(p.id)}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border cursor-pointer ${
                    presetFilter === p.id
                      ? 'bg-indigo-500/25 border-indigo-500/60 text-indigo-200 shadow-md shadow-indigo-500/15'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1.5 bg-slate-950/70 p-1 rounded-2xl border border-white/15 self-start sm:self-auto">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>⊞</span> Grid View
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>📍</span> Map View
              </button>
            </div>
          </div>

          {/* Control Bar: Categories, Crowd Levels, Sorting */}
          <div className="bg-slate-900/60 backdrop-blur-xl p-5 rounded-3xl border border-white/10 shadow-lg space-y-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-500/25 border border-indigo-400/30'
                      : 'bg-slate-950/40 text-slate-300 hover:text-white border border-white/10'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>

            {/* Secondary Filter Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10 text-xs">
              {/* Crowd Filter Buttons */}
              <div className="flex items-center gap-2">
                <span className="text-slate-400 font-medium">Crowd Level:</span>
                <div className="flex items-center gap-1 bg-slate-950/50 p-1 rounded-xl border border-white/10">
                  <button
                    onClick={() => setCrowdFilter('all')}
                    className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${crowdFilter === 'all' ? 'bg-white/20 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setCrowdFilter('low')}
                    className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${crowdFilter === 'low' ? 'bg-emerald-500/30 text-emerald-300 font-bold border border-emerald-500/40' : 'text-slate-400 hover:text-emerald-300'}`}
                  >
                    🟢 Low
                  </button>
                  <button
                    onClick={() => setCrowdFilter('moderate')}
                    className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${crowdFilter === 'moderate' ? 'bg-amber-500/30 text-amber-300 font-bold border border-amber-500/40' : 'text-slate-400 hover:text-amber-300'}`}
                  >
                    🟡 Mod
                  </button>
                  <button
                    onClick={() => setCrowdFilter('high')}
                    className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${crowdFilter === 'high' ? 'bg-rose-500/30 text-rose-300 font-bold border border-rose-500/40' : 'text-slate-400 hover:text-rose-300'}`}
                  >
                    🔴 High
                  </button>
                </div>
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-slate-400 font-medium">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-slate-950/70 border border-white/15 text-white rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="rating">⭐ Highest Rated</option>
                  <option value="crowd_asc">🟢 Lowest Crowd First</option>
                  <option value="reviews">🔥 Most Popular</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>
              Showing <strong className="text-white">{filteredDestinations.length}</strong> destinations
              {searchQuery && <span> matching "<strong>{searchQuery}</strong>"</span>}
            </span>
            {filteredDestinations.length > 0 && (
              <span>Click any card for crowd timings, hotels & itineraries</span>
            )}
          </div>

          {/* Main Content: Map or Grid */}
          {viewMode === 'map' ? (
            <div className="space-y-4">
              <DestinationMap heightClass="h-[520px]" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredDestinations.map(dest => (
                  <DestinationCard key={dest.id} destination={dest} />
                ))}
              </div>
            </div>
          ) : filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDestinations.map(dest => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-white/10 p-8 space-y-4">
              <div className="text-4xl">🔍</div>
              <h3 className="text-lg font-bold text-white">No destinations found</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try adjusting your search keywords or resetting the category and crowd filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setCrowdFilter('all');
                  setPresetFilter('all');
                }}
                className="btn-primary !py-2 !px-4 !text-xs"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
