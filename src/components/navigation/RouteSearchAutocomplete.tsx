import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, Compass, Sparkles } from 'lucide-react';
import { Destination, LatLngCoord } from '../../types';
import { DESTINATIONS_DATA } from '../../data/destinationsData';
import { calculateDistanceMeters } from '../../services/routeTrackingService';

interface RouteSearchAutocompleteProps {
  onSelectDestination: (dest: Destination | { name: string; lat: number; lng: number; address?: string; id?: string }) => void;
  selectedDestination: Destination | { name: string; lat: number; lng: number; address?: string; id?: string } | null;
  userLocation: LatLngCoord | null;
  onClearDestination?: () => void;
}

export const RouteSearchAutocomplete: React.FC<RouteSearchAutocompleteProps> = ({
  onSelectDestination,
  selectedDestination,
  userLocation,
  onClearDestination
}) => {
  const [query, setQuery] = useState(selectedDestination?.name || '');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedDestination) {
      setQuery(selectedDestination.name);
    }
  }, [selectedDestination]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filtered tourist destinations
  const filteredDestinations = React.useMemo(() => {
    let list = DESTINATIONS_DATA;
    if (selectedCategory !== 'All') {
      list = list.filter(d => d.category === selectedCategory);
    }

    if (!query.trim()) {
      return list.slice(0, 8);
    }

    const q = query.toLowerCase().trim();
    return list
      .filter(
        d =>
          d.name.toLowerCase().includes(q) ||
          d.city.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.tags.some(t => t.toLowerCase().includes(q))
      )
      .slice(0, 10);
  }, [query, selectedCategory]);

  const categories = ['All', 'Temples', 'Historical Places', 'Hills', 'Beaches', 'Iconic Wonders'];

  return (
    <div className="relative w-full z-30" ref={dropdownRef}>
      <div className="flex items-center bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl px-3.5 py-2.5 shadow-lg focus-within:border-emerald-500/80 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
        <MapPin className="w-5 h-5 text-rose-400 shrink-0 mr-2.5 animate-pulse" />
        <input
          type="text"
          value={query}
          placeholder="Search tourist destination or landmark..."
          onChange={e => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-400 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              if (onClearDestination) onClearDestination();
              setIsOpen(true);
            }}
            className="p-1 hover:bg-slate-800 rounded-md text-slate-400 hover:text-slate-200 transition-colors"
            title="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <div className="h-4 w-px bg-slate-700 mx-2" />
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-medium whitespace-nowrap pl-1"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Browse</span>
        </button>
      </div>

      {/* Autocomplete suggestions dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-xl shadow-2xl overflow-hidden max-h-96 flex flex-col z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          {/* Fast Category Filter Chips */}
          <div className="p-2 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-slate-950/60">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-2.5 py-1 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="overflow-y-auto p-1.5 space-y-1">
            <div className="px-2.5 py-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase flex items-center justify-between">
              <span>Recommended Attractions ({filteredDestinations.length})</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <Sparkles className="w-3 h-3" /> Road Verified
              </span>
            </div>

            {filteredDestinations.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">
                No matching tourist destination found. Try another landmark or city.
              </div>
            ) : (
              filteredDestinations.map(dest => {
                const distKm = userLocation
                  ? (calculateDistanceMeters(userLocation, { lat: dest.lat, lng: dest.lng }) / 1000).toFixed(0)
                  : null;

                const isSelected = selectedDestination && ('id' in selectedDestination ? selectedDestination.id === dest.id : selectedDestination.name === dest.name);

                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => {
                      onSelectDestination(dest);
                      setQuery(dest.name);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-lg flex items-center gap-3 transition-colors ${
                      isSelected
                        ? 'bg-emerald-500/20 border border-emerald-500/30'
                        : 'hover:bg-slate-800/80 border border-transparent'
                    }`}
                  >
                    <img
                      src={dest.heroImage}
                      alt={dest.name}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-lg object-cover shrink-0 border border-slate-700/80"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-100 truncate">{dest.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-medium shrink-0">
                          {dest.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                        <span className="truncate">
                          {dest.city}, {dest.state}
                        </span>
                        {distKm && (
                          <>
                            <span>•</span>
                            <span className="text-emerald-400 font-medium shrink-0">~{distKm} km road</span>
                          </>
                        )}
                        <span>•</span>
                        <span className="text-amber-400 shrink-0">★ {dest.rating}</span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
