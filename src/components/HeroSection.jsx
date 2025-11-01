import { motion, useReducedMotion } from 'framer-motion';

const rooflinePath = 'M20 80 L100 20 L180 70 L260 30 L340 90';

export default function HeroSection({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  media
}) {
  const shouldReduceMotion = useReducedMotion();
  const mediaSrc = media?.src
    ? media.src.includes('?')
      ? `${media.src}&auto=format&fit=crop&w=1280&q=80`
      : `${media.src}?auto=format&fit=crop&w=1280&q=80`
    : null;

  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-2 px-6 py-16 text-white shadow-glow sm:px-12 sm:py-20">
      <div className="absolute inset-0">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff44,transparent_60%)]" />
        <motion.svg
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={shouldReduceMotion ? false : { pathLength: 1 }}
          transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse', repeatDelay: 1.2 }}
          viewBox="0 0 360 120"
          fill="none"
          className="absolute -top-6 left-1/2 hidden h-32 w-[360px] -translate-x-1/2 opacity-60 lg:block"
          aria-hidden="true"
        >
          <motion.path d={rooflinePath} stroke="url(#roofGradient)" strokeWidth="4" strokeLinecap="round" />
          <defs>
            <linearGradient id="roofGradient" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </motion.svg>
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.8fr)] lg:items-center">
        <div className="text-center lg:text-left">
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white/80"
          >
            Apex Roofing & Restoration
          </motion.span>
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-4 text-lg text-white/90 sm:text-xl"
          >
            {subtitle}
          </motion.p>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            {primaryCta && (
              <a
                href={primaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-brand shadow-lg shadow-brand/30 transition hover:text-brand-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                data-quote-open={primaryCta.modal ? true : undefined}
              >
                <span>{primaryCta.label}</span>
                <span aria-hidden="true">→</span>
              </a>
            )}
            {secondaryCta && (
              <a
                href={secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {secondaryCta.label}
              </a>
            )}
          </motion.div>
          <motion.dl
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 grid gap-4 text-left text-xs uppercase tracking-[0.2em] text-white/70 sm:grid-cols-3"
          >
            <div>
              <dt className="text-white">Established</dt>
              <dd className="mt-1 text-sm font-semibold tracking-normal">2012 • Family owned</dd>
            </div>
            <div>
              <dt className="text-white">Service area</dt>
              <dd className="mt-1 text-sm font-semibold tracking-normal">Auckland & North Shore</dd>
            </div>
            <div>
              <dt className="text-white">Licensed & insured</dt>
              <dd className="mt-1 text-sm font-semibold tracking-normal">Workmanship guarantee</dd>
            </div>
          </motion.dl>
        </div>
        {mediaSrc && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={shouldReduceMotion ? false : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="relative hidden overflow-hidden rounded-[30px] border border-white/30 bg-white/10 shadow-2xl shadow-slate-950/20 lg:block"
          >
            <img
              src={mediaSrc}
              alt={media.alt ?? 'Roofing crew working on an Apex Roofing project.'}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand/20 via-transparent to-cyan-200/20" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
