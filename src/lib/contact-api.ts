export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  /** Honeypot field, left empty by real visitors */
  website: string;
  /** Cloudflare Turnstile token, empty when the CAPTCHA is not configured */
  token: string;
}

/**
 * sent: the inbox received it. unavailable: no mail function here (local dev, missing env, offline),
 * so the caller hands the message to the visitor's mail app. captcha: the Turnstile check failed.
 * invalid / failed: show an error.
 */
export type ContactResult = 'sent' | 'unavailable' | 'invalid' | 'captcha' | 'failed';

export async function sendContactMessage(input: ContactMessage): Promise<ContactResult> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (res.ok) return 'sent';
    if (res.status === 400) return 'invalid';
    if (res.status === 403) return 'captcha';
    if ([404, 405, 503].includes(res.status)) return 'unavailable';
    return 'failed';
  } catch {
    return 'unavailable';
  }
}
