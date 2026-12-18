import { Check, ChevronDown, ChevronRight, ChevronsDownUp, Lightbulb, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import type { TheoryQuestion } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';

const PAGE_TIPS = {
  '3-Mark': {
    target: '1 – 1.5 Pages',
    steps: [
      'Start with a 3–4 line crisp definition and underline the core keyword.',
      'Add a compact labeled diagram, syntax box, or formula (~⅓ page) wherever relevant.',
      'Write 4–5 spaced bullet points (avoid dense paragraphs) with short bold headings.',
      'End with 1 clear real-life example or 1-line summary box.',
    ],
    note: 'If the question asks for a short program/command, keep the code clean and minimal — surround it with Input/Output and a 3-line explanation instead of stretching the code.',
  },
  '6-Mark': {
    target: '2.5 – 3 Pages',
    steps: [
      'Page 1: Title heading → Introduction & Definition → Clean labeled Block Diagram or Flowchart (~½ page).',
      'Page 2: Detailed step-by-step Working / Sub-headings / Algorithm / Clean Code → Worked Example or Dry Run Table.',
      'Page 3 (½–1 page): Comparison Table or Advantages & Disadvantages (3–4 each) → Applications → 2-line Conclusion.',
    ],
    note: 'Leave one blank line between sections, draw boxes around final formulas/outputs, and explain every diagram arrow in bullets to naturally score full marks across 2.5–3 sheets.',
  },
} as const;

function getQuestionBlueprint(q: TheoryQuestion): string {
  const isSix = q.marks === 6;
  const target = isSix ? '2.5–3 pages' : '1–1.5 pages';
  const hasCode = /```(?!text\b)/.test(q.answer);
  const isDiff = /differentiate|difference|compare|versus|\bvs\.?\b/i.test(q.question);
  const hasDiagram = /!\[|┌|└|──►|-->/.test(q.answer);

  if (hasCode) {
    return isSix
      ? `Exam fill (${target}): Concept/Logic → Clean Code (keep minimal) → Sample Input & Output box → Dry Run / Trace table → Key points & Complexity.`
      : `Exam fill (${target}): Short concept → Minimal working Code → Sample Output box → 2–3 line explanation.`;
  }
  if (isDiff) {
    return isSix
      ? `Exam fill (${target}): Short intro of both → 6–8 row Comparison Table → One example/syntax of each → Diagram or "When to use" bullets → Conclusion.`
      : `Exam fill (${target}): 1-line intro → 4–5 row Comparison Table → One example each.`;
  }
  if (hasDiagram) {
    return isSix
      ? `Exam fill (${target}): Definition → Redraw diagram big & labeled (~½ page) → Explain each block in numbered steps → Worked example → Advantages/Uses.`
      : `Exam fill (${target}): Definition → Neat small diagram → 3–4 labeled bullet points → 1 example.`;
  }
  return isSix
    ? `Exam fill (${target}): Intro & Definition → Rough Block Diagram/Flowchart → Numbered sub-headings → Example/Table → Advantages & Conclusion.`
    : `Exam fill (${target}): Definition (3–4 lines) → 4–5 spaced bullet points → Small example or formula.`;
}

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
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    focusQuestionId ? { [focusQuestionId]: true } : {}
  );
  const tipGuide = PAGE_TIPS[marksLabel];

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
        q.topic.toLowerCase().includes(s)
      );
    });
  }, [questions, selectedTopic, onlyUnrevised, revisedIds, search]);

  const allExpanded = filtered.length > 0 && filtered.every((q) => expanded[q.id]);
  const revisedCount = questions.filter((q) => revisedIds[q.id]).length;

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

  return (
    <div className="space-y-5">
      {/* Compact Header Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-stone-600 dark:text-zinc-400">
          <span className="font-medium text-stone-900 dark:text-zinc-100 tabular-nums">
            {filtered.length} {marksLabel} questions
          </span>
          <span>·</span>
          <span className="tabular-nums">
            {revisedCount}/{questions.length} revised
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTips((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
              showTips
                ? 'bg-orange-600 text-white border-orange-600'
                : 'bg-white dark:bg-zinc-900 text-stone-600 dark:text-zinc-300 border-stone-200 dark:border-zinc-800 hover:bg-stone-50 dark:hover:bg-zinc-800'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            Page Tips ({marksLabel === '3-Mark' ? '1–1.5p' : '2.5–3p'})
          </button>
          <button
            type="button"
            onClick={() => setOnlyUnrevised((v) => !v)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
              onlyUnrevised
                ? 'bg-stone-900 text-white border-stone-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100'
                : 'bg-white dark:bg-zinc-900 text-stone-600 dark:text-zinc-300 border-stone-200 dark:border-zinc-800 hover:bg-stone-50 dark:hover:bg-zinc-800'
            }`}
          >
            {onlyUnrevised ? 'Unrevised Only' : 'Filter Unrevised'}
          </button>
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-stone-600 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800"
          >
            <ChevronsDownUp className="w-3.5 h-3.5" />
            {allExpanded ? 'Collapse All' : 'Expand All'}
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
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-orange-500/30 bg-orange-50/70 dark:bg-orange-950/20 p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-700 dark:text-orange-400 font-mono">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{marksLabel} Exam Sheet Blueprint</span>
                </div>
                <span className="font-mono text-xs font-semibold text-stone-900 dark:text-zinc-100">
                  Target: {tipGuide.target}
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13.5px] leading-relaxed text-stone-700 dark:text-zinc-300 list-disc pl-5">
                {tipGuide.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              <p className="text-xs text-stone-600 dark:text-zinc-400 border-t border-orange-500/20 pt-2.5">
                <span className="font-semibold text-stone-800 dark:text-zinc-200">Tip:</span>{' '}
                {tipGuide.note}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search & Topic */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${marksLabel} questions & answers...`}
            className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-md pl-9 pr-3 py-2 text-sm text-stone-900 dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-orange-500"
          />
        </div>
        {topics.length > 2 && (
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="rounded-xl border border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 px-3 py-2 text-sm text-stone-700 dark:text-zinc-200 focus:outline-none focus:border-orange-500"
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'All Topics' : t}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Clean Accordion List */}
      <div className="divide-y divide-stone-200 dark:divide-white/10 rounded-2xl border border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl overflow-hidden">
        {filtered.map((q) => {
          const isOpen = !!expanded[q.id];
          const isRevised = !!revisedIds[q.id];

          return (
            <div key={q.id} id={q.id} className="transition-colors">
              <div className="flex items-start gap-3 px-4 py-4 sm:px-5">
                <button
                  type="button"
                  onClick={() => onToggleRevised(q.id)}
                  className={`mt-0.5 h-5 w-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    isRevised
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-stone-300 dark:border-zinc-700 hover:border-stone-500 dark:hover:border-zinc-500'
                  }`}
                  title={isRevised ? 'Marked as revised' : 'Mark as revised'}
                  aria-label={isRevised ? 'Marked as revised' : 'Mark as revised'}
                >
                  {isRevised && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setExpanded((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="flex-1 text-left group min-w-0"
                >
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-medium text-stone-400 dark:text-zinc-500 tabular-nums">
                      Q{String(q.number).padStart(2, '0')}
                    </span>
                    <span className="text-xs text-stone-400 dark:text-zinc-600">·</span>
                    <span className="text-xs text-stone-500 dark:text-zinc-400">
                      {q.topic}
                    </span>
                    <span className="ml-auto font-mono text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                      {q.marks}M
                    </span>
                  </div>
                  <div className="font-medium text-stone-900 dark:text-zinc-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                    <MarkdownContent content={q.question} />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setExpanded((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="mt-1 p-1 rounded-md text-stone-400 dark:text-zinc-500 hover:text-stone-700 dark:hover:text-zinc-300 shrink-0"
                  aria-label="Toggle answer"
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
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden border-t border-stone-100 dark:border-zinc-800/80 bg-[#FAF8F4] dark:bg-zinc-950/50"
                  >
                    <div className="px-4 py-4 sm:px-6 sm:pl-12 space-y-4">
                      <MarkdownContent content={q.answer} />
                      <div className="flex items-start gap-2 rounded-xl border border-orange-500/20 bg-orange-50/60 dark:bg-orange-950/20 px-3.5 py-2.5 text-xs leading-relaxed text-stone-600 dark:text-zinc-300">
                        <Lightbulb className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
                        <span>{getQuestionBlueprint(q)}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
