import { RotateCcw, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { McqItem } from '../types/exam';
import { McqCard } from './McqCard';

export function McqSection({
  mcqs,
  focusQuestionId,
}: {
  mcqs: McqItem[];
  focusQuestionId?: string | null;
}) {
  const [studyMode, setStudyMode] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [picks, setPicks] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!focusQuestionId) return;
    const el = document.querySelector(`[data-mcq-id="${CSS.escape(focusQuestionId)}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [focusQuestionId]);

  const topics = useMemo(() => {
    const set = new Set<string>();
    mcqs.forEach((m) => m.topic && set.add(m.topic));
    return ['All', ...Array.from(set)];
  }, [mcqs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mcqs.filter((m) => {
      if (selectedTopic !== 'All' && m.topic !== selectedTopic) return false;
      if (!q) return true;
      return (
        m.question.toLowerCase().includes(q) ||
        m.options.some((o) => o.text.toLowerCase().includes(q)) ||
        (m.explanation?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [mcqs, search, selectedTopic]);

  const answeredCount = useMemo(
    () => mcqs.reduce((acc, m) => (m.correctIndex !== undefined && picks[m.id] !== undefined ? acc + 1 : acc), 0),
    [mcqs, picks]
  );
  const correctCount = useMemo(
    () =>
      mcqs.reduce(
        (acc, m) => (m.correctIndex !== undefined && picks[m.id] === m.correctIndex ? acc + 1 : acc),
        0
      ),
    [mcqs, picks]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-stone-600 dark:text-zinc-400">
          <span className="font-medium text-stone-900 dark:text-zinc-100 tabular-nums">
            {filtered.length} questions
          </span>
          {!studyMode && answeredCount > 0 && (
            <>
              <span>·</span>
              <span className="font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
                Score {correctCount}/{answeredCount}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-0.5">
            <button
              type="button"
              onClick={() => setStudyMode(false)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                !studyMode
                  ? 'bg-stone-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100'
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
                  : 'text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100'
              }`}
            >
              Show Solutions
            </button>
          </div>

          {!studyMode && answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setPicks({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-stone-600 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter MCQs..."
            className="w-full rounded-xl border border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 pl-9 pr-3 py-2 text-sm text-stone-900 dark:text-zinc-100 placeholder:text-stone-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-orange-500"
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

      <div className="divide-y divide-stone-200 dark:divide-white/10 rounded-2xl border border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl">
        {filtered.map((m) => (
          <McqCard
            key={m.id}
            mcq={m}
            picked={picks[m.id]}
            revealAll={studyMode}
            showImage
            showTopic
            highlighted={focusQuestionId === m.id}
            onPick={(idx) => setPicks((prev) => ({ ...prev, [m.id]: idx }))}
          />
        ))}
      </div>
    </div>
  );
}
