import {
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  Columns2,
  Lightbulb,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../lib/motion';
import type { TheoryQuestion } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';
import { AnswerWithStudyGuide, type AnswerViewMode } from './StudyGuidePanel';

const PAGE_TIPS = {
  '3-Mark': {
    target: '1 – 1.5 Pages',
    steps: [
      'Open with a crisp 2–3 line definition and underline the primary keyword.',
      'Include a small labeled diagram, formula, syntax box, or 4–5 row comparison table where relevant.',
      'Write 4–5 spaced bullet points with bold lead-ins instead of dense walls of text.',
      'Close with 1 clear concrete example or output box.',
    ],
    note: 'Keep code snippets minimal and accurate—pair them with brief Input/Output rather than padding extra lines.',
  },
  '6-Mark': {
    target: '2.5 – 3 Pages',
    steps: [
      'Page 1: Heading → Clear Definition → Neat labeled Block Diagram / Flowchart / ER Diagram.',
      'Page 2: Step-by-step Working / Algorithm / Clean Code → Worked Example or Dry-Run Table.',
      'Page 3: Comparison Table or Advantages & Disadvantages (3–4 each) → Applications → 2-line Conclusion.',
    ],
    note: 'Use numbered sub-headings, leave a blank line between sections, and box final formulas or results for easy marking.',
  },
} as const;

interface TheorySectionProps {
  questions: TheoryQuestion[];
  marksLabel: '3-Mark' | '6-Mark';
  revisedIds: Record<string, boolean>;
  onToggleRevised: (id: string) => void;
  focusQuestionId?: string | null;
}

export function TheorySection({
  questions,
  marksLabel,
  revisedIds,
  onToggleRevised,
  focusQuestionId,
}: TheorySectionProps) {
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [onlyUnrevised, setOnlyUnrevised] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [defaultViewMode, setDefaultViewMode] = useState<AnswerViewMode>('answer');
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    focusQuestionId ? { [focusQuestionId]: true } : {}
  );
  const tipGuide = PAGE_TIPS[marksLabel];

  useEffect(() => {
    if (!focusQuestionId) return;
    const el = document.getElementById(focusQuestionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [focusQuestionId]);

  const topics = useMemo(() => {
    const set = new Set<string>();
    questions.forEach((q) => set.add(q.topic));
    return ['All', ...Array.from(set)];
  }, [questions]);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return questions.filter((q) => {
      if (selectedTopic !== 'All' && q.topic !== selectedTopic) return false;
      if (onlyUnrevised && revisedIds[q.id]) return false;
      if (!s) return true;
      return (
        q.question.toLowerCase().includes(s) ||
        q.answer.toLowerCase().includes(s) ||
        q.topic.toLowerCase().includes(s) ||
        (q.studyGuide?.concept.toLowerCase().includes(s) ?? false) ||
        (q.studyGuide?.memoryTrick.toLowerCase().includes(s) ?? false)
      );
    });
  }, [questions, selectedTopic, onlyUnrevised, revisedIds, search]);

  const allExpanded = filtered.length > 0 && filtered.every((q) => expanded[q.id]);
  const revisedCount = questions.filter((q) => revisedIds[q.id]).length;
  const hasActiveFilter = search.trim().length > 0 || selectedTopic !== 'All' || onlyUnrevised;

  const toggleAll = () => {
    if (allExpanded) {
      setExpanded({});
    } else {
      const next: Record<string, boolean> = {};
      filtered.forEach((q) => {
        next[q.id] = true;
      });
      setExpanded(next);
    }
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedTopic('All');
    setOnlyUnrevised(false);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Compact Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[var(--fg-muted)]">
          <span className="font-semibold text-[var(--fg)] tabular-nums">
            {filtered.length} {marksLabel} questions
          </span>
          <span>·</span>
          <span className="tabular-nums">
            <span className="text-[var(--success)] font-semibold">{revisedCount}</span>/
            {questions.length} revised
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Global Default Answer View Switcher */}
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
              title="Show only pure exam answers by default"
            >
              <BookOpen className="w-3 h-3" />
              <span>Exam Only</span>
            </button>
            <button
              type="button"
              onClick={() => setDefaultViewMode('guide')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                defaultViewMode === 'guide'
                  ? 'bg-[var(--concept-accent)] text-[var(--concept-fg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
              title="Show Concept & Tricks by default"
            >
              <Brain className="w-3 h-3" />
              <span>Concepts</span>
            </button>
            <button
              type="button"
              onClick={() => setDefaultViewMode('both')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                defaultViewMode === 'both'
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
              title="Show Exam Answer with separate Concept panel below"
            >
              <Columns2 className="w-3 h-3" />
              <span>Both</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowTips((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium border transition-colors ${
              showTips
                ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-[var(--accent)]'
                : 'bg-[var(--bg-elevated)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Tips ({marksLabel === '3-Mark' ? '1–1.5p' : '2.5–3p'})</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyUnrevised((v) => !v)}
            className={`rounded-xl px-2.5 py-1.5 text-xs font-medium border transition-colors ${
              onlyUnrevised
                ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                : 'bg-[var(--bg-elevated)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
            }`}
          >
            {onlyUnrevised ? 'Unrevised Only' : 'Unrevised'}
          </button>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] transition-colors"
          >
            <ChevronsDownUp className="w-3.5 h-3.5" />
            <span>{allExpanded ? 'Collapse' : 'Expand All'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Exam Sheet Writing Tips */}
      <AnimatePresence initial={false}>
        {showTips && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 sm:p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] font-mono">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{marksLabel} Exam Sheet Blueprint</span>
                </div>
                <span className="font-mono text-xs font-semibold text-[var(--fg)]">
                  Target: {tipGuide.target}
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13.5px] leading-relaxed text-[var(--fg-secondary)] list-disc pl-5">
                {tipGuide.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              <p className="text-xs text-[var(--fg-muted)] border-t border-[var(--accent-border)] pt-2">
                <span className="font-semibold text-[var(--fg)]">Tip:</span> {tipGuide.note}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search + Clean Topic Filter Chips */}
      <div className="space-y-2.5">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--fg-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${marksLabel} questions, answers, or concepts...`}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] pl-10 pr-9 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none focus:border-[var(--accent)]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[var(--fg-subtle)] hover:text-[var(--fg)]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {topics.length > 10 && (
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              aria-label="Filter by topic"
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--fg-secondary)] focus:outline-none focus:border-[var(--accent)] sm:max-w-[240px]"
            >
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Topics' : t}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Clean Pill Strip for <= 10 Topics */}
        {topics.length > 2 && topics.length <= 10 && (
          <div
            role="group"
            aria-label="Filter by topic"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            {topics.map((t) => {
              const active = selectedTopic === t;
              return (
                <motion.button
                  key={t}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedTopic(t)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]'
                  }`}
                >
                  {t === 'All' ? 'All Topics' : t}
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Elevated Accordion List with Active Rail & Spring Checkboxes */}
      {filtered.length === 0 ? (
        <div className="surface-card rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm text-[var(--fg-muted)]">
            No questions match the current filter.
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-inset)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)] surface-card rounded-2xl overflow-hidden">
          {filtered.map((q) => {
            const isOpen = !!expanded[q.id];
            const isRevised = !!revisedIds[q.id];
            const isFocused = focusQuestionId === q.id;

            return (
              <div
                key={q.id}
                id={q.id}
                className={`transition-colors ${
                  isOpen
                    ? 'border-l-[3px] border-l-[var(--accent)]'
                    : 'border-l-[3px] border-l-transparent'
                } ${isFocused ? 'bg-[var(--accent-soft)]/45' : ''}`}
              >
                <div className="flex items-start gap-3 px-4 py-4 sm:px-5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.85 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => onToggleRevised(q.id)}
                    className={`mt-0.5 h-5 w-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      isRevised
                        ? 'bg-[var(--success)] border-[var(--success)] text-white'
                        : 'border-[var(--border-strong)] hover:border-[var(--accent)]'
                    }`}
                    title={isRevised ? 'Marked as revised' : 'Mark as revised'}
                    aria-label={isRevised ? 'Marked as revised' : 'Mark as revised'}
                  >
                    <AnimatePresence initial={false}>
                      {isRevised && (
                        <motion.span
                          key="chk"
                          initial={{ scale: 0.4, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.4, opacity: 0 }}
                          transition={SPRING_SNAPPY}
                          className="flex items-center justify-center"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    aria-expanded={isOpen}
                    className="flex-1 text-left group min-w-0"
                  >
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1.5">
                      <span className="rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)] tabular-nums">
                        Q{String(q.number).padStart(2, '0')}
                      </span>
                      <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--fg-muted)] truncate max-w-[190px] sm:max-w-none">
                        {q.topic}
                      </span>
                      {isRevised && (
                        <span className="rounded-md bg-[var(--success-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--success)]">
                          Revised
                        </span>
                      )}
                      <span className="ml-auto font-mono text-[11px] font-semibold text-[var(--fg-muted)] shrink-0">
                        {q.marks}M
                      </span>
                    </div>
                    <div
                      className={`font-medium transition-colors ${
                        isRevised && !isOpen
                          ? 'text-[var(--fg-secondary)]'
                          : 'text-[var(--fg)]'
                      } group-hover:text-[var(--accent)]`}
                    >
                      <MarkdownContent content={q.question} />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className={`mt-1 h-7 w-7 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                      isOpen
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--fg-subtle)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]'
                    }`}
                    aria-label={isOpen ? 'Collapse answer' : 'Expand answer'}
                  >
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                      className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-inset)]"
                    >
                      <div className="px-4 py-4 sm:px-6 sm:pl-12">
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
  );
}
