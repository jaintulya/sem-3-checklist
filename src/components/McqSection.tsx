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
        (m.explanation?.toLowerCase().includes(q) ?? false) ||
        (m.memoryTip?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [mcqs, search, selectedTopic]);

  const answeredCount = useMemo(
    () =>
      mcqs.reduce(
        (acc, m) => (m.correctIndex !== undefined && picks[m.id] !== undefined ? acc + 1 : acc),
        0
      ),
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
  const accuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[var(--fg-muted)]">
          <span className="font-semibold text-[var(--fg)] tabular-nums">
            {filtered.length} questions
          </span>
          {!studyMode && answeredCount > 0 && (
            <>
              <span>·</span>
              <span className="font-semibold text-[var(--success)] tabular-nums">
                Score {correctCount}/{answeredCount} ({accuracyPct}%)
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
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

          {!studyMode && answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setPicks({})}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg-secondary)] hover:border-[var(--border-strong)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Live Quiz Accuracy Bar */}
      {!studyMode && answeredCount > 0 && (
        <div className="surface-card rounded-xl px-4 py-2.5 flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--success)] transition-all duration-300"
              style={{ width: `${accuracyPct}%` }}
            />
          </div>
          <span className="font-mono text-xs font-semibold text-[var(--fg)] tabular-nums shrink-0">
            {accuracyPct}% accuracy
          </span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--fg-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter MCQs, options, or tips..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] pl-10 pr-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none focus:border-[var(--accent)]"
          />
        </div>
        {topics.length > 2 && (
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            aria-label="Filter MCQs by topic"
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

      {filtered.length === 0 ? (
        <div className="surface-card rounded-2xl p-8 text-center text-sm text-[var(--fg-muted)]">
          No MCQs match your filter.
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)] surface-card rounded-2xl overflow-hidden">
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
      )}
    </div>
  );
}
