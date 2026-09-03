import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { LatLngCoord, Destination, TravelMode } from '../../types';

interface VectorRouteMapFallbackProps {
  userLocation: LatLngCoord | null;
  accuracyMeters?: number;
  heading?: number | null;
  destination: Destination | { name: string; lat: number; lng: number; address?: string; id?: string } | null;
  routeCoordinates: LatLngCoord[];
  recenterTrigger: number;
  isTracking: boolean;
  travelMode?: TravelMode;
}

export const VectorRouteMapFallback: React.FC<VectorRouteMapFallbackProps> = ({
  userLocation,
  accuracyMeters,
  heading,
  destination,
  routeCoordinates,
  recenterTrigger,
  isTracking,
  travelMode = 'DRIVE'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const destMarkerRef = useRef<L.Marker | null>(null);
  const polylineRef = useRef<L.Polyline | null>(null);
  const casingPolylineRef = useRef<L.Polyline | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!containerRef.current) return;

    if (!mapRef.current) {
      const initialLat = userLocation?.lat || destination?.lat || 20.5937;
      const initialLng = userLocation?.lng || destination?.lng || 78.9629;

      const map = L.map(containerRef.current, {
        center: [initialLat, initialLng],
        zoom: userLocation && destination ? 11 : 6,
        zoomControl: false,
        attributionControl: false
      });

      L.control.zoom({ position: 'topright' }).addTo(map);

      // Clean dark CartoDB tiles
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
      }).addTo(map);

      mapRef.current = map;
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update Route Polyline
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (polylineRef.current) {
      polylineRef.current.remove();
      polylineRef.current = null;
    }
    if (casingPolylineRef.current) {
      casingPolylineRef.current.remove();
      casingPolylineRef.current = null;
    }

    if (routeCoordinates && routeCoordinates.length >= 2) {
      const latlngs: [number, number][] = routeCoordinates.map(c => [c.lat, c.lng]);

      const getStyle = (mode?: string | TravelMode) => {
        switch (mode) {
          case 'FLIGHT': return { color: '#a855f7', weight: 5, casing: 7, dash: '12, 6' };
          case 'RAIL': return { color: '#f59e0b', weight: 5, casing: 7, dash: '14, 4' };
          case 'BUS': return { color: '#06b6d4', weight: 6, casing: 8, dash: undefined };
          case 'BICYCLE': return { color: '#84cc16', weight: 5, casing: 7, dash: undefined };
          case 'WALK': return { color: '#10b981', weight: 5, casing: 7, dash: '6, 6' };
          case 'DRIVE':
          default: return { color: '#3b82f6', weight: 6, casing: 8, dash: undefined };
        }
      };

      const style = getStyle(travelMode);

      casingPolylineRef.current = L.polyline(latlngs, {
        color: '#0f172a',
        weight: style.casing,
        opacity: 0.85
      }).addTo(map);

      polylineRef.current = L.polyline(latlngs, {
        color: style.color,
        weight: style.weight,
        opacity: 0.95,
        dashArray: style.dash
      }).addTo(map);
    }
  }, [routeCoordinates, travelMode]);

  // Update User Location Marker
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }

    if (userLocation) {
      const iconHtml = `
        <div style="position:relative; display:flex; flex-direction:column; align-items:center; transform:translate(-50%, -50%);">
          <div style="width:28px; height:28px; border-radius:50%; background:#2563eb; border:3px solid #ffffff; box-shadow:0 0 16px rgba(37,99,235,0.7); display:flex; align-items:center; justify-content:center; color:white; font-size:12px;">
            🧭
          </div>
          <div style="margin-top:2px; background:#0f172a; border:1px solid #3b82f6; border-radius:10px; padding:1px 6px; font-size:10px; font-weight:bold; color:#93c5fd; white-space:nowrap;">
            Your Location
          </div>
        </div>
      `;

      const userIcon = L.divIcon({
        html: iconHtml,
        className: 'user-gps-puck',
        iconSize: [0, 0]
      });

      userMarkerRef.current = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon }).addTo(map);
    }
  }, [userLocation, heading, isTracking]);

  // Update Destination Marker
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (destMarkerRef.current) {
      destMarkerRef.current.remove();
      destMarkerRef.current = null;
    }

    if (destination) {
      const iconHtml = `
        <div style="position:relative; display:flex; flex-direction:column; align-items:center; transform:translate(-50%, -100%);">
          <div style="width:34px; height:34px; border-radius:10px; background:linear-gradient(135deg, #f43f5e, #f59e0b); border:2px solid #ffffff; box-shadow:0 6px 18px rgba(244,63,94,0.5); display:flex; align-items:center; justify-content:center; color:white; font-size:14px; font-weight:bold;">
            📍
          </div>
          <div style="margin-top:2px; background:#0f172a; border:1px solid #f43f5e; border-radius:8px; padding:2px 8px; font-size:11px; font-weight:bold; color:#f8fafc; white-space:nowrap;">
            ${destination.name}
          </div>
        </div>
      `;

      const destIcon = L.divIcon({
        html: iconHtml,
        className: 'dest-pin-marker',
        iconSize: [0, 0]
      });

      destMarkerRef.current = L.marker([destination.lat, destination.lng], { icon: destIcon }).addTo(map);
    }
  }, [destination]);

  // Fit Bounds
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const bounds = L.latLngBounds([]);
    let hasPoints = false;

    if (userLocation) {
      bounds.extend([userLocation.lat, userLocation.lng]);
      hasPoints = true;
    }
    if (destination) {
      bounds.extend([destination.lat, destination.lng]);
      hasPoints = true;
    }
    if (routeCoordinates && routeCoordinates.length > 0) {
      routeCoordinates.forEach(pt => bounds.extend([pt.lat, pt.lng]));
      hasPoints = true;
    }

    if (hasPoints && bounds.isValid()) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [userLocation, destination, routeCoordinates, recenterTrigger]);

  return (
    <div className="relative w-full h-full min-h-[380px]">
      <div ref={containerRef} className="w-full h-full rounded-2xl overflow-hidden z-10" />
    </div>
  );
};
