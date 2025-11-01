import { motion, useReducedMotion } from 'framer-motion';

const iconPaths = {
  roof: 'M4 14L12 7l8 7v7H4z',
  wrench: 'M16.7 3.3a4 4 0 0 1-5.66 5.65l-3.1 3.1a1 1 0 0 0 0 1.42L9.53 16a1 1 0 0 1 0 1.42l-1.4 1.4a1 1 0 0 1-1.42 0L4 16.72a3 3 0 0 1 0-4.24l3.1-3.1A4 4 0 0 1 12.76 3l.36.37 1.18 1.17 1.4-1.4A1 1 0 0 1 16.7 3.3Z',
  shield: 'M12 2 4 5v6c0 5.25 3.44 10.09 8 11 4.56-.91 8-5.75 8-11V5l-8-3z',
  clock: 'M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  building: 'M9 3h6v4h4v14H5V7h4V3Zm2 2v4h2V5h-2Zm-2 8H8v2h1v-2Zm0 4H8v2h1v-2Zm6-4h-1v2h1v-2Zm0 4h-1v2h1v-2Z',
  bolt: 'M11 2h6l-2.5 6H19l-8 12 2.5-8H9l2-10Z'
};

const iconMap = {
  installation: 'roof',
  repairs: 'wrench',
  restoration: 'shield',
  gutters: 'clock',
  emergency: 'bolt',
  commercial: 'building'
};

export default function ServiceCard({
  title,
  excerpt,
  href,
  accent = 'roof',
  delay = 0
}) {
  const shouldReduceMotion = useReducedMotion();
  const iconKey = iconMap[accent] || accent;
  const pathData = iconPaths[iconKey] ?? iconPaths.roof;

  return (
    <motion.a
      href={href}
      className="group relative flex h-full flex-col justify-between rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm shadow-slate-900/5 transition-colors hover:border-brand"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
    >
      <div>
        <div className="inline-flex items-center justify-center rounded-2xl bg-brand/10 p-3 text-brand">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
            <path d={pathData} />
          </svg>
        </div>
        <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-3 text-sm text-muted">{excerpt}</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition group-hover:gap-3">
        Learn more
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13 5.5 19.5 12 13 18.5l-1.42-1.42L15.66 13H4v-2h11.66l-4.08-4.08L13 5.5Z" />
        </svg>
      </span>
    </motion.a>
  );
}
