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
  Footprints,
  Activity,
  Navigation,
  Plane,
  Train,
  Bus,
  Bike
} from 'lucide-react';
import { Destination, LatLngCoord, RouteStep, TravelMode } from '../../types';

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
  travelMode: TravelMode;
  onChangeTravelMode: (mode: TravelMode) => void;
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

  const getModeLabel = (mode: TravelMode) => {
    switch (mode) {
      case 'FLIGHT': return 'Flight Corridor';
      case 'RAIL': return 'Rail Corridor';
      case 'BUS': return 'Bus Transit';
      case 'BICYCLE': return 'Cycling Path';
      case 'WALK': return 'Walking Path';
      case 'DRIVE':
      default: return 'Road Route';
    }
  };

  const getDistanceLabel = (mode: TravelMode) => {
    switch (mode) {
      case 'FLIGHT': return 'Air Distance';
      case 'RAIL': return 'Rail Distance';
      case 'BUS': return 'Transit Distance';
      case 'BICYCLE': return 'Cycling Distance';
      case 'WALK': return 'Walking Distance';
      case 'DRIVE':
      default: return 'Road Distance';
    }
  };

  const getDurationLabel = (mode: TravelMode) => {
    switch (mode) {
      case 'FLIGHT': return 'Flight Time';
      case 'RAIL': return 'Train Duration';
      case 'BUS': return 'Bus Duration';
      case 'BICYCLE': return 'Cycling Time';
      case 'WALK': return 'Walking Time';
      case 'DRIVE':
      default: return 'Driving Time';
    }
  };

  const getModeBadge = (mode: TravelMode) => {
    switch (mode) {
      case 'FLIGHT': return { text: 'By Flight', color: 'text-purple-300 bg-purple-500/20 border-purple-500/40' };
      case 'RAIL': return { text: 'By Train', color: 'text-amber-300 bg-amber-500/20 border-amber-500/40' };
      case 'BUS': return { text: 'By Bus', color: 'text-cyan-300 bg-cyan-500/20 border-cyan-500/40' };
      case 'BICYCLE': return { text: 'By Bike', color: 'text-lime-300 bg-lime-500/20 border-lime-500/40' };
      case 'WALK': return { text: 'On Foot', color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/40' };
      case 'DRIVE':
      default: return { text: 'By Car', color: 'text-blue-300 bg-blue-500/20 border-blue-500/40' };
    }
  };

  const modeBadge = getModeBadge(travelMode);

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
                  <span className="text-emerald-400">
                    Live {getModeLabel(travelMode)} Active
                  </span>
                ) : status === 'routing' || status === 'rerouting' ? (
                  <span className="text-amber-400">
                    Calculating {getModeLabel(travelMode)}...
                  </span>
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
            {/* Recenter button */}
            <button
              type="button"
              onClick={onRecenterMap}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700 transition-colors cursor-pointer"
              title="Recenter view on current route"
            >
              <Crosshair className="w-4 h-4" />
            </button>

            {/* Start / Stop Tracking Button */}
            {isTracking ? (
              <button
                type="button"
                onClick={onStopTracking}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition-colors shadow-lg shadow-rose-600/20 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Stop Tracking</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onStartTracking}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-lg shadow-emerald-600/25 animate-pulse cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Tracking</span>
              </button>
            )}
          </div>
        </div>

        {/* All Travel Modes Bar */}
        <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
            Travel Mode:
          </span>

          <button
            type="button"
            onClick={() => onChangeTravelMode('DRIVE')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              travelMode === 'DRIVE'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/60'
            }`}
            title="Drive (Car / Taxi)"
          >
            <Car className="w-3.5 h-3.5" />
            <span>Drive</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTravelMode('FLIGHT')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              travelMode === 'FLIGHT'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/60'
            }`}
            title="Flight (Direct Airway Corridor)"
          >
            <Plane className="w-3.5 h-3.5" />
            <span>Flight</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTravelMode('RAIL')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              travelMode === 'RAIL'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/60'
            }`}
            title="Rail (Train / Metro)"
          >
            <Train className="w-3.5 h-3.5" />
            <span>Train</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTravelMode('BUS')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              travelMode === 'BUS'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/60'
            }`}
            title="Bus (Public Transit / Coach)"
          >
            <Bus className="w-3.5 h-3.5" />
            <span>Bus</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTravelMode('BICYCLE')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              travelMode === 'BICYCLE'
                ? 'bg-lime-600 text-white shadow-md shadow-lime-600/30'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/60'
            }`}
            title="Bicycle (Cycling)"
          >
            <Bike className="w-3.5 h-3.5" />
            <span>Bike</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTravelMode('WALK')}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all shrink-0 cursor-pointer ${
              travelMode === 'WALK'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-700/60'
            }`}
            title="Walk (Pedestrian paths)"
          >
            <Footprints className="w-3.5 h-3.5" />
            <span>Walk</span>
          </button>
        </div>

        {/* Off-Route Alert Banner */}
        {isOffRoute && (
          <div className="mt-2.5 p-2 bg-amber-500/15 border border-amber-500/40 rounded-lg flex items-center justify-between text-xs text-amber-300">
            <div className="flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>You have deviated from the planned {getModeLabel(travelMode)}.</span>
            </div>
            <button
              type="button"
              onClick={onRecalculateRoute}
              className="flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-colors ml-2 cursor-pointer"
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
                <span>{getDistanceLabel(travelMode)}</span>
              </div>
              <div className="text-base font-bold text-slate-100 mt-0.5">{totalDistanceFormatted}</div>
            </div>

            <div className="bg-slate-950/60 rounded-lg p-2 border border-slate-800/80">
              <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-blue-400" />
                <span>{getDurationLabel(travelMode)}</span>
              </div>
              <div className="text-base font-bold text-slate-100 mt-0.5 flex items-center gap-1.5">
                <span>{totalDurationFormatted}</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${modeBadge.color}`}>
                  {modeBadge.text}
                </span>
              </div>
            </div>

            <div className="bg-slate-950/60 rounded-lg p-2 border border-slate-800/80">
              <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 flex items-center gap-1">
                <Activity className="w-3 h-3 text-teal-400" />
                <span>Route Engine</span>
              </div>
              <div className="text-xs font-semibold text-emerald-400 mt-1 truncate">
                {routingSource === 'aviation-flight-corridor'
                  ? 'Aviation Flight Corridor'
                  : routingSource === 'railway-transit-corridor'
                  ? 'High-Speed Rail Transit'
                  : routingSource === 'bus-transit-network'
                  ? 'Regional Bus Network'
                  : routingSource === 'google-routes'
                  ? 'Google Routes API v2'
                  : travelMode === 'WALK'
                  ? 'Pedestrian Verified'
                  : 'Road Verified'}
              </div>
            </div>

            <div className="bg-slate-950/60 rounded-lg p-2 border border-slate-800/80 flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400">
                  {travelMode === 'FLIGHT'
                    ? 'Flight Waypoints'
                    : travelMode === 'RAIL'
                    ? 'Rail Milestones'
                    : travelMode === 'BUS'
                    ? 'Transit Stops'
                    : travelMode === 'WALK'
                    ? 'Walking Steps'
                    : 'Turn Steps'}
                </div>
                <div className="text-xs font-medium text-slate-300 mt-1">{steps.length} Steps</div>
              </div>
              {steps.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowSteps(!showSteps)}
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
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
              {travelMode === 'FLIGHT' ? (
                <Plane className="w-3.5 h-3.5 text-purple-400" />
              ) : travelMode === 'RAIL' ? (
                <Train className="w-3.5 h-3.5 text-amber-400" />
              ) : travelMode === 'BUS' ? (
                <Bus className="w-3.5 h-3.5 text-cyan-400" />
              ) : travelMode === 'WALK' ? (
                <Footprints className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Navigation className="w-3.5 h-3.5 text-blue-400" />
              )}
              <span>
                {travelMode === 'FLIGHT'
                  ? 'Flight Corridor & Waypoints'
                  : travelMode === 'RAIL'
                  ? 'Railway Transit Route'
                  : travelMode === 'BUS'
                  ? 'Bus Coach Transit Route'
                  : travelMode === 'WALK'
                  ? 'Pedestrian Walking Route'
                  : 'Turn-by-Turn Road Route'}
              </span>
            </span>
            <span className="text-[11px] text-slate-400">{steps.length} checkpoints</span>
          </div>
          <div className="space-y-1.5">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-2 rounded-lg bg-slate-950/50 border border-slate-800/60 text-xs"
              >
                <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-200 border border-slate-700 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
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
