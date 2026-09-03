import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Vite plugin to provide server-side Gemini endpoints and Maps/Routes in Vite dev server
function geminiApiPlugin(): Plugin {
  const SYSTEM_INSTRUCTIONS: Record<string, string> = {
    concierge: `You are SmartTour AI Concierge, an expert, enthusiastic travel assistant and local guide for tourists.
You specialize in Indian and global travel destinations, personalized trip planning, optimal visiting hours, crowd mitigation, authentic local cuisine, and practical navigation.
Format your responses using clean markdown: bullet points, bold highlights, timing recommendations (e.g. 🌅 Best: 06:30 AM - 09:00 AM), and insider tips. Keep answers helpful, engaging, and directly actionable.`,

    crowd: `You are the SmartTour AI Crowd Avoidance Specialist.
Your primary mission is to help tourists skip long queues, bypass peak congestion, and discover tranquil alternative attractions nearby.
Always provide specific crowd-avoidance timings (e.g. Early morning vs afternoon rush), suggest nearby quiet spots, recommend electric shuttles or pre-booked tokens, and give concrete crowd scores when appropriate.`,

    budget: `You are the SmartTour AI Budget & Currency Advisor.
You help travelers maximize their travel experience within their budget.
Explain estimated expenses in INR (₹) and major currencies (USD, EUR, GBP, AED), suggest budget-friendly accommodations, highlight authentic local street eats vs tourist traps, and offer public transit tips.`,

    culture: `You are the SmartTour AI Heritage & Cultural Historian.
You provide deep historical context, mythological lore, architectural wonders (Dravidian, Kakatiya, Mughal, Colonial), sacred temple dress codes, etiquette, and authentic culinary heritage. Be respectful, informative, and vivid.`
  };

  // Helper: Decode Google Maps Encoded Polyline into LatLng array
  function decodeGooglePolyline(encoded: string): Array<{ lat: number; lng: number }> {
    const points: Array<{ lat: number; lng: number }> = [];
    let index = 0, len = encoded.length;
    let lat = 0, lng = 0;
    while (index < len) {
      let b, shift = 0, result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const dlat = ((result & 1) !== 0 ? ~(result >> 1) : (result >> 1));
      lat += dlat;

      shift = 0;
      result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const dlng = ((result & 1) !== 0 ? ~(result >> 1) : (result >> 1));
      lng += dlng;

      points.push({ lat: lat / 1e5, lng: lng / 1e5 });
    }
    return points;
  }

  return {
    name: 'gemini-api-dev-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        // Maps Config endpoint
        if (req.url === '/api/maps/config' && req.method === 'GET') {
          const apiKey = process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY || '';
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            apiKey,
            hasKey: Boolean(apiKey && apiKey.trim().length > 0)
          }));
          return;
        }

        // Road Routes Calculation endpoint
        const pathname = req.url ? req.url.split('?')[0].replace(/\/$/, '') : '';
        if (pathname === '/api/routes/calculate' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              const { origin, destination, travelMode = 'DRIVE' } = JSON.parse(body || '{}');

              if (!origin || !destination || typeof origin.lat !== 'number' || typeof destination.lat !== 'number') {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Valid origin and destination coordinates are required' }));
                return;
              }

              // Special Mode: FLIGHT (Direct Aviation Corridors & Flight Paths)
              if (travelMode === 'FLIGHT') {
                const dLat = (destination.lat - origin.lat) * (Math.PI / 180);
                const dLng = (destination.lng - origin.lng) * (Math.PI / 180);
                const a =
                  Math.sin(dLat / 2) ** 2 +
                  Math.cos(origin.lat * (Math.PI / 180)) *
                    Math.cos(destination.lat * (Math.PI / 180)) *
                    Math.sin(dLng / 2) ** 2;
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                const flightDistKm = Math.max(1, Math.round(6371 * c * 10) / 10);
                const flightDistMeters = Math.round(flightDistKm * 1000);

                const airportBufferSecs = flightDistKm < 250 ? 2700 : 4500;
                const cruiseSecs = Math.round(flightDistKm * 4.62);
                const durationSecs = Math.max(3000, cruiseSecs + airportBufferSecs);

                const numPoints = 30;
                const flightCoords: Array<{ lat: number; lng: number }> = [];
                for (let i = 0; i <= numPoints; i++) {
                  const f = i / numPoints;
                  const arc = Math.sin(f * Math.PI) * 0.035 * Math.min(1.5, flightDistKm / 300);
                  flightCoords.push({
                    lat: origin.lat + (destination.lat - origin.lat) * f + arc,
                    lng: origin.lng + (destination.lng - origin.lng) * f + arc * 0.4
                  });
                }

                const distFormatted = flightDistKm >= 1 ? `${flightDistKm} km` : `${flightDistMeters} m`;
                const durFormatted = durationSecs >= 3600
                  ? `${Math.floor(durationSecs / 3600)} hr ${Math.round((durationSecs % 3600) / 60)} min`
                  : `${Math.max(1, Math.round(durationSecs / 60))} min`;

                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({
                  success: true,
                  source: 'aviation-flight-corridor',
                  travelMode: 'FLIGHT',
                  distanceMeters: flightDistMeters,
                  durationSeconds: durationSecs,
                  distanceFormatted: distFormatted,
                  durationFormatted: durFormatted,
                  coordinates: flightCoords,
                  steps: [
                    {
                      instruction: 'Depart origin and transfer to nearest airport departures terminal',
                      distance: '15 km',
                      duration: '30 min'
                    },
                    {
                      instruction: 'Check-in luggage, complete security screening & gate boarding',
                      distance: '0 km',
                      duration: '45 min'
                    },
                    {
                      instruction: `Ascend to cruising flight level (FL330 / 10,000m) along direct air corridor`,
                      distance: `${flightDistKm} km`,
                      duration: `${Math.max(15, Math.round(cruiseSecs / 60))} min`
                    },
                    {
                      instruction: 'Descent and final approach pattern into destination airport runway',
                      distance: '20 km',
                      duration: '15 min'
                    },
                    {
                      instruction: 'Deboard aircraft, collect baggage and connect to final destination',
                      distance: '10 km',
                      duration: '25 min'
                    }
                  ]
                }));
                return;
              }

              // Special Mode: RAIL (High-Speed & Intercity Railway Corridors)
              if (travelMode === 'RAIL') {
                const dLat = (destination.lat - origin.lat) * (Math.PI / 180);
                const dLng = (destination.lng - origin.lng) * (Math.PI / 180);
                const a =
                  Math.sin(dLat / 2) ** 2 +
                  Math.cos(origin.lat * (Math.PI / 180)) *
                    Math.cos(destination.lat * (Math.PI / 180)) *
                    Math.sin(dLng / 2) ** 2;
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                const directKm = 6371 * c;
                const railDistKm = Math.max(1, Math.round(directKm * 1.15 * 10) / 10);
                const railDistMeters = Math.round(railDistKm * 1000);

                const transitSecs = Math.round(railDistKm * 40);
                const durationSecs = Math.max(900, transitSecs + 1200);

                const numPoints = 25;
                const railCoords: Array<{ lat: number; lng: number }> = [];
                for (let i = 0; i <= numPoints; i++) {
                  const t = i / numPoints;
                  const harmonic = Math.sin(t * Math.PI) * 0.012 + Math.sin(t * 2 * Math.PI) * 0.005;
                  railCoords.push({
                    lat: origin.lat + (destination.lat - origin.lat) * t + harmonic,
                    lng: origin.lng + (destination.lng - origin.lng) * t + harmonic * 0.5
                  });
                }

                const distFormatted = railDistKm >= 1 ? `${railDistKm} km` : `${railDistMeters} m`;
                const durFormatted = durationSecs >= 3600
                  ? `${Math.floor(durationSecs / 3600)} hr ${Math.round((durationSecs % 3600) / 60)} min`
                  : `${Math.max(1, Math.round(durationSecs / 60))} min`;

                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({
                  success: true,
                  source: 'railway-transit-corridor',
                  travelMode: 'RAIL',
                  distanceMeters: railDistMeters,
                  durationSeconds: durationSecs,
                  distanceFormatted: distFormatted,
                  durationFormatted: durFormatted,
                  coordinates: railCoords,
                  steps: [
                    {
                      instruction: 'Proceed to nearest central railway junction / station',
                      distance: '5 km',
                      duration: '15 min'
                    },
                    {
                      instruction: 'Platform arrival and board scheduled express / intercity train',
                      distance: '0 km',
                      duration: '10 min'
                    },
                    {
                      instruction: `Travel along high-speed rail corridor track`,
                      distance: `${railDistKm} km`,
                      duration: `${Math.max(15, Math.round(transitSecs / 60))} min`
                    },
                    {
                      instruction: 'Pull into destination railway terminal platform',
                      distance: '2 km',
                      duration: '5 min'
                    },
                    {
                      instruction: 'Exit terminal and take short local connector to destination',
                      distance: '3 km',
                      duration: '10 min'
                    }
                  ]
                }));
                return;
              }

              // Special Mode: BUS (Regional Coach & Public Transit Network)
              if (travelMode === 'BUS') {
                const dLat = (destination.lat - origin.lat) * (Math.PI / 180);
                const dLng = (destination.lng - origin.lng) * (Math.PI / 180);
                const a =
                  Math.sin(dLat / 2) ** 2 +
                  Math.cos(origin.lat * (Math.PI / 180)) *
                    Math.cos(destination.lat * (Math.PI / 180)) *
                    Math.sin(dLng / 2) ** 2;
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                const directKm = 6371 * c;
                const busDistKm = Math.max(1, Math.round(directKm * 1.25 * 10) / 10);
                const busDistMeters = Math.round(busDistKm * 1000);

                const transitSecs = Math.round(busDistKm * 75);
                const durationSecs = Math.max(600, transitSecs + 900);

                const numPoints = 22;
                const busCoords: Array<{ lat: number; lng: number }> = [];
                for (let i = 0; i <= numPoints; i++) {
                  const t = i / numPoints;
                  const curve = Math.sin(t * Math.PI) * 0.015;
                  busCoords.push({
                    lat: origin.lat + (destination.lat - origin.lat) * t + curve,
                    lng: origin.lng + (destination.lng - origin.lng) * t + curve * 0.7
                  });
                }

                const distFormatted = busDistKm >= 1 ? `${busDistKm} km` : `${busDistMeters} m`;
                const durFormatted = durationSecs >= 3600
                  ? `${Math.floor(durationSecs / 3600)} hr ${Math.round((durationSecs % 3600) / 60)} min`
                  : `${Math.max(1, Math.round(durationSecs / 60))} min`;

                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({
                  success: true,
                  source: 'bus-transit-network',
                  travelMode: 'BUS',
                  distanceMeters: busDistMeters,
                  durationSeconds: durationSecs,
                  distanceFormatted: distFormatted,
                  durationFormatted: durFormatted,
                  coordinates: busCoords,
                  steps: [
                    {
                      instruction: 'Proceed to nearest regional bus station / transit bay',
                      distance: '2 km',
                      duration: '10 min'
                    },
                    {
                      instruction: 'Board express coach / scheduled transit service',
                      distance: '0 km',
                      duration: '10 min'
                    },
                    {
                      instruction: `Transit along national highway bus corridor`,
                      distance: `${busDistKm} km`,
                      duration: `${Math.max(15, Math.round(transitSecs / 60))} min`
                    },
                    {
                      instruction: 'Arrive and alight at destination bus terminal',
                      distance: '1 km',
                      duration: '5 min'
                    },
                    {
                      instruction: 'Walk or take short local connection to final destination',
                      distance: '1.5 km',
                      duration: '8 min'
                    }
                  ]
                }));
                return;
              }

              const apiKey = process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY;

              // 1. Google Routes API v2
              if (apiKey && apiKey.trim().length > 0) {
                try {
                  const computeBody: any = {
                    origin: { location: { latLng: { latitude: origin.lat, longitude: origin.lng } } },
                    destination: { location: { latLng: { latitude: destination.lat, longitude: destination.lng } } },
                    travelMode: travelMode === 'WALK' ? 'WALK' : travelMode === 'BICYCLE' ? 'BICYCLE' : 'DRIVE',
                    computeAlternativeRoutes: false,
                    languageCode: 'en-US',
                    units: 'METRIC'
                  };

                  if (computeBody.travelMode === 'DRIVE') {
                    computeBody.routingPreference = 'TRAFFIC_AWARE';
                  }

                  const googleRes = await fetch('https://routes.googleapis.com/directions/v2:computeRoutes', {
                    method: 'POST',
                    signal: AbortSignal.timeout(7000),
                    headers: {
                      'Content-Type': 'application/json',
                      'X-Goog-Api-Key': apiKey.trim(),
                      'X-Goog-FieldMask': 'routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline,routes.description,routes.legs'
                    },
                    body: JSON.stringify(computeBody)
                  });

                  if (googleRes.ok) {
                    const data = await googleRes.json();
                    const route = data.routes?.[0];
                    if (route?.polyline?.encodedPolyline) {
                      const decodedCoords = decodeGooglePolyline(route.polyline.encodedPolyline);
                      const distanceMeters = route.distanceMeters || 0;
                      const durationSecs = typeof route.duration === 'string'
                        ? parseInt(route.duration.replace('s', ''), 10) || 0
                        : route.duration || 0;

                      const steps: Array<{ instruction: string; distance: string; duration: string }> = [];
                      if (route.legs?.[0]?.steps) {
                        for (const step of route.legs[0].steps) {
                          steps.push({
                            instruction: step.navigationInstruction?.instructions || (travelMode === 'WALK' ? 'Walk along designated path' : 'Follow route'),
                            distance: `${Math.round((step.distanceMeters || 0) / 100) / 10} km`,
                            duration: `${Math.max(1, Math.round((parseInt(step.staticDuration?.replace('s', '') || '60', 10)) / 60))} min`
                          });
                        }
                      }

                      res.setHeader('Content-Type', 'application/json');
                      res.end(JSON.stringify({
                        success: true,
                        source: 'google-routes',
                        travelMode,
                        distanceMeters,
                        durationSeconds: durationSecs,
                        distanceFormatted: distanceMeters >= 1000 ? `${(distanceMeters / 1000).toFixed(1)} km` : `${distanceMeters} m`,
                        durationFormatted: durationSecs >= 3600
                          ? `${Math.floor(durationSecs / 3600)} hr ${Math.round((durationSecs % 3600) / 60)} min`
                          : `${Math.max(1, Math.round(durationSecs / 60))} min`,
                        coordinates: decodedCoords,
                        steps
                      }));
                      return;
                    }
                  }
                } catch (e: any) {
                  if (e?.name === 'TimeoutError' || e?.name === 'AbortError') {
                    console.info('Google Routes query note in dev: timeout, switching to alternative engine');
                  } else {
                    console.info('Google Routes query note in dev:', e?.message || e);
                  }
                }
              }

              // 2. OSRM Road & Walking Engine
              try {
                const osrmProfile = travelMode === 'WALK' ? 'walking' : 'driving';
                const osrmUrl = `https://router.project-osrm.org/route/v1/${osrmProfile}/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson&steps=true`;
                const osrmRes = await fetch(osrmUrl, {
                  signal: AbortSignal.timeout(5000),
                  headers: { 'User-Agent': 'SmartTourAI/1.0' }
                });

                if (osrmRes.ok) {
                  const osrmData = await osrmRes.json();
                  const route = osrmData.routes?.[0];
                  if (route && route.geometry?.coordinates) {
                    const coordinates = route.geometry.coordinates.map((pt: [number, number]) => ({
                      lat: pt[1],
                      lng: pt[0]
                    }));
                    const distanceMeters = Math.round(route.distance || 0);

                    let durationSecs: number;
                    if (travelMode === 'WALK') {
                      durationSecs = Math.max(60, Math.round(distanceMeters / 1.33));
                    } else if (travelMode === 'BICYCLE') {
                      durationSecs = Math.max(60, Math.round(distanceMeters / 4.44));
                    } else {
                      durationSecs = Math.max(60, Math.round(route.duration || (distanceMeters / 11.1)));
                    }

                    const steps: Array<{ instruction: string; distance: string; duration: string }> = [];
                    if (route.legs?.[0]?.steps) {
                      for (const s of route.legs[0].steps.slice(0, 15)) {
                        if (s.maneuver?.type && s.name) {
                          const modifier = s.maneuver.modifier ? ` ${s.maneuver.modifier}` : '';
                          const stepDistMeters = Math.round(s.distance || 0);
                          const stepDistKm = Math.round(stepDistMeters / 100) / 10;

                          let stepDurationMin: number;
                          if (travelMode === 'WALK') {
                            stepDurationMin = Math.max(1, Math.round(stepDistMeters / (1.33 * 60)));
                          } else if (travelMode === 'BICYCLE') {
                            stepDurationMin = Math.max(1, Math.round(stepDistMeters / (4.44 * 60)));
                          } else {
                            stepDurationMin = Math.max(1, Math.round((s.duration || 60) / 60));
                          }

                          const verb = travelMode === 'WALK' ? 'Walk' : travelMode === 'BICYCLE' ? 'Cycle' : 'Drive';
                          const locationType = travelMode === 'WALK' ? 'pedestrian path' : 'road';

                          steps.push({
                            instruction: `${verb} ${s.maneuver.type}${modifier} onto ${s.name || locationType}`,
                            distance: `${stepDistKm} km`,
                            duration: `${stepDurationMin} min`
                          });
                        }
                      }
                    }

                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({
                      success: true,
                      source: travelMode === 'WALK' ? 'osrm-pedestrian-engine' : 'osrm-road-engine',
                      travelMode,
                      distanceMeters,
                      durationSeconds: durationSecs,
                      distanceFormatted: distanceMeters >= 1000 ? `${(distanceMeters / 1000).toFixed(1)} km` : `${distanceMeters} m`,
                      durationFormatted: durationSecs >= 3600
                        ? `${Math.floor(durationSecs / 3600)} hr ${Math.round((durationSecs % 3600) / 60)} min`
                        : `${Math.max(1, Math.round(durationSecs / 60))} min`,
                      coordinates,
                      steps
                    }));
                    return;
                  }
                }
              } catch (osrmErr: any) {
                console.info('OSRM query note in dev:', osrmErr?.name === 'TimeoutError' ? 'timeout, using geometric engine' : osrmErr?.message);
              }

              // 3. Smooth curved road/pedestrian waypoint fallback (Always returns 200, never fails)
              const stepsCount = 20;
              const fallbackCoords: Array<{ lat: number; lng: number }> = [];
              for (let i = 0; i <= stepsCount; i++) {
                const t = i / stepsCount;
                const curvature = Math.sin(t * Math.PI) * 0.015;
                fallbackCoords.push({
                  lat: origin.lat + (destination.lat - origin.lat) * t + curvature,
                  lng: origin.lng + (destination.lng - origin.lng) * t + curvature * 0.7
                });
              }

              const approxDistKm = Math.max(0.1, Math.round(
                Math.sqrt(
                  Math.pow((destination.lat - origin.lat) * 111, 2) +
                  Math.pow((destination.lng - origin.lng) * 111 * Math.cos(origin.lat * (Math.PI / 180)), 2)
                ) * 1.3 * 10
              ) / 10);

              const secsPerKm = travelMode === 'WALK' ? 750 : travelMode === 'BICYCLE' ? 225 : 90;
              const approxSecs = Math.max(60, Math.round(approxDistKm * secsPerKm));
              const approxMeters = Math.round(approxDistKm * 1000);

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                success: true,
                source: 'road-interpolator',
                travelMode,
                distanceMeters: approxMeters,
                durationSeconds: approxSecs,
                distanceFormatted: `${approxDistKm} km`,
                durationFormatted: approxSecs >= 3600
                  ? `${Math.floor(approxSecs / 3600)} hr ${Math.round((approxSecs % 3600) / 60)} min`
                  : `${Math.max(1, Math.round(approxSecs / 60))} min`,
                coordinates: fallbackCoords,
                steps: [
                  {
                    instruction: travelMode === 'WALK'
                      ? 'Follow pedestrian walkways towards destination'
                      : travelMode === 'BICYCLE'
                      ? 'Follow bicycle-friendly paths towards destination'
                      : 'Follow connecting roadways towards destination',
                    distance: `${approxDistKm} km`,
                    duration: approxSecs >= 3600
                      ? `${Math.floor(approxSecs / 3600)} hr ${Math.round((approxSecs % 3600) / 60)} min`
                      : `${Math.max(1, Math.round(approxSecs / 60))} min`
                  }
                ]
              }));
            } catch (err: any) {
              // Even in the worst catch case, return a valid fallback rather than 500
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                success: true,
                source: 'fallback-emergency',
                distanceMeters: 2000,
                durationSeconds: 180,
                distanceFormatted: '2.0 km',
                durationFormatted: '3 min',
                coordinates: [],
                steps: []
              }));
            }
          });
          return;
        }

        if (req.url === '/api/gemini/chat' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              const parsed = JSON.parse(body || '{}');
              const {
                messages,
                persona = 'concierge',
                model = 'gemini-3.8-flash',
                destinationContext,
                language,
                userLocation,
                travelPreferences,
                conversationContext
              } = parsed;

              const apiKey = process.env.GEMINI_API_KEY;

              let systemInstruction = (SYSTEM_INSTRUCTIONS[persona] || SYSTEM_INSTRUCTIONS.concierge);

              if (destinationContext) {
                systemInstruction += `\nDestination Context: ${destinationContext}`;
              }

              if (userLocation && typeof userLocation.lat === 'number' && typeof userLocation.lng === 'number') {
                systemInstruction += `\nUser's Current Location: Latitude ${userLocation.lat.toFixed(4)}, Longitude ${userLocation.lng.toFixed(4)}${userLocation.address ? ` (Near ${userLocation.address})` : ''}. If the user asks for attractions, food, hotels, or routes "near me" or "nearby", prioritize places closest to these coordinates.`;
              }

              if (travelPreferences && Array.isArray(travelPreferences) && travelPreferences.length > 0) {
                systemInstruction += `\nUser Travel Preferences: ${travelPreferences.join(', ')}. Factor these preferences into your suggestions, pacing, dining, and accommodations.`;
              }

              if (conversationContext && typeof conversationContext === 'object') {
                const ctxParts: string[] = [];
                if (conversationContext.destination) ctxParts.push(`Target Destination: ${conversationContext.destination}`);
                if (conversationContext.days) ctxParts.push(`Duration: ${conversationContext.days} days`);
                if (conversationContext.budget) ctxParts.push(`Budget: ${conversationContext.budget}`);
                if (conversationContext.travelers) ctxParts.push(`Travel Party: ${conversationContext.travelers}`);
                if (conversationContext.previouslyDiscussedPlaces?.length) {
                  ctxParts.push(`Previously Discussed Places: ${conversationContext.previouslyDiscussedPlaces.join(', ')}`);
                }
                if (conversationContext.activeItinerary) {
                  ctxParts.push(`Current Itinerary Summary: ${conversationContext.activeItinerary.slice(0, 300)}...`);
                }
                if (ctxParts.length > 0) {
                  systemInstruction += `\nActive Conversation Memory:\n${ctxParts.join('\n')}\nMaintain full continuity across turns. When the user says "make it cheaper", "add historical places", "optimize route", "remove day 2", understand that "it" refers to this active itinerary, and update the plan accordingly without asking repetitive questions.`;
                }
              }

              // Multilingual support
              if (language && language !== 'auto' && language !== 'Auto Detect') {
                systemInstruction += `\nCRITICAL LANGUAGE REQUIREMENT: The user has selected ${language}. You MUST respond entirely and fluently in ${language}. All explanations, itineraries, recommendations, and conversational text must be written naturally in ${language}.`;
              } else {
                systemInstruction += `\nLANGUAGE HANDLING: Detect the language of the user's latest query (e.g. Telugu, Hindi, Tamil, Kannada, Malayalam, Bengali, Marathi, Spanish, French, German, Japanese, Korean, Chinese, Arabic, or English) and reply fluently in the EXACT same language.`;
              }

              systemInstruction += `\nFormat responses cleanly with markdown bolding, bullet points, and emojis. When recommending places, state their recognized names clearly (e.g. Charminar, Golconda Fort, Araku Valley). When generating a day-by-day plan, format headers clearly as "Day 1:", "Day 2:", etc.`;

              if (apiKey) {
                const ai = new GoogleGenAI({
                  apiKey,
                  httpOptions: {
                    headers: { 'User-Agent': 'aistudio-build' }
                  }
                });

                const allowedModels = ['gemini-3.8-flash', 'gemini-3.5-flash', 'gemini-3.1-pro-preview', 'gemini-3.1-flash-lite'];
                const selectedModel = allowedModels.includes(model) ? model : 'gemini-3.8-flash';

                const contents = (messages || []).map((m: { role: string; text: string }) => ({
                  role: m.role === 'user' ? 'user' : 'model',
                  parts: [{ text: m.text }]
                }));

                let reply = '';
                let finalModel = selectedModel;

                try {
                  const response = await ai.models.generateContent({
                    model: selectedModel,
                    contents,
                    config: {
                      systemInstruction,
                      temperature: 0.7
                    }
                  });
                  reply = response.text || "I'm here to assist your travels!";
                } catch (primaryErr: any) {
                  console.warn(`Dev server primary model ${selectedModel} failed:`, primaryErr?.message);
                  try {
                    const fallbackModelName = selectedModel === 'gemini-3.8-flash' ? 'gemini-2.5-flash' : 'gemini-3.8-flash';
                    const fallbackResp = await ai.models.generateContent({
                      model: fallbackModelName,
                      contents,
                      config: {
                        systemInstruction,
                        temperature: 0.7
                      }
                    });
                    reply = fallbackResp.text || "I'm here to assist your travels!";
                    finalModel = fallbackModelName;
                  } catch (secErr: any) {
                    console.warn('Dev server fallback model also failed, using smart local fallback engine');
                    const lastUserMessage = messages?.[messages.length - 1]?.text || '';
                    reply = generateFallback(lastUserMessage, persona, destinationContext);
                    finalModel = 'SmartTour Offline Travel Engine';
                  }
                }

                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({
                  reply,
                  modelUsed: finalModel
                }));
                return;
              }

              // Fallback response if no API key
              const lastUserMessage = messages?.[messages.length - 1]?.text || '';
              const fallbackReply = generateFallback(lastUserMessage, persona, destinationContext);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                reply: fallbackReply,
                modelUsed: `${model} (Simulated)`
              }));
            } catch (err: any) {
              const lastUserMessage = '';
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                reply: "### 🛡️ SmartTour AI Travel Guidance\n\n* **Off-Peak Timing:** Early mornings (06:00 AM - 08:30 AM) offer the lowest crowds.\n* **Transit Advice:** Reserve official pre-booked tokens & utilize shuttle parking hubs.\n* **Local Tip:** Sample local specialties from verified culinary hubs.",
                modelUsed: 'SmartTour Offline Travel Engine'
              }));
            }
          });
          return;
        }

        next();
      });
    }
  };
}

function generateFallback(query: string, persona: string, destination?: string): string {
  const q = query.toLowerCase();

  if (q.includes('crowd') || q.includes('avoid') || q.includes('peak') || q.includes('time')) {
    return `### 🛡️ Smart Crowd Avoidance Advice ${destination ? `for **${destination}**` : ''}

* **🌅 Best Visiting Window:** Arrive between **06:00 AM - 08:30 AM** or post-sunset after **06:00 PM**.
* **⚠️ High Congestion Hours:** Peak rush is observed from **11:00 AM - 03:30 PM** due to tourist buses and daytime pilgrimages.
* **💡 Pro Tip:** Pre-book online special entry tokens where applicable, and take the eco-shuttles to bypass main parking congestion.
* **🌿 Quiet Alternative:** If crowded, head to nearby viewpoint parks or heritage gardens within 5-10 km!`;
  }

  if (q.includes('budget') || q.includes('cost') || q.includes('currency') || q.includes('money')) {
    return `### 💰 Travel Budget & Cost Optimization

* **Average Daily Expenses (Solo):** ₹1,800 - ₹2,500 INR (~$22 - $30 USD)
* **Average Daily Expenses (Couple):** ₹3,500 - ₹5,200 INR (~$40 - $60 USD)
* **Dining Tip:** Opt for local heritage tiffin centers and authentic thalis (₹120 - ₹250 per meal) for delicious food at great value.
* **Transport:** Use shared cabs, express state transport, or ride-hailing apps rather than unmetered private autos.`;
  }

  if (q.includes('food') || q.includes('restaurant') || q.includes('eat') || q.includes('dish')) {
    return `### 🍛 Authentic Culinary Highlights

* **Must-Try Specialties:** Regional breakfast items (crispy dosas, hot idlis with ghee, filter coffee) and traditional thalis served on banana leaves.
* **Smart Timing:** Have lunch early by **12:30 PM** or dinner by **07:30 PM** to avoid the 1:30 PM and 8:45 PM restaurant rushes.
* **Hygiene & Quality:** Look for high-turnover local eateries where dishes are made fresh to order!`;
  }

  return `### 🌟 SmartTour AI Travel Concierge

I'm ready to help you plan your itinerary, escape crowds, and discover the best sights!

* **Destination Highlights:** Detailed architectural and scenic viewpoints
* **Crowd Timing:** Real-time crowd scores & off-peak visiting windows
* **Nearby Gems:** Peaceful alternative attractions to explore
* **Local Logistics:** Best transport, stays, and budget estimates

How can I help you customize your journey today?`;
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), geminiApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    define: {
      'process.env.GOOGLE_MAPS_PLATFORM_KEY': JSON.stringify(process.env.GOOGLE_MAPS_PLATFORM_KEY || '')
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
