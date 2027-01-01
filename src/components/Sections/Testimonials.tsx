import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { testimonials } from '../../data/testimonials';
import { useMotionSafe } from '../../lib/motion';

const Testimonials = () => {
  const { t } = useTranslation();
  const { fadeUp } = useMotionSafe();

  return (
    <section id="testimonials" className="border-t border-[var(--line)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {t('testimonials.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {t('testimonials.title')}
          </h2>
          <p className="mt-4 text-lg text-[var(--muted)]">{t('testimonials.subtitle')}</p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <motion.figure
              key={item.id}
              {...fadeUp}
              className="rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-6"
            >
              {item.placeholder ? (
                <p className="mb-3 inline-flex rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">
                  {t('testimonials.placeholder_badge')}
                </p>
              ) : null}
              <blockquote className="text-sm leading-relaxed">“{item.quote}”</blockquote>
              <figcaption className="mt-5 text-sm">
                <p className="font-semibold">{item.name}</p>
                <p className="text-[var(--muted)]">
                  {item.role}, {item.company}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
