import { Check, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { Fragment } from 'react';
import type { McqItem } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';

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
      <div className="flex flex-wrap items-baseline gap-2 mb-2">
        <span className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums shrink-0">
          Q{String(mcq.number).padStart(2, '0')}
        </span>
        {showTopic && mcq.topic && (
          <span className="text-xs text-[var(--fg-muted)]">{mcq.topic}</span>
        )}
      </div>

      {showImage && mcq.image && (
        <div className="mb-3">
          <img
            src={mcq.image}
            alt={mcq.imageCaption || 'Chart'}
            className="max-h-72 max-w-full rounded-xl border border-[var(--border)] bg-white p-2"
          />
        </div>
      )}

      <div className="mb-3.5 font-medium text-[var(--fg)]">
        <MarkdownContent content={mcq.question} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {mcq.options.map((opt, idx) => {
          const isCorrect = hasVerifiedAnswer && idx === mcq.correctIndex;
          const isPicked = picked === idx;

          let style =
            'border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--border-strong)] text-[var(--fg-secondary)]';
          if (showAnswer) {
            if (isCorrect) {
              style =
                'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--fg)] font-medium';
            } else if (hasVerifiedAnswer && isPicked) {
              style =
                'border-[var(--danger-border)] bg-[var(--danger-soft)] text-[var(--fg)]';
            } else if (!hasVerifiedAnswer && isPicked) {
              style =
                'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--fg)]';
            } else {
              style =
                'border-[var(--border)] bg-transparent text-[var(--fg-subtle)] opacity-75';
            }
          }

          return (
            <motion.button
              key={opt.label}
              type="button"
              whileTap={revealAll ? undefined : { scale: 0.99 }}
              onClick={() => !revealAll && onPick(idx)}
              className={`min-h-[44px] flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${style}`}
            >
              <span className="flex items-baseline gap-2.5 min-w-0">
                <span className="font-mono text-xs font-semibold shrink-0 opacity-80">
                  {opt.label}.
                </span>
                <span className="break-words min-w-0">
                  <InlineFormattedText text={opt.text} />
                </span>
              </span>
              {showAnswer && isCorrect && (
                <Check className="w-4 h-4 text-[var(--success)] shrink-0" />
              )}
              {showAnswer && hasVerifiedAnswer && isPicked && !isCorrect && (
                <X className="w-4 h-4 text-[var(--danger)] shrink-0" />
              )}
            </motion.button>
          );
        })}
      </div>

      {showAnswer && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="mt-3 space-y-2"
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
    </div>
  );
}
