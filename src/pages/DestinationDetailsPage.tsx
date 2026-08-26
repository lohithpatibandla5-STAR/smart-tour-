import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { CrowdBadge } from '../components/CrowdBadge';
import { CrowdIndicator } from '../components/CrowdIndicator';
import { DestinationMap } from '../components/DestinationMap';
import { DestinationCard } from '../components/DestinationCard';
import { CurrencyConverterWidget } from '../components/CurrencyConverterWidget';
import { DestinationReviewsSection } from '../components/DestinationReviewsSection';
import { formatCurrency, convertCurrency, parsePriceInINR } from '../services/currencyService';
import { SoundscapeAudioPlayer } from '../components/SoundscapeAudioPlayer';

export const DestinationDetailsPage: React.FC = () => {
  const {
    selectedDestination,
    navigateTo,
    toggleSaveDestination,
    isSaved,
    showToast,
    preferredCurrency,
    openChatWithPrompt
  } = useApp();

  const [activeImageTab, setActiveImageTab] = useState<number>(0);

  if (!selectedDestination) {
    return (
      <div className="text-center py-20 bg-slate-900/60 rounded-3xl border border-white/10 p-8 space-y-4 page-enter">
        <h2 className="text-xl font-bold text-white">Destination not found</h2>
        <button
          onClick={() => navigateTo('explore')}
          className="btn-primary !py-2.5 !px-5 !text-xs"
        >
          Return to Explore
        </button>
      </div>
    );
  }

  const saved = isSaved(selectedDestination.id);
  const images = [selectedDestination.heroImage, ...(selectedDestination.gallery || [])];

  // Find nearby attraction objects
  const nearbyPlaces = DESTINATIONS_DATA.filter(
    d => d.id !== selectedDestination.id && (
      selectedDestination.nearbyAttractionIds?.includes(d.id) ||
      d.city === selectedDestination.city
    )
  ).slice(0, 3);

  const entryNumeric = parsePriceInINR(selectedDestination.entryFee);
  const entryConverted = entryNumeric > 0
    ? formatCurrency(convertCurrency(entryNumeric, 'INR', preferredCurrency), preferredCurrency)
    : 'Free';

  return (
    <div className="space-y-8 page-enter">
      {/* Back Navigation Bar & Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigateTo('explore')}
          className="btn-secondary !py-2 !px-3.5 !text-xs flex items-center gap-2"
        >
          <span>←</span> Back to Explore
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {/* Ask AI Concierge Button */}
          <button
            onClick={() => openChatWithPrompt(`Tell me the best time to visit ${selectedDestination.name}, how to avoid crowds, and what to eat nearby.`, selectedDestination.name)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 transition-all cursor-pointer shadow-md shadow-indigo-500/10 active:scale-95"
          >
            <span>🤖 Ask AI About This Spot</span>
          </button>

          <button
            onClick={() => toggleSaveDestination(selectedDestination.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              saved
                ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            <span>{saved ? '❤️ Saved' : '🤍 Save to Wishlist'}</span>
          </button>

          <button
            onClick={() => {
              navigateTo('ai-planner', { prefillDestination: selectedDestination.name });
              showToast(`Pre-filled "${selectedDestination.name}" into AI Trip Planner!`, 'success');
            }}
            className="btn-primary !py-2 !px-4 !text-xs flex items-center gap-1.5"
          >
            <span>✨ Add to Trip Planner</span>
          </button>
        </div>
      </div>

      {/* Hero Showcase Gallery */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-white/15 shadow-2xl">
        <div className="h-80 sm:h-[420px] relative">
          <img
            src={images[activeImageTab] || selectedDestination.heroImage}
            alt={selectedDestination.name}
            className="w-full h-full object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Top Overlays */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <span className="bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-cyan-300 border border-cyan-500/30">
              {selectedDestination.category}
            </span>
            <CrowdBadge
              level={selectedDestination.currentCrowdLevel}
              score={selectedDestination.currentCrowdScore}
              showScore
              size="lg"
            />
          </div>

          {/* Bottom Title & Quick Info */}
          <div className="absolute bottom-6 left-6 right-6 z-10 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-medium">
              <span>{selectedDestination.flagEmoji || '📍'} {selectedDestination.city}, {selectedDestination.country || selectedDestination.state} {selectedDestination.continent ? `(${selectedDestination.continent})` : ''}</span>
              <span>•</span>
              <button
                onClick={() => {
                  document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1 cursor-pointer underline underline-offset-4 decoration-amber-400/40 hover:decoration-amber-400"
              >
                <span>⭐ {selectedDestination.rating}</span>
                <span>({selectedDestination.reviewsCount.toLocaleString()} verified reviews ➔)</span>
              </button>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              {selectedDestination.name}
            </h1>
          </div>
        </div>

        {/* Thumbnail Selector if multiple images exist */}
        {images.length > 1 && (
          <div className="p-3 bg-slate-950/80 backdrop-blur-md border-t border-white/10 flex items-center gap-2 overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageTab(idx)}
                className={`w-16 h-12 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                  activeImageTab === idx ? 'border-indigo-400 scale-105 shadow-md shadow-indigo-500/30' : 'border-white/15 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Grid: Details + Crowd Radar Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Overview, Timings, Currency Tool, Hotels, Restaurants */}
        <div className="lg:col-span-8 space-y-8">
          {/* Key Facts Strip with Dual Currency Display */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-3.5 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Entry Fee</span>
              <p className="text-xs font-bold text-white mt-0.5">
                {selectedDestination.entryFee}
              </p>
              {preferredCurrency !== 'INR' && entryNumeric > 0 && (
                <span className="text-[10px] font-mono text-cyan-400">
                  ≈ {entryConverted}
                </span>
              )}
            </div>

            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-3.5 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Opening Hours</span>
              <p className="text-xs font-bold text-white mt-0.5">{selectedDestination.timings}</p>
            </div>

            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-3.5 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Est. Duration</span>
              <p className="text-xs font-bold text-white mt-0.5">{selectedDestination.estimatedVisitDuration}</p>
            </div>

            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 p-3.5 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Weather</span>
              <p className="text-xs font-bold text-white mt-0.5">{selectedDestination.weather.temp}°C {selectedDestination.weather.icon}</p>
            </div>
          </div>

          {/* Immersive Procedural Audio Soundscape Player */}
          <SoundscapeAudioPlayer
            category={selectedDestination.category}
            destinationName={selectedDestination.name}
            crowdLevel={selectedDestination.currentCrowdLevel}
          />

          {/* Description & Cultural Background */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="text-indigo-400">📖</span> About This Destination
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {selectedDestination.longDescription || selectedDestination.description}
            </p>

            {/* Smart Tip Callout */}
            {selectedDestination.smartTip && (
              <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                  <span>💡</span> SmartTour AI Insider Tip
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {selectedDestination.smartTip}
                </p>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {selectedDestination.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-white/5 border border-white/10 text-slate-300 text-[11px] font-medium px-3 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Real-Time Currency Conversion Tool Embedded Directly */}
          <CurrencyConverterWidget destination={selectedDestination} />

          {/* Recommended Nearby Accommodations */}
          {selectedDestination.hotels && selectedDestination.hotels.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span>🏨</span> Suggested Nearby Hotels & Stays
                </h3>
                <span className="text-[10px] text-cyan-400 font-semibold">Verified Properties</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedDestination.hotels.map(hotel => {
                  const hotelPriceConverted = formatCurrency(
                    convertCurrency(hotel.pricePerNight, 'INR', preferredCurrency),
                    preferredCurrency
                  );

                  return (
                    <div
                      key={hotel.id}
                      className="bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-3.5 flex gap-3.5 items-center shadow-lg hover:border-indigo-500/40 card-interactive transition-colors"
                    >
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="w-20 h-20 rounded-xl object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] font-bold text-cyan-300 bg-cyan-500/15 px-2 py-0.5 rounded-full border border-cyan-500/30 inline-block mb-1">
                          {hotel.tag}
                        </span>
                        <h4 className="text-xs font-bold text-white truncate">{hotel.name}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">📍 {hotel.distance}</p>
                        <div className="flex items-center justify-between mt-1.5 text-xs">
                          <span className="text-amber-300 font-bold text-[11px]">⭐ {hotel.rating}</span>
                          <div className="text-right">
                            <span className="text-white font-bold font-mono block">
                              {hotelPriceConverted}
                              <span className="text-[9px] text-slate-400 font-normal">/night</span>
                            </span>
                            {preferredCurrency !== 'INR' && (
                              <span className="text-[9px] text-slate-400 font-mono">
                                (₹{hotel.pricePerNight.toLocaleString()})
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Authentic Dining & Restaurants */}
          {selectedDestination.restaurants && selectedDestination.restaurants.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span>🍛</span> Authentic Local Food & Restaurants
                </h3>
                <span className="text-[10px] text-amber-400 font-semibold">Must-Try Specialties</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedDestination.restaurants.map(rest => (
                  <div
                    key={rest.id}
                    className="bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-4 space-y-2 shadow-lg card-interactive"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-bold text-white">{rest.name}</h4>
                        <p className="text-[10px] text-cyan-300">{rest.cuisine}</p>
                      </div>
                      <span className="text-amber-300 text-xs font-bold">⭐ {rest.rating}</span>
                    </div>
                    <div className="p-2.5 bg-slate-950/40 rounded-xl border border-white/5 text-[11px] text-slate-200">
                      <strong className="text-cyan-400">Specialty:</strong> {rest.specialty}
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 pt-1">
                      <span>📍 {rest.distance}</span>
                      <span>💰 {rest.priceRange}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right 4 Cols: Live Crowd Radar & Visiting Optimizer */}
        <div className="lg:col-span-4 space-y-6">
          {/* Crowd Radar Widget */}
          <div className="bg-slate-900/70 backdrop-blur-2xl rounded-3xl border border-white/15 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span className="text-cyan-400">🛡️</span> Live Crowd Analysis
              </h3>
              <CrowdBadge level={selectedDestination.currentCrowdLevel} score={selectedDestination.currentCrowdScore} showScore />
            </div>

            <CrowdIndicator
              score={selectedDestination.currentCrowdScore}
              level={selectedDestination.currentCrowdLevel}
              hourlyData={selectedDestination.hourlyCrowd}
            />

            <div className="space-y-3 pt-3 border-t border-white/10 text-xs">
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-base">⏰</span>
                <div>
                  <strong className="text-cyan-300 block text-[11px]">Best Visiting Window</strong>
                  <span className="text-slate-200 text-xs">{selectedDestination.bestTimeToVisit}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20">
                <span className="text-base">⚠️</span>
                <div>
                  <strong className="text-rose-300 block text-[11px]">Peak Congestion Hours</strong>
                  <span className="text-slate-200 text-xs">{selectedDestination.peakVisitingHours}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigateTo('crowd-escape', { destinationId: selectedDestination.id })}
              className="w-full btn-primary !py-3 !text-xs !uppercase !tracking-wider flex items-center justify-center gap-2"
            >
              <span>🛡️ Check Crowd Escape Route</span>
            </button>
          </div>

          {/* Interactive Map Mini */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <span>📍</span> Geographic Context & Nearby Alternatives
            </h4>
            <DestinationMap
              selectedDest={selectedDestination}
              highlightedDestinationId={selectedDestination.id}
              showAlternatives={true}
              heightClass="h-72"
            />
          </div>
        </div>
      </div>

      {/* Traveler Reviews & Star Ratings Section */}
      <div id="reviews-section">
        <DestinationReviewsSection destination={selectedDestination} />
      </div>

      {/* Nearby Attractions Carousel */}
      {nearbyPlaces.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Nearby Attractions & Excursions</h3>
            <button
              onClick={() => navigateTo('explore')}
              className="text-cyan-400 text-xs font-bold hover:text-cyan-300 cursor-pointer"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {nearbyPlaces.map(dest => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
