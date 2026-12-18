import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import { useLenis } from 'lenis/react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useRef, useState } from 'react';
import { SUBJECTS } from '../data';
import type { SubjectData, SubjectId } from '../types/exam';

interface SubjectStage3DProps {
  subjectDataMap: Record<SubjectId, SubjectData>;
  revisedIds: Record<string, boolean>;
  overallRevised: number;
  overallTotal: number;
  nextExam: { subject: (typeof SUBJECTS)[number]; days: number } | null;
  getDaysLeft: (dateStr: string) => number;
  onOpenSubject: (id: SubjectId) => void;
  onOpenSearch: () => void;
}

function getSubjectStats(data: SubjectData) {
  const stats: { label: string; value: number }[] = [];
  if (data.threeMarks.length > 0) stats.push({ label: '3-Mark', value: data.threeMarks.length });
  if (data.sixMarks.length > 0) stats.push({ label: '6-Mark', value: data.sixMarks.length });
  if (data.mcqs.length > 0) stats.push({ label: 'MCQs', value: data.mcqs.length });
  if (data.samplePapers.length > 0) {
    stats.push({
      label: data.samplePapers.length === 1 ? 'Paper' : 'Papers',
      value: data.samplePapers.length,
    });
  }
  if (data.aptitudeSets?.length) {
    stats.push({ label: 'Sets', value: data.aptitudeSets.length });
  }
  return stats;
}

interface SpinCardProps {
  subject: (typeof SUBJECTS)[number];
  idx: number;
  activePos: MotionValue<number>;
  data: SubjectData;
  days: number;
  revisedIds: Record<string, boolean>;
  isActive: boolean;
  isNext: boolean;
  onClick: () => void;
}

/**
 * Single monumental card that spins smoothly along an alternating curved arc:
 * even transitions swing clockwise/right, odd transitions swing counter-clockwise/left.
 */
function SpinCard({
  subject,
  idx,
  activePos,
  data,
  days,
  revisedIds,
  isActive,
  isNext,
  onClick,
}: SpinCardProps) {
  const direction = idx % 2 === 0 ? 1 : -1;

  // rel = 0 when centered; -1 after scrolled past (exiting); +1 before arriving (entering)
  const rel = useTransform(activePos, (p) => idx - p);

  // Curved alternating round spin (not a flat flip!)
  const rotateZ = useTransform(rel, [-1.1, 0, 1.1], [28 * direction, 0, -28 * direction]);
  const rotateY = useTransform(rel, [-1.1, 0, 1.1], [-22 * direction, 0, 22 * direction]);
  const x = useTransform(rel, [-1.1, 0, 1.1], [`${-68 * direction}%`, '0%', `${68 * direction}%`]);
  const y = useTransform(rel, [-1.1, -0.5, 0, 0.5, 1.1], [120, 28, 0, 28, 120]);
  const scale = useTransform(rel, [-1.1, 0, 1.1], [0.76, 1, 0.76]);
  const opacity = useTransform(rel, [-0.95, -0.55, 0, 0.55, 0.95], [0, 0.35, 1, 0.35, 0]);
  const zIndex = useTransform(rel, (v) => (Math.abs(v) < 0.5 ? 20 : 10));
  const accentGlow = useTransform(rel, [-0.45, 0, 0.45], [0, 1, 0]);

  const stats = getSubjectStats(data);
  const theoryTotal = data.threeMarks.length + data.sixMarks.length;
  const theoryRevised =
    data.threeMarks.filter((q) => revisedIds[q.id]).length +
    data.sixMarks.filter((q) => revisedIds[q.id]).length;
  const progressPct =
    theoryTotal > 0 ? Math.round((theoryRevised / theoryTotal) * 100) : 0;

  return (
    <motion.div
      style={{
        rotateZ,
        rotateY,
        x,
        y,
        scale,
        opacity,
        zIndex,
        transformOrigin: '50% 130%',
        transformStyle: 'preserve-3d',
        pointerEvents: isActive ? 'auto' : 'none',
      }}
      className="absolute inset-0 flex items-center justify-center px-1"
      aria-hidden={!isActive}
    >
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={isActive ? { scale: 1.012 } : undefined}
        whileTap={isActive ? { scale: 0.985 } : undefined}
        tabIndex={isActive ? 0 : -1}
        className="group relative w-full max-w-[920px] min-h-[390px] sm:min-h-[430px] text-left rounded-[30px] sm:rounded-[34px] border border-stone-300/80 dark:border-white/15 bg-white/95 dark:bg-[#0F0F12]/95 overflow-hidden shadow-[0_32px_90px_-24px_rgba(0,0,0,0.45)] flex flex-col justify-between"
      >
        {/* Warm editorial terracotta wash on focused card */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: accentGlow }}
          className={`pointer-events-none absolute inset-0 ${
            isNext
              ? 'bg-gradient-to-br from-[#C84418]/92 via-[#6D220B]/88 to-[#120A08]/95'
              : 'bg-gradient-to-br from-orange-600/18 via-transparent to-transparent dark:from-orange-500/20 dark:via-zinc-900/10 dark:to-transparent'
          }`}
        />

        {/* Large subtle watermark numeral */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -right-4 -top-8 font-display text-[170px] sm:text-[260px] leading-none select-none ${
            isNext
              ? 'text-white/[0.08]'
              : 'text-stone-900/[0.04] dark:text-white/[0.04]'
          }`}
        >
          0{idx + 1}
        </span>

        <div
          className={`relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 flex-1 ${
            isNext ? 'text-white' : 'text-stone-900 dark:text-white'
          }`}
        >
          {/* Header Meta + Date */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border ${
                    isNext
                      ? 'border-white/25 bg-white/15 text-white'
                      : 'border-stone-300 dark:border-white/15 text-stone-600 dark:text-zinc-300'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isNext ? 'bg-white animate-pulse' : 'bg-orange-500'
                    }`}
                  />
                  {isNext ? 'Next Exam' : `Paper 0${idx + 1}`}
                </span>
                <span className={isNext ? 'text-orange-100/90' : 'text-stone-500 dark:text-zinc-400'}>
                  {subject.paperCode}
                </span>
              </div>

              <div>
                <h2 className="font-display text-5xl sm:text-7xl lg:text-[84px] font-normal leading-[0.92] tracking-[-0.03em]">
                  {subject.shortName}
                </h2>
                <p
                  className={`mt-2 text-base sm:text-xl font-medium tracking-tight ${
                    isNext ? 'text-orange-50/95' : 'text-stone-700 dark:text-zinc-300'
                  }`}
                >
                  {subject.name}
                </p>
              </div>
            </div>

            <div className="sm:text-right shrink-0">
              <div className="font-display text-3xl sm:text-5xl leading-none tracking-tight tabular-nums">
                {subject.examDateDisplay}
              </div>
              <div
                className={`mt-1.5 font-mono text-xs sm:text-sm tabular-nums ${
                  isNext ? 'text-orange-100/85' : 'text-stone-500 dark:text-zinc-400'
                }`}
              >
                {subject.examTime} ·{' '}
                {days > 0 ? `in ${days}d` : days === 0 ? 'Today' : 'Done'}
              </div>
            </div>
          </div>

          {/* Bottom Oversized Stat Ledger + Action */}
          <div
            className={`pt-6 border-t flex flex-col md:flex-row md:items-end justify-between gap-6 ${
              isNext ? 'border-white/20' : 'border-stone-200 dark:border-white/10'
            }`}
          >
            <div className="flex flex-wrap items-end gap-x-7 sm:gap-x-10 gap-y-4">
              {stats.map((st) => (
                <div key={st.label}>
                  <div className="font-display text-3xl sm:text-5xl leading-none tabular-nums">
                    {st.value}
                  </div>
                  <div
                    className={`mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] ${
                      isNext ? 'text-orange-100/80' : 'text-stone-500 dark:text-zinc-400'
                    }`}
                  >
                    {st.label}
                  </div>
                </div>
              ))}
              {theoryTotal > 0 && (
                <div>
                  <div
                    className={`font-display text-3xl sm:text-5xl leading-none tabular-nums ${
                      isNext ? 'text-white' : 'text-orange-600 dark:text-orange-400'
                    }`}
                  >
                    {progressPct}%
                  </div>
                  <div
                    className={`mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] ${
                      isNext ? 'text-orange-100/80' : 'text-stone-500 dark:text-zinc-400'
                    }`}
                  >
                    Done
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
              <span
                className={`font-mono text-xs uppercase tracking-[0.18em] ${
                  isNext ? 'text-white/90' : 'text-stone-500 dark:text-zinc-400'
                }`}
              >
                Open Notes
              </span>
              <span
                className={`inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-12 ${
                  isNext
                    ? 'bg-white text-zinc-950'
                    : 'bg-stone-900 text-white dark:bg-white dark:text-zinc-950 group-hover:bg-orange-600 dark:group-hover:bg-orange-500 dark:group-hover:text-white'
                }`}
              >
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Revision Progress Hairline */}
        {theoryTotal > 0 && (
          <div className="relative z-10 h-[3px] w-full bg-black/10 dark:bg-white/10">
            <div
              className={`h-full transition-all duration-500 ${
                isNext ? 'bg-white' : 'bg-orange-500'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </motion.button>
    </motion.div>
  );
}

export function SubjectStage3D({
  subjectDataMap,
  revisedIds,
  overallRevised,
  overallTotal,
  nextExam,
  getDaysLeft,
  onOpenSubject,
  onOpenSearch,
}: SubjectStage3DProps) {
  const lenis = useLenis();
  const trackRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Tall sticky track mapping vertical scroll cleanly across all 6 cards
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 64px', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.45,
  });

  const activePos = useTransform(smoothProgress, [0, 1], [0, SUBJECTS.length - 1]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  useMotionValueEvent(activePos, 'change', (latest) => {
    const rounded = Math.max(0, Math.min(SUBJECTS.length - 1, Math.round(latest)));
    setActiveIdx((prev) => (prev === rounded ? prev : rounded));
  });

  const scrollToCard = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(SUBJECTS.length - 1, idx));
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(el.offsetHeight - (window.innerHeight - 64), 1);
    const targetY = trackTop - 64 + (clamped / (SUBJECTS.length - 1)) * scrollable;
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 0.65 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  // Mobile & desktop horizontal swipe support synced to the exact same scroll track
  const onTouchStart = (e: React.TouchEvent) => {
    swipeStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (swipeStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? swipeStartX.current;
    const dx = endX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 48) {
      scrollToCard(dx < 0 ? activeIdx + 1 : activeIdx - 1);
    }
  };

  const activeSubject = SUBJECTS[activeIdx] ?? SUBJECTS[0];

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Section 1: Sticky Alternating Spin Showcase (Scroll + Swipe) */}
      <section ref={trackRef} className="relative h-[420vh] sm:h-[460vh]">
        <div
          className="sticky top-16 h-[calc(100svh-4rem)] min-h-[590px] flex flex-col justify-between py-5 sm:py-7"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Studio Live Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.85)]" />
                </span>
                <span className="text-sm sm:text-base font-medium tracking-tight text-stone-900 dark:text-zinc-100">
                  End-Sem Finals · 0{activeIdx + 1} / 0{SUBJECTS.length}
                </span>
              </div>
              <p className="mt-0.5 pl-5 font-mono text-[11px] sm:text-xs text-stone-500 dark:text-zinc-400">
                29 Dec 2026 — 05 Jan 2027 · Revised {overallRevised}/{overallTotal} theory Qs
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {nextExam && (
                <button
                  type="button"
                  onClick={() => onOpenSubject(nextExam.subject.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 dark:border-white/15 bg-white/80 dark:bg-zinc-900/75 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-stone-800 dark:text-zinc-200 hover:border-orange-500/60 transition-colors"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Next: {nextExam.subject.shortName}</span>
                </button>
              )}

              <div className="inline-flex items-center rounded-full border border-stone-300 dark:border-white/15 bg-white/80 dark:bg-zinc-900/75 backdrop-blur-md p-0.5">
                <button
                  type="button"
                  onClick={() => scrollToCard(activeIdx - 1)}
                  disabled={activeIdx === 0}
                  className="rounded-full p-1.5 text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
                  aria-label="Previous subject"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 font-mono text-[11px] text-stone-700 dark:text-zinc-200">
                  {activeSubject.shortName}
                </span>
                <button
                  type="button"
                  onClick={() => scrollToCard(activeIdx + 1)}
                  disabled={activeIdx === SUBJECTS.length - 1}
                  className="rounded-full p-1.5 text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
                  aria-label="Next subject"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenSearch}
                className="h-8 w-8 rounded-full border border-stone-300 dark:border-white/15 bg-white/80 dark:bg-zinc-900/75 backdrop-blur-md flex items-center justify-center text-stone-700 dark:text-zinc-200 hover:border-stone-400 dark:hover:border-white/30 transition-colors"
                aria-label="Open global search"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Alternating Curved Spin Card Stage */}
          <div className="relative flex-1 flex items-center justify-center my-2 sm:my-4 [perspective:1600px] overflow-x-clip">
            <div className="relative w-full h-[430px] sm:h-[460px] flex items-center justify-center">
              {SUBJECTS.map((s, idx) => (
                <SpinCard
                  key={s.id}
                  subject={s}
                  idx={idx}
                  activePos={activePos}
                  data={subjectDataMap[s.id]}
                  days={getDaysLeft(s.examDate)}
                  revisedIds={revisedIds}
                  isActive={idx === activeIdx}
                  isNext={nextExam?.subject.id === s.id}
                  onClick={() => onOpenSubject(s.id)}
                />
              ))}
            </div>
          </div>

          {/* Bottom Controls: Quick Jump Tabs + Swipe/Scroll Hint + Progress Line */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {SUBJECTS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] transition-all shrink-0 ${
                      idx === activeIdx
                        ? 'bg-orange-600 text-white font-semibold'
                        : 'text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white border border-transparent hover:border-stone-300 dark:hover:border-white/15'
                    }`}
                  >
                    0{idx + 1} <span className="hidden sm:inline">{s.shortName}</span>
                  </button>
                ))}
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                <span className="sm:hidden">Swipe or scroll</span>
                <span className="hidden sm:inline">
                  {activeIdx < SUBJECTS.length - 1 ? 'Scroll to spin' : 'All dates below'}
                </span>
                <ArrowDown className="w-3.5 h-3.5 text-orange-500 animate-bounce" />
              </span>
            </div>

            <div className="h-[2px] w-full rounded-full bg-stone-200 dark:bg-white/10 overflow-hidden">
              <motion.div
                style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-orange-600 to-amber-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Clean Architectural Hairline Timetable (1-Click Quick Jump) */}
      <section className="pb-16">
        <div className="border-b border-stone-200 dark:border-white/10 pb-5 mb-2 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-orange-600 dark:text-orange-400">
              Complete Schedule
            </p>
            <h2 className="mt-1 font-display text-4xl sm:text-6xl font-normal tracking-tight text-stone-900 dark:text-white">
              All 6 Papers
            </h2>
          </div>
          <p className="font-mono text-xs text-stone-500 dark:text-zinc-400">
            Click any row to open 3M · 6M · MCQs · Papers
          </p>
        </div>

        <div className="divide-y divide-stone-200 dark:divide-white/10 border-b border-stone-200 dark:border-white/10">
          {SUBJECTS.map((s, idx) => {
            const data = subjectDataMap[s.id];
            const stats = getSubjectStats(data);
            const isNext = nextExam?.subject.id === s.id;
            return (
              <motion.button
                key={s.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.32, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onOpenSubject(s.id)}
                className="group w-full py-5 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left hover:bg-stone-900/[0.02] dark:hover:bg-white/[0.02] px-2 transition-colors"
              >
                <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                  <span
                    className={`font-mono text-xs sm:text-sm tabular-nums ${
                      isNext ? 'text-orange-500 font-semibold' : 'text-stone-400 dark:text-zinc-500'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-display text-3xl sm:text-4xl leading-none text-stone-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                        {s.shortName}
                      </span>
                      <span className="text-sm text-stone-500 dark:text-zinc-400 truncate">
                        {s.name}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-stone-400 dark:text-zinc-500">
                      {s.paperCode} · {stats.map((st) => `${st.value} ${st.label}`).join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 pl-8 md:pl-0 shrink-0">
                  <div className="md:text-right font-mono text-xs">
                    <div className="text-stone-900 dark:text-zinc-100 font-semibold">
                      {s.examDateDisplay}
                    </div>
                    <div className="text-stone-500 dark:text-zinc-400">{s.examTime}</div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
