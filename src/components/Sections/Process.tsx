import { ClipboardCheck, Code, PenTool, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useMotionSafe } from '../../lib/motion';

const STEPS = [
  { key: 'design', icon: PenTool },
  { key: 'build', icon: Code },
  { key: 'test', icon: ClipboardCheck },
  { key: 'launch', icon: Rocket },
] as const;

const Process = () => {
  const { t } = useTranslation();
  const { fadeUp } = useMotionSafe();

  return (
    <section id="process" className="border-t border-[var(--line)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {t('process.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t('process.title')}</h2>
          <p className="mt-4 text-lg text-[var(--muted)]">{t('process.subtitle')}</p>
        </motion.div>

        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {STEPS.map((step, index) => (
            <motion.li
              key={step.key}
              {...fadeUp}
              className="rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <step.icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                    {t('process.step', { number: index + 1 })}
                  </p>
                  <h3 className="text-xl font-semibold">{t(`process.${step.key}.title`)}</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                {t(`process.${step.key}.description`)}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {(t(`process.${step.key}.points`, { returnObjects: true }) as string[]).map((point) => (
                  <li
                    key={point}
                    className="rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
