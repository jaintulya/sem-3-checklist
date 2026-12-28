import { Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { EASE_EDITORIAL } from '../lib/motion';

interface ZoomableImageProps {
  src?: string;
  alt?: string;
  className?: string;
  wrapperClassName?: string;
}

export function ZoomableImage({
  src,
  alt = 'Diagram',
  className = '',
  wrapperClassName = '',
}: ZoomableImageProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!src) return null;

  const lightbox = (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 cursor-zoom-out"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[88vh] flex flex-col items-center cursor-default"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close zoomed image"
              className="self-end mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </button>
            <div className="rounded-2xl bg-white p-3 sm:p-4 shadow-2xl overflow-auto max-h-[80vh] w-full flex items-center justify-center">
              <img
                src={src}
                alt={alt}
                className="max-w-full max-h-[74vh] w-auto h-auto object-contain"
              />
            </div>
            {alt && alt !== 'Diagram' && (
              <p className="mt-2.5 text-xs text-white/80 font-mono text-center">{alt}</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group relative inline-block max-w-full text-left cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${wrapperClassName}`}
        aria-label={`Zoom image: ${alt}`}
      >
        <img src={src} alt={alt} className={className} loading="lazy" />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-zinc-900/80 text-white px-2 py-1 text-[10px] font-mono opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm">
          <Expand className="w-3 h-3" />
          <span>Zoom</span>
        </span>
      </button>

      {typeof document !== 'undefined' ? createPortal(lightbox, document.body) : null}
    </>
  );
}
