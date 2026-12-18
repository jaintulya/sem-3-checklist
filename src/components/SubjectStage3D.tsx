import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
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
  const roadmapRef = useRef<HTMLDivElement>(null);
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

  // Scroll-linked parallax for the timetable section below
  const { scrollYProgress: roadmapScroll } = useScroll({
    target: roadmapRef,
    offset: ['start end', 'end start'],
  });
  const smoothRoadmap = useSpring(roadmapScroll, { stiffness: 130, damping: 24 });
  const roadmapHeaderY = useTransform(smoothRoadmap, [0, 0.5], [28, 0]);
  const roadmapGridY = useTransform(smoothRoadmap, [0, 1], [24, -18]);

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

      {/* Section 2: Scroll-Choreographed Exam Timetable & Modules Grid */}
      <section ref={roadmapRef} className="space-y-6 pb-8">
        <motion.div
          style={{ y: roadmapHeaderY }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200 dark:border-white/10 pb-5"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
              End-Sem Schedule · All 6 Subjects
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-normal tracking-tight text-stone-900 dark:text-zinc-100">
              Exam Timetable & Modules
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-zinc-400">
            Click any subject card to study 3-Mark, 6-Mark, MCQs & Papers.
          </p>
        </motion.div>

        <motion.div
          style={{ y: roadmapGridY, transformPerspective: 1200 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {SUBJECTS.map((s, idx) => {
            const data = subjectDataMap[s.id];
            const days = getDaysLeft(s.examDate);
            const theoryTotal = data.threeMarks.length + data.sixMarks.length;
            const theoryRevised =
              data.threeMarks.filter((q) => revisedIds[q.id]).length +
              data.sixMarks.filter((q) => revisedIds[q.id]).length;
            const progressPct =
              theoryTotal > 0 ? Math.round((theoryRevised / theoryTotal) * 100) : 0;
            const pills = getSubjectPills(data);
            const isNext = nextExam?.subject.id === s.id;

            return (
              <motion.button
                key={s.id}
                type="button"
                initial={{ opacity: 0, y: 28, rotateX: 9 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.38,
                  delay: (idx % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4, scale: 1.01 }}
                onClick={() => onOpenSubject(s.id)}
                className={`relative overflow-hidden group text-left rounded-2xl border p-5 flex flex-col justify-between transition-colors backdrop-blur-xl ${
                  isNext
                    ? 'border-orange-500/40 bg-white dark:bg-[#151211]/95 hover:border-orange-500/70'
                    : 'border-stone-200 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 hover:border-stone-400 dark:hover:border-white/25'
                }`}
              >
                {theoryTotal > 0 && progressPct > 0 && (
                  <span
                    className="absolute top-0 left-0 h-0.5 bg-orange-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-stone-200 dark:border-white/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-stone-500 dark:text-zinc-400">
                      {s.paperCode}
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isNext
                          ? 'text-orange-600 dark:text-orange-400 font-semibold'
                          : 'text-stone-500 dark:text-zinc-400'
                      }`}
                    >
                      {days > 0 ? `${days}d left` : days === 0 ? 'Today' : 'Done'}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-stone-900 dark:text-zinc-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                    {s.shortName} · {s.name}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-stone-500 dark:text-zinc-400 line-clamp-2">
                    {s.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-stone-100 dark:border-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-xs font-semibold text-stone-900 dark:text-zinc-100">
                        {s.examDateDisplay}
                      </div>
                      <div className="font-mono text-[11px] text-stone-500 dark:text-zinc-400 mt-0.5">
                        {s.examTime}
                      </div>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 dark:border-white/10 text-stone-500 dark:text-zinc-300 group-hover:bg-stone-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-zinc-950 transition-colors shrink-0">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="mt-2.5 text-[11px] font-mono text-stone-400 dark:text-zinc-500 tabular-nums">
                    {pills.join(' · ')}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
}
