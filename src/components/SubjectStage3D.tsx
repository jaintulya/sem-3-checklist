import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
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

function getQuestionTotal(data: SubjectData) {
  const aptSetCount =
    data.aptitudeSets?.reduce(
      (acc, st) => acc + st.sections.reduce((s, sec) => s + sec.questions.length, 0),
      0
    ) ?? 0;
  return data.threeMarks.length + data.sixMarks.length + data.mcqs.length + aptSetCount;
}

function getSubjectPills(data: SubjectData) {
  const pills: string[] = [];
  if (data.threeMarks.length) pills.push(`${data.threeMarks.length} 3M`);
  if (data.sixMarks.length) pills.push(`${data.sixMarks.length} 6M`);
  if (data.mcqs.length) pills.push(`${data.mcqs.length} MCQs`);
  if (data.samplePapers.length) pills.push(`${data.samplePapers.length} Papers`);
  if (data.aptitudeSets?.length) pills.push(`${data.aptitudeSets.length} Sets`);
  return pills;
}

interface CarouselCardProps {
  subject: (typeof SUBJECTS)[number];
  idx: number;
  activePos: MotionValue<number>;
  data: SubjectData;
  days: number;
  isActive: boolean;
  isNext: boolean;
  spacing: number;
  onClick: () => void;
}

function CarouselCard({
  subject,
  idx,
  activePos,
  data,
  days,
  isActive,
  isNext,
  spacing,
  onClick,
}: CarouselCardProps) {
  const rel = useTransform(activePos, (p) => idx - p);
  const x = useTransform(rel, (v) => v * spacing);
  const y = useTransform(rel, [-2, -1, 0, 1, 2], [24, 8, -6, 8, 24]);
  const z = useTransform(rel, [-2, -1, 0, 1, 2], [-170, -70, 60, -70, -170]);
  const rotateY = useTransform(rel, [-2, -1, 0, 1, 2], [20, 12, 0, -12, -20]);
  const scale = useTransform(rel, [-2.5, -1, 0, 1, 2.5], [0.76, 0.88, 1.03, 0.88, 0.76]);
  const opacity = useTransform(rel, [-2.7, -1.8, -1, 0, 1, 1.8, 2.7], [0, 0.5, 0.92, 1, 0.92, 0.5, 0]);
  const glowOpacity = useTransform(rel, [-0.62, 0, 0.62], [0, 1, 0]);
  const zIndex = useTransform(rel, (v) => Math.round(50 - Math.abs(v) * 12));

  const totalQs = getQuestionTotal(data);
  const pills = getSubjectPills(data);

  return (
    <motion.div
      style={{
        x,
        y,
        z,
        rotateY,
        scale,
        opacity,
        zIndex,
        transformStyle: 'preserve-3d',
      }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      role="button"
      tabIndex={isActive ? 0 : -1}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className="absolute w-[285px] sm:w-[305px] h-[390px] sm:h-[420px] cursor-pointer select-none overflow-hidden rounded-[26px] border border-stone-300/80 dark:border-white/10 bg-white/95 dark:bg-[#111114]/95 text-stone-900 dark:text-zinc-100 shadow-2xl transition-colors"
    >
      {/* Active focal terracotta editorial layer — crossfades smoothly on scroll */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#D94E1F] via-[#A3310F] to-[#1E0B06]"
      />
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-orange-300/35 rounded-[26px]"
      />

      <div
        className={`relative z-10 h-full flex flex-col justify-between p-5 ${
          isActive ? 'text-white' : ''
        }`}
      >
        {/* Top Row */}
        <div className="flex items-center justify-between gap-2">
          {isActive ? (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-white/95">
              <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_#fff]" />
              {isNext ? 'NEXT UP' : `0${idx + 1} · ACTIVE`}
            </span>
          ) : (
            <span className="inline-flex items-center justify-center h-6 w-6 rounded-full border border-stone-300 dark:border-white/20 text-[10px] font-mono">
              0{idx + 1}
            </span>
          )}

          <span
            className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${
              isActive
                ? 'bg-black/25 text-white border border-white/15'
                : 'border border-stone-200 dark:border-white/15 text-stone-600 dark:text-zinc-300'
            }`}
          >
            {subject.paperCode}
          </span>
        </div>

        {/* Center Editorial Content */}
        <div className="flex-1 flex flex-col justify-center">
          {!isActive && (
            <div className="flex items-center -space-x-2 mb-4">
              <span className="h-7 w-7 rounded-full border border-stone-200 dark:border-zinc-900 bg-stone-900 dark:bg-zinc-200 text-white dark:text-zinc-900 text-[10px] font-mono font-bold flex items-center justify-center">
                {data.threeMarks.length || data.aptitudeSets?.length || '—'}
              </span>
              <span className="h-7 w-7 rounded-full border border-stone-200 dark:border-zinc-900 bg-orange-600 text-white text-[10px] font-mono font-bold flex items-center justify-center">
                {data.sixMarks.length || 'DI'}
              </span>
              <span className="h-7 w-7 rounded-full border border-stone-200 dark:border-zinc-900 bg-stone-200 dark:bg-zinc-700 text-stone-800 dark:text-zinc-100 text-[10px] font-mono font-bold flex items-center justify-center">
                {data.mcqs.length}
              </span>
            </div>
          )}

          <div
            className={`font-mono text-[10px] uppercase tracking-[0.2em] mb-1.5 ${
              isActive ? 'text-orange-100/85' : 'text-stone-400 dark:text-zinc-500'
            }`}
          >
            {days > 0 ? `IN ${days} DAYS` : days === 0 ? 'TODAY' : 'COMPLETED'} ·{' '}
            {subject.examDateDisplay}
          </div>

          <h2
            className={`font-display tracking-tight leading-[1.04] ${
              isActive ? 'text-[38px] text-white' : 'text-[29px]'
            }`}
          >
            {subject.shortName}
          </h2>

          <p
            className={`mt-1.5 text-sm font-medium leading-snug ${
              isActive ? 'text-orange-50/95' : 'text-stone-700 dark:text-zinc-300'
            }`}
          >
            {subject.name}
          </p>

          <p
            className={`mt-2 text-xs leading-relaxed line-clamp-2 ${
              isActive ? 'text-orange-100/80' : 'text-stone-500 dark:text-zinc-400'
            }`}
          >
            {subject.description}
          </p>
        </div>

        {/* Footer Pill Row */}
        <div>
          <div
            className={`pt-3 border-t flex items-center justify-between gap-2 ${
              isActive ? 'border-white/15' : 'border-stone-200 dark:border-white/10'
            }`}
          >
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-mono ${
                isActive
                  ? 'bg-black/30 text-white/95 border border-white/15'
                  : 'bg-stone-100 dark:bg-white/5 text-stone-600 dark:text-zinc-300 border border-stone-200 dark:border-white/10'
              }`}
            >
              {totalQs} Questions
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-semibold ${
                isActive
                  ? 'bg-white text-zinc-950'
                  : 'border border-stone-300 dark:border-white/15 text-stone-800 dark:text-zinc-200'
              }`}
            >
              {isActive ? 'Open' : 'Focus'}
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {isActive && pills.length > 0 && (
            <div className="mt-2.5 text-[11px] font-mono text-orange-100/80">
              {pills.join(' · ')}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function getSpinState(p: number) {
  if (p <= 0.14) return { angle: 0, frontIdx: 0, backIdx: 1, activeIdx: 0 };
  const raw = Math.min(5, Math.max(0, ((p - 0.14) / 0.86) * 5));
  const k = Math.min(4, Math.floor(raw));
  const local = raw - k;
  const e = smoothstep((local - 0.14) / 0.72);
  const isEvenSeg = k % 2 === 0;
  const angle = isEvenSeg ? e * 180 : 180 - e * 180;
  const frontIdx = isEvenSeg ? k : k + 1;
  const backIdx = isEvenSeg ? k + 1 : k;
  const activeIdx = angle < 90 ? frontIdx : backIdx;
  return { angle, frontIdx, backIdx, activeIdx };
}

interface IndexCardFaceProps {
  subject: (typeof SUBJECTS)[number];
  idx: number;
  data: SubjectData;
  days: number;
  revisedIds: Record<string, boolean>;
  isNext: boolean;
  isBack?: boolean;
  isInteractive: boolean;
  onOpen: () => void;
}

function IndexCardFace({
  subject,
  idx,
  data,
  days,
  revisedIds,
  isNext,
  isBack = false,
  isInteractive,
  onOpen,
}: IndexCardFaceProps) {
  const theoryTotal = data.threeMarks.length + data.sixMarks.length;
  const theoryRevised =
    data.threeMarks.filter((q) => revisedIds[q.id]).length +
    data.sixMarks.filter((q) => revisedIds[q.id]).length;
  const progressPct =
    theoryTotal > 0 ? Math.round((theoryRevised / theoryTotal) * 100) : 0;

  const stats: { label: string; value: number }[] = [];
  if (data.threeMarks.length > 0) stats.push({ label: '3-Mark', value: data.threeMarks.length });
  if (data.sixMarks.length > 0) stats.push({ label: '6-Mark', value: data.sixMarks.length });
  if (data.mcqs.length > 0) stats.push({ label: 'MCQs', value: data.mcqs.length });
  if (data.samplePapers.length > 0) {
    stats.push({
      label: data.samplePapers.length === 1 ? 'Sample Paper' : 'Sample Papers',
      value: data.samplePapers.length,
    });
  }
  if (data.aptitudeSets?.length) {
    stats.push({ label: 'Practice Sets', value: data.aptitudeSets.length });
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      tabIndex={isInteractive ? 0 : -1}
      style={{
        transform: isBack ? 'rotateY(180deg)' : 'rotateY(0deg)',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
      className={`group absolute inset-0 w-full h-full text-left rounded-[30px] border overflow-hidden transition-colors shadow-[0_38px_100px_-28px_rgba(0,0,0,0.65)] flex flex-col justify-between ${
        isNext
          ? 'border-orange-400/50 bg-gradient-to-br from-[#C84418] via-[#7A240A] to-[#160A07] text-white'
          : 'border-stone-300/80 dark:border-white/15 bg-white dark:bg-[#0F0F12] text-stone-900 dark:text-white'
      }`}
    >
      {/* Subtle watermark index number */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-4 -top-8 font-display text-[170px] sm:text-[250px] leading-none select-none ${
          isNext ? 'text-white/[0.08]' : 'text-stone-900/[0.04] dark:text-white/[0.04]'
        }`}
      >
        0{idx + 1}
      </span>

      <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col justify-between flex-1 gap-6">
        {/* Top Row: Paper Code, Countdown & Date */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em]">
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

            <h3 className="font-display text-5xl sm:text-7xl lg:text-[84px] font-normal leading-[0.92] tracking-[-0.03em]">
              {subject.shortName}
            </h3>
            <p
              className={`text-base sm:text-xl font-medium tracking-tight ${
                isNext ? 'text-orange-50/95' : 'text-stone-700 dark:text-zinc-300'
              }`}
            >
              {subject.name}
            </p>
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
              {subject.examTime} · {days > 0 ? `in ${days}d` : days === 0 ? 'Today' : 'Done'}
            </div>
          </div>
        </div>

        {/* Bottom Row: Giant Stat Ledger + Open Action */}
        <div
          className={`pt-6 border-t flex flex-col md:flex-row md:items-end justify-between gap-6 ${
            isNext ? 'border-white/20' : 'border-stone-200 dark:border-white/10'
          }`}
        >
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-end gap-x-8 lg:gap-x-11 gap-y-4">
            {stats.map((st) => (
              <div key={st.label}>
                <div className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-none tabular-nums">
                  {st.value}
                </div>
                <div
                  className={`mt-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] ${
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
                  className={`font-display text-4xl sm:text-5xl lg:text-[54px] leading-none tabular-nums ${
                    isNext ? 'text-white' : 'text-orange-600 dark:text-orange-400'
                  }`}
                >
                  {progressPct}%
                </div>
                <div
                  className={`mt-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] ${
                    isNext ? 'text-orange-100/80' : 'text-stone-500 dark:text-zinc-400'
                  }`}
                >
                  Revised
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
            <span
              className={`font-mono text-xs uppercase tracking-[0.2em] ${
                isNext ? 'text-white/90' : 'text-stone-500 dark:text-zinc-400'
              }`}
            >
              Open Subject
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
            className={`h-full transition-all duration-500 ${isNext ? 'bg-white' : 'bg-orange-500'}`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}
    </button>
  );
}

interface ExamIndexSpinnerProps {
  subjectDataMap: Record<SubjectId, SubjectData>;
  revisedIds: Record<string, boolean>;
  nextExam: { subject: (typeof SUBJECTS)[number]; days: number } | null;
  getDaysLeft: (dateStr: string) => number;
  onOpenSubject: (id: SubjectId) => void;
}

function ExamIndexSpinner({
  subjectDataMap,
  revisedIds,
  nextExam,
  getDaysLeft,
  onOpenSubject,
}: ExamIndexSpinnerProps) {
  const lenis = useLenis();
  const trackRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const [faces, setFaces] = useState({ frontIdx: 0, backIdx: 1, activeIdx: 0 });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 64px', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 26,
    mass: 0.42,
  });

  // 1. Card glides in from the left side at start of The Exam Index
  const entryX = useTransform(smooth, [0, 0.14], ['-95%', '0%']);
  const entryOpacity = useTransform(smooth, [0, 0.09], [0.1, 1]);
  const entryScale = useTransform(smooth, [0, 0.14], [0.9, 1]);

  // 2. That same card spins back-and-forth around its Y-axis across all 6 subjects
  const spinRotateY = useTransform(smooth, (p) => getSpinState(p).angle);
  const spinProgress = useTransform(smooth, [0.14, 1], [0.05, 1]);

  useMotionValueEvent(smooth, 'change', (p) => {
    const next = getSpinState(p);
    setFaces((prev) =>
      prev.frontIdx === next.frontIdx &&
      prev.backIdx === next.backIdx &&
      prev.activeIdx === next.activeIdx
        ? prev
        : { frontIdx: next.frontIdx, backIdx: next.backIdx, activeIdx: next.activeIdx }
    );
  });

  const scrollToSubject = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(SUBJECTS.length - 1, idx));
    const targetP = clamped === 0 ? 0.14 : 0.14 + (clamped / (SUBJECTS.length - 1)) * 0.86;
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(el.offsetHeight - (window.innerHeight - 64), 1);
    const targetY = trackTop - 64 + targetP * scrollable;
    if (lenis) lenis.scrollTo(targetY, { duration: 0.65 });
    else window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const onTouchStart = (e: React.TouchEvent) => {
    swipeStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (swipeStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? swipeStartX.current) - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 48) {
      scrollToSubject(dx < 0 ? faces.activeIdx + 1 : faces.activeIdx - 1);
    }
  };

  const frontSub = SUBJECTS[faces.frontIdx] ?? SUBJECTS[0];
  const backSub = SUBJECTS[faces.backIdx] ?? SUBJECTS[1];

  return (
    <section ref={trackRef} className="relative h-[440vh] sm:h-[480vh]">
      <div
        className="sticky top-16 h-[calc(100svh-4rem)] min-h-[600px] flex flex-col justify-between py-6 sm:py-8"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Monumental Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200 dark:border-white/10 pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-orange-600 dark:text-orange-400">
              End-Sem Schedule · 29 Dec 2026 — 05 Jan 2027
            </p>
            <h2 className="mt-1 font-display text-4xl sm:text-6xl font-normal leading-none tracking-[-0.03em] text-stone-900 dark:text-white">
              The Exam Index
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSubject(faces.activeIdx - 1)}
              disabled={faces.activeIdx === 0}
              className="h-8 w-8 rounded-full border border-stone-300 dark:border-white/15 flex items-center justify-center text-stone-700 dark:text-zinc-200 disabled:opacity-30 hover:border-orange-500 transition-colors"
              aria-label="Previous paper"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-stone-500 dark:text-zinc-400 tabular-nums px-1">
              0{faces.activeIdx + 1} / 0{SUBJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToSubject(faces.activeIdx + 1)}
              disabled={faces.activeIdx === SUBJECTS.length - 1}
              className="h-8 w-8 rounded-full border border-stone-300 dark:border-white/15 flex items-center justify-center text-stone-700 dark:text-zinc-200 disabled:opacity-30 hover:border-orange-500 transition-colors"
              aria-label="Next paper"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Single Side-Entering, Scroll-Spinning Double-Faced 3D Card */}
        <div className="relative flex-1 flex items-center justify-center my-4 [perspective:1800px] overflow-x-clip">
          <motion.div
            style={{
              x: entryX,
              opacity: entryOpacity,
              scale: entryScale,
            }}
            className="w-full max-w-[920px] h-[410px] sm:h-[430px]"
          >
            <motion.div
              style={{
                rotateY: spinRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full h-full"
            >
              <IndexCardFace
                subject={frontSub}
                idx={faces.frontIdx}
                data={subjectDataMap[frontSub.id]}
                days={getDaysLeft(frontSub.examDate)}
                revisedIds={revisedIds}
                isNext={nextExam?.subject.id === frontSub.id}
                isInteractive={faces.activeIdx === faces.frontIdx}
                onOpen={() => onOpenSubject(frontSub.id)}
              />
              <IndexCardFace
                subject={backSub}
                idx={faces.backIdx}
                data={subjectDataMap[backSub.id]}
                days={getDaysLeft(backSub.examDate)}
                revisedIds={revisedIds}
                isNext={nextExam?.subject.id === backSub.id}
                isBack
                isInteractive={faces.activeIdx === faces.backIdx}
                onOpen={() => onOpenSubject(backSub.id)}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Subject Jump Tabs + Scroll Hairline */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto">
              {SUBJECTS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToSubject(idx)}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] transition-all shrink-0 ${
                    idx === faces.activeIdx
                      ? 'bg-orange-600 text-white font-semibold'
                      : 'text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  0{idx + 1} <span className="hidden sm:inline">{s.shortName}</span>
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-500 dark:text-zinc-400">
              <span className="sm:hidden">Swipe or scroll to spin</span>
              <span className="hidden sm:inline">Scroll down/up to spin</span>
            </span>
          </div>

          <div className="h-[2px] w-full rounded-full bg-stone-200 dark:bg-white/10 overflow-hidden">
            <motion.div
              style={{ scaleX: spinProgress, transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-orange-600 to-amber-400"
            />
          </div>
        </div>
      </div>
    </section>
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
  const [activeIdx, setActiveIdx] = useState(0);

  // Scroll-scrubbed progress driving the pinned horizontal carousel
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 64px', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.45,
  });

  const activePos = useTransform(smoothProgress, [0, 1], [0, SUBJECTS.length - 1]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);
  const tickerX = useTransform(smoothProgress, [0, 1], ['0%', '-18%']);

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
      lenis.scrollTo(targetY, { duration: 0.7 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const activeSubject = SUBJECTS[activeIdx] ?? SUBJECTS[0];

  return (
    <div className="space-y-12 sm:space-y-20">
      {/* Section 1: Sticky Scroll-Driven 3D Carousel Track */}
      <section ref={trackRef} className="relative h-[300vh] sm:h-[340vh]">
        <div className="sticky top-16 h-[calc(100svh-4rem)] min-h-[560px] flex flex-col justify-between py-6 sm:py-8">
          {/* Top Studio Live Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.85)]" />
                </span>
                <span className="text-sm sm:text-base font-medium tracking-tight text-stone-900 dark:text-zinc-100">
                  Live Subjects ({SUBJECTS.length})
                </span>
                <span className="font-mono text-xs text-stone-400 dark:text-zinc-500 tabular-nums">
                  0{activeIdx + 1} / 0{SUBJECTS.length}
                </span>
              </div>
              <p className="mt-0.5 pl-5 font-mono text-xs text-stone-500 dark:text-zinc-400">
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
                  <span className="font-mono text-[11px] opacity-65">
                    {nextExam.days === 0 ? 'Today' : `${nextExam.days}d`}
                  </span>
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
                title="Search questions (Ctrl/Cmd+K)"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Centered Scroll-Scrubbed Horizontal 3D Carousel Stage */}
          <div className="relative flex-1 flex items-center justify-center [perspective:1400px] overflow-x-clip">
            {/* Subtle scroll-drifting typographic rail behind cards */}
            <motion.div
              aria-hidden="true"
              style={{ x: tickerX }}
              className="pointer-events-none absolute whitespace-nowrap font-display text-[110px] sm:text-[180px] leading-none tracking-tight text-stone-900/[0.035] dark:text-white/[0.03] select-none"
            >
              DLD · DMS · NEXT.JS · DSA · APTITUDE · REACT NATIVE ·
            </motion.div>

            <div className="relative w-full h-[430px] flex items-center justify-center [transform-style:preserve-3d]">
              {SUBJECTS.map((s, idx) => (
                <CarouselCard
                  key={s.id}
                  subject={s}
                  idx={idx}
                  activePos={activePos}
                  data={subjectDataMap[s.id]}
                  days={getDaysLeft(s.examDate)}
                  isActive={idx === activeIdx}
                  isNext={nextExam?.subject.id === s.id}
                  spacing={315}
                  onClick={() => {
                    if (idx === activeIdx) onOpenSubject(s.id);
                    else scrollToCard(idx);
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Scroll Progress Hairline & Controls */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {SUBJECTS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIdx
                        ? 'w-7 bg-orange-500'
                        : 'w-2 bg-stone-300 dark:bg-white/20 hover:bg-stone-400 dark:hover:bg-white/40'
                    }`}
                    aria-label={`Scroll to ${s.shortName}`}
                  />
                ))}
              </div>

              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-stone-500 dark:text-zinc-400">
                <span>{activeIdx < SUBJECTS.length - 1 ? 'Scroll to glide' : 'Timetable below'}</span>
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

      {/* Section 2: Side-Entering, Scroll-Spinning Exam Index Card */}
      <ExamIndexSpinner
        subjectDataMap={subjectDataMap}
        revisedIds={revisedIds}
        nextExam={nextExam}
        getDaysLeft={getDaysLeft}
        onOpenSubject={onOpenSubject}
      />
    </div>
  );
}
