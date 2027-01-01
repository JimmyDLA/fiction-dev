import { Handshake, Layers, MessagesSquare, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useMotionSafe } from '../../lib/motion';

const About = () => {
  const { t } = useTranslation();
  const { fadeUp } = useMotionSafe();

  const points = [
    { icon: Handshake, title: t('about.point1_title'), body: t('about.point1_body') },
    { icon: MessagesSquare, title: t('about.point2_title'), body: t('about.point2_body') },
    { icon: Layers, title: t('about.point3_title'), body: t('about.point3_body') },
    { icon: Wrench, title: t('about.point4_title'), body: t('about.point4_body') },
  ];

  return (
    <section id="about" className="border-t border-[var(--line)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <motion.div {...fadeUp} className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {t('about.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t('about.title')}</h2>
          <p className="mt-4 text-lg text-[var(--muted)]">{t('about.p1')}</p>
          <p className="mt-3 text-lg text-[var(--muted)]">{t('about.p2')}</p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {points.map((point) => (
            <motion.article
              key={point.title}
              {...fadeUp}
              className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5"
            >
              <point.icon className="text-[var(--accent)]" size={22} aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{point.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
