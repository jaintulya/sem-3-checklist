import type { ThemeId } from '../types/exam';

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
    metaColor: '#0B0B0E',
    swatchBg: '#0B0B0E',
    swatchCard: '#17171C',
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
    metaColor: '#0B1120',
    swatchBg: '#0B1120',
    swatchCard: '#132038',
    swatchAccent: '#38BDF8',
  },
];

const THEME_STORAGE_KEY = 'exam_theme';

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
