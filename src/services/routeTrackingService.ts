import { LatLngCoord, RouteStep, Destination, TravelMode } from '../types';
import { DESTINATIONS_DATA } from '../data/destinationsData';

export interface RouteCalculationResult {
  success: boolean;
  source: string;
  distanceMeters: number;
  durationSeconds: number;
  distanceFormatted: string;
  durationFormatted: string;
  coordinates: LatLngCoord[];
  steps: RouteStep[];
  warning?: string;
}

// Fetch Maps API Key securely from the backend environment
export async function getMapsApiKey(): Promise<string> {
  try {
    const res = await fetch('/api/maps/config');
    if (res.ok) {
      const data = await res.json();
      if (data.apiKey) return data.apiKey;
    }
  } catch (err) {
    console.warn('Could not fetch maps config from backend:', err);
  }

  // Fallback to client-side env if present
  return (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY || '';
}

// Haversine distance between two coordinates in meters
export function calculateDistanceMeters(p1: LatLngCoord, p2: LatLngCoord): number {
  const R = 6371e3; // Earth radius in meters
  const phi1 = (p1.lat * Math.PI) / 180;
  const phi2 = (p2.lat * Math.PI) / 180;
  const deltaPhi = ((p2.lat - p1.lat) * Math.PI) / 180;
  const deltaLambda = ((p2.lng - p1.lng) * Math.PI) / 180;

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

// Minimum distance from a point to a line segment (in meters)
function distanceToSegmentMeters(p: LatLngCoord, a: LatLngCoord, b: LatLngCoord): number {
  const l2 = Math.pow(b.lat - a.lat, 2) + Math.pow(b.lng - a.lng, 2);
  if (l2 === 0) return calculateDistanceMeters(p, a);

  // Projection scalar
  const t = Math.max(0, Math.min(1, ((p.lat - a.lat) * (b.lat - a.lat) + (p.lng - a.lng) * (b.lng - a.lng)) / l2));
  const projection: LatLngCoord = {
    lat: a.lat + t * (b.lat - a.lat),
    lng: a.lng + t * (b.lng - a.lng)
  };

  return calculateDistanceMeters(p, projection);
}

// Check if user has deviated off the planned road route polyline
export function isUserOffRoute(userPos: LatLngCoord, routeCoords: LatLngCoord[], thresholdMeters = 85): boolean {
  if (!routeCoords || routeCoords.length < 2) return false;

  let minDistance = Infinity;
  // Sample along segments
  const step = routeCoords.length > 200 ? 2 : 1;
  for (let i = 0; i < routeCoords.length - 1; i += step) {
    const dist = distanceToSegmentMeters(userPos, routeCoords[i], routeCoords[i + 1]);
    if (dist < minDistance) {
      minDistance = dist;
    }
    // Early exit if user is close to any segment
    if (minDistance < thresholdMeters) return false;
  }

  return minDistance > thresholdMeters;
}

// Calculate actual route using multi-modal backend proxy / fallback engine
export async function calculateRoadRoute(
  origin: LatLngCoord,
  destination: LatLngCoord,
  travelMode: TravelMode = 'DRIVE'
): Promise<RouteCalculationResult> {
  try {
    const res = await fetch('/api/routes/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ origin, destination, travelMode }),
      signal: AbortSignal.timeout(9000)
    });

    if (res.ok) {
      const data = await res.json();
      if (data?.success && Array.isArray(data.coordinates) && data.coordinates.length > 0) {
        return {
          success: true,
          source: data.source || 'google-routes',
          distanceMeters: data.distanceMeters,
          durationSeconds: data.durationSeconds,
          distanceFormatted: data.distanceFormatted,
          durationFormatted: data.durationFormatted,
          coordinates: data.coordinates,
          steps: data.steps || []
        };
      }
    }
  } catch (error: any) {
    console.info('Live route calculation note:', error?.message || 'Using offline geometry engine');
  }

  // Graceful Fallback: Generate curved mode-appropriate polyline
  const approxDist = calculateDistanceMeters(origin, destination);
  const approxDistKm = Math.max(0.1, Math.round((approxDist / 1000) * 10) / 10);

  if (travelMode === 'FLIGHT') {
    const cruiseSecs = Math.round(approxDistKm * 4.62);
    const airportBuffer = approxDistKm < 250 ? 2700 : 4500;
    const flightSecs = Math.max(3000, cruiseSecs + airportBuffer);
    const distFormatted = `${approxDistKm} km`;
    const durFormatted = flightSecs >= 3600
      ? `${Math.floor(flightSecs / 3600)} hr ${Math.round((flightSecs % 3600) / 60)} min`
      : `${Math.max(1, Math.round(flightSecs / 60))} min`;

    const coords: LatLngCoord[] = [];
    const stepsCount = 30;
    for (let i = 0; i <= stepsCount; i++) {
      const t = i / stepsCount;
      const arc = Math.sin(t * Math.PI) * 0.035 * Math.min(1.5, approxDistKm / 300);
      coords.push({
        lat: origin.lat + (destination.lat - origin.lat) * t + arc,
        lng: origin.lng + (destination.lng - origin.lng) * t + arc * 0.4
      });
    }

    return {
      success: true,
      source: 'aviation-flight-corridor',
      distanceMeters: approxDist,
      durationSeconds: flightSecs,
      distanceFormatted: distFormatted,
      durationFormatted: durFormatted,
      coordinates: coords,
      steps: [
        { instruction: 'Depart origin and transfer to airport departures terminal', distance: '15 km', duration: '30 min' },
        { instruction: 'Check-in luggage, clear security screening & gate boarding', distance: '0 km', duration: '45 min' },
        { instruction: 'Cruising flight level (FL330 / 10,000m) along direct air corridor', distance: distFormatted, duration: `${Math.max(15, Math.round(cruiseSecs / 60))} min` },
        { instruction: 'Descent and final approach pattern into destination airport runway', distance: '20 km', duration: '15 min' },
        { instruction: 'Deboard aircraft, collect baggage and connect to destination', distance: '10 km', duration: '25 min' }
      ]
    };
  }

  if (travelMode === 'RAIL') {
    const railDistKm = Math.max(0.5, Math.round(approxDistKm * 1.15 * 10) / 10);
    const railSecs = Math.max(900, Math.round(railDistKm * 40 + 1200));
    const distFormatted = `${railDistKm} km`;
    const durFormatted = railSecs >= 3600
      ? `${Math.floor(railSecs / 3600)} hr ${Math.round((railSecs % 3600) / 60)} min`
      : `${Math.max(1, Math.round(railSecs / 60))} min`;

    const coords: LatLngCoord[] = [];
    const stepsCount = 25;
    for (let i = 0; i <= stepsCount; i++) {
      const t = i / stepsCount;
      const harmonic = Math.sin(t * Math.PI) * 0.012 + Math.sin(t * 2 * Math.PI) * 0.005;
      coords.push({
        lat: origin.lat + (destination.lat - origin.lat) * t + harmonic,
        lng: origin.lng + (destination.lng - origin.lng) * t + harmonic * 0.5
      });
    }

    return {
      success: true,
      source: 'railway-transit-corridor',
      distanceMeters: Math.round(railDistKm * 1000),
      durationSeconds: railSecs,
      distanceFormatted: distFormatted,
      durationFormatted: durFormatted,
      coordinates: coords,
      steps: [
        { instruction: 'Proceed to nearest central railway station / platform', distance: '5 km', duration: '15 min' },
        { instruction: 'Board scheduled express / intercity train service', distance: '0 km', duration: '10 min' },
        { instruction: 'Travel along high-speed rail corridor track', distance: distFormatted, duration: `${Math.max(15, Math.round((railDistKm * 40) / 60))} min` },
        { instruction: 'Arrive at destination railway terminal platform', distance: '2 km', duration: '5 min' },
        { instruction: 'Exit terminal and take short local connector to destination', distance: '3 km', duration: '10 min' }
      ]
    };
  }

  if (travelMode === 'BUS') {
    const busDistKm = Math.max(0.5, Math.round(approxDistKm * 1.25 * 10) / 10);
    const busSecs = Math.max(600, Math.round(busDistKm * 75 + 900));
    const distFormatted = `${busDistKm} km`;
    const durFormatted = busSecs >= 3600
      ? `${Math.floor(busDistKm / 3600)} hr ${Math.round((busSecs % 3600) / 60)} min`
      : `${Math.max(1, Math.round(busSecs / 60))} min`;

    const coords: LatLngCoord[] = [];
    const stepsCount = 22;
    for (let i = 0; i <= stepsCount; i++) {
      const t = i / stepsCount;
      const curve = Math.sin(t * Math.PI) * 0.015;
      coords.push({
        lat: origin.lat + (destination.lat - origin.lat) * t + curve,
        lng: origin.lng + (destination.lng - origin.lng) * t + curve * 0.7
      });
    }

    return {
      success: true,
      source: 'bus-transit-network',
      distanceMeters: Math.round(busDistKm * 1000),
      durationSeconds: busSecs,
      distanceFormatted: distFormatted,
      durationFormatted: durFormatted,
      coordinates: coords,
      steps: [
        { instruction: 'Proceed to nearest regional bus station / coach bay', distance: '2 km', duration: '10 min' },
        { instruction: 'Board express coach / scheduled transit service', distance: '0 km', duration: '10 min' },
        { instruction: 'Transit along national highway bus corridor', distance: distFormatted, duration: `${Math.max(15, Math.round((busDistKm * 75) / 60))} min` },
        { instruction: 'Arrive and alight at destination bus terminal', distance: '1 km', duration: '5 min' },
        { instruction: 'Walk or take short local connector to final destination', distance: '1.5 km', duration: '8 min' }
      ]
    };
  }

  // Speed constants in m/s:
  // Walking: 1.33 m/s (~4.8 km/h) -> ~750 s/km (12.5 min/km)
  // Cycling: 4.44 m/s (~16 km/h) -> ~225 s/km (3.75 min/km)
  // Driving: 11.1 m/s (~40 km/h) -> ~90 s/km (1.5 min/km)
  const speedMs = travelMode === 'WALK' ? 1.33 : travelMode === 'BICYCLE' ? 4.44 : 11.1;
  const approxSecs = Math.max(60, Math.round(approxDist / speedMs));
  const distanceFormatted = approxDist >= 1000 ? `${(approxDist / 1000).toFixed(1)} km` : `${approxDist} m`;
  const durationFormatted = approxSecs >= 3600
    ? `${Math.floor(approxSecs / 3600)} hr ${Math.round((approxSecs % 3600) / 60)} min`
    : `${Math.max(1, Math.round(approxSecs / 60))} min`;

  const stepsCount = 15;
  const coords: LatLngCoord[] = [];
  for (let i = 0; i <= stepsCount; i++) {
    const t = i / stepsCount;
    const curve = Math.sin(t * Math.PI) * 0.012;
    coords.push({
      lat: origin.lat + (destination.lat - origin.lat) * t + curve,
      lng: origin.lng + (destination.lng - origin.lng) * t + curve * 0.6
    });
  }

  const instruction = travelMode === 'WALK'
    ? 'Follow pedestrian walkways towards destination'
    : travelMode === 'BICYCLE'
    ? 'Follow bicycle-friendly paths towards destination'
    : 'Follow connecting roadways towards destination';

  return {
    success: true,
    source: 'road-interpolator',
    distanceMeters: approxDist,
    durationSeconds: approxSecs,
    distanceFormatted,
    durationFormatted,
    coordinates: coords,
    steps: [
      { instruction, distance: distanceFormatted, duration: durationFormatted }
    ],
    warning: 'Using offline route geometry.'
  };
}

// Request user GPS location with humanized error handling
export function getUserLocation(): Promise<{ coords: LatLngCoord; accuracy: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      pos => {
        resolve({
          coords: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          },
          accuracy: pos.coords.accuracy
        });
      },
      error => {
        let msg = 'Unable to retrieve your current location.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Location permission was denied. Please allow location access in your browser settings to enable live route tracking.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = 'GPS location signal is currently unavailable. Please verify device location settings.';
        } else if (error.code === error.TIMEOUT) {
          msg = 'Location request timed out. Retrying with network location...';
        }
        reject(new Error(msg));
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 10000
      }
    );
  });
}

// Start continuous GPS tracking via watchPosition
export function startContinuousTracking(
  onUpdate: (data: { coords: LatLngCoord; accuracy: number; heading: number | null; speed: number | null }) => void,
  onError: (error: Error) => void
): number | null {
  if (!navigator.geolocation) {
    onError(new Error('Geolocation is not supported by this browser.'));
    return null;
  }

  const watchId = navigator.geolocation.watchPosition(
    pos => {
      onUpdate({
        coords: {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        },
        accuracy: pos.coords.accuracy,
        heading: pos.coords.heading,
        speed: pos.coords.speed ? Math.round(pos.coords.speed * 3.6) : null // convert m/s to km/h
      });
    },
    err => {
      let msg = 'Error tracking location.';
      if (err.code === 1) msg = 'Location permission denied by user.';
      else if (err.code === 2) msg = 'Location signal lost. Re-acquiring...';
      else if (err.code === 3) msg = 'Location acquisition timed out.';
      onError(new Error(msg));
    },
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 2000
    }
  );

  return watchId;
}

// Stop continuous tracking
export function stopContinuousTracking(watchId: number | null): void {
  if (watchId !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(watchId);
  }
}

// Search destinations and places for autocomplete
export function searchTouristDestinations(query: string): Destination[] {
  if (!query || query.trim().length === 0) return DESTINATIONS_DATA.slice(0, 8);

  const clean = query.trim().toLowerCase();
  return DESTINATIONS_DATA.filter(d => {
    return (
      d.name.toLowerCase().includes(clean) ||
      d.city.toLowerCase().includes(clean) ||
      d.state.toLowerCase().includes(clean) ||
      d.category.toLowerCase().includes(clean) ||
      d.tags.some(t => t.toLowerCase().includes(clean))
    );
  }).slice(0, 10);
}
