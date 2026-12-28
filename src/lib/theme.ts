import type { ThemeId } from '../types/exam';

export type FontScaleId = 'compact' | 'default' | 'large';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  description: string;
  isDark: boolean;
  metaColor: string;
  swatchBg: string;
  swatchCard: string;
  swatchAccent: string;
}

export const THEMES: ThemeOption[] = [
  {
    id: 'paper',
    label: 'Paper',
    description: 'Warm daylight editorial',
    isDark: false,
    metaColor: '#FAF7F2',
    swatchBg: '#FAF7F2',
    swatchCard: '#FFFFFF',
    swatchAccent: '#C2410C',
  },
  {
    id: 'dark',
    label: 'Obsidian',
    description: 'Neutral low-glare dark',
    isDark: true,
    metaColor: '#0A0A0D',
    swatchBg: '#0A0A0D',
    swatchCard: '#15151B',
    swatchAccent: '#F97316',
  },
  {
    id: 'sepia',
    label: 'Sepia',
    description: 'Warm low-blue-light reading',
    isDark: false,
    metaColor: '#F3EBDC',
    swatchBg: '#F3EBDC',
    swatchCard: '#FAF4E8',
    swatchAccent: '#B45309',
  },
  {
    id: 'midnight',
    label: 'Midnight',
    description: 'Deep ink-slate studio',
    isDark: true,
    metaColor: '#09101E',
    swatchBg: '#09101E',
    swatchCard: '#111C33',
    swatchAccent: '#38BDF8',
  },
];

export const FONT_SCALES: { id: FontScaleId; label: string; sample: string }[] = [
  { id: 'compact', label: 'Compact', sample: 'A−' },
  { id: 'default', label: 'Standard', sample: 'A' },
  { id: 'large', label: 'Large', sample: 'A+' },
];

const THEME_STORAGE_KEY = 'exam_theme';
const FONT_SCALE_STORAGE_KEY = 'exam_font_scale';

export function getInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
    if (saved && THEMES.some((t) => t.id === saved)) return saved;
    const legacy = localStorage.getItem('exam_dark_mode');
    if (legacy === 'false') return 'paper';
    if (legacy === 'true') return 'dark';
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches) {
      return 'paper';
    }
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export function applyTheme(theme: ThemeId): void {
  const option = THEMES.find((t) => t.id === theme) ?? THEMES[1];
  const root = document.documentElement;
  root.setAttribute('data-theme', option.id);
  root.classList.toggle('dark', option.isDark);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', option.metaColor);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, option.id);
    localStorage.setItem('exam_dark_mode', String(option.isDark));
  } catch {
    // ignore storage errors
  }
}

export function getInitialFontScale(): FontScaleId {
  try {
    const saved = localStorage.getItem(FONT_SCALE_STORAGE_KEY) as FontScaleId | null;
    if (saved && FONT_SCALES.some((s) => s.id === saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return 'default';
}

export function applyFontScale(scale: FontScaleId): void {
  document.documentElement.setAttribute('data-font-scale', scale);
  try {
    localStorage.setItem(FONT_SCALE_STORAGE_KEY, scale);
  } catch {
    // ignore storage errors
  }
}
