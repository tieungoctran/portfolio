import React, { useEffect } from 'react';
import { Award, ArrowUpRight, Briefcase, ExternalLink, GraduationCap, Mail, MapPin, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { DESK_HOTSPOTS, PROFILE, WATERCOLOR_TOOLS } from '../data/profile';

export interface StudioInteriorModalProps {
  open: boolean;
  onClose: () => void;
}

export const StudioInteriorModal: React.FC<StudioInteriorModalProps> = ({ open, onClose }) => {
  const { isNight } = useTheme();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bên trong Xưởng Wacom Tiểu Ngọc"
      className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-paper dark:bg-night-surface text-ink dark:text-night-text proof-card p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#4a3728]/20 dark:border-night-border">
          <div className="flex items-center gap-3">
            <img
              src="/art/chibi-idle.webp"
              alt="Chibi Trần Tiểu Ngọc"
              className="w-14 h-14 object-contain rounded-xl border border-[#4a3728]/25 bg-paper-beige p-0.5"
            />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                Xưởng Wacom Tiểu Ngọc · Số 10 Cuối Phố
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold">
                {PROFILE.name} · {PROFILE.role}
              </h2>
              <p className="text-xs sm:text-sm text-paper-muted dark:text-night-muted">
                {PROFILE.taglineVi} ({PROFILE.taglineEn})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa Xưởng"
            className="proof-btn p-2 bg-paper-beige dark:bg-night-card cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-5">
          <div className="rounded-2xl border border-[#4a3728]/25 dark:border-night-border p-4 bg-paper-beige/70 dark:bg-night-card">
            <div className="flex items-center gap-2 font-heading font-bold text-sm mb-2">
              <Briefcase className="w-4 h-4 text-brand-500" />
              <span>{PROFILE.experience.company}</span>
            </div>
            <div className="text-xs font-semibold text-brand-600 dark:text-brand-300 mb-2">
              {PROFILE.experience.role} · {PROFILE.experience.period}
            </div>
            <p className="text-xs leading-relaxed text-paper-text dark:text-night-muted">
              {PROFILE.experience.summary}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-paper-text dark:text-night-text">
              {PROFILE.experience.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-brand-500 font-bold">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#4a3728]/25 dark:border-night-border p-4 bg-paper-beige/70 dark:bg-night-card flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-heading font-bold text-sm mb-2">
                <GraduationCap className="w-4 h-4 text-brand-500" />
                <span>{PROFILE.education.school}</span>
              </div>
              <p className="text-xs text-paper-muted dark:text-night-muted">
                {PROFILE.education.degree} ({PROFILE.education.period}) · Sinh năm {PROFILE.birthYear} · {PROFILE.zodiac}
              </p>
              <div className="flex items-center gap-2 text-xs mt-3 font-medium">
                <MapPin className="w-3.5 h-3.5 text-brand-500" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-paper-line dark:border-night-border flex flex-wrap gap-2">
              <a
                href={PROFILE.cvRequestUrl}
                className="proof-btn inline-flex items-center gap-1.5 px-3.5 py-2 bg-brand-500 text-paper text-xs font-bold"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Nhận CV qua Email</span>
              </a>
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noreferrer"
                className="proof-btn inline-flex items-center gap-1.5 px-3.5 py-2 bg-paper dark:bg-night-surface text-xs font-bold"
              >
                <Award className="w-3.5 h-3.5" />
                <span>tieungoc.site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="my-5">
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider mb-3">
            6 Bộ Đồ Nghề Xưởng In (Vẽ tay & Tự động hóa)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {WATERCOLOR_TOOLS.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl border border-[#4a3728]/25 dark:border-night-border bg-paper-beige/50 dark:bg-night-card p-2.5 text-center"
              >
                <img src={t.icon} alt={t.name} className="w-12 h-12 mx-auto object-contain mb-1.5" />
                <div className="text-xs font-bold leading-tight">{t.name}</div>
                <div className="text-[10px] text-paper-muted dark:text-night-muted mt-0.5 leading-tight">{t.role}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider mb-2">
            Bàn Vẽ Wacom Liên Hệ Nhanh (Bấm vào đồ vật trên bàn)
          </h3>
          <div className="relative w-full aspect-video rounded-2xl border border-[#4a3728]/25 dark:border-night-border overflow-hidden bg-paper-beige dark:bg-[#0e1220]">
            <img
              src={isNight ? '/art/contact-desk-night.webp' : '/art/contact-desk.webp'}
              alt="Bàn vẽ Wacom liên hệ của Trần Tiểu Ngọc"
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            {isNight && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[31%] top-[25%] -translate-x-1/2 -translate-y-1/2 w-[26%] aspect-square rounded-full animate-lantern"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,244,196,0.52) 0%, rgba(255,208,107,0.22) 38%, rgba(255,190,82,0) 72%)',
                  mixBlendMode: 'screen',
                }}
              />
            )}
            {DESK_HOTSPOTS.map((spot) => (
              <a
                key={spot.id}
                href={spot.url}
                target={spot.id === 'email' ? undefined : '_blank'}
                rel={spot.id === 'email' ? undefined : 'noreferrer'}
                style={{ left: `${spot.leftPct}%`, top: `${spot.topPct}%` }}
                className="desk-pill inline-flex items-center gap-1 absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 text-[11px] font-bold hover:-translate-y-[60%] whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500 inline-block" aria-hidden="true" />
                <span>{spot.platform}</span>
                <ArrowUpRight className="w-3 h-3 opacity-75" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
