import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, Pause, Play, RotateCcw } from 'lucide-react';
import type { AnatomyMotionConfig } from '../../data/projects';
import { prefersReducedMotion, useInView } from '../../lib/motion';

export interface ProductAnatomyStageProps {
  config: AnatomyMotionConfig;
  initialMode?: 'exploded' | 'anatomy';
  enableAutoPlay?: boolean;
  onOpenLightbox?: () => void;
}

const DURATION = 5.0;

const easeOutCubic = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

const easeOutExpo = (x: number) => {
  const v = Math.min(1, Math.max(0, x));
  return v === 1 ? 1 : 1 - Math.pow(2, -10 * v);
};

/**
 * Interactive 16:9 Product Exploded View & Cutaway Anatomy stage.
 * Uses GPU-composited transforms + analytical SVG leader lengths and degrades cleanly for reduced motion.
 */
export const ProductAnatomyStage: React.FC<ProductAnatomyStageProps> = ({
  config,
  initialMode = 'exploded',
  enableAutoPlay = true,
  onOpenLightbox,
}) => {
  const reduced = prefersReducedMotion();
  const [mode, setMode] = useState<'exploded' | 'anatomy'>(initialMode);
  const [currentTime, setCurrentTime] = useState<number>(reduced ? DURATION : 0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);
  const lastTsRef = useRef<number | null>(null);
  const hasAutoStartedRef = useRef<boolean>(false);

  const { ref: viewRef, inView } = useInView<HTMLDivElement>('0px 0px -12% 0px');

  const activeConfig = config[mode];

  const stopLoop = useCallback(() => {
    setPlaying(false);
    lastTsRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const startLoop = useCallback(
    (fromZero: boolean) => {
      if (prefersReducedMotion()) {
        setCurrentTime(DURATION);
        setPlaying(false);
        return;
      }
      if (fromZero) {
        setCurrentTime(0);
      } else {
        setCurrentTime((prev) => (prev >= DURATION - 0.05 ? 0 : prev));
      }
      lastTsRef.current = null;
      setPlaying(true);
    },
    []
  );

  // Trigger single entrance playback when scrolled into view
  useEffect(() => {
    if (!enableAutoPlay || !inView || hasAutoStartedRef.current || prefersReducedMotion()) {
      return;
    }
    hasAutoStartedRef.current = true;
    startLoop(true);
  }, [enableAutoPlay, inView, startLoop]);

  // Animation loop
  useEffect(() => {
    if (!playing) return;

    const tick = (ts: number) => {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = Math.min(0.05, (ts - lastTsRef.current) / 1000);
      lastTsRef.current = ts;

      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= DURATION) {
          setPlaying(false);
          lastTsRef.current = null;
          return DURATION;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [playing]);

  const handleModeSwitch = (nextMode: 'exploded' | 'anatomy') => {
    setMode(nextMode);
    setPinnedId(null);
    startLoop(true);
  };

  const handlePlayToggle = () => {
    if (playing) {
      stopLoop();
    } else {
      startLoop(currentTime >= DURATION - 0.05);
    }
  };

  const handleReplay = () => {
    setPinnedId(null);
    startLoop(true);
  };

  const imageTransform = useMemo(() => {
    if (reduced) return 'scale(1)';
    const settle = 1.045 - 0.045 * easeOutCubic(currentTime / 1.15);
    const floatY = currentTime > 3.2 ? Math.sin((currentTime - 3.2) * 1.9) * 3.5 : 0;
    return `translate3d(0, ${floatY.toFixed(2)}px, 0) scale(${settle.toFixed(4)})`;
  }, [currentTime, reduced]);

  const scanlineStyle = useMemo(() => {
    if (reduced || currentTime <= 0.02 || currentTime >= 1.35) {
      return { opacity: 0, transform: 'translate3d(0, 0, 0)' };
    }
    const progress = currentTime / 1.35;
    const h = stageWrapRef.current?.clientHeight ?? 520;
    return {
      opacity: Number(Math.sin(progress * Math.PI).toFixed(3)),
      transform: `translate3d(0, ${(progress * h).toFixed(1)}px, 0)`,
    };
  }, [currentTime, reduced]);

  const calloutsWithGeometry = useMemo(
    () =>
      activeConfig.callouts.map((item, idx) => {
        const ly = Math.round(item.topPct * 7.2 + 24);
        const len = Math.hypot(item.ex - item.ax, ly - item.ay) + Math.abs(item.lx - item.ex);
        const d = `M ${item.ax} ${item.ay} L ${item.ex} ${ly} L ${item.lx} ${ly}`;
        const start = 0.65 + idx * 0.55;
        const pathProgress = reduced ? 1 : easeOutExpo((currentTime - start) / 0.55);
        const dotOpacity = reduced ? 1 : easeOutCubic((currentTime - (start - 0.12)) / 0.25);
        const cardProgress = reduced ? 1 : easeOutCubic((currentTime - (start + 0.2)) / 0.45);
        const dx = (1 - cardProgress) * (item.side === 'left' ? -14 : 14);
        return {
          ...item,
          d,
          len,
          dashoffset: len * (1 - pathProgress),
          dotOpacity,
          cardOpacity: cardProgress,
          cardDx: dx,
        };
      }),
    [activeConfig.callouts, currentTime, reduced]
  );

  return (
    <div ref={viewRef} className="space-y-4">
      {/* Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 border border-paper-line dark:border-editorial-borderDark bg-paper-beige dark:bg-editorial-surfaceDark">
        <div
          role="tablist"
          aria-label="Chế độ giải phẫu sản phẩm"
          className="grid grid-cols-2 sm:inline-flex gap-1 p-1 border border-paper-line dark:border-editorial-borderDark bg-paper dark:bg-editorial-dark w-full sm:w-auto"
        >
          {(['exploded', 'anatomy'] as const).map((m) => {
            const active = mode === m;
            return (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleModeSwitch(m)}
                className={`min-h-[44px] px-4 text-xs font-semibold tabular-nums transition-colors ${
                  active
                    ? 'bg-brand-600 text-paper'
                    : 'text-paper-text dark:text-editorial-textDark hover:text-ink dark:hover:text-paper'
                }`}
              >
                {config[m].label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 flex-1 justify-start sm:justify-end">
          <button
            type="button"
            onClick={handlePlayToggle}
            aria-label={playing ? 'Tạm dừng trình diễn' : 'Phát trình diễn'}
            className="min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center gap-1.5 border border-paper-line dark:border-editorial-borderDark bg-paper dark:bg-editorial-dark text-xs font-medium text-ink dark:text-paper hover:border-brand-600 dark:hover:border-brand-300 transition-colors"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Tạm dừng' : currentTime >= DURATION - 0.05 ? 'Phát lại' : 'Phát'}</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            aria-label="Phát lại từ đầu"
            className="min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center gap-1.5 border border-paper-line dark:border-editorial-borderDark bg-paper dark:bg-editorial-dark text-xs font-medium text-ink dark:text-paper hover:border-brand-600 dark:hover:border-brand-300 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Từ đầu</span>
          </button>

          <div className="flex items-center gap-2.5 flex-1 min-w-[140px] max-w-[230px]">
            <input
              type="range"
              min={0}
              max={DURATION}
              step={0.05}
              value={Number(currentTime.toFixed(2))}
              onChange={(e) => {
                stopLoop();
                setCurrentTime(parseFloat(e.target.value));
              }}
              aria-label="Thanh tua tiến trình giải phẫu"
              className="w-full accent-brand-600 cursor-pointer h-6"
            />
            <span className="text-xs tabular-nums text-paper-muted dark:text-editorial-textDark whitespace-nowrap">
              {currentTime.toFixed(1).padStart(4, '0')}s / {DURATION.toFixed(1)}s
            </span>
          </div>

          {onOpenLightbox && (
            <button
              type="button"
              onClick={onOpenLightbox}
              aria-label="Phóng to toàn màn hình"
              className="min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center gap-1.5 border border-paper-line dark:border-editorial-borderDark bg-paper dark:bg-editorial-dark text-xs font-medium text-ink dark:text-paper hover:border-brand-600 dark:hover:border-brand-300 transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Phóng to</span>
            </button>
          )}
        </div>
      </div>

      {/* 16:9 Obsidian Theater Stage */}
      <div
        ref={stageWrapRef}
        className="relative w-full aspect-[16/9] bg-[#0E0C0B] border border-paper-line dark:border-editorial-borderDark overflow-hidden"
      >
        <img
          src={activeConfig.imageUrl}
          alt={activeConfig.imageAlt}
          width={1376}
          height={768}
          loading="lazy"
          decoding="async"
          style={{ transform: imageTransform }}
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Optical 1px neutral scanline */}
        <div
          aria-hidden="true"
          style={scanlineStyle}
          className="absolute left-[28%] right-[28%] top-0 h-px bg-gradient-to-r from-transparent via-[#F4EDE3]/60 to-transparent pointer-events-none"
        />

        {/* Vector SVG Leaders & Target Dots */}
        <svg
          viewBox="0 0 1280 720"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <line
            x1="640"
            y1="34"
            x2="640"
            y2="686"
            stroke="rgba(244, 237, 227, 0.22)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {calloutsWithGeometry.map((item) => {
            const isPinned = pinnedId === item.id;
            const dimmed = pinnedId !== null && !isPinned;
            return (
              <g key={item.id}>
                <path
                  d={item.d}
                  fill="none"
                  stroke={isPinned ? '#D34E36' : 'rgba(232, 166, 152, 0.8)'}
                  strokeWidth={isPinned ? '2' : '1.5'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={item.len}
                  strokeDashoffset={item.dashoffset}
                  style={{ opacity: dimmed ? 0.22 : 1, transition: 'opacity 200ms ease, stroke 200ms ease' }}
                  className="hidden md:block"
                />
                <circle
                  cx={item.ax}
                  cy={item.ay}
                  r={isPinned ? '8' : '6.5'}
                  fill="rgba(14, 12, 11, 0.72)"
                  stroke="#E8A698"
                  strokeWidth="1.5"
                  style={{ opacity: dimmed ? 0.22 : item.dotOpacity, transition: 'opacity 200ms ease' }}
                />
                <circle
                  cx={item.ax}
                  cy={item.ay}
                  r="3"
                  fill="#D34E36"
                  style={{ opacity: dimmed ? 0.22 : item.dotOpacity, transition: 'opacity 200ms ease' }}
                />
              </g>
            );
          })}
        </svg>

        {/* Desktop Interactive Side Callouts */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          {calloutsWithGeometry.map((item) => {
            const isPinned = pinnedId === item.id;
            const dimmed = pinnedId !== null && !isPinned;
            const baseSide =
              item.side === 'left'
                ? 'left-[2.2%] text-right border-r-2 border-r-[#D34E36]'
                : 'right-[2.2%] text-left border-l-2 border-l-[#D34E36]';
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setPinnedId(item.id)}
                onMouseLeave={() => setPinnedId((prev) => (prev === item.id ? null : prev))}
                onClick={() => setPinnedId((prev) => (prev === item.id ? null : item.id))}
                style={{
                  top: `${item.topPct}%`,
                  opacity: dimmed ? 0.42 : item.cardOpacity,
                  transform: `translate3d(${item.cardDx.toFixed(2)}px, 0, 0)`,
                }}
                className={`pointer-events-auto absolute w-[24.5%] px-2.5 py-2 bg-[#0E0C0B]/70 backdrop-blur-sm border border-transparent hover:border-[#E8A698] focus-visible:border-[#E8A698] transition-colors ${baseSide} ${
                  isPinned ? 'border-[#E8A698] bg-[#161311]/90' : ''
                }`}
              >
                <span className="block font-heading text-xs lg:text-[13px] font-semibold leading-snug text-[#F4EDE3]">
                  {item.title}
                </span>
                <span className="block mt-0.5 text-[11px] tabular-nums leading-snug text-[#E8A698]">
                  {item.spec}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Clean Interactive Legend */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 md:hidden">
        {activeConfig.callouts.map((item) => {
          const isPinned = pinnedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setPinnedId((prev) => (prev === item.id ? null : item.id))}
              className={`text-left px-3 py-2.5 border-l-2 border-l-brand-500 border border-paper-line dark:border-editorial-borderDark bg-paper-beige dark:bg-editorial-surfaceDark transition-colors ${
                isPinned ? 'border-brand-600 dark:border-brand-300' : ''
              }`}
            >
              <span className="block font-heading text-xs font-semibold text-ink dark:text-paper">
                {item.title}
              </span>
              <span className="block mt-0.5 text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
                {item.spec}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
