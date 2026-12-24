import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import { ChibiLoadingOverlay } from '../components/ChibiLoadingOverlay';
import { CmykStrip, CropMarks, ThemeToggle } from '../components/PrintMarks';
import { ChibiMilkThreeStage } from '../components/ChibiMilkThreeStage';
import { ScrollReveal } from '../components/ScrollReveal';
import { TwinklingStarsLayer } from '../components/TwinklingStarsLayer';
import { useTheme } from '../contexts/ThemeContext';
import { PROFILE } from '../data/profile';
import { SHOPS_DATA } from '../data/shops';

export const GatewayPage: React.FC = () => {
  const { isNight } = useTheme();
  const navigate = useNavigate();
  const [loadingTarget, setLoadingTarget] = useState<{ path: string; label: string } | null>(null);

  const handleOpenMode = useCallback((path: string, label: string) => {
    setLoadingTarget({ path, label });
  }, []);

  const handleLoadingComplete = useCallback(() => {
    if (loadingTarget) {
      navigate(loadingTarget.path);
    }
  }, [loadingTarget, navigate]);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden flex flex-col justify-between bg-transparent text-ink dark:text-night-text">
      {/* Full-bleed Painterly Sky Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={isNight ? '/art/sky-night.webp' : '/art/sky-day.webp'}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-bottom transition-opacity duration-500 scale-105 animate-cloud-slow"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            isNight
              ? 'bg-gradient-to-b from-night-sky/45 via-night-sky/25 to-night-surface/85'
              : 'bg-gradient-to-b from-paper/55 via-paper/20 to-paper/85'
          }`}
        />
        <TwinklingStarsLayer isNight={isNight} density="sky" />
      </div>

      <CropMarks className="z-20" />

      {/* Top Proof Slug Bar */}
      <header className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-8 pt-5 sm:pt-6 flex items-center justify-between gap-2.5 sm:gap-4">
        <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-3.5 py-1.5 rounded-full bg-paper/90 dark:bg-night-card/90 border border-[#4a3728]/30 dark:border-night-lamp/40 shadow-sm whitespace-nowrap">
          <CmykStrip />
          <span className="font-heading text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap">
            tieungoc.site<span className="hidden sm:inline"> · Proof Sheet 2026</span>
          </span>
        </div>
        <ThemeToggle />
      </header>

      {/* Center Gateway Content */}
      <main className="relative z-20 max-w-6xl w-full mx-auto px-5 sm:px-8 py-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Welcome & 2 Mode Cards */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500 text-paper border border-[#4a3728]/30 shadow-sm text-[11px] sm:text-xs font-bold uppercase tracking-wider leading-snug">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{PROFILE.role} · {SHOPS_DATA.length} Case Studies</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-[1.28] sm:leading-[1.28] tracking-normal">
                Chào bạn ghé thăm{' '}
                <span className="text-brand-600 dark:text-night-lamp">
                  Phố Xưởng In
                </span>{' '}
                của Tiểu Ngọc.
              </h1>
              <p className="font-quote italic text-base sm:text-lg text-ink dark:text-night-text font-medium">
                "{PROFILE.taglineVi}" · {PROFILE.taglineEn}
              </p>
              <p className="text-sm sm:text-base text-paper-text dark:text-night-muted max-w-xl leading-relaxed">
                Chọn cách bạn muốn khám phá hành trình 4+ năm làm thiết kế E-commerce, chế bản in ấn 300 DPI và tự động hóa quy trình của mình:
              </p>
            </div>

            {/* Dual-Mode Watercolor Storybook Picker Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <button
                type="button"
                onClick={() => handleOpenMode('/read', 'Đang mở bản đọc nhanh…')}
                className="group relative text-left px-11 py-11 sm:px-10 sm:py-11 flex flex-col justify-between gap-3.5 cursor-pointer bg-transparent border-0 shadow-none transition-transform duration-300 hover:-translate-y-1.5 min-h-[268px] sm:min-h-[278px]"
              >
                <img
                  src={isNight ? '/art/gateway-card-night.webp' : '/art/gateway-card-day.webp'}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full object-fill select-none"
                />
                <div className="relative z-10 space-y-2">
                  <div className="inline-flex items-center justify-between gap-2 w-full pr-1">
                    <span className="shrink-0 p-2 rounded-xl bg-paper-beige/90 dark:bg-night-surface/90 border border-[#4a3728]/25 dark:border-night-lamp/35">
                      <BookOpen className="w-5 h-5 text-brand-500" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-brand-600 dark:text-night-lamp text-right leading-tight">
                      Xem trọn hồ sơ · 60s
                    </span>
                  </div>
                  <h2 className="font-heading text-lg sm:text-xl font-extrabold">
                    Chế độ Đọc Nhanh
                  </h2>
                  <p className="text-xs sm:text-sm text-paper-text dark:text-night-muted leading-relaxed">
                    Giao diện Press Proof gọn gàng: nắm ngay kinh nghiệm, kệ sách {SHOPS_DATA.length} dự án màu nước, 6 đồ nghề và bàn vẽ liên hệ trong 60 giây.
                  </p>
                </div>
                <div className="relative z-10 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-night-lamp group-hover:translate-x-1 transition-transform">
                  <span>Mở bản đọc nhanh</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleOpenMode('/street', 'Đang mở cổng Phố Xưởng In…')}
                className="group relative text-left px-11 py-11 sm:px-10 sm:py-11 flex flex-col justify-between gap-3.5 cursor-pointer bg-transparent border-0 shadow-none text-paper transition-transform duration-300 hover:-translate-y-1.5 min-h-[268px] sm:min-h-[278px]"
              >
                <img
                  src="/art/gateway-card-coral.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full object-fill select-none"
                />
                <div className="relative z-10 space-y-2">
                  <div className="inline-flex items-center justify-between gap-2 w-full pr-1">
                    <span className="shrink-0 p-2 rounded-xl bg-paper/95 text-ink border border-[#4a3728]/25">
                      <Compass className="w-5 h-5 text-brand-500" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wide bg-ink/80 text-paper px-2 py-0.5 rounded-full text-right leading-tight whitespace-nowrap">
                      Interactive Motion
                    </span>
                  </div>
                  <h2 className="font-heading text-lg sm:text-xl font-extrabold">
                    Dạo Phố Xưởng In
                  </h2>
                  <p className="text-xs sm:text-sm text-paper/95 leading-relaxed">
                    Bước đi cùng Chibi Tiểu Ngọc & bé mèo Milk qua {SHOPS_DATA.length} cửa tiệm màu nước tương tác và Xưởng Wacom vòng lặp bất tận.
                  </p>
                </div>
                <div className="relative z-10 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  <span>Bắt đầu dạo phố</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </div>
              </button>
            </div>
          </div>

          {/* Right: Interactive Three.js 3D Orbiting Chibi + Milk Scene */}
          <ScrollReveal delayMs={120} className="lg:col-span-5 flex flex-col items-center justify-center relative pt-2 lg:pt-0">
            <ChibiMilkThreeStage isNight={isNight} />
          </ScrollReveal>
        </div>
      </main>

      {/* Bottom Registration Footer */}
      <footer className="relative z-20 max-w-6xl w-full mx-auto px-5 sm:px-8 pb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink/80 dark:text-night-muted font-medium">
        <span>{PROFILE.location} · 4+ năm tại Vani Ecommerce</span>
        <span>Hỗ trợ chế độ Ban Ngày / Đêm Deadline & Mobile 375px+</span>
      </footer>

      <ChibiLoadingOverlay
        open={Boolean(loadingTarget)}
        label={loadingTarget?.label ?? 'Đang tải…'}
        onComplete={handleLoadingComplete}
      />
    </div>
  );
};
