import React from 'react';
import { useApp, PageId } from '../context/AppContext';

export const Sidebar: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    user,
    savedDestinationIds,
    savedItineraries,
    setIsChatOpen
  } = useApp();

  const navItems: { id: PageId; label: string; icon: string; badge?: string | number }[] = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'explore', label: 'Explore Destinations', icon: '🗺️' },
    { id: 'ai-planner', label: 'AI Trip Planner', icon: '🤖', badge: 'AI' },
    { id: 'crowd-escape', label: 'Crowd Escape', icon: '🛡️', badge: 'Live' },
    { id: 'my-trips', label: 'My Trips', icon: '✈️', badge: savedItineraries.length > 0 ? savedItineraries.length : undefined },
    { id: 'saved', label: 'Saved Wishlist', icon: '📍', badge: savedDestinationIds.length > 0 ? savedDestinationIds.length : undefined },
    { id: 'dashboard', label: 'User Dashboard', icon: '📊' }
  ];

  return (
    <aside className="w-64 bg-slate-900/70 backdrop-blur-2xl border-r border-white/10 flex flex-col p-6 h-screen sticky top-0 hidden lg:flex select-none z-20 transition-all duration-300">
      {/* Brand Header */}
      <div
        onClick={() => navigateTo('home')}
        className="flex items-center gap-3 mb-6 cursor-pointer group"
      >
        <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-200">
          <svg className="w-5 h-5 text-white font-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <span className="text-lg font-black tracking-tight text-white flex items-center gap-1">
            SmartTour <span className="text-cyan-400">AI</span>
          </span>
          <p className="text-[9px] text-indigo-300/80 font-semibold tracking-wider uppercase">
            Intelligent Travel
          </p>
        </div>
      </div>

      {/* Primary Navigation Links */}
      <div className="space-y-1.5 flex-1">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">
          Navigation
        </p>
        {navItems.map(item => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-xs md:text-sm transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600/25 to-violet-600/20 border border-indigo-500/45 text-white shadow-md shadow-indigo-500/10 font-bold translate-x-1'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent hover:translate-x-0.5'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                    isActive
                      ? 'bg-indigo-500 text-white shadow-sm'
                      : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* AI Travel Concierge Trigger in Sidebar */}
        <div className="pt-3">
          <button
            onClick={() => setIsChatOpen(true)}
            className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-indigo-950/70 via-indigo-900/40 to-slate-900/60 border border-indigo-500/30 rounded-2xl hover:border-indigo-400/60 hover:shadow-lg hover:shadow-indigo-500/15 transition-all duration-200 cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 text-left">
              <span className="text-xl group-hover:scale-110 transition-transform duration-200">🤖</span>
              <div>
                <p className="text-xs font-black text-white group-hover:text-cyan-300 transition-colors">
                  AI Concierge
                </p>
                <p className="text-[9px] text-slate-400">Live Multi-Turn Guide</p>
              </div>
            </div>
            <span className="text-indigo-400 text-xs font-bold font-mono group-hover:text-cyan-300">⚡</span>
          </button>
        </div>
      </div>

      {/* Current Active Trip Widget & User Card */}
      <div className="mt-auto space-y-2.5 pt-3 border-t border-white/10">
        <div
          onClick={() => navigateTo('my-trips')}
          className="p-3 bg-indigo-950/40 border border-indigo-500/25 rounded-2xl cursor-pointer hover:border-indigo-500/50 hover:bg-indigo-950/60 transition-all duration-200 group shadow-md"
        >
          <div className="flex items-center justify-between mb-1">
            <p className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1">
              <span>🌟</span> Active Itinerary
            </p>
            <span className="text-[8px] bg-indigo-500/25 text-indigo-300 font-mono px-1.5 py-0.5 rounded-md">
              Ready
            </span>
          </div>
          <p className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
            {savedItineraries[0]?.title || 'Tokyo & Kyoto Explorer'}
          </p>
        </div>

        {/* User Profile Card */}
        {user ? (
          <div
            onClick={() => navigateTo('dashboard')}
            className="flex items-center gap-2.5 p-2 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 cursor-pointer"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover border border-indigo-400/40"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user.name}</p>
              <p className="text-[9px] text-cyan-300 font-medium uppercase tracking-wider truncate">
                {user.membership}
              </p>
            </div>
            <span className="text-slate-400 text-xs">⚙️</span>
          </div>
        ) : (
          <button
            onClick={() => navigateTo('login')}
            className="w-full btn-secondary !py-2 !text-xs"
          >
            Sign In / Register
          </button>
        )}
      </div>
    </aside>
  );
};
