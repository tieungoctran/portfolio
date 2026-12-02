import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

// Vercel serverless function: emails each contact form message to the inbox in CONTACT_TO
// (defaults to GMAIL_USER), sent through that Gmail account with an App Password, then sends
// the visitor a fixed confirmation email signed with the same signature as the Gmail account.
// Required env on Vercel: GMAIL_USER, GMAIL_APP_PASSWORD.
// Optional: CONTACT_TO, TURNSTILE_SECRET_KEY (turns the CAPTCHA check on), SIGNATURE_PHONE.

type Req = IncomingMessage & { body?: unknown };
type Res = ServerResponse & { status: (code: number) => Res; json: (body: unknown) => void };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, email: 200, message: 5000, token: 2048 };

const clean = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
// Header-bound values must stay on one line
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ');
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);

const clientIp = (req: Req) => {
  const forwarded = req.headers['x-forwarded-for'];
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim();
  return first || req.socket.remoteAddress || '';
};

/** Asks Cloudflare whether the Turnstile token came from a real visitor. */
async function passesTurnstile(secret: string, token: string, ip: string) {
  if (!token) return false;
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    console.error('turnstile verify failed', error instanceof Error ? error.message : error);
    return false;
  }
}

// Same content as the Gmail signature of the inbox. The phone number stays out of this public
// repository and is only added when SIGNATURE_PHONE is set on Vercel.
function signature(phone: string) {
  const contact = [phone && `SĐT / Zalo: ${escapeHtml(phone)}`, 'Thủ Đức, TP. Hồ Chí Minh'].filter(Boolean).join(' &nbsp;&middot;&nbsp; ');
  const link = (href: string, label: string, main = false) =>
    `<a href="${href}" style="color:${main ? '#b33d27;font-weight:600' : '#4a4742'};text-decoration:none;">${label}</a>`;
  const links = [
    link('https://tieungoc.site', 'tieungoc.site', true),
    link('https://www.linkedin.com/in/tieungoc-design', 'LinkedIn'),
    link('https://www.behance.net/tieungoctran', 'Behance'),
    link('https://tieungoc.substack.com/', 'Substack'),
    link('https://www.pinterest.com/tieungoc_design', 'Pinterest'),
  ].join(' &nbsp;&middot;&nbsp; ');
  const cmyk = ['#3fa7cf', '#c8467f', '#e8c547', '#d34e36']
    .map((c) => `<td width="40" height="2" style="width:40px;height:2px;background-color:${c};font-size:0;line-height:0;">&nbsp;</td>`)
    .join('');

  const html = `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;max-width:460px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#3a3a3a;line-height:1.45;">
  <tr><td style="padding:0 0 8px 0;"><table cellpadding="0" cellspacing="0" border="0" width="160" style="border-collapse:collapse;width:160px;height:2px;"><tr>${cmyk}</tr></table></td></tr>
  <tr><td style="border-left:3px solid #d34e36;padding:1px 0 1px 12px;">
    <div style="font-size:15px;font-weight:700;color:#121212;line-height:1.25;">Trần Tiểu Ngọc</div>
    <div style="font-size:12.5px;font-weight:600;color:#b33d27;margin-top:2px;line-height:1.3;">E-commerce Graphic Designer</div>
    <div style="font-size:11.5px;color:#6b6b6b;margin-top:2px;line-height:1.35;">Ad Creatives &middot; Website &amp; Email Design &middot; POD Artwork</div>
    <div style="font-size:12px;font-style:italic;color:#3a3a3a;margin-top:5px;line-height:1.35;">&ldquo;Đủ đẹp để muốn cầm về.&rdquo;</div>
    <div style="font-size:11.5px;color:#4a4742;margin-top:8px;padding-top:7px;border-top:1px solid #e7e2d9;line-height:1.4;">${contact}</div>
    <div style="font-size:11.5px;color:#4a4742;margin-top:3px;line-height:1.4;">${links}</div>
  </td></tr>
</table>`;

  const text = [
    'Trần Tiểu Ngọc',
    'E-commerce Graphic Designer',
    'Ad Creatives · Website & Email Design · POD Artwork',
    '"Đủ đẹp để muốn cầm về."',
    [phone && `SĐT / Zalo: ${phone}`, 'Thủ Đức, TP. Hồ Chí Minh'].filter(Boolean).join(' · '),
    'tieungoc.site · LinkedIn · Behance · Substack · Pinterest',
  ].join('\n');

  return { html, text };
}

// Fixed wording on purpose: nothing a visitor types is echoed, so the form cannot be used to send
// arbitrary text to someone else's inbox.
const REPLY_PARAGRAPHS = [
  'Chào bạn,',
  'Cảm ơn bạn đã nhắn cho mình qua tieungoc.site. Lời nhắn đã tới hộp thư, mình sẽ đọc kỹ và trả lời trong 24 giờ.',
  'Cần bổ sung file brief, link tham khảo hay thời hạn, bạn cứ trả lời thẳng email này.',
  'Trong lúc chờ, bạn có thể xem thêm các dự án mình làm tại tieungoc.site/projects.',
];
const REPLY_NOTE = 'Đây là email tự động xác nhận. Nếu bạn không gửi lời nhắn nào cho mình, cứ bỏ qua email này.';

function autoReply(phone: string) {
  const sig = signature(phone);
  const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6;color:#222;">
${REPLY_PARAGRAPHS.map((p) => `<p style="margin:0 0 14px">${p.replace('tieungoc.site/projects', '<a href="https://tieungoc.site/projects" style="color:#b33d27;">tieungoc.site/projects</a>')}</p>`).join('\n')}
<div style="margin:22px 0 0">${sig.html}</div>
<p style="margin:22px 0 0;font-size:12px;color:#6b6b6b;">${REPLY_NOTE}</p>
</div>`;
  const text = `${REPLY_PARAGRAPHS.join('\n\n')}\n\n-- \n${sig.text}\n\n${REPLY_NOTE}`;
  return { html, text };
}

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

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret && !(await passesTurnstile(turnstileSecret, clean(body.token, LIMITS.token), clientIp(req)))) {
    return res.status(403).json({ ok: false, error: 'captcha' });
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
  } catch (error) {
    console.error('contact mail failed', error instanceof Error ? error.message : error);
    return res.status(502).json({ ok: false, error: 'send-failed' });
  }

  // The message already reached the inbox, so a failed confirmation must not fail the request
  try {
    const reply = autoReply(clean(process.env.SIGNATURE_PHONE, 40));
    await transporter.sendMail({
      from: { name: 'Trần Tiểu Ngọc', address: user },
      to: email,
      subject: 'Mình đã nhận lời nhắn của bạn',
      text: reply.text,
      html: reply.html,
      headers: { 'Auto-Submitted': 'auto-replied', 'X-Auto-Response-Suppress': 'All' },
    });
  } catch (error) {
    console.error('auto-reply failed', error instanceof Error ? error.message : error);
  }

  return res.status(200).json({ ok: true });
}
