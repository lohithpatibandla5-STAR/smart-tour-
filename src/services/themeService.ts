export interface ThemePalette {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  mode: 'dark' | 'light';
  colors: {
    primary: string;
    primaryHover: string;
    primaryGlow: string;
    secondary: string;
    accent: string;
    bgGradient: string;
    surfaceBg: string;
    cardBg: string;
    border: string;
    textPrimary: string;
    textSecondary: string;
    badgeBg: string;
    badgeText: string;
    sidebarBg: string;
    navbarBg: string;
  };
  previewColors: [string, string, string];
}

export const THEME_PALETTES: ThemePalette[] = [
  {
    id: 'royal-indigo',
    name: 'Royal Indigo & Cyan',
    tagline: 'Deep Indigo, Royal Cobalt & Crisp Cyan (Modern Travel-Tech)',
    icon: '✈️',
    mode: 'dark',
    colors: {
      primary: '#4f46e5', // indigo-600
      primaryHover: '#4338ca', // indigo-700
      primaryGlow: 'rgba(79, 70, 229, 0.35)',
      secondary: '#8b5cf6', // violet-500
      accent: '#06b6d4', // cyan-500
      bgGradient: 'linear-gradient(135deg, #090d1a 0%, #0f172a 45%, #131b36 100%)',
      surfaceBg: 'rgba(15, 23, 42, 0.78)',
      cardBg: 'rgba(23, 32, 60, 0.65)',
      border: 'rgba(99, 102, 241, 0.22)',
      textPrimary: '#f8fafc',
      textSecondary: '#94a3b8',
      badgeBg: 'rgba(99, 102, 241, 0.18)',
      badgeText: '#a5b4fc',
      sidebarBg: 'rgba(10, 15, 30, 0.88)',
      navbarBg: 'rgba(10, 15, 30, 0.82)'
    },
    previewColors: ['#090d1a', '#4f46e5', '#06b6d4']
  },
  {
    id: 'sapphire-ocean',
    name: 'Sapphire Ocean',
    tagline: 'Deep Cobalt Navy & Electric Cyan',
    icon: '🌊',
    mode: 'dark',
    colors: {
      primary: '#2563eb', // blue-600
      primaryHover: '#1d4ed8',
      primaryGlow: 'rgba(37, 99, 235, 0.35)',
      secondary: '#7c3aed', // violet-600
      accent: '#0ea5e9', // sky-500
      bgGradient: 'linear-gradient(135deg, #070e24 0%, #0f1e3d 50%, #08162e 100%)',
      surfaceBg: 'rgba(15, 23, 42, 0.8)',
      cardBg: 'rgba(17, 27, 58, 0.7)',
      border: 'rgba(56, 189, 248, 0.22)',
      textPrimary: '#f0f9ff',
      textSecondary: '#93c5fd',
      badgeBg: 'rgba(56, 189, 248, 0.2)',
      badgeText: '#7dd3fc',
      sidebarBg: 'rgba(7, 14, 36, 0.88)',
      navbarBg: 'rgba(7, 14, 36, 0.82)'
    },
    previewColors: ['#070e24', '#2563eb', '#0ea5e9']
  },
  {
    id: 'emerald-aurora',
    name: 'Emerald Aurora',
    tagline: 'Deep Slate & Bioluminescent Teal',
    icon: '🌿',
    mode: 'dark',
    colors: {
      primary: '#0d9488', // teal-600
      primaryHover: '#0f766e',
      primaryGlow: 'rgba(13, 148, 136, 0.35)',
      secondary: '#6366f1',
      accent: '#10b981', // emerald-500
      bgGradient: 'linear-gradient(135deg, #09121d 0%, #064e3b 45%, #0f172a 100%)',
      surfaceBg: 'rgba(15, 23, 42, 0.75)',
      cardBg: 'rgba(30, 41, 59, 0.7)',
      border: 'rgba(20, 184, 166, 0.2)',
      textPrimary: '#f8fafc',
      textSecondary: '#94a3b8',
      badgeBg: 'rgba(20, 184, 166, 0.2)',
      badgeText: '#2dd4bf',
      sidebarBg: 'rgba(15, 23, 42, 0.85)',
      navbarBg: 'rgba(15, 23, 42, 0.8)'
    },
    previewColors: ['#09121d', '#0d9488', '#10b981']
  },
  {
    id: 'sunset-amber',
    name: 'Sunset Amber',
    tagline: 'Warm Twilight & Golden Glow',
    icon: '🌅',
    mode: 'dark',
    colors: {
      primary: '#d97706', // amber-600
      primaryHover: '#b45309',
      primaryGlow: 'rgba(217, 119, 6, 0.35)',
      secondary: '#8b5cf6',
      accent: '#f43f5e', // rose-500
      bgGradient: 'linear-gradient(135deg, #180d19 0%, #451a03 50%, #1c1917 100%)',
      surfaceBg: 'rgba(28, 25, 23, 0.8)',
      cardBg: 'rgba(41, 23, 20, 0.75)',
      border: 'rgba(245, 158, 11, 0.22)',
      textPrimary: '#fffbeb',
      textSecondary: '#fed7aa',
      badgeBg: 'rgba(245, 158, 11, 0.2)',
      badgeText: '#fbbf24',
      sidebarBg: 'rgba(24, 13, 25, 0.88)',
      navbarBg: 'rgba(24, 13, 25, 0.82)'
    },
    previewColors: ['#180d19', '#d97706', '#f43f5e']
  },
  {
    id: 'cyber-violet',
    name: 'Cyber Violet',
    tagline: 'Nebula Purple & Vivid Violet',
    icon: '🔮',
    mode: 'dark',
    colors: {
      primary: '#7c3aed', // violet-600
      primaryHover: '#6d28d9',
      primaryGlow: 'rgba(124, 58, 237, 0.35)',
      secondary: '#c084fc',
      accent: '#06b6d4',
      bgGradient: 'linear-gradient(135deg, #0c071a 0%, #3b0764 50%, #170728 100%)',
      surfaceBg: 'rgba(24, 12, 38, 0.8)',
      cardBg: 'rgba(38, 18, 59, 0.75)',
      border: 'rgba(192, 132, 252, 0.25)',
      textPrimary: '#faf5ff',
      textSecondary: '#d8b4fe',
      badgeBg: 'rgba(192, 132, 252, 0.2)',
      badgeText: '#e9d5ff',
      sidebarBg: 'rgba(15, 6, 26, 0.9)',
      navbarBg: 'rgba(15, 6, 26, 0.84)'
    },
    previewColors: ['#0c071a', '#7c3aed', '#06b6d4']
  },
  {
    id: 'luminous-day',
    name: 'Luminous Alabaster',
    tagline: 'Clean Modern Daylight, Deep Indigo & Cyan',
    icon: '☀️',
    mode: 'light',
    colors: {
      primary: '#4338ca', // indigo-700
      primaryHover: '#3730a3',
      primaryGlow: 'rgba(67, 56, 202, 0.22)',
      secondary: '#6d28d9', // violet-700
      accent: '#0891b2', // cyan-600
      bgGradient: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 45%, #f1f5f9 100%)',
      surfaceBg: 'rgba(255, 255, 255, 0.92)',
      cardBg: 'rgba(255, 255, 255, 0.96)',
      border: 'rgba(99, 102, 241, 0.18)',
      textPrimary: '#0f172a',
      textSecondary: '#475569',
      badgeBg: 'rgba(79, 70, 229, 0.1)',
      badgeText: '#4338ca',
      sidebarBg: 'rgba(255, 255, 255, 0.96)',
      navbarBg: 'rgba(255, 255, 255, 0.94)'
    },
    previewColors: ['#f8fafc', '#4338ca', '#0891b2']
  }
];

export const DEFAULT_THEME_ID = 'royal-indigo';

export function getThemeById(id: string): ThemePalette {
  return THEME_PALETTES.find(t => t.id === id) || THEME_PALETTES[0];
}

export function applyThemeVariables(theme: ThemePalette) {
  if (typeof document === 'undefined') return;
  
  const root = document.documentElement;
  root.style.setProperty('--color-primary', theme.colors.primary);
  root.style.setProperty('--color-primary-hover', theme.colors.primaryHover);
  root.style.setProperty('--color-primary-glow', theme.colors.primaryGlow);
  root.style.setProperty('--color-secondary', theme.colors.secondary);
  root.style.setProperty('--color-accent', theme.colors.accent);
  root.style.setProperty('--theme-bg', theme.colors.bgGradient);
  root.style.setProperty('--theme-surface', theme.colors.surfaceBg);
  root.style.setProperty('--theme-card', theme.colors.cardBg);
  root.style.setProperty('--theme-border', theme.colors.border);
  root.style.setProperty('--theme-text-primary', theme.colors.textPrimary);
  root.style.setProperty('--theme-text-secondary', theme.colors.textSecondary);
  root.style.setProperty('--theme-badge-bg', theme.colors.badgeBg);
  root.style.setProperty('--theme-badge-text', theme.colors.badgeText);
  root.style.setProperty('--theme-sidebar-bg', theme.colors.sidebarBg);
  root.style.setProperty('--theme-navbar-bg', theme.colors.navbarBg);

  if (theme.mode === 'light') {
    root.classList.add('theme-light');
    root.classList.remove('theme-dark');
  } else {
    root.classList.add('theme-dark');
    root.classList.remove('theme-light');
  }
}
