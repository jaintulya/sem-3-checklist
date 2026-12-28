import { Check, Palette, Type } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { FONT_SCALES, THEMES, type FontScaleId } from '../lib/theme';
import type { ThemeId } from '../types/exam';

interface ThemeSwitcherProps {
  theme: ThemeId;
  onChange: (theme: ThemeId) => void;
  fontScale: FontScaleId;
  onFontScaleChange: (scale: FontScaleId) => void;
  variant?: 'popover' | 'inline';
}

export function ThemeSwitcher({
  theme,
  onChange,
  fontScale,
  onFontScaleChange,
  variant = 'popover',
}: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (variant === 'inline') {
    return (
      <div className="space-y-3.5">
        <div className="space-y-2" role="radiogroup" aria-label="Choose color theme">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--fg-muted)] px-1">
            Color Palette
          </div>
          <div className="grid grid-cols-2 gap-2">
            {THEMES.map((item) => {
              const active = item.id === theme;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChange(item.id)}
                  className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)]'
                      : 'border-[var(--border)] bg-[var(--bg-inset)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 rounded-full border border-black/15 shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: item.swatchGround }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.swatchAccent }}
                    />
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--fg-muted)] px-1">
            Answer Text Size
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {FONT_SCALES.map((sc) => {
              const active = sc.id === fontScale;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => onFontScaleChange(sc.id)}
                  className={`rounded-xl border py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)]'
                      : 'border-[var(--border)] bg-[var(--bg-inset)] text-[var(--fg-muted)]'
                  }`}
                >
                  {sc.sample} · {sc.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Change palette (current: ${current.label})`}
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-inset)] px-2.5 py-2 text-xs font-medium text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)] transition-colors"
      >
        <span
          aria-hidden="true"
          className="h-4 w-4 rounded-full border border-black/20 flex items-center justify-center shrink-0"
          style={{ backgroundColor: current.swatchGround }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: current.swatchAccent }}
          />
        </span>
        <span className="hidden sm:inline whitespace-nowrap">{current.label}</span>
        <Palette className="w-3.5 h-3.5 text-[var(--fg-muted)] sm:hidden" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Theme and text size options"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 mt-2.5 w-64 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2 shadow-2xl z-50 space-y-2.5"
          >
            <div>
              <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--fg-muted)]">
                Two-Color Palettes
              </div>
              <div className="space-y-0.5">
                {THEMES.map((item) => {
                  const active = item.id === theme;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={active}
                      onClick={() => onChange(item.id)}
                      className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--fg)]'
                          : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-7 w-7 rounded-xl border border-black/15 shrink-0 flex items-center justify-center shadow-xs"
                        style={{ backgroundColor: item.swatchGround }}
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: item.swatchAccent }}
                        />
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold leading-tight">{item.label}</div>
                        <div className="text-[11px] text-[var(--fg-muted)] truncate">
                          {item.description}
                        </div>
                      </div>
                      {active && <Check className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-2 px-1">
              <div className="flex items-center gap-1.5 px-1.5 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--fg-muted)]">
                <Type className="w-3 h-3" />
                <span>Answer Text Size</span>
              </div>
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-[var(--bg-inset)] p-1 border border-[var(--border)]">
                {FONT_SCALES.map((sc) => {
                  const active = sc.id === fontScale;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => onFontScaleChange(sc.id)}
                      className={`rounded-lg py-1 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[var(--accent)] text-[var(--accent-fg)] shadow-xs'
                          : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                      }`}
                      title={sc.label}
                    >
                      {sc.sample}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
