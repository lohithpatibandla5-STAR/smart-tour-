import React, { useState } from 'react';
import {
  Play,
  Square,
  RotateCw,
  AlertTriangle,
  Clock,
  Milestone,
  Compass,
  ChevronDown,
  ChevronUp,
  Crosshair,
  ShieldCheck,
  Car,
  Activity,
  Navigation
} from 'lucide-react';
import { Destination, LatLngCoord, RouteStep } from '../../types';

interface NavigationHudProps {
  isTracking: boolean;
  onStartTracking: () => void;
  onStopTracking: () => void;
  onRecalculateRoute: () => void;
  onRecenterMap: () => void;
  userLocation: LatLngCoord | null;
  accuracyMeters?: number;
  speedKmh?: number | null;
  selectedDestination: Destination | { name: string; lat: number; lng: number; address?: string; id?: string } | null;
  totalDistanceFormatted: string;
  totalDurationFormatted: string;
  steps: RouteStep[];
  routingSource: string;
  isOffRoute: boolean;
  status: 'idle' | 'locating' | 'routing' | 'tracking' | 'rerouting' | 'error' | 'reached';
  travelMode: 'DRIVE' | 'WALK' | 'BICYCLE';
  onChangeTravelMode: (mode: 'DRIVE' | 'WALK' | 'BICYCLE') => void;
}

export const NavigationHud: React.FC<NavigationHudProps> = ({
  isTracking,
  onStartTracking,
  onStopTracking,
  onRecalculateRoute,
  onRecenterMap,
  userLocation,
  accuracyMeters,
  speedKmh,
  selectedDestination,
  totalDistanceFormatted,
  totalDurationFormatted,
  steps,
  routingSource,
  isOffRoute,
  status,
  travelMode,
  onChangeTravelMode
}) => {
  const [showSteps, setShowSteps] = useState(false);

  return (
    <div className="flex flex-col gap-2.5 pointer-events-auto">
      {/* Top Floating Control Bar */}
      <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl p-3 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Status Indicator */}
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center">
              <span
                className={`w-3 h-3 rounded-full ${
                  isTracking
                    ? 'bg-emerald-500 animate-ping opacity-75'
                    : status === 'routing' || status === 'rerouting'
                    ? 'bg-amber-400 animate-pulse'
                    : 'bg-blue-500'
                }`}
              />
              <span
                className={`absolute w-2.5 h-2.5 rounded-full ${
                  isTracking
                    ? 'bg-emerald-400'
                    : status === 'routing' || status === 'rerouting'
                    ? 'bg-amber-400'
                    : 'bg-blue-400'
                }`}
              />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                {isTracking ? (
                  <span className="text-emerald-400">Live GPS Tracking Active</span>
                ) : status === 'routing' || status === 'rerouting' ? (
                  <span className="text-amber-400">Calculating Road Route...</span>
                ) : userLocation ? (
                  <span className="text-blue-400">GPS Signal Locked</span>
                ) : (
                  <span className="text-slate-400">Awaiting GPS Location</span>
                )}
              </div>
              <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                {accuracyMeters ? (
                  <span>±{Math.round(accuracyMeters)}m accuracy</span>
                ) : (
                  <span>High-Precision Geolocation</span>
                )}
                {speedKmh !== null && speedKmh !== undefined && speedKmh > 0 && (
                  <>
                    <span>•</span>
                    <span className="text-emerald-300 font-semibold">{speedKmh} km/h</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Travel Mode Selector */}
            <div className="flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700">
              <button
                type="button"
                onClick={() => onChangeTravelMode('DRIVE')}
                className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                  travelMode === 'DRIVE'
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Drive mode"
              >
                Drive
              </button>
              <button
                type="button"
                onClick={() => onChangeTravelMode('WALK')}
                className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                  travelMode === 'WALK'
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Walk mode"
              >
                Walk
              </button>
            </div>

            {/* Recenter button */}
            <button
              type="button"
              onClick={onRecenterMap}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700 transition-colors"
              title="Recenter view on current route"
            >
              <Crosshair className="w-4 h-4" />
            </button>

            {/* Start / Stop Tracking Button */}
            {isTracking ? (
              <button
                type="button"
                onClick={onStopTracking}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition-colors shadow-lg shadow-rose-600/20"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Stop Tracking</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onStartTracking}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-lg shadow-emerald-600/25 animate-pulse"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Tracking</span>
              </button>
            )}
          </div>
        </div>

        {/* Off-Route Alert Banner */}
        {isOffRoute && (
          <div className="mt-2.5 p-2 bg-amber-500/15 border border-amber-500/40 rounded-lg flex items-center justify-between text-xs text-amber-300">
            <div className="flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>You have deviated from the planned road route.</span>
            </div>
            <button
              type="button"
              onClick={onRecalculateRoute}
              className="flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-colors ml-2"
            >
              <RotateCw className="w-3 h-3" />
              <span>Recalculate</span>
            </button>
          </div>
        )}

        {/* Real-Time Metrics & Route Stats */}
        {selectedDestination && totalDistanceFormatted && (
          <div className="mt-3 pt-2.5 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="bg-slate-950/60 rounded-lg p-2 border border-slate-800/80">
              <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 flex items-center gap-1">
                <Milestone className="w-3 h-3 text-emerald-400" />
                <span>Road Distance</span>
              </div>
              <div className="text-base font-bold text-slate-100 mt-0.5">{totalDistanceFormatted}</div>
            </div>

            <div className="bg-slate-950/60 rounded-lg p-2 border border-slate-800/80">
              <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-blue-400" />
                <span>Travel Time</span>
              </div>
              <div className="text-base font-bold text-slate-100 mt-0.5">{totalDurationFormatted}</div>
            </div>

            <div className="bg-slate-950/60 rounded-lg p-2 border border-slate-800/80">
              <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 flex items-center gap-1">
                <Activity className="w-3 h-3 text-teal-400" />
                <span>Live Route Engine</span>
              </div>
              <div className="text-xs font-semibold text-emerald-400 mt-1 truncate">
                {routingSource === 'google-routes' ? 'Google Routes API' : 'Real Road Verified'}
              </div>
            </div>

            <div className="bg-slate-950/60 rounded-lg p-2 border border-slate-800/80 flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400">
                  Turn Instructions
                </div>
                <div className="text-xs font-medium text-slate-300 mt-1">{steps.length} Steps</div>
              </div>
              {steps.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowSteps(!showSteps)}
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Toggle step-by-step directions"
                >
                  {showSteps ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Step-by-Step Directions Drawer */}
      {showSteps && steps.length > 0 && (
        <div className="bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl p-3 shadow-2xl max-h-56 overflow-y-auto space-y-2 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-800 text-xs font-bold text-slate-200">
            <span className="flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5 text-emerald-400" />
              <span>Turn-by-Turn Road Route</span>
            </span>
            <span className="text-[11px] text-slate-400">{steps.length} maneuver checkpoints</span>
          </div>
          <div className="space-y-1.5">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-950/50 border border-slate-800/60 text-xs"
              >
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-slate-200 font-medium leading-relaxed">{step.instruction}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {step.distance} • {step.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
