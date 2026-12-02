import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MoveHorizontal } from 'lucide-react';
import { prefersReducedMotion, useInView } from '../../lib/motion';

export interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt: string;
  initialPosition?: number;
  aspectClassName?: string;
  className?: string;
  enableAutoDemo?: boolean;
  onOpenLightbox?: () => void;
}

const clampPercent = (val: number) => Math.min(100, Math.max(0, val));

/**
 * Interactive Press Proof comparison slider:
 * Left side (0..pos%) reveals AFTER retouch; Right side (pos%..100%) reveals flat BEFORE.
 */
export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeUrl,
  afterUrl,
  beforeLabel = 'BEFORE · FLAT COLOR',
  afterLabel = 'AFTER · LIGHTING & SPLASH',
  alt,
  initialPosition = 50,
  aspectClassName = 'aspect-[4/5]',
  className = '',
  enableAutoDemo = true,
  onOpenLightbox,
}) => {
  const clampedInitial = clampPercent(initialPosition);
  const [pos, setPos] = useState<number>(clampedInitial);
  const [isDragging, setIsDragging] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isSnapping, setIsSnapping] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const interactedRef = useRef(false);
  const rafRef = useRef<number>(0);
  const snapTimerRef = useRef<number>(0);

  const { ref: viewRef, inView } = useInView<HTMLDivElement>('0px 0px -15% 0px');

  const stopAutoDemo = useCallback(() => {
    if (!interactedRef.current) {
      interactedRef.current = true;
      setHasInteracted(true);
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  useEffect(() => {
    setPos(clampPercent(initialPosition));
  }, [beforeUrl, afterUrl, initialPosition]);

  // Gentle single-pass swipe hint when scrolled into view (cancelled cleanly on first interaction)
  useEffect(() => {
    if (!enableAutoDemo || !inView || interactedRef.current || prefersReducedMotion()) {
      return;
    }

    const duration = 1600;
    let startTime = 0;

    const tick = (now: number) => {
      if (interactedRef.current) return;
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Cosine ease-in-out progress across 1 full sine cycle: 50 -> 68 -> 32 -> 50
      const u = 0.5 - 0.5 * Math.cos(t * Math.PI);
      const next = clampedInitial + 18 * Math.sin(u * Math.PI * 2);
      setPos(clampPercent(next));

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
        setPos(clampedInitial);
      }
    };

    const delayId = window.setTimeout(() => {
      if (!interactedRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }, 260);

    return () => {
      window.clearTimeout(delayId);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [enableAutoDemo, inView, clampedInitial]);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    };
  }, []);

  const snapTo = useCallback(
    (target: number) => {
      stopAutoDemo();
      setIsSnapping(true);
      setPos(clampPercent(target));
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(() => setIsSnapping(false), 220);
    },
    [stopAutoDemo]
  );

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(clampPercent(pct));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    stopAutoDemo();
    setIsSnapping(false);
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic environments without pointer capture
    }
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic release errors
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      e.stopPropagation();
      snapTo(pos - step);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      e.stopPropagation();
      snapTo(pos + step);
    } else if (e.key === 'Home') {
      e.preventDefault();
      e.stopPropagation();
      snapTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      e.stopPropagation();
      snapTo(100);
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      const nextPreset = pos > 70 ? 15 : pos < 35 ? 50 : 85;
      snapTo(nextPreset);
    }
  };

  const roundedPos = Math.round(pos);
  const clipTransition = isSnapping && !isDragging
    ? 'transition-[clip-path,left] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]'
    : 'transition-none';

  const isAfterPreset = roundedPos >= 98;
  const isMidPreset = roundedPos >= 45 && roundedPos <= 55;
  const isBeforePreset = roundedPos <= 2;

  return (
    <div
      ref={viewRef}
      className={`border border-paper-line dark:border-editorial-borderDark bg-paper-beige dark:bg-editorial-cardDark overflow-hidden ${className}`}
    >
      {/* Interactive Comparison Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full ${aspectClassName} overflow-hidden touch-pan-y select-none cursor-ew-resize bg-paper-beige dark:bg-editorial-cardDark`}
      >
        {/* Base Layer: BEFORE */}
        <img
          src={beforeUrl}
          alt={`${alt} (${beforeLabel})`}
          draggable={false}
          className="w-full h-full object-cover select-none pointer-events-none block"
        />

        {/* Top Clipped Layer: AFTER */}
        <img
          src={afterUrl}
          alt={`${alt} (${afterLabel})`}
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none block ${clipTransition}`}
        />

        {/* Top-left onboarding hint */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-ink/75 text-paper backdrop-blur-sm text-[11px] font-medium tracking-wide transition-opacity duration-300 ${
            hasInteracted || isDragging ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <MoveHorizontal className="w-3.5 h-3.5 text-brand-300" />
          <span>Kéo để so sánh</span>
        </div>

        {/* Optional Lightbox button */}
        {onOpenLightbox && (
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onOpenLightbox();
            }}
            aria-label={`Phóng to so sánh: ${alt}`}
            className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-ink/80 hover:bg-ink text-paper border border-paper/20 backdrop-blur-sm text-[11px] font-semibold transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Phóng to</span>
          </button>
        )}

        {/* Bottom corner proof badges (fade cleanly when divider overlaps edge) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-2.5 sm:bottom-3 left-2.5 sm:left-3 z-10 max-w-[44%] truncate px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm bg-ink/80 text-paper backdrop-blur-sm text-[9px] sm:text-[11px] font-semibold tracking-wider uppercase transition-opacity duration-200 ${
            pos < 28 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {afterLabel}
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-2.5 sm:bottom-3 right-2.5 sm:right-3 z-10 max-w-[44%] truncate px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm bg-ink/80 text-paper backdrop-blur-sm text-[9px] sm:text-[11px] font-semibold tracking-wider uppercase transition-opacity duration-200 ${
            pos > 72 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {beforeLabel}
        </span>

        {/* Divider Hairline + Tactile Accessible Slider Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Thanh kéo so sánh ${afterLabel} và ${beforeLabel}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={roundedPos}
          aria-valuetext={`${afterLabel} ${roundedPos}%, ${beforeLabel} ${100 - roundedPos}%`}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{ left: `${pos}%` }}
          className={`group/handle absolute top-0 bottom-0 z-10 -translate-x-1/2 flex flex-col items-center justify-center focus:outline-none ${clipTransition}`}
        >
          {/* Vertical hairline cut with coral registration ticks */}
          <span
            aria-hidden="true"
            className="w-[2px] h-full bg-paper/95 shadow-[0_0_12px_rgba(18,18,18,0.55)] relative flex flex-col justify-between items-center"
          >
            <span className="w-2.5 h-[3px] bg-brand-500 block" />
            <span className="w-2.5 h-[3px] bg-brand-500 block" />
          </span>

          {/* Floating readout pill during active drag or keyboard focus */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 -translate-y-12 px-2 py-0.5 rounded-sm bg-ink text-paper text-[10px] tabular-nums font-semibold tracking-wide whitespace-nowrap shadow-md transition-opacity duration-150 ${
              isDragging || isFocused ? 'opacity-100' : 'opacity-0'
            }`}
          >
            After {roundedPos}%
          </span>

          {/* Circular tactile handle */}
          <span
            aria-hidden="true"
            className={`absolute top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-paper text-ink dark:bg-ink dark:text-paper border-2 border-brand-500 shadow-lg flex items-center justify-center gap-0.5 transition-transform duration-150 ring-offset-2 focus-visible:ring-2 group-focus-visible/handle:ring-2 group-focus-visible/handle:ring-brand-500 ${
              isDragging ? 'scale-95' : 'group-hover/handle:scale-105'
            }`}
          >
            <ChevronLeft className="w-4 h-4 -mr-0.5" />
            <ChevronRight className="w-4 h-4 -ml-0.5" />
          </span>
        </div>
      </div>

      {/* Compact Press Proof Quick-Compare Bar */}
      <div className="border-t border-paper-line dark:border-editorial-borderDark bg-paper-beige/90 dark:bg-editorial-surfaceDark px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] tabular-nums">
        <div className="inline-flex items-center gap-1" role="group" aria-label="Chế độ xem nhanh Before/After">
          {[
            { label: 'After', value: 100, active: isAfterPreset },
            { label: '50/50', value: 50, active: isMidPreset },
            { label: 'Before', value: 0, active: isBeforePreset },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => snapTo(preset.value)}
              className={`px-2.5 py-1 rounded-sm font-semibold transition-colors cursor-pointer ${
                preset.active
                  ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                  : 'text-paper-text dark:text-editorial-textDark hover:bg-paper dark:hover:bg-editorial-cardDark'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <span className="text-paper-muted dark:text-editorial-textDark font-medium">
          After {roundedPos}% · Before {100 - roundedPos}%
        </span>
      </div>
    </div>
  );
};
