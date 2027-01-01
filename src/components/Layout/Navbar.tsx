import { useEffect, useId, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import logo from '../../assets/logo.png';
import logoDark from '../../assets/logo-dark.png';
import { useTheme } from '../../lib/theme';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  const links = [
    { id: 'about', label: t('nav.about') },
    { id: 'services', label: t('nav.services') },
    { id: 'process', label: t('nav.process') },
    { id: 'work', label: t('nav.work') },
    { id: 'testimonials', label: t('nav.testimonials') },
    { id: 'contact', label: t('nav.contact') },
  ];

  useEffect(() => {
    document.documentElement.lang = i18n.language.split('-')[0] || 'en';
  }, [i18n.language]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const scrollTo = (id: string) => {
    setOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img
            src={theme === 'dark' ? logoDark : logo}
            alt=""
            width={36}
            height={22}
            className="h-7 w-auto"
          />
          <span className="text-lg font-semibold tracking-tight">
            Fiction<span className="text-[var(--accent)]">Dev</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t('nav.primary')}>
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="rounded-full px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="language-select">
            {t('nav.language')}
          </label>
          <select
            id="language-select"
            className="hidden rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-2 py-1.5 text-xs font-semibold uppercase sm:block"
            value={i18n.language.split('-')[0]}
            onChange={(event) => i18n.changeLanguage(event.target.value)}
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="fr">FR</option>
            <option value="it">IT</option>
          </select>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] p-2"
            aria-label={theme === 'dark' ? t('nav.light_mode') : t('nav.dark_mode')}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-[var(--btn)] px-4 py-2 text-sm font-semibold text-[var(--on-btn)] sm:inline-flex"
          >
            {t('nav.cta')}
          </a>

          <button
            type="button"
            className="rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] p-2 lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? t('nav.close_menu') : t('nav.open_menu')}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="border-t border-[var(--line)] bg-[var(--bg-elevated)] lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3" aria-label={t('nav.primary')}>
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-xl px-3 py-3 text-base font-medium"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 rounded-full bg-[var(--btn)] px-4 py-3 text-center text-sm font-semibold text-[var(--on-btn)]"
              onClick={(event) => {
                event.preventDefault();
                scrollTo('contact');
              }}
            >
              {t('nav.cta')}
            </a>
            <label className="mt-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]" htmlFor="language-select-mobile">
              {t('nav.language')}
            </label>
            <select
              id="language-select-mobile"
              className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2"
              value={i18n.language.split('-')[0]}
              onChange={(event) => i18n.changeLanguage(event.target.value)}
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="it">Italiano</option>
            </select>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
