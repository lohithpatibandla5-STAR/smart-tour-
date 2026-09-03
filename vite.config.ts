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
        if (req.url === '/api/routes/calculate' && req.method === 'POST') {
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

              const apiKey = process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY;

              // 1. Google Routes API v2
              if (apiKey && apiKey.trim().length > 0) {
                try {
                  const googleRes = await fetch('https://routes.googleapis.com/directions/v2:computeRoutes', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      'X-Goog-Api-Key': apiKey.trim(),
                      'X-Goog-FieldMask': 'routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline,routes.description,routes.legs'
                    },
                    body: JSON.stringify({
                      origin: { location: { latLng: { latitude: origin.lat, longitude: origin.lng } } },
                      destination: { location: { latLng: { latitude: destination.lat, longitude: destination.lng } } },
                      travelMode: travelMode === 'WALK' ? 'WALK' : travelMode === 'BICYCLE' ? 'BICYCLE' : 'DRIVE',
                      routingPreference: 'TRAFFIC_AWARE',
                      computeAlternativeRoutes: false,
                      languageCode: 'en-US',
                      units: 'METRIC'
                    })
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
                            instruction: step.navigationInstruction?.instructions || 'Follow route',
                            distance: `${Math.round((step.distanceMeters || 0) / 100) / 10} km`,
                            duration: `${Math.round((parseInt(step.staticDuration?.replace('s', '') || '60', 10)) / 60)} min`
                          });
                        }
                      }

                      res.setHeader('Content-Type', 'application/json');
                      res.end(JSON.stringify({
                        success: true,
                        source: 'google-routes',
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
                } catch (e) {
                  console.warn('Google routes query error in dev:', e);
                }
              }

              // 2. OSRM Road Engine (Driving road geometry with turns)
              const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson&steps=true`;
              const osrmRes = await fetch(osrmUrl, { headers: { 'User-Agent': 'SmartTourAI/1.0' } });

              if (osrmRes.ok) {
                const osrmData = await osrmRes.json();
                const route = osrmData.routes?.[0];
                if (route && route.geometry?.coordinates) {
                  const coordinates = route.geometry.coordinates.map((pt: [number, number]) => ({
                    lat: pt[1],
                    lng: pt[0]
                  }));
                  const distanceMeters = Math.round(route.distance || 0);
                  const durationSecs = Math.round(route.duration || 0);

                  const steps: Array<{ instruction: string; distance: string; duration: string }> = [];
                  if (route.legs?.[0]?.steps) {
                    for (const s of route.legs[0].steps.slice(0, 15)) {
                      if (s.maneuver?.type && s.name) {
                        const modifier = s.maneuver.modifier ? ` ${s.maneuver.modifier}` : '';
                        steps.push({
                          instruction: `${s.maneuver.type}${modifier} onto ${s.name || 'roadway'}`,
                          distance: `${Math.round((s.distance || 0) / 100) / 10} km`,
                          duration: `${Math.max(1, Math.round((s.duration || 60) / 60))} min`
                        });
                      }
                    }
                  }

                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({
                    success: true,
                    source: 'osrm-road-engine',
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

              // 3. Curved road waypoint fallback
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

              const approxDistKm = Math.round(
                Math.sqrt(
                  Math.pow((destination.lat - origin.lat) * 111, 2) +
                  Math.pow((destination.lng - origin.lng) * 111 * Math.cos(origin.lat * (Math.PI / 180)), 2)
                ) * 1.3
              );
              const approxSecs = approxDistKm * 90;

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                success: true,
                source: 'road-interpolator',
                distanceMeters: approxDistKm * 1000,
                durationSeconds: approxSecs,
                distanceFormatted: `${approxDistKm} km`,
                durationFormatted: `${Math.max(1, Math.round(approxSecs / 60))} min`,
                coordinates: fallbackCoords,
                steps: [
                  { instruction: 'Follow connecting roadways towards destination', distance: `${approxDistKm} km`, duration: `${Math.max(1, Math.round(approxSecs / 60))} min` }
                ]
              }));
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Failed to calculate road route', details: err?.message }));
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
              const { messages, persona = 'concierge', model = 'gemini-3.5-flash', destinationContext } = parsed;

              const apiKey = process.env.GEMINI_API_KEY;
              const systemInstruction = (SYSTEM_INSTRUCTIONS[persona] || SYSTEM_INSTRUCTIONS.concierge) +
                (destinationContext ? `\nCurrent destination context: ${destinationContext}` : '');

              if (apiKey) {
                const ai = new GoogleGenAI({
                  apiKey,
                  httpOptions: {
                    headers: { 'User-Agent': 'aistudio-build' }
                  }
                });

                const selectedModel = ['gemini-3.1-pro-preview', 'gemini-3.5-flash', 'gemini-3.1-flash-lite'].includes(model)
                  ? model
                  : 'gemini-3.5-flash';

                const contents = (messages || []).map((m: { role: string; text: string }) => ({
                  role: m.role === 'user' ? 'user' : 'model',
                  parts: [{ text: m.text }]
                }));

                const response = await ai.models.generateContent({
                  model: selectedModel,
                  contents,
                  config: {
                    systemInstruction,
                    temperature: 0.7
                  }
                });

                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({
                  reply: response.text || "I'm here to assist your travels!",
                  modelUsed: selectedModel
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
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Server error', details: err?.message }));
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
