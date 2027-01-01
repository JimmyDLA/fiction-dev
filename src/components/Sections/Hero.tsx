import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import logo from '../../assets/logo.png';
import logoDark from '../../assets/logo-dark.png';
import { siteConfig } from '../../config/site';
import { useTheme } from '../../lib/theme';

const Hero = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,78,216,0.12),transparent_42%),radial-gradient(circle_at_left,rgba(194,65,45,0.08),transparent_36%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-4 inline-flex rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            {t('hero.eyebrow')}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            {t('hero.making')}{' '}
            <span className="text-[var(--accent)]">{t('hero.imagination')}</span>{' '}
            {t('hero.reality')}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[var(--muted)]">{t('hero.subtitle')}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--btn)] px-6 py-3 text-sm font-semibold text-[var(--on-btn)]"
            >
              {t('hero.cta_primary')}
              <ArrowRight size={16} />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold"
            >
              {t('hero.cta_secondary')}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduce ? 0 : 0.08 }}
          className="rounded-[2rem] border border-[var(--line)] bg-[var(--bg-elevated)] p-8 shadow-sm"
        >
          <img
            src={theme === 'dark' ? logoDark : logo}
            alt="Fiction Dev logo"
            width={220}
            height={130}
            className="mx-auto h-28 w-auto"
          />
          <p className="mt-6 text-center text-xl font-semibold">{siteConfig.tagline}</p>
          <p className="mt-3 text-center text-sm leading-relaxed text-[var(--muted)]">
            {t('hero.card')}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
