import { BookOpen, Brain, ChevronDown, ChevronRight, Columns2, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { SamplePaper } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';
import { McqCard } from './McqCard';
import { AnswerWithStudyGuide, type AnswerViewMode } from './StudyGuidePanel';

export function SamplePaperSection({
  papers,
  focusQuestionId,
}: {
  papers: SamplePaper[];
  focusQuestionId?: string | null;
}) {
  const initialPaperId = (() => {
    if (focusQuestionId) {
      for (const p of papers) {
        const hit = p.sections.some(
          (s) =>
            s.questions?.some((q) => q.id === focusQuestionId) ||
            s.mcqs?.some((m) => m.id === focusQuestionId)
        );
        if (hit) return p.id;
      }
    }
    return papers[0]?.id ?? '';
  })();

  const [activeId, setActiveId] = useState(initialPaperId);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [defaultViewMode, setDefaultViewMode] = useState<AnswerViewMode>('answer');
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>(() =>
    focusQuestionId ? { [focusQuestionId]: true } : {}
  );
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!focusQuestionId) return;
    const el =
      document.getElementById(focusQuestionId) ??
      document.querySelector(`[data-mcq-id="${CSS.escape(focusQuestionId)}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [focusQuestionId]);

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
              className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium border transition-colors ${
                p.id === paper.id
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                  : 'bg-[var(--bg-elevated)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Default answer view"
            className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setDefaultViewMode('answer')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                defaultViewMode === 'answer'
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              <BookOpen className="w-3 h-3" />
              <span>Exam</span>
            </button>
            <button
              type="button"
              onClick={() => setDefaultViewMode('guide')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                defaultViewMode === 'guide'
                  ? 'bg-[var(--concept-accent)] text-[var(--concept-fg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Brain className="w-3 h-3" />
              <span>Concept</span>
            </button>
            <button
              type="button"
              onClick={() => setDefaultViewMode('both')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                defaultViewMode === 'both'
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Columns2 className="w-3 h-3" />
              <span>Both</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAllAnswers((v) => !v)}
            className={`rounded-xl px-3 py-1.5 text-xs font-medium border transition-colors ${
              showAllAnswers
                ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                : 'bg-[var(--bg-elevated)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
            }`}
          >
            {showAllAnswers ? 'Hide All Solutions' : 'Show All Solutions'}
          </button>

          {Object.keys(mcqPicks).length > 0 && (
            <button
              type="button"
              onClick={() => setMcqPicks({})}
              className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="surface-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[var(--border)]">
          <div>
            <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[var(--fg)]">
              {paper.title}
            </h3>
            {paper.subtitle && (
              <p className="text-xs sm:text-sm text-[var(--fg-muted)] mt-0.5">{paper.subtitle}</p>
            )}
          </div>
          <span className="rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
            {paper.totalMarks} Marks
          </span>
        </div>

        {paper.instructions.length > 0 && (
          <ul className="mt-3 space-y-1 text-xs sm:text-[13px] text-[var(--fg-muted)] list-disc pl-5">
            {paper.instructions.map((inst, idx) => (
              <li key={idx}>{inst}</li>
            ))}
          </ul>
        )}
      </div>

      {paper.sections.map((sec, sIdx) => (
        <div key={sIdx} className="surface-card rounded-2xl overflow-hidden">
          <div className="px-4 py-3 sm:px-5 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
            <h4 className="text-sm font-semibold text-[var(--fg)]">{sec.title}</h4>
          </div>

          {sec.mcqs && (
            <div className="divide-y divide-[var(--border)]">
              {sec.mcqs.map((m) => (
                <McqCard
                  key={m.id}
                  mcq={m}
                  picked={mcqPicks[m.id]}
                  revealAll={showAllAnswers}
                  highlighted={focusQuestionId === m.id}
                  onPick={(idx) => setMcqPicks((prev) => ({ ...prev, [m.id]: idx }))}
                />
              ))}
            </div>
          )}

          {sec.questions && (
            <div className="divide-y divide-[var(--border)]">
              {sec.questions.map((q) => {
                const isOpen = showAllAnswers || !!openAnswers[q.id];
                const isFocused = focusQuestionId === q.id;
                return (
                  <div
                    key={q.id}
                    id={q.id}
                    className={`transition-colors ${
                      isOpen
                        ? 'border-l-[3px] border-l-[var(--accent)]'
                        : 'border-l-[3px] border-l-transparent'
                    } ${isFocused ? 'bg-[var(--accent-soft)]/50' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAnswers((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-3 p-4 sm:p-5 text-left hover:bg-[var(--bg-inset)] transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                            {q.label}
                          </span>
                          {q.isOrOption && (
                            <span className="rounded-md bg-[var(--trick-bg)] border border-[var(--trick-border)] px-1.5 py-0.5 text-[10px] font-mono font-semibold text-[var(--trick-accent)]">
                              OR Choice
                            </span>
                          )}
                          <span className="ml-auto font-mono text-[11px] font-semibold text-[var(--fg-muted)]">
                            {q.marks}M
                          </span>
                        </div>
                        <div className="text-sm font-medium text-[var(--fg)]">
                          <MarkdownContent content={q.question} />
                        </div>
                      </div>
                      <span
                        className={`mt-1 h-7 w-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'text-[var(--fg-subtle)]'
                        }`}
                      >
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
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[var(--border)] bg-[var(--bg-inset)] px-4 py-4 sm:px-6">
                            <AnswerWithStudyGuide
                              answer={q.answer}
                              marks={q.marks}
                              studyGuide={q.studyGuide}
                              defaultMode={defaultViewMode}
                            />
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
