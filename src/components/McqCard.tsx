import { Check, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Fragment } from 'react';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../lib/motion';
import type { McqItem } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';
import { ZoomableImage } from './ZoomableImage';

interface McqCardProps {
  mcq: McqItem;
  picked?: number;
  revealAll: boolean;
  showImage?: boolean;
  showTopic?: boolean;
  highlighted?: boolean;
  onPick: (index: number) => void;
}

/** Render inline `code` spans cleanly without raw backticks inside option buttons & explanations */
function InlineFormattedText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.length >= 2 && part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={idx} className="inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}

export function McqCard({
  mcq,
  picked,
  revealAll,
  showImage = false,
  showTopic = false,
  highlighted = false,
  onPick,
}: McqCardProps) {
  const showAnswer = revealAll || picked !== undefined;
  const hasVerifiedAnswer =
    mcq.correctIndex !== undefined &&
    mcq.correctIndex >= 0 &&
    mcq.correctIndex < mcq.options.length;
  const correctOpt = hasVerifiedAnswer ? mcq.options[mcq.correctIndex!] : undefined;

  return (
    <div
      data-mcq-id={mcq.id}
      className={`p-4 sm:p-5 transition-colors ${
        highlighted ? 'bg-[var(--accent-soft)]/50' : ''
      }`}
    >
      <div className="flex flex-wrap items-center gap-2 mb-2.5">
        <span className="rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)] tabular-nums shrink-0">
          Q{String(mcq.number).padStart(2, '0')}
        </span>
        {showTopic && mcq.topic && (
          <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--fg-muted)]">
            {mcq.topic}
          </span>
        )}
      </div>

      {showImage && mcq.image && (
        <div className="mb-3.5">
          <ZoomableImage
            src={mcq.image}
            alt={mcq.imageCaption || 'Chart'}
            className="max-h-72 max-w-full rounded-xl border border-[var(--border)] bg-white p-2"
          />
        </div>
      )}

      <div className="mb-3.5 font-medium text-[var(--fg)]">
        <MarkdownContent content={mcq.question} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {mcq.options.map((opt, idx) => {
          const isCorrect = hasVerifiedAnswer && idx === mcq.correctIndex;
          const isPicked = picked === idx;
          const isWrongPick = showAnswer && hasVerifiedAnswer && isPicked && !isCorrect;
          const isRightPick = showAnswer && hasVerifiedAnswer && isPicked && isCorrect;

          let cardStyle =
            'border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)] text-[var(--fg-secondary)]';
          let keycapStyle =
            'bg-[var(--bg-elevated)] border-[var(--border)] text-[var(--fg-muted)]';

          if (showAnswer) {
            if (isCorrect) {
              cardStyle =
                'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--fg)] font-medium';
              keycapStyle = 'bg-[var(--success)] border-[var(--success)] text-white';
            } else if (hasVerifiedAnswer && isPicked) {
              cardStyle =
                'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--fg)]';
              keycapStyle = 'bg-[var(--danger)] border-[var(--danger)] text-white';
            } else if (!hasVerifiedAnswer && isPicked) {
              cardStyle =
                'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--fg)]';
            } else {
              cardStyle =
                'border-[var(--border)] bg-transparent text-[var(--fg-subtle)] opacity-70';
            }
          }

          return (
            <motion.button
              key={opt.label}
              type="button"
              whileTap={revealAll ? undefined : { scale: 0.985 }}
              animate={
                isWrongPick
                  ? { x: [0, -5, 5, -3, 3, 0] }
                  : isRightPick
                    ? { scale: [1, 1.018, 1] }
                    : undefined
              }
              transition={isWrongPick ? { duration: 0.3 } : SPRING_SNAPPY}
              onClick={() => !revealAll && onPick(idx)}
              className={`min-h-[46px] flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs sm:text-sm transition-colors ${cardStyle}`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`h-6 w-6 rounded-lg border font-mono text-[11px] font-semibold flex items-center justify-center shrink-0 transition-colors ${keycapStyle}`}
                >
                  {opt.label}
                </span>
                <span className="break-words min-w-0 leading-snug">
                  <InlineFormattedText text={opt.text} />
                </span>
              </span>
              {showAnswer && isCorrect && (
                <motion.span
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={SPRING_SNAPPY}
                  className="shrink-0"
                >
                  <Check className="w-4 h-4 text-[var(--success)]" />
                </motion.span>
              )}
              {isWrongPick && (
                <motion.span
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={SPRING_SNAPPY}
                  className="shrink-0"
                >
                  <X className="w-4 h-4 text-[var(--danger)]" />
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {showAnswer && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
            className="mt-3.5 space-y-2"
          >
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-inset)] px-3.5 py-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[var(--fg-secondary)]">
              {correctOpt ? (
                <>
                  <span className="font-semibold text-[var(--success)]">
                    Answer ({correctOpt.label}):
                  </span>{' '}
                  <InlineFormattedText text={mcq.explanation || correctOpt.text} />
                </>
              ) : (
                <span className="text-[var(--fg-muted)]">
                  {mcq.explanation || 'Answer key not provided for this synced question yet.'}
                </span>
              )}
            </div>

            {mcq.memoryTip && (
              <div className="flex items-start gap-2 rounded-xl border border-[var(--trick-border)] bg-[var(--trick-bg)] px-3.5 py-2 text-xs leading-relaxed text-[var(--fg)]">
                <Sparkles className="w-3.5 h-3.5 text-[var(--trick-accent)] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="font-semibold text-[var(--trick-accent)]">Recall Tip:</span>{' '}
                  <InlineFormattedText text={mcq.memoryTip} />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
