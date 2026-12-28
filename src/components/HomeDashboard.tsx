import {
  ArrowRight,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Search,
} from 'lucide-react';
import { SUBJECTS } from '../data';
import type { SubjectData, SubjectId } from '../types/exam';

interface HomeDashboardProps {
  subjectDataMap: Record<SubjectId, SubjectData>;
  revisedIds: Record<string, boolean>;
  overallRevised: number;
  overallTotal: number;
  nextExam: { subject: (typeof SUBJECTS)[number]; days: number } | null;
  getDaysLeft: (dateStr: string) => number;
  onOpenSubject: (id: SubjectId) => void;
  onOpenSearch: () => void;
}

function getCountdownLabel(days: number): string {
  if (days < 0) return 'Done';
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `In ${days} days`;
}

function getSubjectBreakdown(data: SubjectData): string[] {
  const parts: string[] = [];
  if (data.threeMarks.length > 0) parts.push(`${data.threeMarks.length} 3M`);
  if (data.sixMarks.length > 0) parts.push(`${data.sixMarks.length} 6M`);
  if (data.mcqs.length > 0) parts.push(`${data.mcqs.length} MCQs`);
  if (data.samplePapers.length > 0) {
    parts.push(`${data.samplePapers.length} ${data.samplePapers.length === 1 ? 'Paper' : 'Papers'}`);
  }
  if (data.aptitudeSets?.length) parts.push(`${data.aptitudeSets.length} Sets`);
  return parts;
}

export function HomeDashboard({
  subjectDataMap,
  revisedIds,
  overallRevised,
  overallTotal,
  nextExam,
  getDaysLeft,
  onOpenSubject,
  onOpenSearch,
}: HomeDashboardProps) {
  const overallPct =
    overallTotal > 0 ? Math.round((overallRevised / overallTotal) * 100) : 0;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Compact Editorial Command Hero — zero wasted scroll */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Editorial Title + Search + Overall Revision Progress */}
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7 flex flex-col justify-between gap-6 shadow-[var(--shadow-card)]">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-mono font-medium text-[var(--accent)]">
              <Calendar className="w-3.5 h-3.5" />
              <span>29 Dec 2026 — 05 Jan 2027 · 6 Papers</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.02] tracking-[-0.02em] text-[var(--fg)]">
              Semester 3 Finals,{' '}
              <span className="italic text-[var(--accent)]">verified &amp; exam-ready.</span>
            </h1>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--fg-muted)] max-w-xl">
              Pure mark-calibrated answers for your answer sheet, paired with a separate Concept,
              Memory Trick &amp; Related Twists panel for every single theory question.
            </p>
          </div>

          <div className="space-y-4">
            {/* Instant Search Bar Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--border-strong)] px-3.5 py-2.5 text-left transition-colors group"
            >
              <span className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--fg-muted)] group-hover:text-[var(--fg)] min-w-0">
                <Search className="w-4 h-4 shrink-0 text-[var(--accent)]" />
                <span className="truncate">
                  Jump to any 3M, 6M, MCQ, or Sample Paper question...
                </span>
              </span>
              <kbd className="hidden sm:inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)] shrink-0">
                Ctrl K
              </kbd>
            </button>

            {/* Overall Theory Revision Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--fg-muted)] font-medium">
                  Theory Revision Progress
                </span>
                <span className="font-mono font-semibold text-[var(--fg)] tabular-nums">
                  {overallRevised}/{overallTotal} ({overallPct}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Next Exam Spotlight Card */}
        <div className="lg:col-span-5 rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-elevated)] p-5 sm:p-7 flex flex-col justify-between gap-5 shadow-[var(--shadow-card)] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[var(--accent)] opacity-10 blur-3xl"
          />

          {nextExam ? (
            <>
              <div className="relative space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    Next Exam · {getCountdownLabel(nextExam.days)}
                  </span>
                  <span className="font-mono text-[11px] rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[var(--fg-muted)]">
                    {nextExam.subject.paperCode}
                  </span>
                </div>

                <div>
                  <div className="font-display text-3xl sm:text-4xl leading-tight text-[var(--fg)]">
                    {nextExam.subject.shortName} — {nextExam.subject.name}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
                    {nextExam.subject.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-[var(--fg-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                    {nextExam.subject.examDateDisplay}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
                    {nextExam.subject.examTime}
                  </span>
                </div>
              </div>

              <div className="relative space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {getSubjectBreakdown(subjectDataMap[nextExam.subject.id]).map((chip) => (
                    <span
                      key={chip}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-inset)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-secondary)]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenSubject(nextExam.subject.id)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-fg)] px-4 py-2.5 text-sm font-semibold transition-colors"
                >
                  <span>Start Revising {nextExam.subject.shortName}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col justify-center items-start gap-2">
              <CheckCircle2 className="w-7 h-7 text-[var(--success)]" />
              <div className="font-display text-3xl text-[var(--fg)]">
                All Semester 3 Exams Complete
              </div>
              <p className="text-sm text-[var(--fg-muted)]">
                Browse any subject below for reference, quick revision, or practice quizzes.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* All 6 Subjects — Clean, Responsive Grid Immediately Above/Near the Fold */}
      <section aria-labelledby="subjects-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="subjects-heading"
              className="font-display text-2xl sm:text-3xl text-[var(--fg)] tracking-tight"
            >
              All 6 Subjects
            </h2>
            <p className="text-xs sm:text-sm text-[var(--fg-muted)]">
              Ordered chronologically by exam timetable. Pick a paper to begin.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
            BECE0301 — BECE0306
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUBJECTS.map((s, idx) => {
            const data = subjectDataMap[s.id];
            const days = getDaysLeft(s.examDate);
            const isNext = nextExam?.subject.id === s.id;
            const theoryTotal = data.threeMarks.length + data.sixMarks.length;
            const theoryRevised =
              data.threeMarks.filter((q) => revisedIds[q.id]).length +
              data.sixMarks.filter((q) => revisedIds[q.id]).length;
            const pct = theoryTotal > 0 ? Math.round((theoryRevised / theoryTotal) * 100) : 0;
            const breakdown = getSubjectBreakdown(data);

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onOpenSubject(s.id)}
                className={`group text-left rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 shadow-[var(--shadow-card)] ${
                  isNext
                    ? 'border-[var(--accent)] bg-[var(--bg-elevated)] ring-1 ring-[var(--accent-border)]'
                    : 'border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="space-y-2.5">
                  {/* Top metadata row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[var(--bg-subtle)] text-[10px] font-semibold text-[var(--fg)]">
                        0{idx + 1}
                      </span>
                      <span>{s.paperCode}</span>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        isNext
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'bg-[var(--bg-subtle)] text-[var(--fg-muted)]'
                      }`}
                    >
                      {getCountdownLabel(days)}
                    </span>
                  </div>

                  {/* Subject Title */}
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-3xl leading-tight text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                        {s.shortName}
                      </h3>
                      <span className="font-mono text-[11px] text-[var(--fg-muted)] shrink-0">
                        {s.examDateDisplay}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[var(--fg-secondary)] leading-snug mt-0.5">
                      {s.name}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)] line-clamp-2">
                      {s.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-[var(--border)]">
                  {/* Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {breakdown.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-md bg-[var(--bg-inset)] border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  {/* Progress or Open Action */}
                  <div className="flex items-center justify-between gap-3">
                    {theoryTotal > 0 ? (
                      <div className="flex-1 flex items-center gap-2">
                        <div className="h-1.5 flex-1 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular-nums">
                          {theoryRevised}/{theoryTotal}
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                        MCQ &amp; DI Practice
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] shrink-0">
                      <span>Study</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compact Exam-Night Study Guide Strip */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex items-start gap-3">
            <span className="h-8 w-8 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-semibold text-[var(--fg)]">
                1. Pure Exam Answers
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                Calibrated to 3M (~1–1.5p) &amp; 6M (~2.5–3p) length with zero filler mixed in.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="h-8 w-8 rounded-xl bg-[var(--concept-bg)] text-[var(--concept-accent)] flex items-center justify-center shrink-0 border border-[var(--concept-border)]">
              <Brain className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-semibold text-[var(--fg)]">
                2. Separate Concept &amp; Tricks
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                Switch any question to Concept &amp; Tricks for plain intuition, mnemonics &amp; twisted Qs.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="h-8 w-8 rounded-xl bg-[var(--trick-bg)] text-[var(--trick-accent)] flex items-center justify-center shrink-0 border border-[var(--trick-border)]">
              <FileText className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-semibold text-[var(--fg)]">
                3. Drill Verified MCQs &amp; Papers
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                Every MCQ &amp; DI chart is checked with shortcuts so you spot traps fast.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
