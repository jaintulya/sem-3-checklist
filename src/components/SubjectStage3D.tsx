import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useLenis } from 'lenis/react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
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
  const baseRotateY = useTransform(rel, [-2, -1, 0, 1, 2], [20, 12, 0, -12, -20]);
  const scale = useTransform(rel, [-2.5, -1, 0, 1, 2.5], [0.76, 0.88, 1.04, 0.88, 0.76]);
  const opacity = useTransform(rel, [-2.7, -1.8, -1, 0, 1, 1.8, 2.7], [0, 0.5, 0.92, 1, 0.92, 0.5, 0]);
  const glowOpacity = useTransform(rel, [-0.62, 0, 0.62], [0, 1, 0]);
  const zIndex = useTransform(rel, (v) => Math.round(50 - Math.abs(v) * 12));

  // Pointer-driven micro 3D tilt + spotlight (GPU-only motion values)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spotX = useMotionValue(150);
  const spotY = useMotionValue(180);
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), { stiffness: 220, damping: 24 });
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), { stiffness: 220, damping: 24 });
  const rotateY = useTransform([baseRotateY, tiltY], ([b, t]) => Number(b) + (isActive ? Number(t) : 0));
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${spotX}px ${spotY}px, rgba(255,255,255,0.18), transparent 70%)`;

  const totalQs = getQuestionTotal(data);
  const pills = getSubjectPills(data);

  return (
    <motion.div
      style={{
        x,
        y,
        z,
        rotateY,
        rotateX: isActive ? tiltX : 0,
        scale,
        opacity,
        zIndex,
        transformStyle: 'preserve-3d',
      }}
      onPointerMove={(e) => {
        if (!isActive) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        spotX.set(lx);
        spotY.set(ly);
        pointerX.set(lx / Math.max(rect.width, 1) - 0.5);
        pointerY.set(ly / Math.max(rect.height, 1) - 0.5);
      }}
      onPointerLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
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
      className="group absolute w-[285px] sm:w-[305px] h-[390px] sm:h-[420px] cursor-pointer select-none overflow-hidden rounded-[26px] border border-stone-300/80 dark:border-white/10 bg-white/95 dark:bg-[#111114]/95 text-stone-900 dark:text-zinc-100 shadow-2xl transition-colors"
    >
      {/* Pointer spotlight sheen */}
      {isActive && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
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

interface PathCardProps {
  subject: (typeof SUBJECTS)[number];
  idx: number;
  data: SubjectData;
  days: number;
  revisedIds: Record<string, boolean>;
  isNext: boolean;
  onOpen: () => void;
}

function PathCard({
  subject,
  idx,
  data,
  days,
  revisedIds,
  isNext,
  onOpen,
}: PathCardProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const fromRight = idx % 2 === 0; // 01 Right, 02 Left, 03 Right, 04 Left, 05 Right, 06 Left

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 98%', 'center 54%', 'end 2%'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 145, damping: 24, mass: 0.42 });

  // Continuous scroll-scrubbed 3D alternating entrance + depth-of-field recede on exit
  const x = useTransform(smooth, [0, 0.45, 0.78, 1], [fromRight ? 108 : -108, 0, 0, fromRight ? 18 : -18]);
  const y = useTransform(smooth, [0, 0.45, 0.78, 1], [18, 0, 0, -16]);
  const rotate = useTransform(smooth, [0, 0.45, 1], [fromRight ? 3.2 : -3.2, 0, fromRight ? -0.6 : 0.6]);
  const rotateY = useTransform(smooth, [0, 0.45, 0.8, 1], [fromRight ? -16 : 16, 0, 0, fromRight ? 5 : -5]);
  const rotateX = useTransform(smooth, [0, 0.45, 1], [9, 0, -3]);
  const opacity = useTransform(smooth, [0, 0.28, 0.46, 0.76, 1], [0.1, 0.82, 1, 1, 0.56]);
  const scale = useTransform(smooth, [0, 0.46, 0.76, 1], [0.91, 1, 1, 0.96]);
  const clipPath = useTransform(smooth, [0, 0.4], [
    fromRight
      ? 'inset(0% 0% 0% 18% round 26px)'
      : 'inset(0% 18% 0% 0% round 26px)',
    'inset(0% 0% 0% 0% round 26px)',
  ]);
  const shimmerX = useTransform(smooth, [0.22, 0.68], ['-120%', '165%']);
  const innerY = useTransform(smooth, [0, 0.46, 1], [22, 0, -8]);
  const dotScale = useTransform(smooth, [0.08, 0.36, 0.78, 1], [0.68, 1.2, 1.08, 0.88]);
  const dotGlow = useTransform(smooth, [0.08, 0.36, 0.8, 1], [0, 1, 0.85, 0.3]);
  const connectorScale = useTransform(smooth, [0.14, 0.42], [0, 1]);

  // Cursor spotlight sheen (GPU-only)
  const spotX = useMotionValue(220);
  const spotY = useMotionValue(120);
  const cardSpotlight = useMotionTemplate`radial-gradient(300px circle at ${spotX}px ${spotY}px, rgba(249,115,22,0.14), transparent 70%)`;

  const theoryTotal = data.threeMarks.length + data.sixMarks.length;
  const theoryRevised =
    data.threeMarks.filter((q) => revisedIds[q.id]).length +
    data.sixMarks.filter((q) => revisedIds[q.id]).length;
  const progressPct =
    theoryTotal > 0 ? Math.round((theoryRevised / theoryTotal) * 100) : 0;

  const stats: { label: string; value: number }[] = [];
  if (data.threeMarks.length > 0) stats.push({ label: '3M', value: data.threeMarks.length });
  if (data.sixMarks.length > 0) stats.push({ label: '6M', value: data.sixMarks.length });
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

  return (
    <div
      ref={rowRef}
      className="relative grid grid-cols-1 md:grid-cols-2 items-center"
    >
      {/* Center Path Node Marker (Left-aligned on mobile) */}
      <div
        aria-hidden="true"
        className="absolute left-4 md:left-1/2 top-10 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center"
      >
        <motion.span
          style={{ scale: dotScale, opacity: dotGlow }}
          className="absolute h-10 w-10 rounded-full bg-orange-500/25 blur-sm"
        />
        <motion.span
          style={{ scale: dotScale }}
          className={`relative h-8 w-8 rounded-full border flex items-center justify-center font-mono text-[10px] font-semibold transition-colors ${
            isNext
              ? 'bg-orange-600 border-orange-400 text-white shadow-[0_0_20px_rgba(234,88,12,0.75)]'
              : 'bg-[#FAF8F4] dark:bg-[#09090B] border-orange-500/70 text-orange-600 dark:text-orange-400'
          }`}
        >
          0{idx + 1}
        </motion.span>
      </div>

      {/* Animated Horizontal Connector Arm (Desktop) */}
      <motion.span
        aria-hidden="true"
        style={{
          scaleX: connectorScale,
          transformOrigin: fromRight ? 'left center' : 'right center',
        }}
        className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[2px] w-14 lg:w-16 bg-gradient-to-r from-orange-500/80 to-amber-400/50 z-10 ${
          fromRight ? 'left-1/2' : 'right-1/2'
        }`}
      />

      {/* Alternating Card Placement: Right on even indices (0,2,4), Left on odd indices (1,3,5) */}
      <motion.div
        style={{ x, y, rotate, rotateY, rotateX, opacity, scale, clipPath, transformPerspective: 1300 }}
        whileHover={{ y: -6, scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className={`pl-12 md:pl-0 ${
          fromRight ? 'md:col-start-2 md:pl-14 lg:pl-16' : 'md:col-start-1 md:pr-14 lg:pr-16'
        }`}
      >
        <button
          type="button"
          onClick={onOpen}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            spotX.set(e.clientX - rect.left);
            spotY.set(e.clientY - rect.top);
          }}
          className={`group relative w-full text-left rounded-[26px] border overflow-hidden transition-colors duration-300 backdrop-blur-xl ${
            isNext
              ? 'border-orange-500/50 bg-gradient-to-br from-[#C84418] via-[#7A240A] to-[#160A07] text-white shadow-[0_24px_70px_-20px_rgba(234,88,12,0.45)]'
              : 'border-stone-300/80 dark:border-white/12 bg-white/95 dark:bg-[#0F0F12]/95 text-stone-900 dark:text-white hover:border-orange-500/55 shadow-xl'
          }`}
        >
          {/* Scroll-driven diagonal glass sheen sweep */}
          <motion.div
            aria-hidden="true"
            style={{ x: shimmerX }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
          {/* Hover Spotlight Glow */}
          <motion.div
            aria-hidden="true"
            style={{ background: cardSpotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <motion.div style={{ y: innerY }} className="relative z-10 p-6 sm:p-8 space-y-6">
            {/* Top Row: Paper Code & Countdown */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span
                  className={
                    isNext ? 'text-orange-100' : 'text-stone-500 dark:text-zinc-400'
                  }
                >
                  {subject.paperCode}
                </span>
                <span className="opacity-40">·</span>
                <span
                  className={
                    isNext
                      ? 'font-semibold text-white'
                      : 'text-orange-600 dark:text-orange-400 font-medium'
                  }
                >
                  {isNext
                    ? 'Next Exam'
                    : days > 0
                      ? `In ${days}d`
                      : days === 0
                        ? 'Today'
                        : 'Done'}
                </span>
              </div>

              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-12 ${
                  isNext
                    ? 'border-white/30 bg-white text-zinc-950'
                    : 'border-stone-300 dark:border-white/15 text-stone-900 dark:text-white group-hover:bg-orange-600 group-hover:border-orange-600 group-hover:text-white'
                }`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            {/* Center Oversized Subject Name + Exam Date */}
            <div>
              <h3 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-normal leading-[0.94] tracking-[-0.03em]">
                {subject.shortName}
              </h3>
              <p
                className={`mt-1.5 text-sm sm:text-base font-medium ${
                  isNext ? 'text-orange-50/90' : 'text-stone-600 dark:text-zinc-300'
                }`}
              >
                {subject.name}
              </p>

              <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <span className="font-display text-2xl sm:text-3xl leading-none tabular-nums">
                  {subject.examDateDisplay}
                </span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isNext ? 'text-orange-100/80' : 'text-stone-500 dark:text-zinc-400'
                  }`}
                >
                  {subject.examTime}
                </span>
              </div>
            </div>

            {/* Bottom Stat Ledger */}
            <div
              className={`pt-4 border-t flex flex-wrap items-end gap-x-6 gap-y-3 ${
                isNext ? 'border-white/20' : 'border-stone-200 dark:border-white/10'
              }`}
            >
              {stats.map((st) => (
                <div key={st.label}>
                  <div className="font-display text-3xl sm:text-4xl leading-none tabular-nums">
                    {st.value}
                  </div>
                  <div
                    className={`mt-1 font-mono text-[10px] uppercase tracking-[0.18em] ${
                      isNext ? 'text-orange-100/80' : 'text-stone-500 dark:text-zinc-400'
                    }`}
                  >
                    {st.label}
                  </div>
                </div>
              ))}
              {theoryTotal > 0 && (
                <div className="ml-auto text-right">
                  <div
                    className={`font-display text-2xl sm:text-3xl leading-none tabular-nums ${
                      isNext ? 'text-white' : 'text-orange-600 dark:text-orange-400'
                    }`}
                  >
                    {progressPct}%
                  </div>
                  <div
                    className={`mt-1 font-mono text-[10px] uppercase tracking-[0.18em] ${
                      isNext ? 'text-orange-100/80' : 'text-stone-500 dark:text-zinc-400'
                    }`}
                  >
                    Done
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Bottom Progress Hairline */}
          {theoryTotal > 0 && (
            <div className="h-[2.5px] w-full bg-black/10 dark:bg-white/10">
              <div
                className={`h-full transition-all duration-500 ${
                  isNext ? 'bg-white' : 'bg-orange-500'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}
        </button>
      </motion.div>
    </div>
  );
}

interface ExamIndexPathProps {
  subjectDataMap: Record<SubjectId, SubjectData>;
  revisedIds: Record<string, boolean>;
  nextExam: { subject: (typeof SUBJECTS)[number]; days: number } | null;
  getDaysLeft: (dateStr: string) => number;
  onOpenSubject: (id: SubjectId) => void;
}

function ExamIndexPath({
  subjectDataMap,
  revisedIds,
  nextExam,
  getDaysLeft,
  onOpenSubject,
}: ExamIndexPathProps) {
  const pathRef = useRef<HTMLDivElement>(null);
  const [pathPct, setPathPct] = useState(0);
  const { scrollYProgress } = useScroll({
    target: pathRef,
    offset: ['start 72%', 'end 68%'],
  });
  const smoothPath = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });
  const runnerTop = useTransform(smoothPath, [0, 1], ['0%', '100%']);
  const runnerX = useTransform(smoothPath, (p) => Math.sin(p * Math.PI * 6) * 34);
  const runnerOpacity = useTransform(smoothPath, [0, 0.04, 0.96, 1], [0, 1, 1, 0.3]);
  const compassRotate = useTransform(smoothPath, [0, 1], [0, 360]);
  const watermarkX = useTransform(smoothPath, [0, 1], ['6%', '-12%']);

  useMotionValueEvent(smoothPath, 'change', (v) => {
    const rounded = Math.round(Math.max(0, Math.min(1, v)) * 100);
    setPathPct((prev) => (prev === rounded ? prev : rounded));
  });

  const windingPath =
    'M 60 0 C 110 95, 110 125, 60 200 C 10 275, 10 325, 60 400 C 110 475, 110 525, 60 600 C 10 675, 10 725, 60 800 C 110 875, 110 925, 60 1000 C 10 1075, 10 1125, 60 1200';

  return (
    <section className="relative pb-24 space-y-12 sm:space-y-16 overflow-x-clip">
      {/* Subtle drifting editorial watermark */}
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none absolute top-40 -left-10 whitespace-nowrap font-display text-[130px] sm:text-[210px] leading-none text-stone-900/[0.025] dark:text-white/[0.022] select-none"
      >
        SCHEDULE · EXAM INDEX · TIMETABLE
      </motion.div>

      {/* Monumental Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 border-b border-stone-200 dark:border-white/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 text-left"
      >
        <div>
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] text-orange-600 dark:text-orange-400">
            End-Sem Journey · 29 Dec 2026 — 05 Jan 2027
          </p>
          <h2 className="mt-3 font-display text-5xl sm:text-7xl lg:text-[90px] font-normal leading-[0.94] tracking-[-0.03em] text-stone-900 dark:text-white overflow-hidden">
            <motion.span
              initial={{ y: '105%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              The Exam Index
            </motion.span>
          </h2>
          <p className="mt-3 max-w-lg text-sm sm:text-base text-stone-500 dark:text-zinc-400">
            Follow the path down through all 6 papers with exact dates, 3M, 6M, MCQs, and sample papers.
          </p>
        </div>
        {/* Rotating Scroll Compass Telemetry Badge */}
        <div className="relative h-16 w-16 shrink-0 flex items-center justify-center">
          <motion.svg
            viewBox="0 0 64 64"
            style={{ rotate: compassRotate }}
            className="absolute inset-0 w-full h-full text-orange-500/75"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle cx="32" cy="4" r="2.5" fill="currentColor" />
          </motion.svg>
          <span className="font-mono text-xs font-semibold text-orange-600 dark:text-orange-400 tabular-nums">
            {String(pathPct).padStart(2, '0')}%
          </span>
        </div>
      </motion.div>

      {/* Scroll-Drawn Path + Alternating Right / Left Cards */}
      <div ref={pathRef} className="relative py-6">
        {/* Desktop Winding S-Curve SVG Path */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 1200"
          preserveAspectRatio="none"
          className="hidden md:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 h-full w-28 overflow-visible"
        >
          <path
            d={windingPath}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-stone-300/60 dark:text-white/10"
          />
          {/* Ambient glow aura layer under active path */}
          <motion.path
            d={windingPath}
            fill="none"
            stroke="#f97316"
            strokeWidth="12"
            strokeLinecap="round"
            opacity={0.18}
            style={{ pathLength: smoothPath }}
          />
          <motion.path
            d={windingPath}
            fill="none"
            stroke="url(#examPathGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ pathLength: smoothPath }}
          />
          <defs>
            <linearGradient id="examPathGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ea580c" />
              <stop offset="55%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>
        </svg>

        {/* Mobile Vertical Track Line */}
        <div
          aria-hidden="true"
          className="md:hidden pointer-events-none absolute left-4 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-stone-300/60 dark:bg-white/10 rounded-full overflow-hidden"
        >
          <motion.div
            style={{ scaleY: smoothPath, transformOrigin: 'top center' }}
            className="w-full h-full bg-gradient-to-b from-orange-600 via-orange-500 to-amber-400"
          />
        </div>

        {/* Travelling Glowing Beacon Dot following the winding S-curve tip */}
        <motion.div
          aria-hidden="true"
          style={{ top: runnerTop, opacity: runnerOpacity }}
          className="pointer-events-none absolute left-4 md:left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
        >
          <motion.span
            style={{ x: runnerX }}
            className="hidden md:block h-3.5 w-3.5 rounded-full bg-orange-400 shadow-[0_0_24px_8px_rgba(249,115,22,0.8)]"
          />
          <span className="md:hidden block h-3.5 w-3.5 rounded-full bg-orange-400 shadow-[0_0_20px_6px_rgba(249,115,22,0.75)]" />
        </motion.div>

        {/* 6 Alternating Subject Cards */}
        <div className="relative z-10 space-y-10 sm:space-y-14 md:space-y-16">
          {SUBJECTS.map((s, idx) => (
            <PathCard
              key={s.id}
              subject={s}
              idx={idx}
              data={subjectDataMap[s.id]}
              days={getDaysLeft(s.examDate)}
              revisedIds={revisedIds}
              isNext={nextExam?.subject.id === s.id}
              onOpen={() => onOpenSubject(s.id)}
            />
          ))}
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
  const tickerXRev = useTransform(smoothProgress, [0, 1], ['-14%', '6%']);
  const haloScale = useTransform(smoothProgress, [0, 0.5, 1], [0.85, 1.15, 0.9]);
  const scrollVelocity = useVelocity(smoothProgress);
  const deckSkew = useSpring(useTransform(scrollVelocity, [-1.2, 0, 1.2], [-3.2, 0, 3.2]), {
    stiffness: 180,
    damping: 26,
  });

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
            {/* Ambient expandable spotlight halo behind centered card */}
            <motion.div
              aria-hidden="true"
              style={{ scale: haloScale }}
              className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] rounded-full bg-orange-500/12 blur-[90px]"
            />
            {/* Counter-drifting typographic rails behind cards */}
            <motion.div
              aria-hidden="true"
              style={{ x: tickerX }}
              className="pointer-events-none absolute -translate-y-24 whitespace-nowrap font-display text-[105px] sm:text-[170px] leading-none tracking-tight text-stone-900/[0.035] dark:text-white/[0.03] select-none"
            >
              DLD · DMS · NEXT.JS · DSA · APTITUDE · REACT NATIVE ·
            </motion.div>
            <motion.div
              aria-hidden="true"
              style={{ x: tickerXRev }}
              className="pointer-events-none absolute translate-y-28 whitespace-nowrap font-display text-[95px] sm:text-[155px] leading-none tracking-tight text-orange-600/[0.04] dark:text-orange-400/[0.035] select-none"
            >
              BECE0301 · BECE0302 · BECE0303 · BECE0304 · BECE0305 · BECE0306 ·
            </motion.div>

            <motion.div
              style={{ skewX: deckSkew, transformStyle: 'preserve-3d' }}
              className="relative w-full h-[430px] flex items-center justify-center"
            >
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
            </motion.div>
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

      {/* Section 2: Scroll-Drawn Path with Alternating Right/Left Cards */}
      <ExamIndexPath
        subjectDataMap={subjectDataMap}
        revisedIds={revisedIds}
        nextExam={nextExam}
        getDaysLeft={getDaysLeft}
        onOpenSubject={onOpenSubject}
      />
    </div>
  );
}
