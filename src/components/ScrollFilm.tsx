import { ArrowDown } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 72;

function getFrameUrl(index: number) {
  return `/frames/frame_${String(index + 1).padStart(3, '0')}.webp`;
}

interface ScrollFilmProps {
  nextExamLabel?: string;
  onOpenNextExam?: () => void;
}

export function ScrollFilm({ nextExamLabel, onOpenNextExam }: ScrollFilmProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(FRAME_COUNT).fill(null));
  const currentFrameRef = useRef(0);
  const [frameNum, setFrameNum] = useState(1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 64px', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.4,
  });

  const progressScaleX = useTransform(smooth, [0, 1], [0.02, 1]);

  // 4 timed cinematic chapter titles synchronized to the 4 keyframes
  const c1Opacity = useTransform(smooth, [0, 0.16, 0.25], [1, 1, 0]);
  const c1Y = useTransform(smooth, [0, 0.25], [0, -28]);

  const c2Opacity = useTransform(smooth, [0.22, 0.31, 0.44, 0.52], [0, 1, 1, 0]);
  const c2Y = useTransform(smooth, [0.22, 0.31, 0.52], [28, 0, -28]);

  const c3Opacity = useTransform(smooth, [0.49, 0.58, 0.71, 0.79], [0, 1, 1, 0]);
  const c3Y = useTransform(smooth, [0.49, 0.58, 0.79], [28, 0, -28]);

  const c4Opacity = useTransform(smooth, [0.76, 0.85, 1], [0, 1, 1]);
  const c4Y = useTransform(smooth, [0.76, 0.86, 1], [28, 0, 0]);

  const drawFrame = (idx: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Pick requested frame or fall back to nearest loaded frame
    let img = imagesRef.current[idx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let d = 1; d < FRAME_COUNT; d++) {
        const left = imagesRef.current[idx - d];
        if (left && left.complete && left.naturalWidth > 0) {
          img = left;
          break;
        }
        const right = imagesRef.current[idx + d];
        if (right && right.complete && right.naturalWidth > 0) {
          img = right;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // object-fit: cover math
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      drawFrame(currentFrameRef.current);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let cancelled = false;
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameUrl(i);
      img.onload = () => {
        if (cancelled) return;
        if (i === 0 || i === currentFrameRef.current) {
          drawFrame(currentFrameRef.current);
        }
      };
      imagesRef.current[i] = img;
    }

    return () => {
      cancelled = true;
      window.removeEventListener('resize', resize);
    };
  }, []);

  useMotionValueEvent(smooth, 'change', (p) => {
    const clamped = Math.max(0, Math.min(1, p));
    const idx = Math.round(clamped * (FRAME_COUNT - 1));
    if (idx !== currentFrameRef.current) {
      currentFrameRef.current = idx;
      drawFrame(idx);
      setFrameNum(idx + 1);
    }
  });

  return (
    <section
      ref={sectionRef}
      className="relative w-screen left-1/2 -translate-x-1/2 h-[280vh] sm:h-[320vh] mb-10 sm:mb-16"
    >
      <div className="sticky top-16 h-[calc(100svh-4rem)] min-h-[520px] overflow-hidden bg-[#09090B]">
        {/* Scroll-Scrubbed WebP Sequence Canvas */}
        <canvas
          ref={canvasRef}
          aria-label="Scroll-animated showcase of Semester 3 exam modules"
          className="w-full h-full block"
        />

        {/* Subtle Edge Vignettes to melt into page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#09090B] via-[#09090B]/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#09090B] via-[#09090B]/55 to-transparent"
        />

        {/* Timed Editorial Film Titles */}
        <div className="pointer-events-none absolute inset-0 max-w-6xl mx-auto px-6 sm:px-10 flex flex-col justify-between py-8 sm:py-12">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.9)]" />
              Sem 3 · End-Sem Film
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 tabular-nums">
              {String(frameNum).padStart(2, '0')} / {FRAME_COUNT}
            </span>
          </div>

          <div className="relative h-36 sm:h-44 flex items-end">
            <motion.div
              style={{ opacity: c1Opacity, y: c1Y }}
              className="absolute inset-x-0 bottom-0 max-w-xl"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-orange-400">
                01 · Focus
              </p>
              <h1 className="mt-2 font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.03em] text-white">
                Six exams. One deck.
              </h1>
              <p className="mt-2 text-sm sm:text-base text-zinc-300">
                Scroll to play through the entire Semester 3 showcase.
              </p>
            </motion.div>

            <motion.div
              style={{ opacity: c2Opacity, y: c2Y }}
              className="absolute inset-x-0 bottom-0 max-w-xl"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-orange-400">
                02 · Depth
              </p>
              <h2 className="mt-2 font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.03em] text-white">
                Layered for exams.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-zinc-300">
                Separate 3-Mark, 6-Mark &amp; page-fill tips with zero fluff.
              </p>
            </motion.div>

            <motion.div
              style={{ opacity: c3Opacity, y: c3Y }}
              className="absolute inset-x-0 bottom-0 max-w-xl"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-orange-400">
                03 · Practice
              </p>
              <h2 className="mt-2 font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.03em] text-white">
                Every MCQ explained.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-zinc-300">
                Full sample papers, practice sets &amp; live GitHub sync.
              </p>
            </motion.div>

            <motion.div
              style={{ opacity: c4Opacity, y: c4Y }}
              className="absolute inset-x-0 bottom-0 max-w-xl pointer-events-auto"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-orange-400">
                04 · Ready
              </p>
              <h2 className="mt-2 font-display text-5xl sm:text-7xl leading-[0.94] tracking-[-0.03em] text-white">
                29 Dec — 05 Jan.
              </h2>
              {nextExamLabel && onOpenNextExam && (
                <button
                  type="button"
                  onClick={onOpenNextExam}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white text-zinc-950 px-5 py-2 text-xs font-semibold hover:bg-orange-500 hover:text-white transition-colors"
                >
                  Open {nextExamLabel}
                </button>
              )}
            </motion.div>
          </div>
        </div>

        {/* Bottom Scrubbing Progress Line & Hint */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 max-w-6xl mx-auto px-6 sm:px-10 pb-4 space-y-2">
          <div className="flex justify-end">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
              <span>Scroll film</span>
              <ArrowDown className="w-3 h-3 text-orange-500 animate-bounce" />
            </span>
          </div>
          <div className="h-[2px] w-full rounded-full bg-white/15 overflow-hidden">
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-orange-600 to-amber-400"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
