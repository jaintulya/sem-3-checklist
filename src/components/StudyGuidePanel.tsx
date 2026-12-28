import { BookOpen, Brain, Check, Columns2, Copy, HelpCircle, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import { EASE_EDITORIAL, fadeUpItem, SPRING_SNAPPY, staggerContainer } from '../lib/motion';
import type { StudyGuide } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';

export type AnswerViewMode = 'answer' | 'guide' | 'both';

interface AnswerWithStudyGuideProps {
  answer: string;
  marks: number;
  studyGuide?: StudyGuide;
  defaultMode?: AnswerViewMode;
}

const VIEW_MODES: {
  id: AnswerViewMode;
  label: string;
  icon: typeof BookOpen;
  activeBg: string;
  activeText: string;
}[] = [
  {
    id: 'answer',
    label: 'Exam Answer',
    icon: BookOpen,
    activeBg: 'var(--accent)',
    activeText: 'var(--accent-fg)',
  },
  {
    id: 'guide',
    label: 'Concept & Tricks',
    icon: Brain,
    activeBg: 'var(--concept-accent)',
    activeText: 'var(--concept-fg)',
  },
  {
    id: 'both',
    label: 'Both',
    icon: Columns2,
    activeBg: 'var(--fg)',
    activeText: 'var(--bg)',
  },
];

export function StudyGuideBox({ studyGuide }: { studyGuide: StudyGuide }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-3"
    >
      {/* 1. Concept Simplified */}
      <motion.div
        variants={fadeUpItem}
        className="rounded-2xl border border-[var(--concept-border)] bg-[var(--concept-bg)] p-4 sm:p-4.5"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="h-6 w-6 rounded-lg bg-[var(--concept-accent)]/15 text-[var(--concept-accent)] flex items-center justify-center shrink-0">
            <Brain className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--concept-accent)]">
            Concept Simplified · Understand Why
          </span>
        </div>
        <div className="text-[13.5px] sm:text-[14px] leading-relaxed text-[var(--fg-secondary)]">
          <MarkdownContent content={studyGuide.concept} />
        </div>
      </motion.div>

      {/* 2. Memory Trick */}
      <motion.div
        variants={fadeUpItem}
        className="rounded-2xl border border-[var(--trick-border)] bg-[var(--trick-bg)] p-4 sm:p-4.5"
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="h-6 w-6 rounded-lg bg-[var(--trick-accent)]/15 text-[var(--trick-accent)] flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--trick-accent)]">
            Memory Trick · 5-Sec Recall
          </span>
        </div>
        <div className="text-[13.5px] sm:text-[14px] leading-relaxed text-[var(--fg)] font-medium">
          <MarkdownContent content={studyGuide.memoryTrick} />
        </div>
      </motion.div>

      {/* 3. Related Exam Twists */}
      {studyGuide.relatedQuestions.length > 0 && (
        <motion.div
          variants={fadeUpItem}
          className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-4.5"
        >
          <div className="flex items-center gap-2 mb-2.5">
            <span className="h-6 w-6 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
              <HelpCircle className="w-3.5 h-3.5" />
            </span>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
              Related Exam Questions &amp; Twists
            </span>
          </div>
          <ul className="divide-y divide-[var(--border)] text-[13px] sm:text-[13.5px] leading-relaxed text-[var(--fg-secondary)]">
            {studyGuide.relatedQuestions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 py-2 first:pt-0 last:pb-0">
                <span className="font-mono text-[11px] font-semibold text-[var(--accent)] mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <MarkdownContent content={item} />
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.div>
  );
}

export function AnswerWithStudyGuide({
  answer,
  marks,
  studyGuide,
  defaultMode = 'answer',
}: AnswerWithStudyGuideProps) {
  const pillId = useId();
  const [override, setOverride] = useState<{
    base: AnswerViewMode;
    mode: AnswerViewMode;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const localMode = override?.base === defaultMode ? override.mode : null;
  const mode: AnswerViewMode = studyGuide ? (localMode ?? defaultMode) : 'answer';
  const selectMode = (next: AnswerViewMode) => setOverride({ base: defaultMode, mode: next });

  const pageTarget = marks >= 6 ? '~2.5–3 pages' : '~1–1.5 pages';

  const handleCopyAnswer = async () => {
    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard denial
    }
  };

  return (
    <div className="space-y-4">
      {/* Spring Segmented Bar: Pure Exam Answer vs Separate Concept & Memory Aid */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {studyGuide ? (
          <div
            role="tablist"
            aria-label="Answer view mode"
            className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5 shadow-xs"
          >
            {VIEW_MODES.map((item) => {
              const Icon = item.icon;
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectMode(item.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? '' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                  style={active ? { color: item.activeText } : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId={`view-pill-${pillId}`}
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-lg shadow-xs"
                      style={{ backgroundColor: item.activeBg }}
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[var(--fg-muted)]">
            <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
            Exam Answer
          </span>
        )}

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
            {marks}M · {pageTarget}
          </span>
          {(mode === 'answer' || mode === 'both') && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={handleCopyAnswer}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              title="Copy pure exam answer"
            >
              {copied ? (
                <Check className="w-3 h-3 text-[var(--success)]" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Smooth Crossfade Content */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
          className="space-y-4"
        >
          {/* Pure Exam-Paper Answer Sheet */}
          {(mode === 'answer' || mode === 'both') && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-5">
              {mode === 'both' && (
                <div className="mb-3 pb-2 border-b border-[var(--border)] text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Pure Exam Answer (Write in Paper)
                </div>
              )}
              <MarkdownContent content={answer} />
            </div>
          )}

          {/* Separate Concept, Memory Trick & Related Exam Questions */}
          {studyGuide && (mode === 'guide' || mode === 'both') && (
            <div className={mode === 'both' ? 'space-y-2.5' : ''}>
              {mode === 'both' && (
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--concept-accent)] px-1">
                  Separate Study Companion (Concept &amp; Recall Only)
                </div>
              )}
              <StudyGuideBox studyGuide={studyGuide} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
