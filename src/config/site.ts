/**
 * =============================================================================
 * FICTION DEV — SITE CONFIG (Jimmy: fill in the placeholders below)
 * =============================================================================
 *
 * These values are the single source of truth for contact details and the
 * static contact form. Do not invent real addresses here until you have them.
 *
 * 1. contactEmail  — replace YOUR_EMAIL@example.com with the studio inbox
 * 2. formEndpoint  — create a free Formspree form (https://formspree.io) and
 *                    paste the form URL, e.g. https://formspree.io/f/abcdwxyz
 *                    Leave the placeholder to fall back to mailto.
 * 3. phone         — optional. Leave empty to hide the phone line.
 * 4. bookingUrl    — optional calendar/booking link. Leave empty to hide it.
 *
 * You can also override the form endpoint at build time with:
 *   VITE_FORM_ENDPOINT=https://formspree.io/f/your-id
 * =============================================================================
 */

const envEndpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim();

export const siteConfig = {
  name: 'Fiction Dev',
  legalName: 'Fiction Development',
  tagline: 'Making Imagination Reality.',
  url: 'https://jimmydla.github.io/fiction-dev/',
  locale: 'en_US',

  /** PLACEHOLDER — replace with the real studio email before launch. */
  contactEmail: 'YOUR_EMAIL@example.com',

  /**
   * PLACEHOLDER — replace with your Formspree (or similar) endpoint.
   * Example: https://formspree.io/f/xxxxxxxx
   */
  formEndpoint: envEndpoint || 'https://formspree.io/f/YOUR_FORM_ID',

  /** PLACEHOLDER — optional. Leave as an empty string to hide. */
  phone: '',

  /** PLACEHOLDER — optional booking/calendar URL. Leave as an empty string to hide. */
  bookingUrl: '',
} as const;

export function isPlaceholderEmail(email: string = siteConfig.contactEmail): boolean {
  return !email || email.includes('YOUR_EMAIL') || email.endsWith('@example.com');
}

export function isPlaceholderEndpoint(endpoint: string = siteConfig.formEndpoint): boolean {
  return !endpoint || endpoint.includes('YOUR_FORM_ID') || endpoint.includes('example.com');
}

export function isPlaceholderUrl(url: string): boolean {
  return !url || url.includes('YOUR_') || url.includes('example.com');
}
