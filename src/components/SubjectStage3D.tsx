import { ArrowRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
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
  const initialFocus = nextExam
    ? Math.max(
        0,
        SUBJECTS.findIndex((s) => s.id === nextExam.subject.id)
      )
    : 0;
  const [focusedIdx, setFocusedIdx] = useState(initialFocus);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const stageSectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageSectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const stageRotateX = useTransform(smoothProgress, [0, 0.5, 1], [6, 0, -8]);
  const stageY = useTransform(smoothProgress, [0, 0.5, 1], [16, 0, -32]);
  const stageScale = useTransform(smoothProgress, [0, 0.45, 1], [0.97, 1, 0.94]);

  const roadmapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: roadmapScroll } = useScroll({
    target: roadmapRef,
    offset: ['start end', 'end start'],
  });
  const smoothRoadmap = useSpring(roadmapScroll, { stiffness: 140, damping: 26 });
  const roadmapY = useTransform(smoothRoadmap, [0, 1], [18, -14]);

  const focusedSubject = SUBJECTS[focusedIdx] ?? SUBJECTS[0];

  const handleStagePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  const stepFocus = (delta: number) => {
    setFocusedIdx((prev) => (prev + delta + SUBJECTS.length) % SUBJECTS.length);
  };

  const getWrappedOffset = (idx: number) => {
    let diff = idx - focusedIdx;
    const half = Math.floor(SUBJECTS.length / 2);
    if (diff > half) diff -= SUBJECTS.length;
    if (diff < -half) diff += SUBJECTS.length;
    return diff;
  };

  const getQuestionTotal = (data: SubjectData) => {
    const aptSetCount =
      data.aptitudeSets?.reduce(
        (acc, st) => acc + st.sections.reduce((s, sec) => s + sec.questions.length, 0),
        0
      ) ?? 0;
    return data.threeMarks.length + data.sixMarks.length + data.mcqs.length + aptSetCount;
  };

  const getSubjectPills = (data: SubjectData) => {
    const pills: string[] = [];
    if (data.threeMarks.length) pills.push(`${data.threeMarks.length} 3M`);
    if (data.sixMarks.length) pills.push(`${data.sixMarks.length} 6M`);
    if (data.mcqs.length) pills.push(`${data.mcqs.length} MCQs`);
    if (data.samplePapers.length) pills.push(`${data.samplePapers.length} Papers`);
    if (data.aptitudeSets?.length) pills.push(`${data.aptitudeSets.length} Sets`);
    return pills;
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Section 1: Reference Studio Live Bar + Elevated 3D Perspective Stage */}
      <section ref={stageSectionRef} className="space-y-6">
        {/* Top Live Channel / Studio Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.85)]" />
              </span>
              <span className="text-sm sm:text-base font-medium tracking-tight text-stone-900 dark:text-zinc-100">
                Live Subjects ({SUBJECTS.length})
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
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 dark:border-white/15 bg-white/80 dark:bg-zinc-900/70 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-stone-800 dark:text-zinc-200 hover:border-orange-500/60 dark:hover:border-orange-400/50 transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span>Next: {nextExam.subject.shortName}</span>
                <span className="font-mono text-[11px] opacity-65">
                  {nextExam.days === 0 ? 'Today' : `${nextExam.days}d`}
                </span>
              </button>
            )}

            <div className="inline-flex items-center rounded-full border border-stone-300 dark:border-white/15 bg-white/80 dark:bg-zinc-900/70 backdrop-blur-md p-0.5">
              <button
                type="button"
                onClick={() => stepFocus(-1)}
                className="rounded-full p-1.5 text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors"
                aria-label="Previous subject card"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-mono text-[11px] text-stone-600 dark:text-zinc-300 tabular-nums">
                {focusedSubject.shortName}
              </span>
              <button
                type="button"
                onClick={() => stepFocus(1)}
                className="rounded-full p-1.5 text-stone-600 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-white/10 transition-colors"
                aria-label="Next subject card"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenSearch}
              className="h-8 w-8 rounded-full border border-stone-300 dark:border-white/15 bg-white/80 dark:bg-zinc-900/70 backdrop-blur-md flex items-center justify-center text-stone-700 dark:text-zinc-200 hover:border-stone-400 dark:hover:border-white/30 transition-colors"
              aria-label="Open global search"
              title="Search questions (Ctrl/Cmd+K)"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3D Scroll-Driven Perspective Stage */}
        <motion.div
          style={{
            rotateX: stageRotateX,
            y: stageY,
            scale: stageScale,
            transformPerspective: 1400,
          }}
          onPointerMove={handleStagePointer}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          className="relative py-4 sm:py-8"
        >
          {/* Desktop / Tablet 3D Spatial Deck */}
          <div className="hidden md:flex items-center justify-center relative h-[430px] select-none [perspective:1400px]">
            {SUBJECTS.map((s, idx) => {
              const offset = getWrappedOffset(idx);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isVisible = absOffset <= 2;
              const data = subjectDataMap[s.id];
              const days = getDaysLeft(s.examDate);
              const totalQs = getQuestionTotal(data);
              const pills = getSubjectPills(data);

              const xPx = offset * 270;
              const zPx = isCenter ? 70 : -absOffset * 95;
              const rotateY = isCenter ? tilt.ry : offset * -14;
              const rotateX = isCenter ? tilt.rx : 0;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.88 : 0.76;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.94 : absOffset === 2 ? 0.55 : 0;
              const zIndex = isVisible ? 30 - absOffset * 10 : 0;

              return (
                <motion.div
                  key={s.id}
                  initial={false}
                  animate={{
                    x: xPx,
                    z: zPx,
                    rotateY,
                    rotateX,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex,
                    transformStyle: 'preserve-3d',
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  aria-hidden={!isVisible}
                  onClick={() => {
                    if (isCenter) onOpenSubject(s.id);
                    else setFocusedIdx(idx);
                  }}
                  role="button"
                  tabIndex={isVisible ? 0 : -1}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isCenter) onOpenSubject(s.id);
                      else setFocusedIdx(idx);
                    }
                  }}
                  className={`absolute cursor-pointer overflow-hidden rounded-[26px] border transition-shadow duration-300 flex flex-col justify-between ${
                    isCenter
                      ? 'w-[300px] h-[410px] border-orange-400/35 bg-gradient-to-br from-[#D94E1F] via-[#9C2F0E] to-[#1E0B06] text-white shadow-[0_32px_90px_-20px_rgba(234,88,12,0.5)]'
                      : 'w-[275px] h-[365px] border-stone-300/80 dark:border-white/10 bg-white/95 dark:bg-[#111114]/92 backdrop-blur-xl text-stone-900 dark:text-zinc-100 shadow-2xl hover:border-stone-400 dark:hover:border-white/25'
                  }`}
                >
                  {/* Subtle top sheen & noise texture line */}
                  <div className="p-5 flex items-center justify-between gap-2">
                    {isCenter ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-white/95">
                        <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_#fff]" />
                        {nextExam?.subject.id === s.id ? 'NEXT UP' : 'FOCUSED'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center h-5 w-5 rounded-full border border-stone-300 dark:border-white/20 text-[10px] font-mono">
                        ◐
                      </span>
                    )}

                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
                        isCenter
                          ? 'bg-black/25 text-white border border-white/15'
                          : 'border border-stone-200 dark:border-white/15 text-stone-600 dark:text-zinc-300'
                      }`}
                    >
                      {s.paperCode}
                    </span>
                  </div>

                  {/* Card Center Editorial Typography */}
                  <div className="px-5 flex-1 flex flex-col justify-center">
                    {!isCenter && (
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
                        isCenter ? 'text-orange-100/80' : 'text-stone-400 dark:text-zinc-500'
                      }`}
                    >
                      {days > 0 ? `IN ${days} DAYS` : days === 0 ? 'TODAY' : 'COMPLETED'} ·{' '}
                      {s.examDateDisplay}
                    </div>

                    <h2
                      className={`font-display tracking-tight leading-[1.06] ${
                        isCenter ? 'text-[34px] text-white' : 'text-[27px]'
                      }`}
                    >
                      {s.shortName}
                    </h2>

                    <p
                      className={`mt-1.5 text-sm font-medium leading-snug ${
                        isCenter ? 'text-orange-50/90' : 'text-stone-700 dark:text-zinc-300'
                      }`}
                    >
                      {s.name}
                    </p>

                    <p
                      className={`mt-2 text-xs leading-relaxed line-clamp-2 ${
                        isCenter ? 'text-orange-100/75' : 'text-stone-500 dark:text-zinc-400'
                      }`}
                    >
                      {s.description}
                    </p>
                  </div>

                  {/* Card Footer Pill */}
                  <div className="p-5 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-mono ${
                        isCenter
                          ? 'bg-black/30 text-white/90 border border-white/15'
                          : 'bg-stone-100 dark:bg-white/5 text-stone-600 dark:text-zinc-300 border border-stone-200 dark:border-white/10'
                      }`}
                    >
                      {totalQs} Questions
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-medium transition-transform ${
                        isCenter
                          ? 'bg-white text-zinc-950'
                          : 'border border-stone-300 dark:border-white/15 text-stone-800 dark:text-zinc-200'
                      }`}
                    >
                      {isCenter ? 'Open' : 'Focus'}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Subtle capsule summary for focused center card */}
                  {isCenter && pills.length > 0 && (
                    <div className="px-5 pb-4 -mt-2 text-[11px] font-mono text-orange-100/80">
                      {pills.join(' · ')}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Single Featured Interactive 3D Card */}
          <div className="md:hidden">
            {(() => {
              const s = focusedSubject;
              const data = subjectDataMap[s.id];
              const days = getDaysLeft(s.examDate);
              const pills = getSubjectPills(data);
              return (
                <motion.button
                  key={s.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => onOpenSubject(s.id)}
                  className="w-full text-left rounded-[24px] border border-orange-400/35 bg-gradient-to-br from-[#D94E1F] via-[#9C2F0E] to-[#1E0B06] p-6 text-white shadow-[0_24px_70px_-15px_rgba(234,88,12,0.45)] space-y-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase">
                      <span className="h-2 w-2 rounded-full bg-white" />
                      {nextExam?.subject.id === s.id ? 'NEXT EXAM' : s.shortName}
                    </span>
                    <span className="rounded-full bg-black/25 px-3 py-1 font-mono text-[11px] border border-white/15">
                      {s.paperCode}
                    </span>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-orange-100/80">
                      {s.examDateDisplay} · {s.examTime}
                    </div>
                    <h2 className="mt-1 font-display text-3xl leading-tight">{s.name}</h2>
                    <p className="mt-1.5 text-xs text-orange-100/80">{s.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/15">
                    <span className="font-mono text-xs text-orange-100/90">
                      {days > 0 ? `${days}d left` : days === 0 ? 'Today' : 'Done'} ·{' '}
                      {pills.slice(0, 3).join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white text-zinc-950 px-3.5 py-1 text-xs font-semibold">
                      Study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })()}
          </div>

          {/* Interactive Dots Selector */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {SUBJECTS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setFocusedIdx(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === focusedIdx
                    ? 'w-7 bg-orange-500'
                    : 'w-2 bg-stone-300 dark:bg-white/20 hover:bg-stone-400 dark:hover:bg-white/40'
                }`}
                aria-label={`Focus ${s.shortName}`}
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Section 2: Scroll-Choreographed 3D Timetable Grid (All 6 Subjects & Dates) */}
      <section ref={roadmapRef} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200 dark:border-white/10 pb-5">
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
        </div>

        <motion.div
          style={{ y: roadmapY, transformPerspective: 1200 }}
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
                initial={{ opacity: 0, y: 24, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.36,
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
