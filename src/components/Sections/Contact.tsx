import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { isPlaceholderEmail, isPlaceholderEndpoint, isPlaceholderUrl, siteConfig } from '../../config/site';
import { getMailtoHref, submitContact } from '../../lib/contact';
import { useMotionSafe } from '../../lib/motion';

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const Contact = () => {
  const { t } = useTranslation();
  const { fadeUp } = useMotionSafe();
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'notice'>('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!form.name.trim()) nextErrors.name = t('contact.error_name');
    if (!form.email.trim()) nextErrors.email = t('contact.error_email');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = t('contact.error_email');
    if (!form.message.trim()) nextErrors.message = t('contact.error_message');

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatus('error');
      setError(t('contact.error_fill'));
      return;
    }

    setFieldErrors({});
    setStatus('sending');
    setError('');
    const result = await submitContact(form);
    if (result.ok) {
      setStatus('success');
      setForm({ name: '', email: '', company: '', message: '' });
    } else if (result.error === 'unconfigured') {
      setStatus('notice');
      setError(t('contact.error_unconfigured'));
    } else {
      setStatus('error');
      setError(t('contact.error_send'));
    }
  };

  return (
    <section id="contact" className="border-t border-[var(--line)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <motion.div {...fadeUp}>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {t('contact.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t('contact.title')}</h2>
          <p className="mt-4 text-lg text-[var(--muted)]">{t('contact.subtitle')}</p>

          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="font-semibold">{t('contact.email_label')}</dt>
              <dd className="mt-1 text-[var(--muted)]">
                {isPlaceholderEmail() ? (
                  t('contact.email_placeholder')
                ) : (
                  <a className="underline-offset-2 hover:underline" href={getMailtoHref()}>
                    {siteConfig.contactEmail}
                  </a>
                )}
              </dd>
            </div>
            {siteConfig.phone ? (
              <div>
                <dt className="font-semibold">{t('contact.phone_label')}</dt>
                <dd className="mt-1 text-[var(--muted)]">{siteConfig.phone}</dd>
              </div>
            ) : null}
            {siteConfig.bookingUrl && !isPlaceholderUrl(siteConfig.bookingUrl) ? (
              <div>
                <dt className="font-semibold">{t('contact.book_label')}</dt>
                <dd className="mt-1">
                  <a className="text-[var(--accent)]" href={siteConfig.bookingUrl}>
                    {t('contact.book_cta')}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>

          {isPlaceholderEndpoint() ? (
            <p className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-4 text-sm text-[var(--muted)]">
              {t('contact.form_setup_note')}
            </p>
          ) : null}
        </motion.div>

        <motion.form
          {...fadeUp}
          onSubmit={onSubmit}
          className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6 sm:p-8"
          noValidate
        >
          <div className="grid gap-4">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
                {t('contact.name')}
              </label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                required
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5"
              />
              {fieldErrors.name ? (
                <p id="contact-name-error" className="mt-1 text-sm text-red-700 dark:text-red-300">
                  {fieldErrors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
                {t('contact.email')}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5"
              />
              {fieldErrors.email ? (
                <p id="contact-email-error" className="mt-1 text-sm text-red-700 dark:text-red-300">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-company" className="mb-1.5 block text-sm font-medium">
                {t('contact.company')}
              </label>
              <input
                id="contact-company"
                name="company"
                autoComplete="organization"
                value={form.company}
                onChange={(event) => setForm({ ...form, company: event.target.value })}
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                {t('contact.message')}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5"
              />
              {fieldErrors.message ? (
                <p id="contact-message-error" className="mt-1 text-sm text-red-700 dark:text-red-300">
                  {fieldErrors.message}
                </p>
              ) : null}
            </div>
          </div>

          {status === 'error' && error ? (
            <p className="mt-4 text-sm text-red-700 dark:text-red-300" role="alert">
              {error}
            </p>
          ) : null}
          {status === 'notice' && error ? (
            <p className="mt-4 text-sm text-[var(--muted)]" role="status">
              {error}
            </p>
          ) : null}
          {status === 'success' ? (
            <p className="mt-4 text-sm text-green-800 dark:text-green-300" role="status">
              {isPlaceholderEndpoint() ? t('contact.success_mailto') : t('contact.success')}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--btn)] px-5 py-3 text-sm font-semibold text-[var(--on-btn)] disabled:opacity-60"
          >
            {status === 'sending' ? t('contact.sending') : t('contact.send')}
            {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
