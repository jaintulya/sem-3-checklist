import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { AptitudeSet } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';
import { McqCard } from './McqCard';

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

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {sets.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSetId(s.id)}
              className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium border transition-colors ${
                s.id === currentSet.id
                  ? 'bg-stone-900 text-white border-stone-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100'
                  : 'bg-white dark:bg-zinc-900 text-stone-600 dark:text-zinc-300 border-stone-200 dark:border-zinc-800 hover:bg-stone-50 dark:hover:bg-zinc-800'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!studyMode && answered > 0 && (
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 tabular-nums mr-1">
              Score {correct}/{answered}
            </span>
          )}
          <div className="inline-flex rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-0.5">
            <button
              type="button"
              onClick={() => setStudyMode(false)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                !studyMode
                  ? 'bg-stone-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-stone-600 dark:text-zinc-400'
              }`}
            >
              Quiz Mode
            </button>
            <button
              type="button"
              onClick={() => setStudyMode(true)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                studyMode
                  ? 'bg-stone-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-stone-600 dark:text-zinc-400'
              }`}
            >
              Show Solutions
            </button>
          </div>
          {!studyMode && answered > 0 && (
            <button
              type="button"
              onClick={() => setPicks({})}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-stone-600 dark:text-zinc-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl px-4 py-3.5 sm:px-5">
        <h3 className="text-sm sm:text-base font-semibold text-stone-900 dark:text-zinc-100">
          {currentSet.title}
        </h3>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-zinc-400 mt-0.5">
          {currentSet.subtitle} · 60 Questions
        </p>
      </div>

      {currentSet.sections.map((sec) => (
        <div
          key={sec.id}
          className="rounded-2xl border border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl overflow-hidden"
        >
          <div className="px-4 py-3 sm:px-5 border-b border-stone-100 dark:border-zinc-800 bg-[#FAF8F4] dark:bg-zinc-950/40">
            <h4 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              {sec.title}
            </h4>
          </div>

          {(sec.image || sec.tableMarkdown) && (
            <div className="p-4 sm:p-5 border-b border-stone-100 dark:border-zinc-800 space-y-3">
              {sec.image && (
                <div className="rounded-lg border border-stone-200 dark:border-zinc-700 bg-white p-2 inline-block max-w-full">
                  <img
                    src={sec.image}
                    alt={sec.imageCaption || sec.title}
                    className="max-h-80 w-auto object-contain"
                  />
                </div>
              )}
              {sec.tableMarkdown && (
                <div className="max-w-lg">
                  <MarkdownContent content={sec.tableMarkdown} />
                </div>
              )}
            </div>
          )}

          <div className="divide-y divide-stone-100 dark:divide-zinc-800">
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
