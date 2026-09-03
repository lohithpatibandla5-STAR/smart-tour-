import React, { useState } from 'react';
import { Destination } from '../types';
import { useApp } from '../context/AppContext';
import { CrowdBadge } from './CrowdBadge';

interface DestinationCardProps {
  destination: Destination;
  variant?: 'grid' | 'compact' | 'featured';
}

const FALLBACK_CATEGORY_IMAGES: Record<string, string> = {
  Temples: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
  Beaches: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
  'Historical Places': 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
  Hills: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  Adventure: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
  Nature: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
  'City & Culture': 'https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=800&q=80',
};

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  variant = 'grid'
}) => {
  const { navigateTo, toggleSaveDestination, isSaved, showToast } = useApp();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentImg, setCurrentImg] = useState(destination.heroImage);
  const saved = isSaved(destination.id);

  const handleImageError = () => {
    const fallback = FALLBACK_CATEGORY_IMAGES[destination.category] || FALLBACK_CATEGORY_IMAGES['Historical Places'];
    if (currentImg !== fallback) {
      setCurrentImg(fallback);
    }
    setImageLoaded(true);
  };

  if (variant === 'compact') {
    return (
      <div
        onClick={() => navigateTo('destination-details', { destinationId: destination.id })}
        className="w-48 flex-shrink-0 bg-slate-900/70 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-indigo-500/50 card-interactive group cursor-pointer shadow-lg hover:shadow-indigo-500/15"
      >
        <div className="h-28 relative overflow-hidden bg-slate-800/80">
          {!imageLoaded && (
            <div className="absolute inset-0 skeleton-shimmer" />
          )}
          <img
            src={currentImg}
            alt={destination.name}
            referrerPolicy="no-referrer"
            onLoad={() => setImageLoaded(true)}
            onError={handleImageError}
            className={`w-full h-full object-cover group-hover:scale-108 transition-all duration-500 ease-out ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
          />
          <div className="absolute top-2 right-2 z-10">
            <CrowdBadge level={destination.currentCrowdLevel} size="sm" />
          </div>
        </div>
        <div className="p-3">
          <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
            {destination.name}
          </h4>
          <p className="text-[10px] text-slate-400 truncate mt-0.5">
            {destination.flagEmoji ? `${destination.flagEmoji} ` : ''}{destination.city}, {destination.country || destination.state}
          </p>
          <div className="mt-2 flex items-center justify-between text-[10px]">
            <span className="text-amber-300 font-bold">⭐ {destination.rating}</span>
            <span className="text-indigo-300 font-medium">{destination.category}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/65 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-indigo-500/40 card-interactive shadow-xl flex flex-col group">
      {/* Card Hero Image */}
      <div className="h-52 relative overflow-hidden bg-slate-800/80">
        {!imageLoaded && (
          <div className="absolute inset-0 skeleton-shimmer" />
        )}
        <img
          src={currentImg}
          alt={destination.name}
          referrerPolicy="no-referrer"
          onLoad={() => setImageLoaded(true)}
          onError={handleImageError}
          className={`w-full h-full object-cover group-hover:scale-106 transition-all duration-700 ease-out ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
          <span className="bg-slate-950/75 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-cyan-300 border border-cyan-500/30 shadow-sm">
            {destination.category}
          </span>
          <div className="flex items-center gap-2">
            <CrowdBadge
              level={destination.currentCrowdLevel}
              score={destination.currentCrowdScore}
              showScore
              size="sm"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleSaveDestination(destination.id);
              }}
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-200 cursor-pointer active:scale-90 ${
                saved
                  ? 'bg-rose-500/25 border-rose-500/60 text-rose-400 scale-105 shadow-md shadow-rose-500/30'
                  : 'bg-slate-900/75 border-white/20 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title={saved ? 'Remove from Saved' : 'Save to Wishlist'}
            >
              <span className="transition-transform duration-200 hover:scale-115">
                {saved ? '❤️' : '🤍'}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Hero Info inside Image */}
        <div className="absolute bottom-3 left-4 right-4 z-10 pointer-events-none">
          <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
            <span className="flex items-center gap-1">
              {destination.flagEmoji || '📍'} {destination.city}, {destination.country || destination.state}
            </span>
            <span className="bg-amber-400/20 backdrop-blur-md text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full font-bold text-[11px] flex items-center gap-1 shadow-sm">
              ⭐ {destination.rating} <span className="text-[9px] text-amber-200/70 font-normal">({(destination.reviewsCount / 1000).toFixed(0)}k)</span>
            </span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3
            onClick={() => navigateTo('destination-details', { destinationId: destination.id })}
            className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors cursor-pointer line-clamp-1"
          >
            {destination.name}
          </h3>
          <p className="text-xs text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
            {destination.description}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 gap-2 mt-3.5 pt-3 border-t border-white/10 text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="text-indigo-400">⏱️</span>
              <span className="truncate">Dur: {destination.estimatedVisitDuration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-amber-400">🎟️</span>
              <span className="truncate">{destination.entryFee.split('/')[0]}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-2 border-t border-white/10 flex items-center gap-2">
          <button
            onClick={() => navigateTo('crowd-escape', { destinationId: destination.id })}
            className="flex-1 btn-primary !py-2 !px-2.5 !text-xs"
          >
            <span>🛡️</span>
            <span>Check Crowd</span>
          </button>

          <button
            onClick={() => {
              navigateTo('ai-planner', { prefillDestination: destination.name });
              showToast(`Preloaded "${destination.name}" into AI Trip Planner!`, 'success');
            }}
            className="btn-secondary !py-2 !px-3 !text-xs"
            title="Plan Trip with AI"
          >
            <span>🤖 Plan</span>
          </button>

          <button
            onClick={() => navigateTo('destination-details', { destinationId: destination.id })}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs transition-colors cursor-pointer"
            title="View Full Details"
          >
            Details →
          </button>
        </div>
      </div>
    </div>
  );
};
