import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';
import { CmykStrip } from './PrintMarks';
import { ChibiStandThreePortrait } from './ChibiStandThreePortrait';
import { WatercolorFireworks } from './WatercolorFireworks';
import { TurnstileField, TURNSTILE_SITE_KEY } from './TurnstileField';
import { useTheme } from '../contexts/ThemeContext';
import { PROFILE } from '../data/profile';

export interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/tieungoc-design',
    text: 'in',
  },
  {
    id: 'behance',
    label: 'Behance',
    url: 'https://www.behance.net/tieungoctran',
    text: 'Bē',
  },
  {
    id: 'substack',
    label: 'Substack',
    url: 'https://tieungoc.substack.com/',
    text: 'S',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    url: 'https://www.pinterest.com/tieungoc_design',
    text: 'P',
  },
];

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const { isNight } = useTheme();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'invalid' | 'error' | 'sent' | 'fallback'>('idle');
  const [errorDetail, setErrorDetail] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaFailed, setCaptchaFailed] = useState(false);
  const [captchaRound, setCaptchaRound] = useState(0);
  const celebrationRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) {
      setStatus('idle');
      setErrorDetail('');
      setCaptchaToken('');
      setCaptchaFailed(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, open]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = PROFILE.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setErrorDetail('');
      setStatus('invalid');
      return;
    }

    if (TURNSTILE_SITE_KEY && !captchaToken) {
      setStatus('error');
      setErrorDetail(
        captchaFailed
          ? 'Không tải được xác minh chống spam. Bạn bấm "hoặc email trực tiếp" bên dưới nhé.'
          : 'Đang xác minh chống spam, bạn chờ 1-2 giây rồi bấm gửi lại nhé.'
      );
      return;
    }

    setSending(true);
    setStatus('idle');
    setErrorDetail('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
          website: '',
          token: captchaToken,
        }),
      });
      setCaptchaToken('');
      setCaptchaFailed(false);
      setCaptchaRound((n) => n + 1);

      if (res.ok) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
        setSending(false);
        window.setTimeout(() => {
          celebrationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
        return;
      }

      if (res.status !== 404) {
        let code = '';
        try {
          const data = (await res.json()) as { error?: string };
          code = data.error ?? '';
        } catch {
          code = '';
        }
        setStatus('error');
        if (code === 'captcha' || res.status === 403) {
          setErrorDetail('Xác minh chống spam chưa hợp lệ hoặc đã hết hạn. Bạn thử bấm gửi lại nhé.');
        } else if (code === 'invalid' || res.status === 400) {
          setErrorDetail('Vui lòng nhập đầy đủ Tên, Email hợp lệ và Lời nhắn.');
        } else {
          setErrorDetail('Chưa gửi được lời nhắn lúc này. Bạn thử lại hoặc bấm "hoặc email trực tiếp" nhé.');
        }
        setSending(false);
        return;
      }
    } catch {
      setCaptchaToken('');
      setCaptchaFailed(false);
      setCaptchaRound((n) => n + 1);
      // Fallback below when /api/contact is unavailable (e.g. local Vite dev)
    }

    const subject = encodeURIComponent(`Lời nhắn từ ${cleanName} qua tieungoc.site`);
    const body = encodeURIComponent(
      `Tên: ${cleanName}\nEmail phản hồi: ${cleanEmail}\n\nNội dung:\n${cleanMessage}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('fallback');
    setSending(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-3 py-6 sm:p-6 bg-[#0d111d]/72 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full max-w-[960px] rounded-[24px] border overflow-visible shadow-2xl animate-hollow-spread my-auto ${
          isNight
            ? 'bg-[#121626]/95 border-[#f2c35a]/28 text-[#f5efe4]'
            : 'bg-[#fcf7ed]/96 border-[#4a3728]/24 text-[#2b211b]'
        }`}
      >
        {/* Subtle watercolor wash backdrop inside modal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[24px] overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              background: isNight
                ? 'radial-gradient(60% 50% at 15% 15%, rgba(44,68,122,0.34), transparent 70%), radial-gradient(50% 45% at 88% 82%, rgba(242,195,90,0.11), transparent 72%)'
                : 'radial-gradient(58% 48% at 14% 12%, rgba(168,212,224,0.30), transparent 70%), radial-gradient(52% 46% at 86% 84%, rgba(244,189,158,0.28), transparent 72%)',
            }}
          />
          <div className="wc-paper-grain absolute inset-0" />
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hộp thoại liên hệ"
          className={`absolute top-3 right-3 sm:-top-3 sm:-right-3 z-40 w-10 h-10 sm:w-9 sm:h-9 rounded-full border inline-flex items-center justify-center shadow-lg cursor-pointer transition-transform hover:scale-105 ${
            isNight
              ? 'bg-[#1d2236] border-[#f2c35a]/45 text-[#f5efe4] hover:text-[#f2c35a]'
              : 'bg-[#fffaf0] border-[#4a3728]/35 text-[#2b211b] hover:text-brand-600'
          }`}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Bar matching reference */}
        <div
          className={`relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 sm:px-9 py-4 border-b text-[11px] font-semibold ${
            isNight ? 'border-[#f5efe4]/14 text-[#f5efe4]/72' : 'border-[#4a3728]/14 text-[#5c4636]'
          }`}
        >
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-500 inline-block" aria-hidden="true" />
            <span>Contact desk · TP.HCM</span>
          </div>
          <div className="inline-flex items-center gap-2 pr-8 sm:pr-52">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)] inline-block" />
            <span>Open to Work · nhận việc sau 2-4 tuần</span>
          </div>
        </div>

        {/* Main 2-column Editorial Layout */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-9 px-5 sm:px-9 py-7 sm:py-9 items-start">
          {/* Left Column */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <h2
                id="contact-modal-title"
                className="font-heading text-[32px] sm:text-[42px] font-extrabold leading-[1.16] tracking-[-0.02em]"
              >
                <span className="block">Liên hệ với</span>
                <span className="relative inline-block mt-1">
                  <span className="relative z-10">mình nhé ạ!</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 280 72"
                    className="pointer-events-none absolute -left-3 -right-3 -top-2 -bottom-2 w-[calc(100%+24px)] h-[calc(100%+16px)]"
                    fill="none"
                  >
                    <ellipse
                      cx="140"
                      cy="36"
                      rx="132"
                      ry="29"
                      stroke={isNight ? '#f0b4a8' : '#d34e36'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      transform="rotate(-1.5 140 36)"
                      opacity="0.88"
                    />
                  </svg>
                </span>
              </h2>
              <p
                className={`text-xs sm:text-sm mt-3 leading-relaxed ${
                  isNight ? 'text-[#f5efe4]/72' : 'text-[#5c4636]'
                }`}
              >
                Mình trả lời qua email trong 24 giờ.
              </p>
            </div>

            {/* Email & Location Info Box */}
            <div
              className={`rounded-xl border divide-y text-xs ${
                isNight
                  ? 'border-[#f5efe4]/16 divide-[#f5efe4]/14 bg-[#191f33]/75'
                  : 'border-[#4a3728]/20 divide-[#4a3728]/14 bg-[#fffaf0]/80'
              }`}
            >
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="opacity-60 w-10 shrink-0">Email</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-bold truncate hover:text-brand-500 transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[11px] font-semibold cursor-pointer shrink-0 transition-colors ${
                    copied
                      ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-500'
                      : isNight
                      ? 'border-[#f5efe4]/20 hover:border-[#f2c35a]/60'
                      : 'border-[#4a3728]/25 hover:border-brand-500'
                  }`}
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Đã chép' : 'Chép'}</span>
                </button>
              </div>
              <div className="flex items-center gap-3 px-3.5 py-2.5">
                <span className="opacity-60 w-10 shrink-0">Nơi ở</span>
                <span className="font-bold">{PROFILE.locationShort}</span>
              </div>
            </div>

            {/* CV + Social Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={PROFILE.cvRequestUrl}
                className={`proof-btn inline-flex items-center gap-1 px-3.5 py-2.5 text-xs font-bold whitespace-nowrap ${
                  isNight
                    ? 'bg-[#f5efe4] text-[#171c2c] hover:bg-[#f2c35a]'
                    : 'bg-brand-500 text-paper hover:bg-brand-600'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Nhận CV</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  title={soc.label}
                  className={`w-9 h-9 shrink-0 rounded-lg border inline-flex items-center justify-center text-xs font-extrabold transition-colors ${
                    isNight
                      ? 'border-[#f5efe4]/20 bg-[#191f33]/70 text-[#f5efe4] hover:border-[#f2c35a] hover:text-[#f2c35a]'
                      : 'border-[#4a3728]/24 bg-[#fffaf0]/85 text-[#2b211b] hover:border-brand-500 hover:text-brand-600'
                  }`}
                >
                  {soc.text}
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Form Card + Waving Chibi Motion Mascot */}
          <div className={`md:col-span-7 relative ${status === 'sent' ? 'pt-0' : 'pt-24 md:pt-0'}`}>
            {/* Waving 3D Chibi Motion (`ChibiStandThreePortrait`) perched cleanly atop top-right corner */}
            {status !== 'sent' && (
            <div className="absolute top-1 md:-top-14 -right-1 sm:-right-4 z-30 flex items-start pointer-events-none select-none">
              {/* "Xin chào" Speech Bubble */}
              <div
                className={`animate-speech-pop mr-[-16px] mt-3 px-2.5 py-1 rounded-full border text-[11px] font-bold shadow-md whitespace-nowrap ${
                  isNight
                    ? 'bg-[#fdf6ea] border-[#4a3728]/45 text-[#2b211b]'
                    : 'bg-[#fffdf8] border-[#4a3728]/35 text-[#2b211b]'
                }`}
              >
                Xin chào
              </div>

              {/* Animated waving & blinking Chibi Three.js rig (clickable to wave faster!) */}
              <div className="relative w-28 sm:w-32 h-36 sm:h-40 pointer-events-auto">
                <span
                  aria-hidden="true"
                  className="pointer-events-none animate-heart-float absolute top-2 left-1 text-xs text-brand-500 z-10"
                  style={{ '--hx': '-8px' } as React.CSSProperties}
                >
                  ♥
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none animate-heart-float absolute top-4 right-1 text-[11px] text-[#f2c35a] z-10"
                  style={{ '--hx': '10px', animationDelay: '1.1s' } as React.CSSProperties}
                >
                  ✦
                </span>
                <ChibiStandThreePortrait
                  isNight={isNight}
                  compact
                  className="w-full h-full cursor-pointer focus:outline-none drop-shadow-[0_6px_12px_rgba(43,33,27,0.3)]"
                />
              </div>
            </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="relative z-20 rounded-2xl border overflow-hidden shadow-xl"
              style={{
                backgroundColor: isNight ? 'rgba(26, 31, 50, 0.94)' : 'rgba(255, 253, 248, 0.96)',
                borderColor: isNight ? 'rgba(245, 239, 228, 0.18)' : 'rgba(74, 55, 40, 0.24)',
              }}
            >
              {/* Top CMYK Press Proof Strip */}
              <div className="w-full h-1.5 flex">
                <span className="flex-1 bg-[#3fa7cf]" />
                <span className="flex-1 bg-[#7cc4de]" />
                <span className="flex-1 bg-[#c8467f]" />
                <span className="flex-1 bg-[#e58bb2]" />
                <span className="flex-1 bg-[#e8c547]" />
                <span className="flex-1 bg-[#f0dc8c]" />
              </div>

              {status === 'sent' ? (
                <div
                  ref={celebrationRef}
                  className="relative min-h-[340px] flex flex-col items-center justify-center text-center p-6 sm:p-8 overflow-hidden"
                >
                  <WatercolorFireworks isNight={isNight} className="z-0" />
                  <img
                    src="/art/sticker-hoan-thanh.webp"
                    alt="Hoàn thành - đã gửi lời nhắn cho Tiểu Ngọc"
                    className="relative z-10 w-44 sm:w-52 h-auto object-contain animate-sticker-pop drop-shadow-[0_10px_18px_rgba(43,33,27,0.22)] select-none"
                  />
                  <h3 className="relative z-10 font-heading text-xl sm:text-2xl font-extrabold mt-3">
                    Đã gửi lời nhắn thành công!
                  </h3>
                  <p
                    className={`relative z-10 text-xs sm:text-sm max-w-sm mt-1.5 leading-relaxed ${
                      isNight ? 'text-[#f5efe4]/80' : 'text-[#5c4636]'
                    }`}
                  >
                    Cảm ơn bạn đã ghé bàn vẽ của Ngọc. Mình sẽ phản hồi qua email trong 24 giờ nhé.
                  </p>
                  <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 mt-5">
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className={`proof-btn px-4 py-2 text-xs font-extrabold cursor-pointer ${
                        isNight
                          ? 'bg-[#f5efe4] text-[#171c2c] hover:bg-[#f2c35a]'
                          : 'bg-brand-500 text-paper hover:bg-brand-600'
                      }`}
                    >
                      Gửi lời nhắn khác
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                        isNight
                          ? 'border-[#f5efe4]/24 hover:border-[#f2c35a]/60 hover:text-[#f2c35a]'
                          : 'border-[#4a3728]/25 hover:border-brand-500 hover:text-brand-600'
                      }`}
                    >
                      Đóng
                    </button>
                  </div>
                </div>
              ) : (
              <div className="p-5 sm:p-7 space-y-4">
                <div className="pr-24 sm:pr-28">
                  <div className="flex items-center gap-2">
                    <CmykStrip />
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold mt-1">
                    Gửi lời nhắn
                  </h3>
                  <p
                    className={`inline-flex items-center gap-1.5 text-[11px] mt-1 ${
                      status === 'invalid' || status === 'error'
                        ? 'text-brand-500 font-semibold'
                        : 'opacity-70'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current inline-block shrink-0" />
                    <span>
                      {status === 'fallback'
                        ? 'Đang mở ứng dụng email để gửi lời nhắn...'
                        : status === 'invalid'
                        ? 'Vui lòng nhập đầy đủ Tên, Email hợp lệ và Lời nhắn.'
                        : status === 'error'
                        ? errorDetail || 'Chưa gửi được lời nhắn. Bạn thử lại nhé.'
                        : sending
                        ? 'Đang gửi lời nhắn...'
                        : 'Đang chờ tin của bạn'}
                    </span>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-bold">Tên</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Minh Anh, HR"
                      className={`w-full bg-transparent border-b py-2 text-xs sm:text-sm outline-none transition-colors ${
                        isNight
                          ? 'border-[#f5efe4]/22 focus:border-[#f2c35a] placeholder:text-[#f5efe4]/35'
                          : 'border-[#4a3728]/25 focus:border-brand-500 placeholder:text-[#4a3728]/40'
                      }`}
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-bold">Email</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ban@congty.com"
                      className={`w-full bg-transparent border-b py-2 text-xs sm:text-sm outline-none transition-colors ${
                        isNight
                          ? 'border-[#f5efe4]/22 focus:border-[#f2c35a] placeholder:text-[#f5efe4]/35'
                          : 'border-[#4a3728]/25 focus:border-brand-500 placeholder:text-[#4a3728]/40'
                      }`}
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-[11px] font-bold">Lời nhắn</span>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Vị trí, link JD hoặc brief ngắn"
                    className={`w-full bg-transparent border-b py-2 text-xs sm:text-sm outline-none resize-none transition-colors ${
                      isNight
                        ? 'border-[#f5efe4]/22 focus:border-[#f2c35a] placeholder:text-[#f5efe4]/35'
                        : 'border-[#4a3728]/25 focus:border-brand-500 placeholder:text-[#4a3728]/40'
                    }`}
                  />
                </label>

                {TURNSTILE_SITE_KEY && (
                  <TurnstileField
                    key={captchaRound}
                    onToken={(t) => {
                      setCaptchaToken(t);
                      if (t && status === 'error') {
                        setStatus('idle');
                        setErrorDetail('');
                      }
                    }}
                    onError={() => setCaptchaFailed(true)}
                  />
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={sending}
                    className={`proof-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold cursor-pointer disabled:opacity-60 ${
                      isNight
                        ? 'bg-[#f5efe4] text-[#171c2c] hover:bg-[#f2c35a]'
                        : 'bg-brand-500 text-paper hover:bg-brand-600'
                    }`}
                  >
                    <span>{sending ? 'Đang gửi...' : 'Gửi cho Tiểu Ngọc'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-xs opacity-75 hover:opacity-100 underline underline-offset-4 decoration-brand-400"
                  >
                    hoặc email trực tiếp
                  </a>
                </div>
              </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
