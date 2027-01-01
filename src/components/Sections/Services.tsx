import { useState } from 'react';
import { Cloud, Database, Lightbulb, Lock, Monitor, RotateCcw, Server, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useMotionSafe } from '../../lib/motion';

const ICONS = {
  web: Monitor,
  mobile: Smartphone,
  backend: Server,
  database: Database,
  cloud: Cloud,
  security: Lock,
} as const;

type ServiceKey = keyof typeof ICONS;

const SERVICE_KEYS: ServiceKey[] = ['web', 'mobile', 'backend', 'database', 'cloud', 'security'];

const ServiceCard = ({ serviceKey }: { serviceKey: ServiceKey }) => {
  const { t } = useTranslation();
  const [flipped, setFlipped] = useState(false);
  const Icon = ICONS[serviceKey];
  const title = t(`services.items.${serviceKey}.title`);

  return (
    <article className="h-[22rem] perspective-1000">
      <div
        className={`relative h-full w-full transform-style-3d transition-transform duration-500 ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        <div
          className="absolute inset-0 backface-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6"
          aria-hidden={flipped}
          inert={flipped}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <Icon size={22} aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-xl font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            {t(`services.items.${serviceKey}.description`)}
          </p>
          <button
            type="button"
            className="mt-6 text-sm font-semibold text-[var(--accent)]"
            aria-expanded={flipped}
            onClick={() => setFlipped(true)}
          >
            {t('services.more')}
          </button>
        </div>

        <div
          className="absolute inset-0 rotate-y-180 backface-hidden rounded-3xl border border-[var(--line)] bg-[var(--accent-soft)] p-6"
          aria-hidden={!flipped}
          inert={!flipped}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Lightbulb size={16} aria-hidden="true" />
              {t('services.example')}
            </div>
            <button
              type="button"
              className="rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] p-2"
              aria-label={t('services.flip_back', { title })}
              onClick={() => setFlipped(false)}
            >
              <RotateCcw size={14} />
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{t(`services.items.${serviceKey}.example`)}</p>
          <h4 className="mt-5 text-sm font-semibold">{t('services.details')}</h4>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            {t(`services.items.${serviceKey}.details`)}
          </p>
        </div>
      </div>
    </article>
  );
};

const Services = () => {
  const { t } = useTranslation();
  const { fadeUp } = useMotionSafe();

  return (
    <section id="services" className="border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {t('services.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t('services.title')}</h2>
          <p className="mt-4 text-lg text-[var(--muted)]">{t('services.subtitle')}</p>
        </motion.div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_KEYS.map((key) => (
            <ServiceCard key={key} serviceKey={key} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
