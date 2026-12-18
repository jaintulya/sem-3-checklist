import { ChevronDown, ChevronRight, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { SamplePaper } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';
import { McqCard } from './McqCard';

export function SamplePaperSection({ papers }: { papers: SamplePaper[] }) {
  const [activeId, setActiveId] = useState(papers[0]?.id ?? '');
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});

  const paper = papers.find((p) => p.id === activeId) ?? papers[0];
  if (!paper) return null;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {papers.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveId(p.id)}
              className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium border transition-colors ${
                p.id === paper.id
                  ? 'bg-stone-900 text-white border-stone-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100'
                  : 'bg-white dark:bg-zinc-900 text-stone-600 dark:text-zinc-300 border-stone-200 dark:border-zinc-800 hover:bg-stone-50 dark:hover:bg-zinc-800'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllAnswers((v) => !v)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
              showAllAnswers
                ? 'bg-stone-900 text-white border-stone-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100'
                : 'bg-white dark:bg-zinc-900 text-stone-600 dark:text-zinc-300 border-stone-200 dark:border-zinc-800 hover:bg-stone-50 dark:hover:bg-zinc-800'
            }`}
          >
            {showAllAnswers ? 'Hide All Solutions' : 'Show All Solutions'}
          </button>
          {Object.keys(mcqPicks).length > 0 && (
            <button
              type="button"
              onClick={() => setMcqPicks({})}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-stone-600 dark:text-zinc-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-100 dark:border-zinc-800">
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-tight text-stone-900 dark:text-zinc-100">
              {paper.title}
            </h3>
            {paper.subtitle && (
              <p className="text-xs sm:text-sm text-stone-500 dark:text-zinc-400 mt-0.5">
                {paper.subtitle}
              </p>
            )}
          </div>
          <span className="font-mono text-xs font-medium text-stone-500 dark:text-zinc-400">
            {paper.totalMarks} Marks
          </span>
        </div>

        {paper.instructions.length > 0 && (
          <ul className="mt-3 space-y-1 text-xs sm:text-[13px] text-stone-600 dark:text-zinc-400 list-disc pl-5">
            {paper.instructions.map((inst, idx) => (
              <li key={idx}>{inst}</li>
            ))}
          </ul>
        )}
      </div>

      {paper.sections.map((sec, sIdx) => (
        <div
          key={sIdx}
          className="rounded-2xl border border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl overflow-hidden"
        >
          <div className="px-4 py-3 sm:px-5 border-b border-stone-100 dark:border-zinc-800 bg-[#FAF8F4] dark:bg-zinc-950/40">
            <h4 className="text-sm font-semibold text-stone-900 dark:text-zinc-100">
              {sec.title}
            </h4>
          </div>

          {sec.mcqs && (
            <div className="divide-y divide-stone-100 dark:divide-zinc-800">
              {sec.mcqs.map((m) => (
                <McqCard
                  key={m.id}
                  mcq={m}
                  picked={mcqPicks[m.id]}
                  revealAll={showAllAnswers}
                  onPick={(idx) => setMcqPicks((prev) => ({ ...prev, [m.id]: idx }))}
                />
              ))}
            </div>
          )}

          {sec.questions && (
            <div className="divide-y divide-stone-100 dark:divide-zinc-800">
              {sec.questions.map((q) => {
                const isOpen = showAllAnswers || !!openAnswers[q.id];
                return (
                  <div key={q.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAnswers((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="w-full flex items-start justify-between gap-3 p-4 sm:p-5 text-left hover:bg-[#FAF8F4]/60 dark:hover:bg-zinc-950/30 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-semibold text-stone-700 dark:text-zinc-200">
                            {q.label}
                          </span>
                          {q.isOrOption && (
                            <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                              (OR Choice)
                            </span>
                          )}
                          <span className="ml-auto font-mono text-[11px] text-stone-500 dark:text-zinc-400">
                            {q.marks}M
                          </span>
                        </div>
                        <div className="text-sm font-medium text-stone-900 dark:text-zinc-100">
                          <MarkdownContent content={q.question} />
                        </div>
                      </div>
                      <span className="mt-1 text-stone-400 dark:text-zinc-500 shrink-0">
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-stone-100 dark:border-zinc-800 bg-[#FAF8F4] dark:bg-zinc-950/50 px-4 py-4 sm:px-6">
                            <MarkdownContent content={q.answer} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
