import React, { useState, useEffect } from 'react';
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
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Plus,
  X,
  Upload,
  Image as ImageIcon,
  Camera,
  Trash2,
  Check
} from 'lucide-react';

const FALLBACK_CATEGORY_IMAGES: Record<string, string> = {
  Temples: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
  Beaches: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  'Historical Places': 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
  Hills: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
  Adventure: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
  Nature: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
  'City & Culture': 'https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=1200&q=80',
};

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
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const [addPhotoModalOpen, setAddPhotoModalOpen] = useState<boolean>(false);
  const [newPhotoUrl, setNewPhotoUrl] = useState<string>('');
  const [newPhotoCaption, setNewPhotoCaption] = useState<string>('');
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // User-submitted photos for this specific place (persisted in localStorage)
  const [customPhotos, setCustomPhotos] = useState<string[]>(() => {
    if (!selectedDestination) return [];
    try {
      const stored = localStorage.getItem(`custom_photos_${selectedDestination.id}`);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Re-sync if destination changes
  useEffect(() => {
    if (selectedDestination) {
      setActiveImageTab(0);
      try {
        const stored = localStorage.getItem(`custom_photos_${selectedDestination.id}`);
        setCustomPhotos(stored ? JSON.parse(stored) : []);
      } catch {
        setCustomPhotos([]);
      }
    }
  }, [selectedDestination?.id]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') handleLightboxPrev();
      if (e.key === 'ArrowRight') handleLightboxNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, lightboxIndex]);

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

  // Build a distinct list of high-res images: hero, gallery, user custom photos, and hotel photos
  const rawImages = [
    selectedDestination.heroImage,
    ...(selectedDestination.gallery || []),
    ...customPhotos,
    ...(selectedDestination.hotels?.map(h => h.image) || [])
  ].filter(Boolean);

  // Deduplicate URLs while preserving order
  const images = Array.from(new Set(rawImages));

  const fallbackCategoryImg = FALLBACK_CATEGORY_IMAGES[selectedDestination.category] || FALLBACK_CATEGORY_IMAGES['Historical Places'];

  const handleHeroPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageTab(prev => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleHeroNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveImageTab(prev => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handleLightboxPrev = () => {
    setLightboxIndex(prev => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleLightboxNext = () => {
    setLightboxIndex(prev => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const openLightboxAt = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleSaveNewPhoto = () => {
    if (!newPhotoUrl.trim()) {
      showToast('Please enter a valid image URL or upload a file', 'warning');
      return;
    }
    const updated = [newPhotoUrl.trim(), ...customPhotos];
    setCustomPhotos(updated);
    try {
      localStorage.setItem(`custom_photos_${selectedDestination.id}`, JSON.stringify(updated));
    } catch (err) {
      console.warn('LocalStorage error', err);
    }
    setActiveImageTab(0);
    setNewPhotoUrl('');
    setNewPhotoCaption('');
    setAddPhotoModalOpen(false);
    showToast(`Added new photo to ${selectedDestination.name}!`, 'success');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select an image file (PNG, JPG, WEBP)', 'warning');
      return;
    }
    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (loadEvt) => {
      const dataUrl = loadEvt.target?.result as string;
      if (dataUrl) {
        setNewPhotoUrl(dataUrl);
      }
      setIsUploading(false);
    };
    reader.onerror = () => {
      setIsUploading(false);
      showToast('Failed to read photo file', 'warning');
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = (photoToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = customPhotos.filter(p => p !== photoToRemove);
    setCustomPhotos(updated);
    try {
      localStorage.setItem(`custom_photos_${selectedDestination.id}`, JSON.stringify(updated));
    } catch (err) {
      console.warn('LocalStorage error', err);
    }
    showToast('Photo removed from gallery', 'info');
  };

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
          className="btn-secondary !py-2 !px-3.5 !text-xs flex items-center gap-2 cursor-pointer"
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

          {/* Add Photo Button */}
          <button
            onClick={() => setAddPhotoModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 transition-all cursor-pointer active:scale-95"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Add Place Photos</span>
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
            className="btn-primary !py-2 !px-4 !text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>✨ Add to Trip Planner</span>
          </button>
        </div>
      </div>

      {/* Hero Showcase Gallery with Carousel Controls & Lightbox Trigger */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-white/15 shadow-2xl group/hero">
        <div className="h-80 sm:h-[460px] relative overflow-hidden bg-slate-900 cursor-pointer" onClick={() => openLightboxAt(activeImageTab)}>
          <img
            src={images[activeImageTab] || fallbackCategoryImg}
            alt={selectedDestination.name}
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = fallbackCategoryImg;
            }}
            className="w-full h-full object-cover transition-all duration-700 select-none group-hover/hero:scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent pointer-events-none" />

          {/* Top Overlays */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-auto" onClick={e => e.stopPropagation()}>
            <span className="bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-cyan-300 border border-cyan-500/30 shadow-md">
              {selectedDestination.category}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => openLightboxAt(activeImageTab)}
                className="bg-slate-950/80 hover:bg-slate-900 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:text-white border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer shadow-lg active:scale-95"
                title="Open fullscreen gallery"
              >
                <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Fullscreen</span>
              </button>

              <CrowdBadge
                level={selectedDestination.currentCrowdLevel}
                score={selectedDestination.currentCrowdScore}
                showScore
                size="lg"
              />
            </div>
          </div>

          {/* Left / Right Carousel Navigation Buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={handleHeroPrev}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/75 hover:bg-slate-900/90 text-white border border-white/20 flex items-center justify-center backdrop-blur-md shadow-xl transition-all hover:scale-110 active:scale-90 z-20 cursor-pointer opacity-80 group-hover/hero:opacity-100"
                title="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleHeroNext}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/75 hover:bg-slate-900/90 text-white border border-white/20 flex items-center justify-center backdrop-blur-md shadow-xl transition-all hover:scale-110 active:scale-90 z-20 cursor-pointer opacity-80 group-hover/hero:opacity-100"
                title="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Bottom Title & Quick Info */}
          <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-auto">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-medium">
                <span>{selectedDestination.flagEmoji || '📍'} {selectedDestination.city}, {selectedDestination.country || selectedDestination.state} {selectedDestination.continent ? `(${selectedDestination.continent})` : ''}</span>
                <span>•</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1 cursor-pointer underline underline-offset-4 decoration-amber-400/40 hover:decoration-amber-400"
                >
                  <span>⭐ {selectedDestination.rating}</span>
                  <span>({selectedDestination.reviewsCount.toLocaleString()} verified reviews ➔)</span>
                </button>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight drop-shadow-md">
                {selectedDestination.name}
              </h1>
            </div>

            {/* Photo Counter Pill */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openLightboxAt(activeImageTab);
                }}
                className="bg-slate-950/80 hover:bg-slate-900 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-200 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer shadow-lg active:scale-95"
              >
                <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                <span>Photo {activeImageTab + 1} of {images.length}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnail Selector Bar */}
        <div className="p-3 bg-slate-950/90 backdrop-blur-md border-t border-white/10 flex items-center gap-2.5 overflow-x-auto scrollbar-thin">
          {images.map((img, idx) => (
            <div key={idx} className="relative group/thumb flex-shrink-0">
              <button
                onClick={() => setActiveImageTab(idx)}
                className={`w-18 h-12 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer block ${
                  activeImageTab === idx
                    ? 'border-cyan-400 ring-2 ring-cyan-400/30 scale-105 shadow-md shadow-cyan-500/30'
                    : 'border-white/15 opacity-65 hover:opacity-100 hover:border-white/40'
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = fallbackCategoryImg;
                  }}
                  className="w-full h-full object-cover"
                />
              </button>
              {customPhotos.includes(img) && (
                <button
                  onClick={(e) => handleRemovePhoto(img, e)}
                  title="Remove uploaded photo"
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity z-20 shadow-md cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          ))}

          {/* Quick Add Photo Button in Thumbnail Strip */}
          <button
            onClick={() => setAddPhotoModalOpen(true)}
            className="w-24 h-12 rounded-xl border-2 border-dashed border-cyan-500/40 hover:border-cyan-400/80 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 transition-all flex flex-col items-center justify-center flex-shrink-0 cursor-pointer text-[10px] font-bold gap-0.5 active:scale-95"
            title="Add your photo to this place"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Photo</span>
          </button>
        </div>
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

      {/* Place Photo Gallery Grid Section */}
      <div className="space-y-4 pt-6 border-t border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-cyan-400" />
              <span>Photos of {selectedDestination.name}</span>
              <span className="text-xs font-normal text-slate-400">({images.length} available)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Explore high-resolution landmark views, traveler contributions, and surrounding scenery.
            </p>
          </div>

          <button
            onClick={() => setAddPhotoModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 hover:from-cyan-500/30 hover:to-indigo-500/30 text-cyan-300 border border-cyan-500/40 transition-all cursor-pointer shadow-lg active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add More Photos</span>
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((imgUrl, idx) => {
            const isUserAdded = customPhotos.includes(imgUrl);
            const isHero = idx === 0;

            return (
              <div
                key={idx}
                onClick={() => openLightboxAt(idx)}
                className="group relative h-44 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 hover:border-cyan-400/60 cursor-pointer shadow-lg hover:shadow-cyan-500/10 transition-all duration-300"
              >
                <img
                  src={imgUrl}
                  alt={`${selectedDestination.name} photo ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = fallbackCategoryImg;
                  }}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3" />

                {/* Badges */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
                  {isHero && (
                    <span className="bg-slate-950/85 backdrop-blur-md px-2 py-0.5 rounded-md text-[10px] font-bold text-cyan-300 border border-cyan-500/30">
                      Featured
                    </span>
                  )}
                  {isUserAdded && (
                    <span className="bg-indigo-950/90 backdrop-blur-md px-2 py-0.5 rounded-md text-[10px] font-bold text-indigo-300 border border-indigo-500/40">
                      Traveler Upload
                    </span>
                  )}
                </div>

                {/* Zoom overlay indicator */}
                <div className="absolute bottom-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <span className="w-7 h-7 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-white text-xs shadow-md">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Delete button for user-added photos */}
                {isUserAdded && (
                  <button
                    onClick={(e) => handleRemovePhoto(imgUrl, e)}
                    title="Delete photo"
                    className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-rose-600/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 shadow-md cursor-pointer hover:bg-rose-500"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}

          {/* Quick Add Place Photo Action Card */}
          <div
            onClick={() => setAddPhotoModalOpen(true)}
            className="h-44 rounded-2xl border-2 border-dashed border-cyan-500/30 hover:border-cyan-400/70 bg-cyan-500/5 hover:bg-cyan-500/10 flex flex-col items-center justify-center gap-2 text-cyan-300 cursor-pointer transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Upload className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-center px-3">Add Your Photos</span>
            <span className="text-[10px] text-slate-400">Upload or paste URL</span>
          </div>
        </div>
      </div>

      {/* Traveler Reviews & Star Ratings Section */}
      <div id="reviews-section">
        <DestinationReviewsSection destination={selectedDestination} />
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 page-enter"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Top Bar: Title & Close */}
          <div className="flex items-center justify-between z-20" onClick={e => e.stopPropagation()}>
            <div className="text-white">
              <h4 className="text-base font-bold flex items-center gap-2">
                <span>{selectedDestination.name}</span>
                <span className="text-xs text-slate-400 font-normal">
                  ({lightboxIndex + 1} of {images.length})
                </span>
              </h4>
              <p className="text-xs text-slate-400">
                {selectedDestination.city}, {selectedDestination.country || selectedDestination.state}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setLightboxOpen(false);
                  setAddPhotoModalOpen(true);
                }}
                className="btn-secondary !py-1.5 !px-3 !text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-cyan-400" />
                <span>Add Photo</span>
              </button>
              <button
                onClick={() => setLightboxOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Photo Center Container */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Previous Arrow */}
            {images.length > 1 && (
              <button
                onClick={handleLightboxPrev}
                className="absolute left-2 sm:left-6 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/20 flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 z-20 cursor-pointer"
                title="Previous photo (←)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <img
              src={images[lightboxIndex] || fallbackCategoryImg}
              alt={`${selectedDestination.name} full preview`}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = fallbackCategoryImg;
              }}
              className="max-w-full max-h-[72vh] object-contain rounded-2xl shadow-2xl transition-all duration-300 select-none"
            />

            {/* Next Arrow */}
            {images.length > 1 && (
              <button
                onClick={handleLightboxNext}
                className="absolute right-2 sm:right-6 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-white/20 flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 z-20 cursor-pointer"
                title="Next photo (→)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Strip */}
          <div
            className="flex items-center justify-center gap-2 overflow-x-auto py-2 z-20 max-w-4xl mx-auto w-full scrollbar-thin"
            onClick={e => e.stopPropagation()}
          >
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setLightboxIndex(idx)}
                className={`w-14 h-10 sm:w-16 sm:h-12 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                  lightboxIndex === idx
                    ? 'border-cyan-400 scale-105 shadow-md shadow-cyan-500/40'
                    : 'border-white/20 opacity-50 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = fallbackCategoryImg;
                  }}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Add Place Photos Modal */}
      {addPhotoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 page-enter"
          onClick={() => setAddPhotoModalOpen(false)}
        >
          <div
            className="bg-slate-900 border border-white/20 rounded-3xl p-6 max-w-lg w-full space-y-5 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Camera className="w-5 h-5 text-cyan-400" />
                  <span>Add Photo to {selectedDestination.name}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Upload an image from your device or paste a web image link.
                </p>
              </div>
              <button
                onClick={() => setAddPhotoModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Upload from device */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Option 1: Upload from Device
              </label>
              <label className="border-2 border-dashed border-white/20 hover:border-cyan-400/60 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 bg-slate-800/40 hover:bg-slate-800/70 transition-colors cursor-pointer">
                <Upload className="w-6 h-6 text-cyan-400" />
                <span className="text-xs font-semibold text-white">
                  {isUploading ? 'Reading photo...' : 'Click to select image file'}
                </span>
                <span className="text-[10px] text-slate-400">Supports PNG, JPG, JPEG, WEBP</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Paste URL */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Option 2: Image Web URL
              </label>
              <input
                type="url"
                value={newPhotoUrl}
                onChange={e => setNewPhotoUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-slate-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* Live Preview if URL is entered */}
            {newPhotoUrl && (
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Preview</span>
                <div className="h-36 rounded-xl overflow-hidden border border-white/15 bg-slate-950">
                  <img
                    src={newPhotoUrl}
                    alt="Preview"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = fallbackCategoryImg;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            {/* Quick Presets for high quality scenic photos */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Quick Scenic Presets</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '🏛️ Architecture', url: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80' },
                  { label: '🌅 Golden Hour', url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80' },
                  { label: '🌴 Scenic Nature', url: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80' },
                  { label: '🌃 Night Cityscape', url: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80' },
                ].map((preset, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => setNewPhotoUrl(preset.url)}
                    className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg border border-white/10 transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setAddPhotoModalOpen(false)}
                className="btn-secondary !py-2 !px-4 !text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveNewPhoto}
                disabled={!newPhotoUrl.trim()}
                className="btn-primary !py-2 !px-5 !text-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Save to Place Gallery</span>
              </button>
            </div>
          </div>
        </div>
      )}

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
