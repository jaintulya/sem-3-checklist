import {
  ArrowRight,
  BarChart3,
  Binary,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  FileText,
  Globe,
  Search,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import type { ComponentType } from 'react';
import { SUBJECTS } from '../data';
import { EASE_EDITORIAL, fadeUpItem, SPRING_SNAPPY, staggerContainer } from '../lib/motion';
import type { SubjectData, SubjectId } from '../types/exam';

export type HomeLaunchTab = '3m' | '6m' | 'mcqs' | 'papers' | 'sets';

interface HomeDashboardProps {
  subjectDataMap: Record<SubjectId, SubjectData>;
  revisedIds: Record<string, boolean>;
  overallRevised: number;
  overallTotal: number;
  nextExam: { subject: (typeof SUBJECTS)[number]; days: number } | null;
  getDaysLeft: (dateStr: string) => number;
  onOpenSubject: (id: SubjectId, tab?: HomeLaunchTab) => void;
  onOpenSearch: () => void;
}

const SUBJECT_VISUALS: Record<
  SubjectId,
  {
    icon: ComponentType<{ className?: string }>;
    tint: string;
    softBg: string;
    borderTint: string;
  }
> = {
  dld: {
    icon: Cpu,
    tint: '#6366F1',
    softBg: 'rgba(99, 102, 241, 0.13)',
    borderTint: 'rgba(99, 102, 241, 0.34)',
  },
  dbms: {
    icon: Database,
    tint: '#10B981',
    softBg: 'rgba(16, 185, 129, 0.13)',
    borderTint: 'rgba(16, 185, 129, 0.34)',
  },
  nextjs: {
    icon: Globe,
    tint: '#0EA5E9',
    softBg: 'rgba(14, 165, 233, 0.13)',
    borderTint: 'rgba(14, 165, 233, 0.34)',
  },
  dsa: {
    icon: Binary,
    tint: '#F59E0B',
    softBg: 'rgba(245, 158, 11, 0.14)',
    borderTint: 'rgba(245, 158, 11, 0.35)',
  },
  aptitude: {
    icon: BarChart3,
    tint: '#F43F5E',
    softBg: 'rgba(244, 63, 94, 0.13)',
    borderTint: 'rgba(244, 63, 94, 0.34)',
  },
  'react-native': {
    icon: Smartphone,
    tint: '#8B5CF6',
    softBg: 'rgba(139, 92, 246, 0.13)',
    borderTint: 'rgba(139, 92, 246, 0.34)',
  },
};

function getCountdownLabel(days: number): string {
  if (days < 0) return 'Done';
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `In ${days}d`;
}

function getShortDate(dateDisplay: string): string {
  // "29 Dec 2026" -> "29 Dec"
  return dateDisplay.split(' ').slice(0, 2).join(' ');
}

function getQuickLaunchTabs(data: SubjectData): { tab: HomeLaunchTab; label: string }[] {
  const list: { tab: HomeLaunchTab; label: string }[] = [];
  if (data.threeMarks.length > 0) list.push({ tab: '3m', label: `${data.threeMarks.length} 3M` });
  if (data.sixMarks.length > 0) list.push({ tab: '6m', label: `${data.sixMarks.length} 6M` });
  if (data.aptitudeSets?.length) list.push({ tab: 'sets', label: `${data.aptitudeSets.length} Sets` });
  if (data.mcqs.length > 0) list.push({ tab: 'mcqs', label: `${data.mcqs.length} MCQs` });
  if (data.samplePapers.length > 0) {
    list.push({
      tab: 'papers',
      label: `${data.samplePapers.length} ${data.samplePapers.length === 1 ? 'Paper' : 'Papers'}`,
    });
  }
  return list;
}

interface SubjectCardProps {
  subject: (typeof SUBJECTS)[number];
  idx: number;
  data: SubjectData;
  days: number;
  isNext: boolean;
  theoryRevised: number;
  theoryTotal: number;
  onOpen: (tab?: HomeLaunchTab) => void;
}

function SubjectCard({
  subject,
  idx,
  data,
  days,
  isNext,
  theoryRevised,
  theoryTotal,
  onOpen,
}: SubjectCardProps) {
  const visual = SUBJECT_VISUALS[subject.id];
  const Icon = visual.icon;
  const pct = theoryTotal > 0 ? Math.round((theoryRevised / theoryTotal) * 100) : 0;
  const chips = getQuickLaunchTabs(data);

  // Subtle GPU-only pointer sheen
  const spotX = useMotionValue(180);
  const spotY = useMotionValue(80);
  const sheen = useMotionTemplate`radial-gradient(240px circle at ${spotX}px ${spotY}px, ${visual.softBg}, transparent 72%)`;

  return (
    <motion.button
      type="button"
      variants={fadeUpItem}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      transition={SPRING_SNAPPY}
      onClick={() => onOpen()}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        spotX.set(e.clientX - rect.left);
        spotY.set(e.clientY - rect.top);
      }}
      className="group relative text-left surface-card-interactive rounded-2xl p-5 flex flex-col justify-between gap-4 overflow-hidden"
      style={isNext ? { borderColor: 'var(--accent-border)' } : undefined}
    >
      {/* Top discipline accent hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-85 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: visual.tint }}
      />

      {/* Pointer-tracked soft hover sheen */}
      <motion.span
        aria-hidden="true"
        style={{ background: sheen }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative space-y-3">
        {/* Top metadata row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-200 group-hover:scale-105"
              style={{
                backgroundColor: visual.softBg,
                borderColor: visual.borderTint,
                color: visual.tint,
              }}
            >
              <Icon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-semibold text-[var(--fg-muted)] leading-none">
                0{idx + 1} · {subject.paperCode}
              </div>
              <div className="font-mono text-[11px] text-[var(--fg-subtle)] mt-1 leading-none">
                {subject.examDateDisplay}
              </div>
            </div>
          </div>

          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold shrink-0 ${
              isNext
                ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                : 'bg-[var(--bg-subtle)] text-[var(--fg-muted)]'
            }`}
          >
            {getCountdownLabel(days)}
          </span>
        </div>

        {/* Title & Summary */}
        <div>
          <h3 className="font-display text-3xl leading-[1.06] text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
            {subject.shortName}
          </h3>
          <p className="text-xs sm:text-[13px] font-medium text-[var(--fg-secondary)] leading-snug mt-0.5">
            {subject.name}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)] line-clamp-2">
            {subject.description}
          </p>
        </div>
      </div>

      <div className="relative space-y-3 pt-3 border-t border-[var(--border)]">
        {/* Breakdown Pills */}
        <div className="flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <span
              key={c.label}
              className="rounded-lg bg-[var(--bg-inset)] border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]"
            >
              {c.label}
            </span>
          ))}
        </div>

        {/* GPU Progress Bar + CTA */}
        <div className="flex items-center justify-between gap-3">
          {theoryTotal > 0 ? (
            <div className="flex-1 flex items-center gap-2">
              <div className="h-1.5 flex-1 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: Math.max(pct / 100, 0) }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  style={{ transformOrigin: 'left center', backgroundColor: visual.tint }}
                  className="h-full w-full rounded-full"
                />
              </div>
              <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular-nums">
                {theoryRevised}/{theoryTotal}
              </span>
            </div>
          ) : (
            <span className="font-mono text-[11px] text-[var(--fg-muted)]">
              160 MCQs · 3 DI Sets
            </span>
          )}

          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] shrink-0">
            <span>Open</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.button>
  );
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

  const totalQuestionCount = SUBJECTS.reduce((sum, s) => {
    const d = subjectDataMap[s.id];
    const spCount = d.samplePapers.reduce(
      (a, p) =>
        a +
        p.sections.reduce(
          (b, sec) => b + (sec.questions?.length ?? 0) + (sec.mcqs?.length ?? 0),
          0
        ),
      0
    );
    return sum + d.threeMarks.length + d.sixMarks.length + d.mcqs.length + spCount;
  }, 0);

  const nextLaunchTabs = nextExam ? getQuickLaunchTabs(subjectDataMap[nextExam.subject.id]) : [];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Editorial Command Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        {/* Left: Title, Search & Revision Telemetry */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          className="lg:col-span-7 surface-card rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-6 relative overflow-hidden"
        >
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-mono font-semibold text-[var(--accent)]">
                <Calendar className="w-3.5 h-3.5" />
                <span>29 Dec — 05 Jan</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-inset)] px-3 py-1 text-[11px] font-mono text-[var(--fg-muted)]">
                <Sparkles className="w-3 h-3 text-[var(--accent)]" />
                <span>{totalQuestionCount.toLocaleString()} Verified Qs</span>
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.01] tracking-[-0.02em] text-[var(--fg)]">
              Semester 3 Finals,{' '}
              <span className="italic text-[var(--accent)]">calm &amp; exam-ready.</span>
            </h1>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--fg-muted)] max-w-xl">
              Pure mark-calibrated exam answers on the front, with a separate Concept, Memory Trick
              &amp; Related Twists guide whenever you want deeper clarity.
            </p>
          </div>

          <div className="space-y-3.5">
            {/* Search Command Trigger */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.995 }}
              transition={SPRING_SNAPPY}
              onClick={onOpenSearch}
              className="w-full flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--accent-border)] px-4 py-3 text-left transition-colors group"
            >
              <span className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--fg-muted)] group-hover:text-[var(--fg)] min-w-0">
                <Search className="w-4 h-4 shrink-0 text-[var(--accent)]" />
                <span className="truncate">
                  Jump to any 3M, 6M, MCQ, formula, or sample paper...
                </span>
              </span>
              <kbd className="hidden sm:inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--fg-muted)] shrink-0">
                Ctrl K
              </kbd>
            </motion.button>

            {/* Overall Theory Revision Bar */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-inset)] px-4 py-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--fg-secondary)] font-medium">
                  Overall Theory Revision
                </span>
                <span className="font-mono font-semibold text-[var(--fg)] tabular-nums">
                  {overallRevised}/{overallTotal}{' '}
                  <span className="text-[var(--accent)]">({overallPct}%)</span>
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: Math.max(overallPct / 100, 0) }}
                  transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-full rounded-full bg-[var(--accent)]"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Rich Editorial Gradient Next Exam Spotlight with 1-Click Section Launch */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.06, ease: EASE_EDITORIAL }}
          className="lg:col-span-5 hero-spotlight rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-5 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-black/25 blur-3xl"
          />

          {nextExam ? (
            <>
              <div className="relative space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/95">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                    </span>
                    <span>Next Up · {getCountdownLabel(nextExam.days)}</span>
                  </span>
                  <span
                    className="font-mono text-[11px] rounded-full px-2.5 py-0.5 backdrop-blur-sm"
                    style={{
                      backgroundColor: 'var(--hero-chip-bg)',
                      border: '1px solid var(--hero-chip-border)',
                    }}
                  >
                    {nextExam.subject.paperCode}
                  </span>
                </div>

                <div>
                  <div className="font-display text-4xl sm:text-[44px] leading-[1.02] tracking-tight">
                    {nextExam.subject.shortName}
                  </div>
                  <div className="text-sm sm:text-base font-medium mt-0.5 text-white/95">
                    {nextExam.subject.name}
                  </div>
                  <p
                    className="mt-2 text-xs sm:text-[13px] leading-relaxed"
                    style={{ color: 'var(--hero-muted)' }}
                  >
                    {nextExam.subject.description}
                  </p>
                </div>

                <div
                  className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono"
                  style={{ color: 'var(--hero-muted)' }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-white" />
                    {nextExam.subject.examDateDisplay}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-white" />
                    {nextExam.subject.examTime}
                  </span>
                </div>
              </div>

              <div className="relative space-y-3">
                {/* 1-Click Direct Jump Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {nextLaunchTabs.map((item) => (
                    <motion.button
                      key={item.tab}
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onOpenSubject(nextExam.subject.id, item.tab)}
                      className="rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-sm transition-opacity hover:opacity-100 opacity-90"
                      style={{
                        backgroundColor: 'var(--hero-chip-bg)',
                        border: '1px solid var(--hero-chip-border)',
                      }}
                    >
                      {item.label} →
                    </motion.button>
                  ))}
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  transition={SPRING_SNAPPY}
                  onClick={() => onOpenSubject(nextExam.subject.id)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold shadow-lg"
                  style={{
                    backgroundColor: 'var(--hero-cta-bg)',
                    color: 'var(--hero-cta-fg)',
                  }}
                >
                  <span>Start Revising {nextExam.subject.shortName}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </>
          ) : (
            <div className="relative flex-1 flex flex-col justify-center items-start gap-2.5">
              <CheckCircle2 className="w-8 h-8 text-white" />
              <div className="font-display text-3xl sm:text-4xl">All Sem 3 Exams Complete</div>
              <p className="text-sm" style={{ color: 'var(--hero-muted)' }}>
                Browse any subject below for reference, quick revision, or practice quizzes.
              </p>
            </div>
          )}
        </motion.div>
      </section>

      {/* Compact Chronological Exam Schedule Ribbon */}
      <motion.section
        aria-label="Exam timetable quick strip"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: 0.08, ease: EASE_EDITORIAL }}
        className="surface-card rounded-2xl p-3 sm:p-3.5"
      >
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {SUBJECTS.map((s) => {
            const visual = SUBJECT_VISUALS[s.id];
            const isNext = nextExam?.subject.id === s.id;
            const days = getDaysLeft(s.examDate);
            return (
              <motion.button
                key={s.id}
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenSubject(s.id)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left shrink-0 transition-colors ${
                  isNext
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: visual.tint }}
                />
                <div className="leading-tight">
                  <div className="text-xs font-semibold text-[var(--fg)] whitespace-nowrap">
                    {s.shortName}
                  </div>
                  <div className="font-mono text-[10px] text-[var(--fg-muted)] whitespace-nowrap">
                    {getShortDate(s.examDateDisplay)} · {getCountdownLabel(days)}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.section>

      {/* All 6 Subjects — Staggered Responsive Grid */}
      <section aria-labelledby="subjects-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="subjects-heading"
              className="font-display text-3xl sm:text-4xl text-[var(--fg)] tracking-tight leading-none"
            >
              All 6 Subjects
            </h2>
            <p className="text-xs sm:text-sm text-[var(--fg-muted)] mt-1">
              Ordered chronologically. Pick a subject for exam answers, concept tricks &amp; MCQs.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
            BECE0301 — BECE0306
          </span>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {SUBJECTS.map((s, idx) => {
            const data = subjectDataMap[s.id];
            const theoryTotal = data.threeMarks.length + data.sixMarks.length;
            const theoryRevised =
              data.threeMarks.filter((q) => revisedIds[q.id]).length +
              data.sixMarks.filter((q) => revisedIds[q.id]).length;

            return (
              <SubjectCard
                key={s.id}
                subject={s}
                idx={idx}
                data={data}
                days={getDaysLeft(s.examDate)}
                isNext={nextExam?.subject.id === s.id}
                theoryRevised={theoryRevised}
                theoryTotal={theoryTotal}
                onOpen={(tab) => onOpenSubject(s.id, tab)}
              />
            );
          })}
        </motion.div>
      </section>

      {/* Compact Exam-Night Study Method Strip */}
      <section className="surface-card rounded-2xl p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex items-start gap-3">
            <span className="h-9 w-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] flex items-center justify-center shrink-0">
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
            <span className="h-9 w-9 rounded-xl bg-[var(--concept-bg)] text-[var(--concept-accent)] border border-[var(--concept-border)] flex items-center justify-center shrink-0">
              <Brain className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-semibold text-[var(--fg)]">
                2. Separate Concept &amp; Tricks
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                Tap Concept &amp; Tricks on any question for plain intuition, mnemonics &amp; twisted Qs.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="h-9 w-9 rounded-xl bg-[var(--trick-bg)] text-[var(--trick-accent)] border border-[var(--trick-border)] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-semibold text-[var(--fg)]">
                3. Drill Verified MCQs &amp; Papers
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                Re-drill wrong answers in Quiz Mode and zoom any diagram or DI chart cleanly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
