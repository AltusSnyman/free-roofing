import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const variants = {
  enter: (direction) => ({ x: direction > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? -80 : 80, opacity: 0 })
};

export default function ReviewCarousel({ reviews = [] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();
  const total = reviews.length;

  useEffect(() => {
    if (total <= 1 || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [total, shouldReduceMotion]);

  const goTo = (nextIndex) => {
    setDirection(nextIndex > index ? 1 : -1);
    setIndex((nextIndex + total) % total);
  };

  const current = useMemo(() => reviews[index] ?? null, [reviews, index]);

  if (!current) return null;

  return (
    <section aria-label="Customer reviews" className="relative">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-900/5">
        <AnimatePresence initial={false} custom={direction}>
          <motion.blockquote
            key={index}
            className="flex flex-col gap-4"
            custom={direction}
            variants={shouldReduceMotion ? { center: { opacity: 1 } } : variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
            aria-live="polite"
          >
            <p className="text-xl font-semibold text-ink">“{current.quote}”</p>
            <footer className="text-sm text-muted">
              <span className="font-semibold text-ink">{current.name}</span>
              {' '}
              <span>• {current.location}</span>
              {current.service && <span> • {current.service}</span>}
            </footer>
          </motion.blockquote>
        </AnimatePresence>
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-brand" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} viewBox="0 0 24 24" className={`h-4 w-4 ${i < (current.rating ?? 5) ? 'fill-brand' : 'fill-slate-200'}`}>
                <path d="M12 2.5 14.9 9l6.6.5-5 4.3 1.6 6.7-6.1-3.7-6.1 3.7 1.6-6.7-5-4.3 6.6-.5L12 2.5Z" />
              </svg>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-ink shadow-sm transition hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              onClick={() => goTo(index - 1)}
              aria-label="Show previous testimonial"
            >
              ←
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-ink shadow-sm transition hover:border-brand hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              onClick={() => goTo(index + 1)}
              aria-label="Show next testimonial"
            >
              →
            </button>
          </div>
        </div>
        <div className="mt-4 flex justify-center gap-1" role="tablist" aria-label="Select review">
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={index === i}
              className={`h-1.5 w-6 rounded-full ${index === i ? 'bg-brand' : 'bg-slate-200'}`}
              onClick={() => goTo(i)}
            >
              <span className="sr-only">Go to review {i + 1}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
