import React, { useEffect, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { ChibiSwingThree } from './ChibiSwingThree';
import { TwinklingStarsLayer } from './TwinklingStarsLayer';

interface ChibiLoadingOverlayProps {
  open: boolean;
  label: string;
  onComplete: () => void;
}

export const ChibiLoadingOverlay: React.FC<ChibiLoadingOverlayProps> = ({
  open,
  label,
  onComplete,
}) => {
  const { isNight } = useTheme();
  const [progress, setProgress] = useState(0);

  // Animate progress 0 -> 100% smoothly while overlay is open
  useEffect(() => {
    if (!open) {
      setProgress(0);
      return;
    }

    const durationMs = 1850;
    const start = performance.now();
    let raf = 0;
    let doneCalled = false;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!doneCalled) {
        doneCalled = true;
        window.setTimeout(onComplete, 200);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
    };
  }, [open, onComplete]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Đang tải ${label}`}
      className={`fixed inset-0 z-[100] flex items-center justify-center p-6 transition-colors duration-300 ${
        isNight ? 'bg-[#10182b]/95 text-night-text' : 'bg-[#fdf8ee]/95 text-ink'
      } backdrop-blur-md animate-fade-up`}
    >
      <TwinklingStarsLayer isNight={isNight} density="sky" />

      <div className="relative z-10 w-full max-w-[580px] flex flex-col items-center gap-6">
        {/* Progress Bar + Chibi elbows resting ON the bar & hip snug against the right edge */}
        <div className="relative w-full pt-[118px] pb-[92px] pr-[64px] sm:pr-[82px]">
          <div className="relative w-full">
            {/* Top label & % readout pushed comfortably inward, well clear of Chibi's hair */}
            <div className="flex items-baseline justify-between mb-2 pr-24 sm:pr-28">
              <span className="font-heading text-xs sm:text-sm font-extrabold tracking-tight">
                {label}
              </span>
              <span className="font-mono text-sm sm:text-base font-extrabold text-brand-600 dark:text-night-lamp tabular-nums">
                {progress}%
              </span>
            </div>

            {/* Hand-drawn bordered progress track */}
            <div className="relative">
              <div
                className="relative h-6 sm:h-7 w-full rounded-full overflow-hidden border-2 border-[#4a3728] dark:border-[#f2c35a]/75 bg-[#f2e8d5] dark:bg-[#1e2942]"
                style={{
                  boxShadow: isNight
                    ? '0 4px 0 rgba(0,0,0,0.45), 0 0 18px rgba(242,195,90,0.18)'
                    : '0 4px 0 rgba(74,55,40,0.22)',
                }}
              >
                <div
                  className="h-full rounded-full relative overflow-hidden"
                  style={{
                    width: `${Math.max(4, progress)}%`,
                    background:
                      'linear-gradient(90deg, #d34e36 0%, #e07a52 55%, #f0b95b 100%)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(-45deg, rgba(255,255,255,0.65) 0 8px, transparent 8px 16px)',
                    }}
                  />
                </div>
              </div>

              {/* Three.js WebGL 60fps cross-fade Chibi — slid LEFT so her hip kisses flush against the bar's right edge */}
              <div
                className="pointer-events-none select-none absolute z-20 right-[-70px] sm:right-[-92px] top-0 w-[142px] sm:w-[184px] aspect-[264/420]"
                style={{
                  transform: 'translateY(-54.5%)',
                  filter: isNight
                    ? 'drop-shadow(0 6px 12px rgba(0,0,0,0.32))'
                    : 'drop-shadow(0 6px 12px rgba(74,55,40,0.16))',
                }}
              >
                <ChibiSwingThree active={open} className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm font-quote italic text-paper-text dark:text-night-muted text-center">
          Chờ Ngọc xíu nhé, đang chuẩn bị bàn vẽ & màu nước…
        </p>
      </div>
    </div>
  );
};
