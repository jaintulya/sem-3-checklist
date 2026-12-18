import { Check, X } from 'lucide-react';
import { motion } from 'motion/react';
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
        highlighted ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''
      }`}
    >
      <div className="flex items-baseline gap-2.5 mb-2">
        <span className="font-mono text-xs font-medium text-stone-400 dark:text-zinc-500 tabular-nums shrink-0">
          {String(mcq.number).padStart(2, '0')}
        </span>
        {showTopic && mcq.topic && (
          <span className="text-xs text-stone-500 dark:text-zinc-400">{mcq.topic}</span>
        )}
      </div>

      {showImage && mcq.image && (
        <div className="mb-3">
          <img
            src={mcq.image}
            alt={mcq.imageCaption || 'Chart'}
            className="max-h-72 rounded-lg border border-stone-200 dark:border-zinc-700 bg-white p-1.5"
          />
        </div>
      )}

      <div className="mb-3.5 font-medium text-stone-900 dark:text-zinc-100">
        <MarkdownContent content={mcq.question} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {mcq.options.map((opt, idx) => {
          const isCorrect = hasVerifiedAnswer && idx === mcq.correctIndex;
          const isPicked = picked === idx;

          let style =
            'border-stone-200 dark:border-zinc-800 bg-[#FAF8F4] dark:bg-zinc-950/60 hover:border-stone-400 dark:hover:border-zinc-600 text-stone-800 dark:text-zinc-200';
          if (showAnswer) {
            if (isCorrect) {
              style =
                'border-emerald-600/60 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-medium';
            } else if (hasVerifiedAnswer && isPicked) {
              style =
                'border-rose-500/60 bg-rose-50/80 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
            } else if (!hasVerifiedAnswer && isPicked) {
              style =
                'border-stone-500 dark:border-zinc-500 bg-stone-100/70 dark:bg-zinc-800/70 text-stone-900 dark:text-zinc-100';
            } else {
              style =
                'border-stone-200/60 dark:border-zinc-800/60 bg-transparent text-stone-400 dark:text-zinc-500';
            }
          }

          return (
            <motion.button
              key={opt.label}
              type="button"
              whileTap={revealAll ? undefined : { scale: 0.985 }}
              onClick={() => !revealAll && onPick(idx)}
              className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${style}`}
            >
              <span className="flex items-baseline gap-2.5 min-w-0">
                <span className="font-mono text-xs font-semibold shrink-0 opacity-75">
                  {opt.label}
                </span>
                <span className="break-words">{opt.text}</span>
              </span>
              {showAnswer && isCorrect && (
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
              {showAnswer && hasVerifiedAnswer && isPicked && !isCorrect && (
                <X className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              )}
            </motion.button>
          );
        })}
      </div>

      {showAnswer && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="mt-3 rounded-lg border border-stone-200/90 dark:border-zinc-800 bg-[#FAF8F4] dark:bg-zinc-950/50 px-3.5 py-2.5 text-xs sm:text-[13.5px] leading-relaxed text-stone-700 dark:text-zinc-300"
        >
          {correctOpt ? (
            <>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                Answer ({correctOpt.label}):
              </span>{' '}
              {mcq.explanation || correctOpt.text}
            </>
          ) : (
            <span className="text-stone-500 dark:text-zinc-400">
              {mcq.explanation || 'Answer key not provided for this synced question yet.'}
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
}
