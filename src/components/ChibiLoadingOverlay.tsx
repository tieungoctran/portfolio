import React, { useEffect, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { MilkWalkThree } from './MilkWalkThree';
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
      setProgress(eased * 100);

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

  const pctDisplay = Math.round(progress);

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

      <div className="relative z-10 w-full max-w-[540px] flex flex-col items-center gap-6">
        <div className="relative w-full pt-[72px] sm:pt-[84px]">
          {/* Progress Bar Track with Bé Milk trotting smoothly along the leading % edge */}
          <div className="relative w-full">
            {/* Bé Milk trotting left -> right synchronized with progress % */}
            <div
              className="pointer-events-none select-none absolute z-20 bottom-[calc(100%-6px)] w-[86px] sm:w-[104px] aspect-[420/300]"
              style={{
                left: `${progress}%`,
                transform: 'translateX(-58%)',
                filter: isNight
                  ? 'drop-shadow(0 5px 10px rgba(0,0,0,0.38))'
                  : 'drop-shadow(0 4px 8px rgba(74,55,40,0.18))',
              }}
            >
              <MilkWalkThree active={open} className="w-full h-full" />
            </div>

            {/* Hand-drawn bordered progress track */}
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
                  width: `${Math.max(2, progress)}%`,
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

            {/* Clean label & % readout directly beneath the track (never overlaps Bé Milk!) */}
            <div className="flex items-baseline justify-between mt-3 px-1">
              <span className="font-heading text-xs sm:text-sm font-extrabold tracking-tight">
                {label}
              </span>
              <span className="font-mono text-sm sm:text-base font-extrabold text-brand-600 dark:text-night-lamp tabular-nums">
                {pctDisplay}%
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm font-quote italic text-paper-text dark:text-night-muted text-center">
          Bé Milk đang lon ton dẫn đường cho bạn đây…
        </p>
      </div>
    </div>
  );
};
