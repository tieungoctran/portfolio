import React, { useEffect, useRef, useState } from 'react';
import { Mail, Send, ArrowUpRight } from 'lucide-react';
import { Copy, Check } from 'lucide';
import { MorphIcon } from 'morphicons/react';
import { sendContactMessage } from '../lib/contact-api';
import { profileData } from '../data/profile';
import { CmykStrip, PenCircle, RegistrationMark } from '../components/print/PrintMarks';
import { usePageMeta } from '../lib/page-meta';
import { SocialLinks } from '../components/SocialLinks';
import { Reveal } from '../components/motion/Reveal';
import { launchPaperConfetti } from '../lib/paper-confetti';
import { TurnstileField, TURNSTILE_SITE_KEY } from '../components/TurnstileField';

type DeskState = 'idle' | 'typing' | 'sending' | 'handoff' | 'sent' | 'error';

// The mascot sticker changes pose with the form, and the status line names the same state
const POSES: Record<DeskState, { src: string; alt: string; status: string }> = {
  idle: { src: '/images/contact/mascot/hi.webp', alt: 'Sticker Tiểu Ngọc vẫy tay chào', status: 'Đang chờ tin của bạn' },
  typing: { src: '/images/contact/mascot/thinking.webp', alt: 'Sticker Tiểu Ngọc đang suy nghĩ', status: 'Bạn đang gõ' },
  sending: { src: '/images/contact/mascot/work.webp', alt: 'Sticker Tiểu Ngọc đang làm việc', status: 'Đang gửi' },
  handoff: { src: '/images/contact/mascot/go.webp', alt: "Sticker Tiểu Ngọc giơ tay Let's Go", status: 'Bấm Gửi trong ứng dụng email' },
  sent: { src: '/images/contact/mascot/done.webp', alt: 'Sticker Tiểu Ngọc giơ tay ăn mừng', status: 'Đã nhận, trả lời trong 24 giờ' },
  error: { src: '/images/contact/mascot/deadline.webp', alt: 'Sticker Tiểu Ngọc hốt hoảng', status: 'Chưa gửi được' },
};

const STATUS_DOT: Record<DeskState, string> = {
  idle: 'bg-paper-muted dark:bg-editorial-textDark',
  typing: 'bg-paper-muted dark:bg-editorial-textDark',
  sending: 'bg-ink dark:bg-paper animate-pulse',
  handoff: 'bg-ink dark:bg-paper',
  sent: 'bg-[#3f9a6b]',
  error: 'bg-brand-500 dark:bg-brand-300',
};

const fieldClass =
  'block w-full py-2.5 bg-transparent border-0 border-b border-paper-line dark:border-editorial-borderDark rounded-none text-[15px] text-ink dark:text-paper placeholder:text-paper-muted/80 dark:placeholder:text-editorial-textDark/80 outline-none focus:ring-0';
const labelClass = 'block mb-2 text-xs font-semibold text-ink dark:text-paper';

/** Peels the old sticker off and stamps the new pose on, unless motion is off. */
const MascotSticker: React.FC<{ state: DeskState }> = ({ state }) => {
  const [shown, setShown] = useState<DeskState>(state);
  const [phase, setPhase] = useState<'peel' | 'stamp' | null>(null);

  useEffect(() => {
    Object.values(POSES).forEach(({ src }) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (state === shown) return;
    if (!document.documentElement.classList.contains('motion-ready')) {
      setShown(state);
      return;
    }
    setPhase('peel');
    const timer = window.setTimeout(() => {
      setShown(state);
      setPhase('stamp');
    }, 180);
    return () => window.clearTimeout(timer);
  }, [state, shown]);

  const pose = POSES[shown];
  return (
    <div className="mascot-sticker absolute -top-11 -right-1.5 w-32 sm:-top-[72px] sm:-right-7 sm:w-[200px] aspect-square z-10">
      <img
        src={pose.src}
        alt={pose.alt}
        width={560}
        height={560}
        className={`block w-full h-full ${phase ? `is-${phase}` : ''}`}
        onAnimationEnd={() => setPhase(null)}
      />
    </div>
  );
};

export const Contact: React.FC = () => {
  usePageMeta(
    'Liên hệ tuyển dụng Graphic Designer E-commerce | Trần Tiểu Ngọc',
    'Open to Work: E-commerce Graphic Designer toàn thời gian tại TP.HCM. Gửi lời mời phỏng vấn, yêu cầu CV hoặc dự án thiết kế.'
  );

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState<DeskState>('idle');
  const [focused, setFocused] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaFailed, setCaptchaFailed] = useState(false);
  // Turnstile tokens are single use, so every submit remounts the widget for a fresh one
  const [captchaRound, setCaptchaRound] = useState(0);
  const doneTitleRef = useRef<HTMLHeadingElement>(null);
  const stickerAnchorRef = useRef<HTMLDivElement>(null);

  // Idle and typing follow the fields; sending, sent and error are set by the submit flow
  useEffect(() => {
    setState((prev) => {
      if (prev !== 'idle' && prev !== 'typing') return prev;
      const active = focused || Object.values(form).some((v) => v.trim() !== '');
      return active ? 'typing' : 'idle';
    });
  }, [focused, form]);

  useEffect(() => {
    if (state === 'handoff') doneTitleRef.current?.focus({ preventScroll: true });
    if (state !== 'sent') return;
    doneTitleRef.current?.focus({ preventScroll: true });
    launchPaperConfetti([stickerAnchorRef.current?.querySelector('.mascot-sticker') ?? null, doneTitleRef.current]);
  }, [state]);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [key]: e.target.value });
    if (state === 'error') setState('typing');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  // When the mail function is unreachable the form hands the message to the visitor's mail app instead
  const mailtoHref = () =>
    `mailto:${profileData.email}?subject=${encodeURIComponent(`Liên hệ từ ${form.name || 'tieungoc.site'}`)}&body=${encodeURIComponent(
      `${form.message}

${form.name}
${form.email}`.trim()
    )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (TURNSTILE_SITE_KEY && !captchaToken) {
      setErrorMsg(
        captchaFailed
          ? 'Bước chống spam chưa tải được. Bạn tải lại trang, hoặc email thẳng cho mình:'
          : 'Đang xác minh chống spam, bạn đợi vài giây rồi bấm Gửi lại. Hoặc email thẳng cho mình:'
      );
      setShaking(true);
      setState('error');
      return;
    }

    setState('sending');
    const result = await sendContactMessage({ ...form, website: honeypot, token: captchaToken });
    setCaptchaToken('');
    setCaptchaFailed(false);
    setCaptchaRound((n) => n + 1);

    if (result === 'sent') {
      setForm({ name: '', email: '', message: '' });
      setFocused(false);
      setState('sent');
    } else if (result === 'unavailable') {
      window.location.href = mailtoHref();
      setFocused(false);
      setState('handoff');
    } else {
      setErrorMsg(
        result === 'invalid'
          ? 'Email hoặc lời nhắn chưa hợp lệ, bạn xem lại giúp mình. Hoặc email thẳng cho mình:'
          : result === 'captcha'
            ? 'Bước chống spam chưa qua. Bạn bấm Gửi lại, hoặc email thẳng cho mình:'
            : 'Chưa gửi được. Bạn thử lại, hoặc email thẳng cho mình:'
      );
      setShaking(true);
      setState('error');
    }
  };

  const resetDesk = () => {
    setFocused(false);
    setErrorMsg(null);
    setState('idle');
  };

  const fieldEvents = { onFocus: () => setFocused(true), onBlur: () => setFocused(false) };

  return (
    <section className="bg-paper-beige dark:bg-editorial-surfaceDark border-b border-paper-line dark:border-editorial-borderDark overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-14 sm:pb-28">
        <Reveal className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-5 border-b border-paper-line dark:border-editorial-borderDark text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
          <span className="inline-flex items-center gap-2">
            <RegistrationMark className="w-3.5 h-3.5 text-ink dark:text-paper" />
            <span>Contact desk · TP.HCM</span>
          </span>
          <span className="inline-flex items-center gap-2 font-semibold text-ink dark:text-paper">
            <span className="w-2 h-2 rounded-full bg-[#3f9a6b]" />
            Open to Work · nhận việc sau 2–4 tuần
          </span>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 pt-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:pt-12 items-start">
          <Reveal className="lg:col-span-5 lg:row-start-1" delay={60}>
            <h1 className="font-heading font-bold text-[2.25rem] sm:text-5xl lg:text-[3.5rem] leading-[1.15] sm:leading-[1.15] lg:leading-[1.15] tracking-[-0.03em] text-ink dark:text-paper text-balance">
              Có việc, cứ{' '}
              <span className="relative inline-block whitespace-nowrap [--pen-delay:0.6s]">
                nhắn mình
                <PenCircle className="absolute left-[-7%] top-[-22%] w-[116%] h-[148%] overflow-visible text-brand-500 dark:text-brand-300" />
              </span>
              .
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-paper-text dark:text-editorial-textDark">
              Mình trả lời qua email trong 24 giờ.
            </p>
          </Reveal>

          <Reveal className="reveal-wide lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2" delay={140}>
            <div
              ref={stickerAnchorRef}
              onAnimationEnd={(e) => e.target === e.currentTarget && setShaking(false)}
              className={`relative bg-paper dark:bg-editorial-dark border border-paper-line dark:border-editorial-borderDark shadow-[0_24px_48px_-28px_rgba(18,18,18,0.45)] dark:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.9)] ${shaking ? 'desk-shake' : ''}`}
            >
              <CmykStrip className="h-1.5" />
              <MascotSticker state={state} />

              <div className="px-5 pt-6 pb-7 sm:px-10 sm:pt-8 sm:pb-10">
                <div className="grid gap-1.5 min-h-[64px] pr-28 sm:pr-44">
                  <h2 className="font-heading font-bold text-2xl sm:text-[1.875rem] leading-[1.2] sm:leading-[1.2] tracking-[-0.02em] text-ink dark:text-paper">
                    Gửi lời nhắn
                  </h2>
                  <p role="status" aria-live="polite" className="inline-flex items-center gap-2 text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
                    <span className={`w-2 h-2 rounded-full transition-colors ${STATUS_DOT[state]}`} />
                    {POSES[state].status}
                  </p>
                </div>

                {state === 'handoff' ? (
                  <div className="print-in grid justify-items-start gap-3 pt-4 pb-2">
                    <h3
                      ref={doneTitleRef}
                      tabIndex={-1}
                      className="font-heading font-bold text-[2rem] sm:text-[2.75rem] leading-[1.15] sm:leading-[1.15] tracking-[-0.03em] text-ink dark:text-paper outline-none"
                    >
                      Gần xong.
                    </h3>
                    <p className="text-[15px] text-paper-text dark:text-editorial-textDark">
                      Ứng dụng email đã mở với lời nhắn điền sẵn. Bạn bấm Gửi trong đó là xong.
                    </p>
                    <p className="px-4 py-3 border-l-2 border-brand-500 dark:border-brand-300 bg-paper-beige dark:bg-editorial-surfaceDark text-[13px] text-ink dark:text-paper">
                      Email không mở? Gửi thẳng tới{' '}
                      <span className="font-semibold tabular-nums [overflow-wrap:anywhere]">{profileData.email}</span>{' '}
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-1 align-middle text-[11px] font-semibold text-ink dark:text-paper hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
                      >
                        <MorphIcon icon={copiedEmail ? Check : Copy} size={12} className={copiedEmail ? 'text-[#3f9a6b]' : ''} />
                        <span>{copiedEmail ? 'Đã chép' : 'Chép'}</span>
                      </button>
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={mailtoHref()}
                        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-sm bg-ink text-paper dark:bg-paper dark:text-ink text-[13px] font-semibold hover:bg-brand-600 dark:hover:bg-brand-300 transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Mở lại email</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setState('typing')}
                        className="inline-flex items-center px-3.5 py-2.5 rounded-sm border border-ink dark:border-paper text-[13px] font-semibold text-ink dark:text-paper hover:bg-paper-beige dark:hover:bg-editorial-cardDark transition-colors"
                      >
                        Sửa lời nhắn
                      </button>
                    </div>
                  </div>
                ) : state === 'sent' ? (
                  <div className="print-in grid justify-items-start gap-3 pt-4 pb-2">
                    <h3
                      ref={doneTitleRef}
                      tabIndex={-1}
                      className="font-heading font-bold text-[2rem] sm:text-[2.75rem] leading-[1.15] sm:leading-[1.15] tracking-[-0.03em] text-ink dark:text-paper outline-none"
                    >
                      <span className="relative inline-block [--pen-delay:0.2s]">
                        Đã nhận
                        <PenCircle className="absolute left-[-7%] top-[-22%] w-[116%] h-[148%] overflow-visible text-brand-500 dark:text-brand-300" />
                      </span>
                      .
                    </h3>
                    <p className="text-[15px] text-paper-text dark:text-editorial-textDark">
                      Mình đọc kỹ và trả lời qua email trong 24 giờ.
                    </p>
                    <span className="font-hand text-[2.5rem] leading-none text-brand-600 dark:text-brand-300 -rotate-2 my-1">
                      Tiểu Ngọc
                    </span>
                    <button
                      type="button"
                      onClick={resetDesk}
                      className="inline-flex items-center px-3.5 py-2.5 rounded-sm border border-ink dark:border-paper text-[13px] font-semibold text-ink dark:text-paper hover:bg-paper-beige dark:hover:bg-editorial-cardDark transition-colors"
                    >
                      Gửi tin khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid gap-5 mt-6">
                    {/* Honeypot: hidden from people and screen readers, filled only by bots */}
                    <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                      <label htmlFor="contact-website">Website</label>
                      <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className={labelClass}>Tên</label>
                        <div className="ink-field">
                          <input id="contact-name" type="text" required autoComplete="name" placeholder="Minh Anh, HR" value={form.name} onChange={update('name')} {...fieldEvents} className={fieldClass} />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="contact-email" className={labelClass}>Email</label>
                        <div className="ink-field">
                          <input id="contact-email" type="email" required autoComplete="email" placeholder="ban@congty.com" value={form.email} onChange={update('email')} {...fieldEvents} className={fieldClass} />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className={labelClass}>Lời nhắn</label>
                      <div className="ink-field">
                        <textarea id="contact-message" required rows={4} placeholder="Vị trí, link JD hoặc brief ngắn" value={form.message} onChange={update('message')} {...fieldEvents} className={`${fieldClass} resize-none min-h-[104px] leading-relaxed`} />
                      </div>
                    </div>

                    {TURNSTILE_SITE_KEY && (
                      <TurnstileField key={captchaRound} onToken={setCaptchaToken} onError={() => setCaptchaFailed(true)} />
                    )}

                    {errorMsg && (
                      <p className="px-4 py-3 border-l-2 border-brand-500 dark:border-brand-300 bg-paper-beige dark:bg-editorial-surfaceDark text-[13px] text-ink dark:text-paper">
                        {errorMsg}{' '}
                        <a
                          href={`mailto:${profileData.email}?subject=${encodeURIComponent(`Liên hệ từ ${form.name || 'tieungoc.site'}`)}&body=${encodeURIComponent(form.message)}`}
                          className="font-semibold underline decoration-2 decoration-brand-500 dark:decoration-brand-300 underline-offset-[3px] break-all"
                        >
                          {profileData.email}
                        </a>
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
                      <button
                        type="submit"
                        disabled={state === 'sending'}
                        className={`relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-ink text-paper dark:bg-paper dark:text-ink text-sm font-semibold hover:bg-brand-600 dark:hover:bg-brand-300 active:scale-[0.98] transition-[background-color,transform] duration-150 ${state === 'sending' ? 'is-sending' : ''}`}
                      >
                        <span>{state === 'sending' ? 'Đang gửi' : 'Gửi cho Tiểu Ngọc'}</span>
                        <Send className="w-4 h-4" />
                        <span aria-hidden="true" className="press-run" />
                      </button>
                      <span className="text-xs text-paper-muted dark:text-editorial-textDark">
                        hoặc{' '}
                        <a
                          href={`mailto:${profileData.email}`}
                          className="text-ink dark:text-paper underline decoration-2 decoration-brand-500 dark:decoration-brand-300 underline-offset-[3px]"
                        >
                          email trực tiếp
                        </a>
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:row-start-2 grid gap-6 content-start" delay={220}>
            <dl className="border border-paper-line dark:border-editorial-borderDark bg-paper dark:bg-editorial-dark divide-y divide-paper-line dark:divide-editorial-borderDark">
              <div className="grid grid-cols-[52px_minmax(0,1fr)_auto] sm:grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
                <dt className="text-xs text-paper-muted dark:text-editorial-textDark">Email</dt>
                <dd className="text-[13px] sm:text-sm font-semibold tabular-nums text-ink dark:text-paper [overflow-wrap:anywhere]">{profileData.email}</dd>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink dark:text-paper hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
                >
                  <MorphIcon icon={copiedEmail ? Check : Copy} size={13} className={copiedEmail ? 'text-[#3f9a6b]' : ''} />
                  <span>{copiedEmail ? 'Đã chép' : 'Chép'}</span>
                </button>
              </div>
              <div className="grid grid-cols-[52px_minmax(0,1fr)] sm:grid-cols-[76px_minmax(0,1fr)] items-center gap-3 px-4 py-3">
                <dt className="text-xs text-paper-muted dark:text-editorial-textDark">Nơi ở</dt>
                <dd className="text-[13px] sm:text-sm font-semibold text-ink dark:text-paper">{profileData.locationShort}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profileData.cvRequestUrl}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-ink text-paper dark:bg-paper dark:text-ink text-sm font-semibold hover:bg-brand-600 dark:hover:bg-brand-300 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Nhận CV</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
