import { RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { EASE_EDITORIAL } from '../lib/motion';
import type { AptitudeSet } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';
import { McqCard } from './McqCard';
import { ZoomableImage } from './ZoomableImage';

export function AptitudeSection({ sets }: { sets: AptitudeSet[] }) {
  const [activeSetId, setActiveSetId] = useState(sets[2]?.id ?? sets[0]?.id ?? '');
  const [studyMode, setStudyMode] = useState(false);
  const [picks, setPicks] = useState<Record<string, number>>({});

  const currentSet = sets.find((s) => s.id === activeSetId) ?? sets[0];
  if (!currentSet) return null;

  const allQuestions = currentSet.sections.flatMap((sec) => sec.questions);
  const answered = allQuestions.filter(
    (q) => q.correctIndex !== undefined && picks[q.id] !== undefined
  ).length;
  const correct = allQuestions.filter(
    (q) => q.correctIndex !== undefined && picks[q.id] === q.correctIndex
  ).length;
  const accuracyPct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {sets.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSetId(s.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium border transition-colors ${
                s.id === currentSet.id
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                  : 'bg-[var(--bg-elevated)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!studyMode && answered > 0 && (
            <span className="text-xs font-semibold text-[var(--success)] tabular-nums mr-1">
              Score {correct}/{answered} ({accuracyPct}%)
            </span>
          )}
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5">
            <button
              type="button"
              onClick={() => setStudyMode(false)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                !studyMode
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              Quiz Mode
            </button>
            <button
              type="button"
              onClick={() => setStudyMode(true)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                studyMode
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              Show Solutions
            </button>
          </div>
          {!studyMode && answered > 0 && (
            <button
              type="button"
              onClick={() => setPicks({})}
              className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {!studyMode && answered > 0 && (
        <div className="surface-card rounded-xl px-4 py-2.5 flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
            <motion.div
              initial={false}
              animate={{ scaleX: Math.max(accuracyPct / 100, 0) }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full rounded-full bg-[var(--success)]"
            />
          </div>
          <span className="font-mono text-xs font-semibold text-[var(--fg)] tabular-nums shrink-0">
            {accuracyPct}% accuracy
          </span>
        </div>
      )}

      <div className="surface-card rounded-2xl px-4 py-3.5 sm:px-5">
        <h3 className="text-sm sm:text-base font-semibold text-[var(--fg)]">
          {currentSet.title}
        </h3>
        <p className="text-xs sm:text-sm text-[var(--fg-muted)] mt-0.5">
          {currentSet.subtitle} · {allQuestions.length} Questions
        </p>
      </div>

      {currentSet.sections.map((sec) => (
        <div key={sec.id} className="surface-card rounded-2xl overflow-hidden">
          <div className="px-4 py-3 sm:px-5 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
            <h4 className="text-sm font-semibold text-[var(--fg)]">{sec.title}</h4>
          </div>

          {(sec.image || sec.tableMarkdown) && (
            <div className="p-4 sm:p-5 border-b border-[var(--border)] space-y-3 bg-[var(--bg-inset)]">
              {sec.image && (
                <ZoomableImage
                  src={sec.image}
                  alt={sec.imageCaption || sec.title}
                  className="max-h-80 w-auto max-w-full object-contain rounded-xl border border-[var(--border)] bg-white p-2.5 shadow-xs"
                />
              )}
              {sec.tableMarkdown && (
                <div className="max-w-xl">
                  <MarkdownContent content={sec.tableMarkdown} />
                </div>
              )}
            </div>
          )}

          <div className="divide-y divide-[var(--border)]">
            {sec.questions.map((m) => (
              <McqCard
                key={m.id}
                mcq={m}
                picked={picks[m.id]}
                revealAll={studyMode}
                onPick={(idx) => setPicks((prev) => ({ ...prev, [m.id]: idx }))}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
