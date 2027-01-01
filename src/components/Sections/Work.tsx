import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { portfolioItems } from '../../data/portfolio';
import { useMotionSafe } from '../../lib/motion';

const Work = () => {
  const { t } = useTranslation();
  const { fadeUp } = useMotionSafe();

  return (
    <section id="work" className="border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {t('work.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t('work.title')}</h2>
          <p className="mt-4 text-lg text-[var(--muted)]">{t('work.subtitle')}</p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {portfolioItems.map((item) => (
            <motion.article
              key={item.id}
              {...fadeUp}
              className="flex flex-col rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6"
            >
              {item.placeholder ? (
                <p className="mb-3 inline-flex w-fit rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">
                  {t('work.placeholder_badge')}
                </p>
              ) : null}
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                {item.category}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{item.client}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{item.summary}</p>
              <p className="mt-4 text-sm font-medium">{item.outcome}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[var(--line)] px-2.5 py-1 text-xs text-[var(--muted)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              {item.href ? (
                <a
                  href={item.href}
                  className="mt-5 text-sm font-semibold text-[var(--accent)]"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('work.view')}
                </a>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
