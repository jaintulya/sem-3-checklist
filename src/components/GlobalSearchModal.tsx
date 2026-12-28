import { Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SUBJECTS } from '../data';
import type { SubjectData, SubjectId } from '../types/exam';

export type SearchTargetTab = 'mcqs' | '3m' | '6m' | 'papers';

interface SearchResult {
  subjectId: SubjectId;
  subjectShort: string;
  tab: SearchTargetTab;
  questionId: string;
  label: string;
  question: string;
  searchBlob: string;
}

interface GlobalSearchModalProps {
  dataMap: Record<SubjectId, SubjectData>;
  onClose: () => void;
  onSelect: (subjectId: SubjectId, tab: SearchTargetTab, questionId: string) => void;
}

export function GlobalSearchModal({ dataMap, onClose, onSelect }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoredFocusRef = useRef(false);

  const allItems = useMemo<SearchResult[]>(() => {
    const list: SearchResult[] = [];
    for (const s of SUBJECTS) {
      const d = dataMap[s.id];
      d.threeMarks.forEach((q) => {
        list.push({
          subjectId: s.id,
          subjectShort: s.shortName,
          tab: '3m',
          questionId: q.id,
          label: `3M · Q${q.number}`,
          question: q.question,
          searchBlob: `${q.question} ${q.topic} ${q.studyGuide?.concept ?? ''}`.toLowerCase(),
        });
      });
      d.sixMarks.forEach((q) => {
        list.push({
          subjectId: s.id,
          subjectShort: s.shortName,
          tab: '6m',
          questionId: q.id,
          label: `6M · Q${q.number}`,
          question: q.question,
          searchBlob: `${q.question} ${q.topic} ${q.studyGuide?.concept ?? ''}`.toLowerCase(),
        });
      });
      d.mcqs.forEach((m) => {
        list.push({
          subjectId: s.id,
          subjectShort: s.shortName,
          tab: 'mcqs',
          questionId: m.id,
          label: `MCQ · Q${m.number}`,
          question: m.question,
          searchBlob: `${m.question} ${m.topic ?? ''} ${m.explanation ?? ''}`.toLowerCase(),
        });
      });
      d.samplePapers.forEach((p) => {
        p.sections.forEach((sec) => {
          sec.questions?.forEach((q) => {
            list.push({
              subjectId: s.id,
              subjectShort: s.shortName,
              tab: 'papers',
              questionId: q.id,
              label: `${p.title.replace(/Sample Paper\s*/i, 'SP ')} · ${q.label}`,
              question: q.question,
              searchBlob: `${q.question} ${q.label} ${p.title}`.toLowerCase(),
            });
          });
        });
      });
    }
    return list;
  }, [dataMap]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return allItems
      .filter((item) => tokens.every((tok) => item.searchBlob.includes(tok)))
      .slice(0, 32);
  }, [query, allItems]);

  const clampedActiveIdx = results.length > 0 ? Math.min(activeIdx, results.length - 1) : 0;

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'ArrowDown' && results.length > 0) {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % results.length);
        return;
      }
      if (e.key === 'ArrowUp' && results.length > 0) {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + results.length) % results.length);
        return;
      }
      if (e.key === 'Enter' && results.length > 0) {
        const picked = results[clampedActiveIdx];
        if (picked) {
          e.preventDefault();
          restoredFocusRef.current = true;
          onSelect(picked.subjectId, picked.tab, picked.questionId);
          onClose();
        }
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'input, button, [href], [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute('disabled'));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (!restoredFocusRef.current) {
        previousFocus?.focus?.();
      }
    };
  }, [onClose, onSelect, results, clampedActiveIdx]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14 }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-xs p-3 sm:p-4 pt-12 sm:pt-20"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search exam questions"
        initial={{ opacity: 0, scale: 0.98, y: -6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: -6 }}
        transition={{ duration: 0.14 }}
        className="w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <Search className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search any question, topic, or concept across all 6 subjects..."
            className="flex-1 bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto divide-y divide-[var(--border)]">
          {query.trim().length < 2 ? (
            <p className="p-6 text-center text-xs sm:text-sm text-[var(--fg-muted)]">
              Type at least 2 characters to search across 3-Mark, 6-Mark, MCQs, and Sample Papers.
            </p>
          ) : results.length === 0 ? (
            <p className="p-6 text-center text-xs sm:text-sm text-[var(--fg-muted)]">
              No matching questions found for &ldquo;{query.trim()}&rdquo;.
            </p>
          ) : (
            results.map((r, idx) => (
              <button
                key={`${r.tab}-${r.questionId}`}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  restoredFocusRef.current = true;
                  onSelect(r.subjectId, r.tab, r.questionId);
                  onClose();
                }}
                className={`w-full text-left px-4 py-3 transition-colors ${
                  idx === clampedActiveIdx
                    ? 'bg-[var(--accent-soft)]'
                    : 'hover:bg-[var(--bg-inset)]'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                    {r.subjectShort}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--fg-muted)]">{r.label}</span>
                </div>
                <p className="text-sm text-[var(--fg)] line-clamp-2">{r.question}</p>
              </button>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
