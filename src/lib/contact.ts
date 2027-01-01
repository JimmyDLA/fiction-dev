import { isPlaceholderEmail, isPlaceholderEndpoint, siteConfig } from '../config/site';

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export type ContactResult =
  | { ok: true; method: 'form' | 'mailto' }
  | { ok: false; error: 'form' | 'network' | 'unconfigured' };

function buildMailto(payload: ContactPayload): string {
  const subject = encodeURIComponent(`Project inquiry from ${payload.name}`);
  const body = encodeURIComponent(
    [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.company ? `Company: ${payload.company}` : null,
      '',
      payload.message,
    ]
      .filter(Boolean)
      .join('\n'),
  );
  return `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
}

export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  if (!isPlaceholderEndpoint()) {
    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          company: payload.company,
          message: payload.message,
          _subject: `Fiction Dev inquiry from ${payload.name}`,
        }),
      });

      if (response.ok) {
        return { ok: true, method: 'form' };
      }

      return { ok: false, error: 'form' };
    } catch {
      return { ok: false, error: 'network' };
    }
  }

  if (!isPlaceholderEmail()) {
    window.location.href = buildMailto(payload);
    return { ok: true, method: 'mailto' };
  }

  return { ok: false, error: 'unconfigured' };
}

export function getMailtoHref(): string {
  return `mailto:${siteConfig.contactEmail}`;
}
