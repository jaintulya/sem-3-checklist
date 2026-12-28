import { ArrowRight, BookOpen, Brain, Search, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { SUBJECTS } from '../data';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../lib/motion';
import { THEMES } from '../lib/theme';
import type { SubjectData, SubjectId, ThemeId } from '../types/exam';
import { MarkdownContent } from './MarkdownContent';

export type HomeLaunchTab = '3m' | '6m' | 'mcqs' | 'papers' | 'sets';

interface HomeDashboardProps {
  subjectDataMap: Record<SubjectId, SubjectData>;
  revisedIds: Record<string, boolean>;
  overallRevised: number;
  overallTotal: number;
  nextExam: { subject: (typeof SUBJECTS)[number]; days: number } | null;
  getDaysLeft: (dateStr: string) => number;
  theme: ThemeId;
  onChangeTheme: (theme: ThemeId) => void;
  onOpenSubject: (id: SubjectId, tab?: HomeLaunchTab) => void;
  onOpenSearch: () => void;
}

function getCountdownLabel(days: number): string {
  if (days < 0) return 'Done';
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `In ${days} days`;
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

export function HomeDashboard({
  subjectDataMap,
  revisedIds,
  overallRevised,
  overallTotal,
  nextExam,
  getDaysLeft,
  theme,
  onChangeTheme,
  onOpenSubject,
  onOpenSearch,
}: HomeDashboardProps) {
  const [previewTab, setPreviewTab] = useState<'answer' | 'guide'>('answer');

  const primarySubject = nextExam?.subject ?? SUBJECTS[0];
  const primaryActionLabel = `Start ${primarySubject.shortName} now`;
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

  // Pull a real live sample question from the primary (or DLD) bank for Move 3: Real Work
  const previewSubjectData =
    subjectDataMap[primarySubject.id].threeMarks.length > 0
      ? subjectDataMap[primarySubject.id]
      : subjectDataMap.dld;
  const previewSubjectMeta =
    subjectDataMap[primarySubject.id].threeMarks.length > 0 ? primarySubject : SUBJECTS[0];
  const sampleQ = previewSubjectData.threeMarks[0];

  const featuredSubject = primarySubject;
  const featuredOrder = SUBJECTS.findIndex((s) => s.id === featuredSubject.id) + 1;
  const remainingSubjects = SUBJECTS.filter((s) => s.id !== featuredSubject.id);
  const featuredData = subjectDataMap[featuredSubject.id];
  const featuredRevised =
    featuredData.threeMarks.filter((q) => revisedIds[q.id]).length +
    featuredData.sixMarks.filter((q) => revisedIds[q.id]).length;
  const featuredTotal = featuredData.threeMarks.length + featuredData.sixMarks.length;
  const featuredPct = featuredTotal > 0 ? Math.round((featuredRevised / featuredTotal) * 100) : 0;

  const scrollToSubjects = () => {
    document.getElementById('subjects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full">
      {/* =========================================================
          SECTION 1: FIRST SCREEN — CLEAR OFFER + REAL WORK PREVIEW
          Moves: Two-Color Palette + Clear Offer + Real Work
         ========================================================= */}
      <section className="px-4 sm:px-6 lg:px-10 pt-10 sm:pt-16 pb-16 sm:pb-24">
        <div className="max-w-[1160px] mx-auto">
          {/* Hero Offer */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-mono text-[var(--fg-muted)] mb-6">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span>
                29 Dec — 05 Jan · {totalQuestionCount.toLocaleString()} verified questions
              </span>
            </div>

            <h1 className="font-display font-semibold text-[42px] sm:text-[64px] lg:text-[84px] leading-[0.98] tracking-[-0.04em] text-[var(--fg)] text-balance">
              Six Semester 3 exams,
              <br />
              <span style={{ color: 'var(--accent)' }}>every answer verified.</span>
            </h1>

            <p className="mt-5 sm:mt-6 text-[17px] sm:text-[20px] leading-[1.55] text-[var(--fg-muted)] max-w-[46ch] mx-auto">
              Mark-exact 3M &amp; 6M exam sheets, separate concept tricks, and 920 checked MCQs —
              from DLD to React Native.
            </p>

            {/* Primary Action + Quiet Secondary Action */}
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenSubject(primarySubject.id)}
                className="lp-btn"
              >
                <span>{primaryActionLabel}</span>
                <span className="lp-btn-arrow" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={scrollToSubjects}
                className="inline-flex items-center justify-center min-h-[54px] px-6 rounded-[18px] border border-[var(--border-strong)] text-[15.5px] font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
              >
                See all 6 subjects
              </button>
            </div>

            <p className="mt-4 text-sm text-[var(--fg-muted)] font-mono">
              {nextExam
                ? `Next paper: ${nextExam.subject.shortName} · ${getCountdownLabel(nextExam.days)} (${nextExam.subject.examDateDisplay}, ${nextExam.subject.examTime})`
                : 'All 6 Semester 3 papers ready for revision'}
            </p>
          </motion.div>

          {/* Instant Palette Switcher Strip — lets visitors flip all 4 designer themes live */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: EASE_EDITORIAL }}
            className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-2"
            role="radiogroup"
            aria-label="Switch color theme"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)] mr-1">
              Palette:
            </span>
            {THEMES.map((t) => {
              const active = t.id === theme;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChangeTheme(t.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 rounded-full border border-black/20 flex items-center justify-center shrink-0"
                    style={{ backgroundColor: t.swatchGround }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: t.swatchAccent }}
                    />
                  </span>
                  <span>{t.label}</span>
                </button>
              );
            })}
          </motion.div>

          {/* Move 3: REAL WORK — Live Interactive Answer vs Concept Preview */}
          {sampleQ && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.14, ease: EASE_EDITORIAL }}
              className="mt-10 sm:mt-12 rounded-[28px] border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden shadow-[var(--shadow-card)]"
            >
              {/* Preview Top Bar */}
              <div className="px-5 sm:px-7 py-4 border-b border-[var(--border)] bg-[var(--bg-inset)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-xs font-semibold rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] px-2.5 py-1 shrink-0">
                    Live Preview · {previewSubjectMeta.shortName}
                  </span>
                  <span className="text-xs sm:text-sm text-[var(--fg-muted)] truncate">
                    {sampleQ.marks}-Mark · {sampleQ.topic}
                  </span>
                </div>

                {/* Live Interactive Switcher */}
                <div
                  role="tablist"
                  aria-label="Preview exam answer or concept trick"
                  className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTab === 'answer'}
                    onClick={() => setPreviewTab('answer')}
                    className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      previewTab === 'answer'
                        ? 'text-[var(--accent-ink)]'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {previewTab === 'answer' && (
                      <motion.span
                        layoutId="hero-preview-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                      />
                    )}
                    <BookOpen className="relative z-10 w-3.5 h-3.5" />
                    <span className="relative z-10">Exam Answer</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTab === 'guide'}
                    onClick={() => setPreviewTab('guide')}
                    className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      previewTab === 'guide'
                        ? 'text-[var(--concept-fg)]'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {previewTab === 'guide' && (
                      <motion.span
                        layoutId="hero-preview-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-lg bg-[var(--concept-accent)]"
                      />
                    )}
                    <Brain className="relative z-10 w-3.5 h-3.5" />
                    <span className="relative z-10">Concept &amp; Tricks</span>
                  </button>
                </div>
              </div>

              {/* Preview Body */}
              <div className="p-5 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                    Q01. {sampleQ.question}
                  </h2>
                  <span className="font-mono text-xs text-[var(--fg-muted)] shrink-0">
                    Pure sheet · zero mixed chatter
                  </span>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {previewTab === 'answer' ? (
                    <motion.div
                      key="prev-ans"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--bg-inset)] p-4 sm:p-6"
                    >
                      <MarkdownContent content={sampleQ.answer} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="prev-guide"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
                    >
                      <div className="rounded-2xl border border-[var(--concept-border)] bg-[var(--concept-bg)] p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--concept-accent)] mb-2">
                          <Brain className="w-3.5 h-3.5" />
                          <span>Concept Simplified</span>
                        </div>
                        <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
                          {sampleQ.studyGuide?.concept}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[var(--trick-border)] bg-[var(--trick-bg)] p-4 sm:p-5 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--trick-accent)] mb-2">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>5-Sec Memory Trick</span>
                          </div>
                          <p className="text-sm leading-relaxed font-medium text-[var(--fg)]">
                            {sampleQ.studyGuide?.memoryTrick}
                          </p>
                        </div>
                        {sampleQ.studyGuide?.relatedQuestions[0] && (
                          <p className="text-xs text-[var(--fg-muted)] pt-2 border-t border-[var(--trick-border)]">
                            <strong className="text-[var(--fg)]">Related twist:</strong>{' '}
                            {sampleQ.studyGuide.relatedQuestions[0]}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs sm:text-sm text-[var(--fg-muted)]">
                    Every one of the 305 theory &amp; sample-paper questions works exactly like this.
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenSubject(previewSubjectMeta.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
                  >
                    <span>Open full {previewSubjectMeta.shortName} bank</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* =========================================================
          SECTION 2: ALTERNATING CONTRAST BAND — ASYMMETRIC BENTO
          Moves: Contrast Rhythm + Asymmetric Real Subject Bento
         ========================================================= */}
      <section
        id="subjects"
        aria-labelledby="subjects-heading"
        className="band-contrast px-4 sm:px-6 lg:px-10 py-16 sm:py-24"
      >
        <div className="max-w-[1160px] mx-auto space-y-10 sm:space-y-14">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-5"
          >
            <div>
              <h2
                id="subjects-heading"
                className="font-display font-semibold text-[34px] sm:text-[50px] lg:text-[58px] leading-[1.02] tracking-[-0.04em]"
              >
                Six papers,
                <br />
                <span className="opacity-55">one exam at a time.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenSearch}
              className="self-start md:self-auto inline-flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium transition-colors"
              style={{
                backgroundColor: 'var(--band-card)',
                border: '1px solid var(--band-line)',
                color: 'var(--band-ink)',
              }}
            >
              <Search className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>Search all 1,225 questions</span>
              <kbd className="hidden sm:inline font-mono text-[11px] opacity-60 ml-1">Ctrl K</kbd>
            </button>
          </motion.div>

          {/* Balanced 3-Column Asymmetric Bento Grid (Row1: 2+1, Row2: 1+1+1, Row3: 2+1) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {/* Tile 1 (Featured Anchor: 01 DLD — Inverted Ground Surface, col-span-2) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
              className="sm:col-span-2 rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--ground)',
                color: 'var(--ink)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 font-mono text-xs opacity-75">
                  <span>0{featuredOrder}</span>
                  <span>·</span>
                  <span>{featuredSubject.paperCode}</span>
                  <span>·</span>
                  <span>{featuredSubject.examDateDisplay}</span>
                </div>
                <span
                  className="rounded-full px-3 py-1 font-mono text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  {getCountdownLabel(getDaysLeft(featuredSubject.examDate))}
                </span>
              </div>

              <div>
                <h3 className="font-display font-semibold text-[40px] sm:text-[54px] leading-[0.98] tracking-[-0.04em]">
                  {featuredSubject.shortName}
                </h3>
                <p className="mt-1.5 text-base sm:text-lg font-medium opacity-90">
                  {featuredSubject.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed opacity-70 max-w-xl">
                  {featuredSubject.description}
                </p>
              </div>

              <div className="space-y-4">
                {/* 1-Click Direct Jump Chips */}
                <div className="flex flex-wrap gap-2">
                  {getQuickLaunchTabs(featuredData).map((item) => (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => onOpenSubject(featuredSubject.id, item.tab)}
                      className="rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: 'color-mix(in oklab, var(--ink) 10%, var(--ground))',
                        border: '1px solid color-mix(in oklab, var(--ink) 18%, var(--ground))',
                      }}
                    >
                      {item.label} →
                    </button>
                  ))}
                </div>

                <div
                  className="pt-4 flex flex-wrap items-center justify-between gap-4"
                  style={{
                    borderTop: '1px solid color-mix(in oklab, var(--ink) 14%, var(--ground))',
                  }}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-[160px]">
                    <div
                      className="h-2 flex-1 rounded-full overflow-hidden"
                      style={{
                        backgroundColor: 'color-mix(in oklab, var(--ink) 14%, var(--ground))',
                      }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${featuredPct}%`,
                          backgroundColor: 'var(--accent)',
                        }}
                      />
                    </div>
                    <span className="font-mono text-xs opacity-75 tabular-nums">
                      {featuredRevised}/{featuredTotal}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenSubject(featuredSubject.id)}
                    className="lp-btn lp-btn-sm"
                  >
                    <span>Open {featuredSubject.shortName}</span>
                    <span className="lp-btn-arrow" aria-hidden="true">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Tiles 2–6: Remaining 5 Subjects (last card spans 2 cols on desktop for clean Row 3) */}
            {remainingSubjects.map((s, idx) => {
              const order = SUBJECTS.findIndex((item) => item.id === s.id) + 1;
              const data = subjectDataMap[s.id];
              const days = getDaysLeft(s.examDate);
              const isWide = idx === remainingSubjects.length - 1;
              const theoryTotal = data.threeMarks.length + data.sixMarks.length;
              const theoryRevised =
                data.threeMarks.filter((q) => revisedIds[q.id]).length +
                data.sixMarks.filter((q) => revisedIds[q.id]).length;
              const pct = theoryTotal > 0 ? Math.round((theoryRevised / theoryTotal) * 100) : 0;
              const chips = getQuickLaunchTabs(data);

              return (
                <motion.button
                  key={s.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.34, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                  onClick={() => onOpenSubject(s.id)}
                  className={`group text-left rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5 transition-transform duration-200 hover:-translate-y-1 ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                  style={{
                    backgroundColor: 'var(--band-card)',
                    border: '1px solid var(--band-line)',
                    color: 'var(--band-ink)',
                  }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span style={{ color: 'var(--band-quiet)' }}>
                        0{order} · {s.examDateDisplay}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: 'var(--band-line)',
                          color: 'var(--band-ink)',
                        }}
                      >
                        {getCountdownLabel(days)}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-semibold text-[30px] sm:text-[34px] leading-[1.04] tracking-[-0.03em] group-hover:opacity-75 transition-opacity">
                        {s.shortName}
                      </h3>
                      <p
                        className="mt-1 text-sm font-medium leading-snug"
                        style={{ color: 'var(--band-quiet)' }}
                      >
                        {s.name}
                      </p>
                      <p
                        className="mt-2 text-xs sm:text-[13.5px] leading-relaxed line-clamp-2"
                        style={{ color: 'var(--band-quiet)' }}
                      >
                        {s.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3.5 pt-3" style={{ borderTop: '1px solid var(--band-line)' }}>
                    <div className="flex flex-wrap gap-1.5">
                      {chips.map((c) => (
                        <span
                          key={c.label}
                          className="rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium"
                          style={{
                            backgroundColor: 'var(--band-bg)',
                            color: 'var(--band-ink)',
                          }}
                        >
                          {c.label}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      {theoryTotal > 0 ? (
                        <div className="flex-1 flex items-center gap-2.5">
                          <div
                            className="h-1.5 flex-1 rounded-full overflow-hidden"
                            style={{ backgroundColor: 'var(--band-line)' }}
                          >
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: 'var(--accent)',
                              }}
                            />
                          </div>
                          <span
                            className="font-mono text-[11px] tabular-nums"
                            style={{ color: 'var(--band-quiet)' }}
                          >
                            {theoryRevised}/{theoryTotal}
                          </span>
                        </div>
                      ) : (
                        <span className="font-mono text-[11px]" style={{ color: 'var(--band-quiet)' }}>
                          160 MCQs · 3 DI Sets
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
                        <span>Study</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}

            {/* Tile 7 (Row 3 Right Anchor): Revision Scoreboard Ledger */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, delay: 0.16, ease: EASE_EDITORIAL }}
              className="rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <div className="font-mono text-xs font-semibold uppercase tracking-wider opacity-80">
                Your Revision Scoreboard
              </div>

              <div>
                <div className="font-display font-semibold text-[56px] sm:text-[68px] leading-[0.95] tracking-[-0.04em] tabular-nums">
                  {overallPct}%
                </div>
                <p className="mt-2 text-sm font-medium opacity-85">
                  {overallRevised} of {overallTotal} theory answers checked off across all papers.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenSearch}
                className="w-full inline-flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-transform hover:scale-[1.01]"
                style={{
                  backgroundColor: 'var(--accent-ink)',
                  color: 'var(--accent)',
                }}
              >
                <span>Jump to any question</span>
                <Search className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: THREE CLEAN NUMBERED STEPS (Ground Band)
          Adapted directly from landing-page studio.html .steps
         ========================================================= */}
      <section className="px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
            className="mb-10 sm:mb-14"
          >
            <h2 className="font-display font-semibold text-[34px] sm:text-[50px] lg:text-[58px] leading-[1.02] tracking-[-0.04em] text-[var(--fg)]">
              Read once,
              <br />
              <span style={{ color: 'var(--accent)' }}>remember in the hall.</span>
            </h2>
          </motion.div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {[
              {
                num: '01',
                title: 'Memorize the pure exam sheet',
                body: 'Every 3-mark and 6-mark answer is written strictly to university scoring length—clean headings, tables, circuits, and code with zero filler mixed inside.',
              },
              {
                num: '02',
                title: 'Flip to Concept & Tricks when stuck',
                body: 'Switch any question to its separate study companion for a plain-English mental model, a 5-second memory trick, and 2–3 related exam twists.',
              },
              {
                num: '03',
                title: 'Clear weak spots in Quiz Mode',
                body: 'Drill all 920 verified MCQs and tap-to-zoom DI charts. Filter by Wrong Only to re-practice every missed question before walking into the exam.',
              },
            ].map((step, i) => (
              <motion.li
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.36, delay: i * 0.08, ease: EASE_EDITORIAL }}
                className="pt-6 border-t-[1.5px] border-[var(--border-strong)]"
              >
                <div className="font-mono text-sm font-semibold text-[var(--accent)] mb-7">
                  {step.num}
                </div>
                <h3 className="font-display font-semibold text-[22px] sm:text-[25px] leading-[1.18] tracking-[-0.025em] text-[var(--fg)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--fg-muted)]">
                  {step.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: CLOSING BAND WITH ANIMATED SVG BRAND MOTIF
          Move 5 from landing-page skill (studio.html .last .motif)
         ========================================================= */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-10 py-20 sm:py-32 border-t border-[var(--border)]">
        {/* Giant geometric 3-node Brand Motif SVG with live accent trace */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(980px,130vw)] h-auto opacity-85"
        >
          <path
            d="M200 46 L72 320 L328 320 Z"
            fill="none"
            stroke="var(--motif-stroke)"
            strokeWidth="36"
            strokeLinejoin="round"
          />
          <path
            d="M200 46 L72 320 L328 320 Z"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className="motif-trace"
          />
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
          className="relative z-10 max-w-3xl mx-auto text-center"
        >
          <h2 className="font-display font-semibold text-[40px] sm:text-[62px] lg:text-[78px] leading-[0.98] tracking-[-0.04em] text-[var(--fg)] text-balance">
            One paper at a time.
            <br />
            <span style={{ color: 'var(--accent)' }}>Open {primarySubject.shortName} and start.</span>
          </h2>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => onOpenSubject(primarySubject.id)}
              className="lp-btn"
            >
              <span>{primaryActionLabel}</span>
              <span className="lp-btn-arrow" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>

          <p className="mt-4 font-mono text-xs sm:text-sm text-[var(--fg-muted)]">
            Zero fluff · All 6 subjects verified · Works offline
          </p>
        </motion.div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="px-4 sm:px-6 lg:px-10 py-8 border-t border-[var(--border)]">
        <div className="max-w-[1160px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[var(--fg-muted)] font-mono">
          <span>Sem 3 Finals · BECE0301 — BECE0306</span>
          <span>29 Dec 2026 — 05 Jan 2027</span>
        </div>
      </footer>
    </div>
  );
}
