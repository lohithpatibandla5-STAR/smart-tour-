// Source: Google Maps Platform Code Assist
import React, { useEffect, useRef } from 'react';
import { Map, AdvancedMarker, useMap } from '@vis.gl/react-google-maps';
import { LatLngCoord, Destination, TravelMode } from '../../types';
import { MapPin, Navigation, Sparkles } from 'lucide-react';

interface GoogleMapsRouteViewProps {
  userLocation: LatLngCoord | null;
  accuracyMeters?: number;
  heading?: number | null;
  destination: Destination | { name: string; lat: number; lng: number; address?: string; id?: string } | null;
  routeCoordinates: LatLngCoord[];
  recenterTrigger: number;
  isTracking: boolean;
  travelMode?: TravelMode;
}

// Sub-component to manage Route Polyline using Google Maps JS API
const RoutePolylineLayer: React.FC<{ coordinates: LatLngCoord[]; travelMode?: TravelMode }> = ({
  coordinates,
  travelMode = 'DRIVE'
}) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !coordinates || coordinates.length < 2) return;

    const getModeStroke = (mode?: string | TravelMode) => {
      switch (mode) {
        case 'FLIGHT': return { color: '#a855f7', weight: 5, casing: 7 };
        case 'RAIL': return { color: '#f59e0b', weight: 5, casing: 7 };
        case 'BUS': return { color: '#06b6d4', weight: 6, casing: 8 };
        case 'BICYCLE': return { color: '#84cc16', weight: 5, casing: 7 };
        case 'WALK': return { color: '#10b981', weight: 5, casing: 7 };
        case 'DRIVE':
        default: return { color: '#3b82f6', weight: 6, casing: 8 };
      }
    };

    const strokeConfig = getModeStroke(travelMode);

    // Glowing border outline for high contrast against terrain and dark tiles
    const casingPolyline = new google.maps.Polyline({
      path: coordinates,
      geodesic: true,
      strokeColor: '#0f172a',
      strokeOpacity: 0.85,
      strokeWeight: strokeConfig.casing,
      map
    });

    // Primary route polyline
    const roadPolyline = new google.maps.Polyline({
      path: coordinates,
      geodesic: true,
      strokeColor: strokeConfig.color,
      strokeOpacity: 0.95,
      strokeWeight: strokeConfig.weight,
      map
    });

    return () => {
      casingPolyline.setMap(null);
      roadPolyline.setMap(null);
    };
  }, [map, coordinates, travelMode]);

  return null;
};

// Sub-component to automatically adjust and fit map bounds
const MapBoundsFitter: React.FC<{
  userLocation: LatLngCoord | null;
  destination: LatLngCoord | null;
  routeCoordinates: LatLngCoord[];
  recenterTrigger: number;
}> = ({ userLocation, destination, routeCoordinates, recenterTrigger }) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const bounds = new google.maps.LatLngBounds();
    let hasPoints = false;

    if (userLocation) {
      bounds.extend(userLocation);
      hasPoints = true;
    }

    if (destination) {
      bounds.extend(destination);
      hasPoints = true;
    }

    if (routeCoordinates && routeCoordinates.length > 0) {
      const step = Math.max(1, Math.floor(routeCoordinates.length / 25));
      for (let i = 0; i < routeCoordinates.length; i += step) {
        bounds.extend(routeCoordinates[i]);
      }
      bounds.extend(routeCoordinates[routeCoordinates.length - 1]);
      hasPoints = true;
    }

    if (hasPoints) {
      map.fitBounds(bounds, {
        top: 80,
        bottom: 90,
        left: 60,
        right: 60
      });
    }
  }, [map, userLocation, destination, routeCoordinates, recenterTrigger]);

  return null;
};

export const GoogleMapsRouteView: React.FC<GoogleMapsRouteViewProps> = ({
  userLocation,
  accuracyMeters,
  heading,
  destination,
  routeCoordinates,
  recenterTrigger,
  isTracking,
  travelMode = 'DRIVE'
}) => {
  const defaultCenter = userLocation || (destination ? { lat: destination.lat, lng: destination.lng } : { lat: 20.5937, lng: 78.9629 });

  return (
    <div className="relative w-full h-full min-h-[380px]">
      <Map
        defaultCenter={defaultCenter}
        defaultZoom={userLocation && destination ? 12 : 6}
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full rounded-2xl overflow-hidden"
        options={{
          disableDefaultUI: false,
          zoomControl: true,
          mapTypeControl: true,
          streetViewControl: false,
          fullscreenControl: true,
          gestureHandling: 'greedy'
        }}
      >
        {/* Real-Time Road / Walking Route Polyline */}
        {routeCoordinates.length > 0 && (
          <RoutePolylineLayer coordinates={routeCoordinates} travelMode={travelMode} />
        )}

        {/* Dynamic Bounds Fitter */}
        <MapBoundsFitter
          userLocation={userLocation}
          destination={destination ? { lat: destination.lat, lng: destination.lng } : null}
          routeCoordinates={routeCoordinates}
          recenterTrigger={recenterTrigger}
        />

        {/* Live User Location AdvancedMarker */}
        {userLocation && (
          <AdvancedMarker
            position={{ lat: userLocation.lat, lng: userLocation.lng }}
            title="Your Location"
          >
            <div className="relative flex flex-col items-center group">
              {/* Outer pulsing radar ring */}
              <div
                className={`absolute -inset-3 rounded-full bg-blue-500/30 ${
                  isTracking ? 'animate-ping' : 'animate-pulse'
                }`}
              />

              {/* Accuracy halo */}
              <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-white shadow-xl flex items-center justify-center text-white relative z-10">
                <Navigation
                  className="w-4 h-4 transition-transform duration-300"
                  style={{
                    transform: heading ? `rotate(${heading}deg)` : 'none'
                  }}
                />
              </div>

              {/* Location Badge */}
              <div className="mt-1 px-2 py-0.5 rounded-full bg-slate-900/90 border border-blue-400/60 shadow-lg text-[10px] font-bold text-blue-300 whitespace-nowrap z-20">
                Your Location
              </div>
            </div>
          </AdvancedMarker>
        )}

        {/* Selected Destination AdvancedMarker */}
        {destination && (
          <AdvancedMarker
            position={{ lat: destination.lat, lng: destination.lng }}
            title={destination.name}
          >
            <div className="relative flex flex-col items-center group">
              {/* Pulsing ring */}
              <div className="absolute -inset-2 rounded-full bg-rose-500/25 animate-pulse" />

              {/* Destination Pin Icon */}
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 border-2 border-white shadow-2xl flex items-center justify-center text-white relative z-10 transform -translate-y-1">
                <MapPin className="w-5 h-5 fill-current" />
              </div>

              {/* Destination Title Pill */}
              <div className="mt-1 px-2.5 py-1 rounded-lg bg-slate-900/95 border border-rose-500/50 shadow-2xl text-xs font-bold text-slate-100 whitespace-nowrap z-20 flex items-center gap-1.5">
                <span>{destination.name}</span>
                {'currentCrowdScore' in destination && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 font-normal">
                    {destination.currentCrowdScore}% crowd
                  </span>
                )}
              </div>
            </div>
          </AdvancedMarker>
        )}
      </Map>
    </div>
  );
};
