import { Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SUBJECTS } from '../data';
import type { SubjectData, SubjectId } from '../types/exam';

interface SearchResult {
  subjectId: SubjectId;
  subjectShort: string;
  tab: 'mcqs' | '3m' | '6m';
  questionId: string;
  label: string;
  question: string;
}

interface GlobalSearchModalProps {
  dataMap: Record<SubjectId, SubjectData>;
  onClose: () => void;
  onSelect: (subjectId: SubjectId, tab: 'mcqs' | '3m' | '6m', questionId: string) => void;
}

export function GlobalSearchModal({ dataMap, onClose, onSelect }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoredFocusRef = useRef(false);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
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
  }, [onClose]);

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
        });
      });
    }
    return list;
  }, [dataMap]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return allItems
      .filter((item) => item.question.toLowerCase().includes(q))
      .slice(0, 30);
  }, [query, allItems]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search exam questions"
        initial={{ opacity: 0, scale: 0.98, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: -8 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl rounded-2xl border border-stone-200 dark:border-white/15 bg-white dark:bg-[#111114] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-stone-200 dark:border-zinc-800 px-4 py-3">
          <Search className="w-4 h-4 text-stone-400 dark:text-zinc-500 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any question across all 6 subjects..."
            className="flex-1 bg-transparent text-sm text-stone-900 dark:text-zinc-100 placeholder:text-stone-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-stone-400 hover:text-stone-700 dark:hover:text-zinc-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          data-lenis-prevent
          className="max-h-96 overflow-y-auto divide-y divide-stone-100 dark:divide-white/10"
        >
          {query.trim().length < 2 ? (
            <p className="p-6 text-center text-xs sm:text-sm text-stone-500 dark:text-zinc-400">
              Type at least 2 characters to search across MCQs, 3-Mark, and 6-Mark questions.
            </p>
          ) : results.length === 0 ? (
            <p className="p-6 text-center text-xs sm:text-sm text-stone-500 dark:text-zinc-400">
              No matching questions found.
            </p>
          ) : (
            results.map((r) => (
              <button
                key={r.questionId}
                type="button"
                onClick={() => {
                  restoredFocusRef.current = true;
                  onSelect(r.subjectId, r.tab, r.questionId);
                  onClose();
                }}
                className="w-full text-left px-4 py-3 hover:bg-[#FAF8F4] dark:hover:bg-zinc-800/60 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[11px] font-semibold text-orange-600 dark:text-orange-400">
                    {r.subjectShort}
                  </span>
                  <span className="text-[11px] text-stone-400 dark:text-zinc-500">
                    {r.label}
                  </span>
                </div>
                <p className="text-sm text-stone-800 dark:text-zinc-200 line-clamp-2">
                  {r.question}
                </p>
              </button>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
