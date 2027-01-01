import { useTranslation } from 'react-i18next';
import logo from '../../assets/logo.png';
import logoDark from '../../assets/logo-dark.png';
import { isPlaceholderEmail, isPlaceholderUrl, siteConfig } from '../../config/site';
import { getMailtoHref } from '../../lib/contact';
import { useTheme } from '../../lib/theme';

const Footer = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const year = new Date().getFullYear();

  const links = [
    { href: '#about', label: t('nav.about') },
    { href: '#services', label: t('nav.services') },
    { href: '#process', label: t('nav.process') },
    { href: '#work', label: t('nav.work') },
    { href: '#testimonials', label: t('nav.testimonials') },
    { href: '#contact', label: t('nav.contact') },
  ];

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-elevated)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src={theme === 'dark' ? logoDark : logo}
              alt=""
              width={36}
              height={22}
              className="h-7 w-auto"
              loading="lazy"
            />
            <span className="text-lg font-semibold">
              Fiction<span className="text-[var(--accent)]">Dev</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-[var(--muted)]">{siteConfig.tagline}</p>
        </div>

        <nav aria-label={t('footer.links')}>
          <p className="text-sm font-semibold">{t('footer.explore')}</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a className="text-[var(--muted)] hover:text-[var(--ink)]" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold">{t('footer.contact')}</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            <li>
              {isPlaceholderEmail() ? (
                t('footer.email_placeholder')
              ) : (
                <a className="hover:text-[var(--ink)]" href={getMailtoHref()}>
                  {siteConfig.contactEmail}
                </a>
              )}
            </li>
            {siteConfig.phone ? <li>{siteConfig.phone}</li> : null}
            {siteConfig.bookingUrl && !isPlaceholderUrl(siteConfig.bookingUrl) ? (
              <li>
                <a className="hover:text-[var(--ink)]" href={siteConfig.bookingUrl}>
                  {t('footer.book')}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--line)]">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-[var(--muted)] sm:px-6">
          © {year} {siteConfig.legalName}. {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
