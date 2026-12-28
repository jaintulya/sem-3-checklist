import type { ThemeId } from '../types/exam';

export type FontScaleId = 'compact' | 'default' | 'large';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  description: string;
  isDark: boolean;
  metaColor: string;
  swatchGround: string;
  swatchInk: string;
  swatchAccent: string;
}

export const THEMES: ThemeOption[] = [
  {
    id: 'ink',
    label: 'Ink + Signal',
    description: 'Charcoal ground & signal orange',
    isDark: true,
    metaColor: '#111111',
    swatchGround: '#111111',
    swatchInk: '#F6F3EC',
    swatchAccent: '#FF5A1F',
  },
  {
    id: 'forest',
    label: 'Pine + Lime',
    description: 'Deep green studio & electric lime',
    isDark: true,
    metaColor: '#12332D',
    swatchGround: '#12332D',
    swatchInk: '#FFFFFF',
    swatchAccent: '#D4F27A',
  },
  {
    id: 'sand',
    label: 'Sand + Forest',
    description: 'Warm book paper & terracotta',
    isDark: false,
    metaColor: '#EFE7D8',
    swatchGround: '#EFE7D8',
    swatchInk: '#1F3A2B',
    swatchAccent: '#C4622D',
  },
  {
    id: 'cobalt',
    label: 'Chalk + Cobalt',
    description: 'Swiss daylight & electric cobalt',
    isDark: false,
    metaColor: '#F4F4F0',
    swatchGround: '#F4F4F0',
    swatchInk: '#111A3A',
    swatchAccent: '#2B4BFF',
  },
];

export const FONT_SCALES: { id: FontScaleId; label: string; sample: string }[] = [
  { id: 'compact', label: 'Compact', sample: 'A−' },
  { id: 'default', label: 'Standard', sample: 'A' },
  { id: 'large', label: 'Large', sample: 'A+' },
];

const THEME_STORAGE_KEY = 'exam_theme_v2';
const LEGACY_THEME_KEY = 'exam_theme';
const FONT_SCALE_STORAGE_KEY = 'exam_font_scale';

const LEGACY_MAP: Record<string, ThemeId> = {
  dark: 'ink',
  midnight: 'forest',
  sepia: 'sand',
  paper: 'cobalt',
};

export function getInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && THEMES.some((t) => t.id === saved)) return saved as ThemeId;
    const legacy = localStorage.getItem(LEGACY_THEME_KEY);
    if (legacy && LEGACY_MAP[legacy]) return LEGACY_MAP[legacy];
  } catch {
    // ignore storage errors
  }
  return 'ink';
}

export function applyTheme(theme: ThemeId): void {
  const option = THEMES.find((t) => t.id === theme) ?? THEMES[0];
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
