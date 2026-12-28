import { BookOpen, Brain, Columns2, HelpCircle, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { StudyGuide } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';

export type AnswerViewMode = 'answer' | 'guide' | 'both';

interface AnswerWithStudyGuideProps {
  answer: string;
  marks: number;
  studyGuide?: StudyGuide;
  defaultMode?: AnswerViewMode;
}

export function StudyGuideBox({ studyGuide }: { studyGuide: StudyGuide }) {
  return (
    <div className="space-y-3">
      {/* Concept Simplified */}
      <div className="rounded-xl border border-[var(--concept-border)] bg-[var(--concept-bg)] p-3.5 sm:p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--concept-accent)] mb-1.5">
          <Brain className="w-3.5 h-3.5 shrink-0" />
          <span>Concept Simplified</span>
        </div>
        <div className="text-[13.5px] sm:text-[14px] leading-relaxed text-[var(--fg-secondary)]">
          <MarkdownContent content={studyGuide.concept} />
        </div>
      </div>

      {/* Memory Trick */}
      <div className="rounded-xl border border-[var(--trick-border)] bg-[var(--trick-bg)] p-3.5 sm:p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--trick-accent)] mb-1.5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>Memory Trick / Quick Recall</span>
        </div>
        <div className="text-[13.5px] sm:text-[14px] leading-relaxed text-[var(--fg)] font-medium">
          <MarkdownContent content={studyGuide.memoryTrick} />
        </div>
      </div>

      {/* Related Exam Twists */}
      {studyGuide.relatedQuestions.length > 0 && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 sm:p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--fg-muted)] mb-2">
            <HelpCircle className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" />
            <span>Related Exam Questions &amp; Twists</span>
          </div>
          <ul className="space-y-2 text-[13px] sm:text-[13.5px] leading-relaxed text-[var(--fg-secondary)]">
            {studyGuide.relatedQuestions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-[11px] font-semibold text-[var(--accent)] mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <div className="min-w-0 flex-1">
                  <MarkdownContent content={item} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function AnswerWithStudyGuide({
  answer,
  marks,
  studyGuide,
  defaultMode = 'answer',
}: AnswerWithStudyGuideProps) {
  const [override, setOverride] = useState<{
    base: AnswerViewMode;
    mode: AnswerViewMode;
  } | null>(null);
  const localMode = override?.base === defaultMode ? override.mode : null;
  const mode: AnswerViewMode = studyGuide ? (localMode ?? defaultMode) : 'answer';
  const selectMode = (next: AnswerViewMode) => setOverride({ base: defaultMode, mode: next });

  const pageTarget = marks >= 6 ? '~2.5–3 pages' : '~1–1.5 pages';

  return (
    <div className="space-y-4">
      {/* Clean Segmented Bar: Pure Exam Answer vs Separate Concept & Memory Aid */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border)]">
        {studyGuide ? (
          <div
            role="tablist"
            aria-label="Answer view mode"
            className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'answer'}
              onClick={() => selectMode('answer')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                mode === 'answer'
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Exam Answer</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'guide'}
              onClick={() => selectMode('guide')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                mode === 'guide'
                  ? 'bg-[var(--concept-accent)] text-white'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Concept &amp; Tricks</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'both'}
              onClick={() => selectMode('both')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                mode === 'both'
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>Both</span>
            </button>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[var(--fg-muted)]">
            <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
            Exam Answer
          </span>
        )}

        <span className="font-mono text-[11px] text-[var(--fg-muted)]">
          {marks}M · Write {pageTarget}
        </span>
      </div>

      {/* Pure Exam-Paper Answer (never polluted with study chatter) */}
      {(mode === 'answer' || mode === 'both') && (
        <div>
          {mode === 'both' && (
            <div className="mb-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--accent)]">
              Pure Exam Answer (Write This in Paper)
            </div>
          )}
          <MarkdownContent content={answer} />
        </div>
      )}

      {/* Separate Concept, Memory Trick & Related Exam Questions */}
      {studyGuide && (mode === 'guide' || mode === 'both') && (
        <div className={mode === 'both' ? 'pt-3 border-t border-dashed border-[var(--border-strong)]' : ''}>
          {mode === 'both' && (
            <div className="mb-2.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--concept-accent)]">
              Separate Study Companion (Do Not Write — For Concept &amp; Recall)
            </div>
          )}
          <StudyGuideBox studyGuide={studyGuide} />
        </div>
      )}
    </div>
  );
}
