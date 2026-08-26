import React, { useState } from 'react';
import { useApp, PageId } from '../context/AppContext';
import { SUPPORTED_CURRENCIES } from '../services/currencyService';
import { ThemeSelector } from './ThemeSelector';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    searchQuery,
    setSearchQuery,
    user,
    logout,
    preferredCurrency,
    setPreferredCurrency,
    setIsChatOpen,
    setIsVerificationModalOpen
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('explore');
    }
  };

  const navLinks: { id: PageId; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'explore', label: 'Explore', icon: '🗺️' },
    { id: 'ai-planner', label: 'AI Planner', icon: '🤖' },
    { id: 'crowd-escape', label: 'Crowd Escape', icon: '🛡️' },
    { id: 'my-trips', label: 'My Trips', icon: '✈️' },
    { id: 'saved', label: 'Saved', icon: '📍' },
    { id: 'dashboard', label: 'Dashboard', icon: '📊' }
  ];

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-2xl border-b border-white/10 px-4 md:px-8 py-3.5 flex items-center justify-between gap-4 transition-all duration-300 shadow-sm">
      {/* Mobile Brand & Hamburger */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="btn-icon"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
        <div
          onClick={() => navigateTo('home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-600 rounded-xl flex items-center justify-center font-black text-white text-xs shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            ST
          </div>
          <span className="font-extrabold text-white text-base tracking-tight">SmartTour</span>
        </div>
      </div>

      {/* Global Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-lg hidden sm:block">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search world destinations, temples, cities, nature..."
          className="w-full bg-slate-950/50 border border-white/12 rounded-full py-2.5 pl-10 pr-9 text-xs md:text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-400/80 backdrop-blur-md transition-all duration-200 shadow-inner"
        />
        <span className="absolute left-3.5 top-3 text-slate-400 text-sm pointer-events-none">
          🔍
        </span>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-2.5 text-slate-400 hover:text-white text-xs cursor-pointer p-1 transition-colors"
            title="Clear search"
          >
            ✕
          </button>
        )}
      </form>

      {/* Action Header Items */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Theme Palette Switcher */}
        <ThemeSelector />

        {/* Currency Switcher Dropdown */}
        <div className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3 py-1.5 text-xs transition-colors backdrop-blur-md">
          <span className="text-sm">💱</span>
          <select
            value={preferredCurrency}
            onChange={(e) => setPreferredCurrency(e.target.value)}
            className="bg-transparent text-cyan-300 font-bold text-xs focus:outline-none cursor-pointer pr-1"
            title="Choose default currency"
          >
            {Object.keys(SUPPORTED_CURRENCIES).map(code => (
              <option key={code} value={code} className="bg-slate-900 text-white">
                {code} ({SUPPORTED_CURRENCIES[code].symbol})
              </option>
            ))}
          </select>
        </div>

        {/* Ask AI Concierge Header Button */}
        <button
          onClick={() => setIsChatOpen(true)}
          className="flex items-center gap-1.5 bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/35 text-indigo-300 font-bold px-3.5 py-1.5 rounded-full text-xs transition-all duration-200 shadow-sm cursor-pointer hover:shadow-indigo-500/20 transform hover:-translate-y-0.5 active:scale-95"
          title="Open AI Travel Concierge"
        >
          <span>🤖</span>
          <span className="hidden md:inline">AI Concierge</span>
        </button>

        {/* Quick Launch Trip Planner Button */}
        <button
          onClick={() => navigateTo('ai-planner')}
          className="btn-primary !py-1.5 !px-3.5 !text-xs hidden xl:inline-flex"
        >
          <span>✨ Plan Trip</span>
        </button>

        {/* User Pill / Login state */}
        {user ? (
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full pl-3 pr-1.5 py-1 backdrop-blur-md">
            <div className="text-right hidden sm:block max-w-[120px]">
              <div className="flex items-center gap-1 justify-end">
                <p className="text-xs font-bold text-white leading-tight truncate">{user.name}</p>
                {user.isVerified ? (
                  <span className="text-[10px] text-emerald-400 font-bold" title="Verified Account">✓</span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" title="Verification Pending" />
                )}
              </div>
              <p className="text-[9px] text-cyan-300 uppercase tracking-wider font-semibold truncate">
                {user.membership.split(' ')[0]}
              </p>
            </div>

            {/* Unverified verification trigger button if unverified */}
            {!user.isVerified && (
              <button
                onClick={() => setIsVerificationModalOpen(true)}
                className="hidden md:flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-bold hover:bg-amber-500/30 transition-colors cursor-pointer"
                title="Verify Account"
              >
                <span>⚠️</span> Verify
              </button>
            )}

            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                onClick={() => navigateTo('dashboard')}
                className="w-7 h-7 rounded-full object-cover border border-indigo-400/50 hover:border-indigo-400 transition-colors cursor-pointer"
                title="Open Dashboard"
              />
              {user.isVerified && (
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border border-slate-900 rounded-full flex items-center justify-center text-[7px] text-white" />
              )}
            </div>
            
            <button
              onClick={logout}
              className="p-1 text-slate-400 hover:text-rose-400 transition-colors text-xs cursor-pointer"
              title="Logout"
            >
              🚪
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateTo('login')}
              className="btn-secondary !py-1.5 !px-3.5 !text-xs"
            >
              Log In
            </button>
            <button
              onClick={() => navigateTo('signup')}
              className="btn-primary !py-1.5 !px-3.5 !text-xs"
            >
              Sign Up
            </button>
          </div>
        )}
      </div>

      {/* Mobile Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-2xl border-b border-white/15 p-4 shadow-2xl space-y-3 page-enter z-50">
          <form onSubmit={handleSearchSubmit} className="relative w-full mb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations..."
              className="w-full bg-slate-950/60 border border-white/20 rounded-xl py-2 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-indigo-400"
            />
            <span className="absolute left-3.5 top-2 text-slate-400 text-xs">🔍</span>
          </form>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => {
                  navigateTo(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2.5 p-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  currentPage === link.id
                    ? 'bg-indigo-600/25 border-indigo-500/50 text-indigo-300 shadow-sm'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
            <button
              onClick={() => {
                setIsChatOpen(true);
                setMobileMenuOpen(false);
              }}
              className="btn-primary flex-1 !py-2.5 !text-xs"
            >
              🤖 Open AI Concierge
            </button>
            {user ? (
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="btn-secondary !py-2.5 !px-4 text-rose-300 !text-xs"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => {
                  navigateTo('login');
                  setMobileMenuOpen(false);
                }}
                className="btn-secondary !py-2.5 !px-4 !text-xs"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
