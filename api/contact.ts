import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

// Vercel serverless function: emails each contact form message to the inbox in CONTACT_TO
// (defaults to GMAIL_USER), sent through that Gmail account with an App Password.
// Required env on Vercel: GMAIL_USER, GMAIL_APP_PASSWORD. Optional: CONTACT_TO.

type Req = IncomingMessage & { body?: unknown };
type Res = ServerResponse & { status: (code: number) => Res; json: (body: unknown) => void };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, email: 200, message: 5000 };

const clean = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
// Header-bound values must stay on one line
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ');
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method-not-allowed' });
  }

  const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

  // Honeypot: real visitors never see or fill this field, so pretend success for bots
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = oneLine(clean(body.name, LIMITS.name));
  const email = oneLine(clean(body.email, LIMITS.email));
  const message = clean(body.message, LIMITS.message);
  if (!name || !message || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: 'invalid' });
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return res.status(503).json({ ok: false, error: 'not-configured' });

  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
  const sentAt = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

  try {
    await transporter.sendMail({
      from: { name: 'tieungoc.site', address: user },
      to: process.env.CONTACT_TO || user,
      replyTo: { name, address: email },
      subject: `[tieungoc.site] Liên hệ từ ${name}`,
      text: `${message}\n\n${name}\n${email}\nGửi lúc ${sentAt} từ form Liên hệ tieungoc.site`,
      html: `<p style="white-space:pre-wrap;margin:0 0 16px">${escapeHtml(message)}</p>
<p style="margin:0;color:#3a3a3a">${escapeHtml(name)}<br><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
<p style="margin:16px 0 0;color:#6b6b6b;font-size:12px">Gửi lúc ${sentAt} từ form Liên hệ tieungoc.site. Bấm Trả lời để phản hồi thẳng cho người gửi.</p>`,
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('contact mail failed', error instanceof Error ? error.message : error);
    return res.status(502).json({ ok: false, error: 'send-failed' });
  }
}
