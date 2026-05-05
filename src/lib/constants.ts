import type { NavItem, Tweaks, Theme } from './types'

export const NAV_ITEMS: NavItem[] = [
  { id: 'home',     icon: '⬡', label: 'Home' },
  { id: 'about',    icon: '◈', label: 'About' },
  { id: 'skills',   icon: '◎', label: 'Skills' },
  { id: 'projects', icon: '▦', label: 'Projects' },
  { id: 'timeline', icon: '◫', label: 'Timeline' },
  { id: 'chat',     icon: '◌', label: 'AI Chat' },
  { id: 'ideas',    icon: '◇', label: 'Ideas' },
  { id: 'agents',   icon: '◈', label: 'Agents' },
  { id: 'memory',   icon: '▣', label: 'Memory' },
  { id: 'contact',  icon: '◉', label: 'Contact' },
]

export const DEFAULT_TWEAKS: Tweaks = {
  theme: 'amber',
  landing: 'boot',
  nav: 'sidebar',
}

export const THEMES: Record<Theme, { accent: string; accent2: string; accentDim: string; accentGlow: string }> = {
  green:  { accent: '#00ff88', accent2: '#00d4ff', accentDim: 'rgba(0,255,136,0.08)',   accentGlow: 'rgba(0,255,136,0.15)' },
  blue:   { accent: '#4f8ef7', accent2: '#a78bfa', accentDim: 'rgba(79,142,247,0.08)',  accentGlow: 'rgba(79,142,247,0.15)' },
  purple: { accent: '#c084fc', accent2: '#f472b6', accentDim: 'rgba(192,132,252,0.08)', accentGlow: 'rgba(192,132,252,0.15)' },
  amber:  { accent: '#fbbf24', accent2: '#fb923c', accentDim: 'rgba(251,191,36,0.08)',  accentGlow: 'rgba(251,191,36,0.15)' },
}
