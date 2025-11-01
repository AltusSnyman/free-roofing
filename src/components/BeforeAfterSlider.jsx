import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function BeforeAfterSlider({ before, after }) {
  const [value, setValue] = useState(50);
  const shouldReduceMotion = useReducedMotion();

  const onInput = (event) => {
    setValue(Number(event.target.value));
  };

  return (
    <div className="relative">
      <div
        className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-lg shadow-slate-900/5"
        style={{ '--slider-position': `${value}%` }}
      >
        <img src={after.src} alt={after.alt} className="h-full w-full object-cover" loading="lazy" />
        <motion.div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${value}%` }}
          initial={shouldReduceMotion ? false : { width: '0%' }}
          animate={shouldReduceMotion ? false : { width: `${value}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <img src={before.src} alt={before.alt} className="h-full w-full object-cover" loading="lazy" />
        </motion.div>
        <div className="absolute inset-y-0 left-[var(--slider-position,50%)] flex w-px -translate-x-1/2 items-center">
          <span className="h-full w-px bg-white/80" aria-hidden="true" />
        </div>
      </div>
      <label className="mt-4 flex items-center gap-3 text-sm font-medium text-ink">
        <span>Before</span>
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onInput={onInput}
          onChange={onInput}
          className="h-2 flex-1 appearance-none rounded-full bg-slate-200 accent-brand"
          aria-label="Slide to compare before and after"
        />
        <span>After</span>
      </label>
    </div>
  );
}
