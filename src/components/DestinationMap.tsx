import React, { useState, useEffect, useRef, useCallback } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Destination, AlternativePlace, LatLngCoord, RouteStep, TravelMode } from '../types';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import {
  getMapsApiKey,
  getUserLocation,
  startContinuousTracking,
  stopContinuousTracking,
  calculateRoadRoute,
  isUserOffRoute,
  calculateDistanceMeters
} from '../services/routeTrackingService';
import { RouteSearchAutocomplete } from './navigation/RouteSearchAutocomplete';
import { NavigationHud } from './navigation/NavigationHud';
import { GoogleMapsRouteView } from './navigation/GoogleMapsRouteView';
import { VectorRouteMapFallback } from './navigation/VectorRouteMapFallback';
import {
  AlertTriangle,
  Compass,
  LocateFixed,
  RefreshCw,
  Sparkles,
  MapPin,
  ShieldCheck,
  Zap,
  Info,
  X,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

interface DestinationMapProps {
  selectedDest?: Destination;
  showAlternatives?: boolean;
  highlightedDestinationId?: string;
  nearbyAlternatives?: AlternativePlace[];
  onSelectDestination?: (dest: Destination) => void;
  onSelectAlternative?: (altId: string) => void;
  heightClass?: string;
  initialViewMode?: 'local' | 'national';
}

export const DestinationMap: React.FC<DestinationMapProps> = ({
  selectedDest,
  showAlternatives = true,
  highlightedDestinationId,
  nearbyAlternatives,
  onSelectDestination,
  onSelectAlternative,
  heightClass = 'h-[550px]',
  initialViewMode = 'local'
}) => {
  // Google Maps API Key State
  const [mapsApiKey, setMapsApiKey] = useState<string>('');
  const [apiKeyChecked, setApiKeyChecked] = useState<boolean>(false);

  // User GPS Tracking State
  const [userLocation, setUserLocation] = useState<LatLngCoord | null>(null);
  const [accuracyMeters, setAccuracyMeters] = useState<number | undefined>(undefined);
  const [heading, setHeading] = useState<number | null>(null);
  const [speedKmh, setSpeedKmh] = useState<number | null>(null);
  const [isTracking, setIsTracking] = useState<boolean>(false);
  const watchIdRef = useRef<number | null>(null);

  // Destination & Route State
  const [selectedDestination, setSelectedDestination] = useState<
    Destination | { name: string; lat: number; lng: number; address?: string; id?: string }
  >(() => selectedDest || DESTINATIONS_DATA[0]);

  const [routeCoordinates, setRouteCoordinates] = useState<LatLngCoord[]>([]);
  const [totalDistanceFormatted, setTotalDistanceFormatted] = useState<string>('');
  const [totalDurationFormatted, setTotalDurationFormatted] = useState<string>('');
  const [steps, setSteps] = useState<RouteStep[]>([]);
  const [routingSource, setRoutingSource] = useState<string>('google-routes');
  const [travelMode, setTravelMode] = useState<TravelMode>('DRIVE');

  // Status & Error states
  const [status, setStatus] = useState<
    'idle' | 'locating' | 'routing' | 'tracking' | 'rerouting' | 'error' | 'reached'
  >('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isOffRouteAlert, setIsOffRouteAlert] = useState<boolean>(false);
  const [recenterTrigger, setRecenterTrigger] = useState<number>(0);
  const lastCalculationOriginRef = useRef<LatLngCoord | null>(null);

  // Sync external selectedDest prop
  useEffect(() => {
    if (selectedDest) {
      setSelectedDestination(selectedDest);
    }
  }, [selectedDest]);

  // 1. Fetch Google Maps API Key from backend on mount
  useEffect(() => {
    let isMounted = true;
    getMapsApiKey()
      .then(key => {
        if (isMounted) {
          setMapsApiKey(key);
          setApiKeyChecked(true);
        }
      })
      .catch(() => {
        if (isMounted) setApiKeyChecked(true);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // 2. Request user's current GPS location on initial load
  useEffect(() => {
    setStatus('locating');
    getUserLocation()
      .then(({ coords, accuracy }) => {
        setUserLocation(coords);
        setAccuracyMeters(accuracy);
        setStatus('idle');
        setErrorMessage(null);
      })
      .catch((err: Error) => {
        console.warn('Initial GPS location error:', err.message);
        setErrorMessage(err.message);
        setStatus('idle');
        // If GPS is unavailable in preview iframe, set a realistic default starting point
        // near the region so road routing is immediately visible and demonstrable
        if (!userLocation) {
          const defaultOrigin: LatLngCoord = { lat: 28.6139, lng: 77.2090 }; // New Delhi / India Gateway Hub
          setUserLocation(defaultOrigin);
          setAccuracyMeters(25);
        }
      });
  }, []);

  // 3. Calculate road route whenever origin, destination, or travel mode changes
  const computeRoute = useCallback(
    async (origin: LatLngCoord, dest: LatLngCoord, mode = travelMode) => {
      setStatus(prev => (prev === 'tracking' ? 'rerouting' : 'routing'));
      setErrorMessage(null);

      try {
        const result = await calculateRoadRoute(origin, dest, mode);
        if (result.success && result.coordinates && result.coordinates.length > 0) {
          setRouteCoordinates(result.coordinates);
          setTotalDistanceFormatted(result.distanceFormatted);
          setTotalDurationFormatted(result.durationFormatted);
          setSteps(result.steps);
          setRoutingSource(result.source);
          setIsOffRouteAlert(false);
          lastCalculationOriginRef.current = origin;
          setRecenterTrigger(t => t + 1);
        }
      } catch (err: any) {
        console.error('Route computation failed:', err);
        setErrorMessage(err?.message || 'Could not calculate road route.');
      } finally {
        setStatus(isTracking ? 'tracking' : 'idle');
      }
    },
    [travelMode, isTracking]
  );

  // Trigger road route calculation when user location or destination is ready
  useEffect(() => {
    if (userLocation && selectedDestination) {
      computeRoute(userLocation, {
        lat: selectedDestination.lat,
        lng: selectedDestination.lng
      });
    }
  }, [userLocation?.lat, userLocation?.lng, selectedDestination?.lat, selectedDestination?.lng, travelMode]);

  // 4. Start Continuous GPS Tracking with watchPosition
  const handleStartTracking = () => {
    if (isTracking) return;

    setStatus('tracking');
    setIsTracking(true);
    setErrorMessage(null);

    const watchId = startContinuousTracking(
      ({ coords, accuracy, heading: newHeading, speed }) => {
        setUserLocation(coords);
        setAccuracyMeters(accuracy);
        if (newHeading !== null) setHeading(newHeading);
        if (speed !== null) setSpeedKmh(speed);

        // Check if user is off route
        if (routeCoordinates.length > 1) {
          const offRoute = isUserOffRoute(coords, routeCoordinates, 90);
          setIsOffRouteAlert(offRoute);

          // If off-route or moved significantly (> 180m) from previous route origin, recalculate road route
          if (offRoute && selectedDestination) {
            const distFromLastOrigin = lastCalculationOriginRef.current
              ? calculateDistanceMeters(coords, lastCalculationOriginRef.current)
              : 999;

            if (distFromLastOrigin > 120) {
              computeRoute(coords, {
                lat: selectedDestination.lat,
                lng: selectedDestination.lng
              });
            }
          }
        }
      },
      (error: Error) => {
        setErrorMessage(error.message);
      }
    );

    watchIdRef.current = watchId;
  };

  // 5. Stop Continuous Tracking
  const handleStopTracking = () => {
    if (watchIdRef.current !== null) {
      stopContinuousTracking(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsTracking(false);
    setStatus('idle');
  };

  // Cleanup tracking on unmount
  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null) {
        stopContinuousTracking(watchIdRef.current);
      }
    };
  }, []);

  // Free Engine & Demo Key Info Modal State
  const [showKeyModal, setShowKeyModal] = useState<boolean>(false);

  // Handle destination selection from Autocomplete or cards
  const handleSelectDestination = (
    dest: Destination | { name: string; lat: number; lng: number; address?: string; id?: string }
  ) => {
    setSelectedDestination(dest);
    if (onSelectDestination && 'id' in dest && typeof dest.id === 'string') {
      const fullDest = DESTINATIONS_DATA.find(d => d.id === dest.id);
      if (fullDest) onSelectDestination(fullDest);
    }
  };

  // Manual Recenter Map
  const handleRecenter = () => {
    setRecenterTrigger(prev => prev + 1);
  };

  // Manual Recalculate
  const handleManualRecalculate = () => {
    if (userLocation && selectedDestination) {
      computeRoute(userLocation, {
        lat: selectedDestination.lat,
        lng: selectedDestination.lng
      }, travelMode);
    }
  };

  // Immediate mode switch handler
  const handleTravelModeChange = (mode: TravelMode) => {
    setTravelMode(mode);
    if (userLocation && selectedDestination) {
      computeRoute(
        userLocation,
        {
          lat: selectedDestination.lat,
          lng: selectedDestination.lng
        },
        mode
      );
    }
  };

  return (
    <div className={`relative w-full ${heightClass} flex flex-col rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl group`}>
      {/* Top Floating Header: Search & Places Autocomplete */}
      <div className="absolute top-3 left-3 right-3 sm:left-4 sm:right-4 z-20 flex flex-col gap-2 pointer-events-none">
        <div className="pointer-events-auto">
          <RouteSearchAutocomplete
            onSelectDestination={handleSelectDestination}
            selectedDestination={selectedDestination}
            userLocation={userLocation}
          />
        </div>

        {/* Navigation HUD Control Bar */}
        <div className="pointer-events-auto">
          <NavigationHud
            isTracking={isTracking}
            onStartTracking={handleStartTracking}
            onStopTracking={handleStopTracking}
            onRecalculateRoute={handleManualRecalculate}
            onRecenterMap={handleRecenter}
            userLocation={userLocation}
            accuracyMeters={accuracyMeters}
            speedKmh={speedKmh}
            selectedDestination={selectedDestination}
            totalDistanceFormatted={totalDistanceFormatted}
            totalDurationFormatted={totalDurationFormatted}
            steps={steps}
            routingSource={routingSource}
            isOffRoute={isOffRouteAlert}
            status={status}
            travelMode={travelMode}
            onChangeTravelMode={handleTravelModeChange}
          />
        </div>
      </div>

      {/* GPS Error or Permission Alert Notice */}
      {errorMessage && (
        <div className="absolute bottom-16 left-4 right-4 z-20 p-3 bg-rose-950/90 border border-rose-700/80 rounded-xl backdrop-blur-md shadow-xl flex items-center justify-between text-xs text-rose-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setErrorMessage(null);
              getUserLocation().then(({ coords, accuracy }) => {
                setUserLocation(coords);
                setAccuracyMeters(accuracy);
              });
            }}
            className="px-2.5 py-1 rounded bg-rose-800 hover:bg-rose-700 text-white font-semibold transition-colors shrink-0 ml-2"
          >
            Retry GPS
          </button>
        </div>
      )}

      {/* Primary Map Viewport */}
      <div className="w-full h-full relative z-0">
        {mapsApiKey && mapsApiKey.trim().length > 0 ? (
          <APIProvider apiKey={mapsApiKey} libraries={['places', 'routes', 'geometry', 'marker']}>
            <GoogleMapsRouteView
              userLocation={userLocation}
              accuracyMeters={accuracyMeters}
              heading={heading}
              destination={selectedDestination}
              routeCoordinates={routeCoordinates}
              recenterTrigger={recenterTrigger}
              isTracking={isTracking}
              travelMode={travelMode}
            />
          </APIProvider>
        ) : (
          <VectorRouteMapFallback
            userLocation={userLocation}
            accuracyMeters={accuracyMeters}
            heading={heading}
            destination={selectedDestination}
            routeCoordinates={routeCoordinates}
            recenterTrigger={recenterTrigger}
            isTracking={isTracking}
            travelMode={travelMode}
          />
        )}
      </div>

      {/* Bottom Status & Crowd Escape Quick Bar */}
      <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Navigation Provider Badge */}
        <button
          type="button"
          onClick={() => setShowKeyModal(true)}
          className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 backdrop-blur-md border border-slate-700/80 text-[11px] text-slate-200 shadow-lg transition-all cursor-pointer group"
          title="Click to view Map & Routing engine info"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
          <span className="font-medium">
            {mapsApiKey ? 'Google Maps JS & Routes API' : 'Free Open Road Engine Active'}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <Info className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-300 ml-0.5" />
        </button>

        {/* Alternative Detour Shortcuts (Crowd Escape feature) */}
        {showAlternatives && nearbyAlternatives && nearbyAlternatives.length > 0 && (
          <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-semibold text-slate-400 px-2 py-1 bg-slate-900/90 rounded-lg border border-slate-800 shrink-0">
              Low-Crowd Detours:
            </span>
            {nearbyAlternatives.slice(0, 2).map(alt => (
              <button
                key={alt.destinationId}
                type="button"
                onClick={() => {
                  const target = DESTINATIONS_DATA.find(d => d.id === alt.destinationId);
                  if (target) {
                    handleSelectDestination(target);
                  }
                  if (onSelectAlternative) {
                    onSelectAlternative(alt.destinationId);
                  }
                }}
                className="px-2.5 py-1 rounded-lg bg-emerald-950/80 hover:bg-emerald-900/90 border border-emerald-500/40 text-[11px] font-medium text-emerald-300 transition-colors shrink-0 flex items-center gap-1 shadow-lg"
              >
                <span>{alt.name}</span>
                <span className="text-[10px] text-emerald-400 font-bold">({alt.crowdPercentage}% crowd)</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Free Engine & Maps Demo Key Details Modal */}
      {showKeyModal && (
        <div className="absolute inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-5 shadow-2xl text-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setShowKeyModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-white">Map & Routing Engine</h3>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-emerald-300">Free Open Road Engine (Active Now)</div>
                  <p className="text-slate-300 mt-1">
                    Your app is already using the best 100% free road routing system! Real driving curves, live GPS tracking, turn maneuvers, and CartoDB Voyager tiles work unlimited with <strong>zero billing and no API key required</strong>.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-blue-300">Google Maps Platform (Zero-Cost Prototyping)</div>
                  <p className="text-slate-300 mt-1">
                    If you prefer Google-branded vector tiles, Google provides a free <strong>Maps Demo Key</strong> for prototyping without entering any billing details or credit cards.
                  </p>
                  <a
                    href="https://mapsplatform.google.com/maps-demo-key?utm_campaign=gmp_git_agentskills_v1"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors shadow-sm text-xs"
                  >
                    <span>Get Free 1-Click Demo Key</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setShowKeyModal(false)}
                className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
