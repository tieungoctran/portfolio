import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MoveHorizontal } from 'lucide-react';

export interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  beforeLabel?: string;
  afterLabel?: string;
  alt: string;
  initialPosition?: number;
  onOpenLightbox?: () => void;
}

const clampPercent = (val: number) => Math.min(100, Math.max(0, val));

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeUrl,
  afterUrl,
  beforeLabel = 'BEFORE · FLAT COLOR',
  afterLabel = 'AFTER · LIGHTING & SPLASH',
  alt,
  initialPosition = 50,
  onOpenLightbox,
}) => {
  const clampedInitial = clampPercent(initialPosition);
  const [pos, setPos] = useState<number>(clampedInitial);
  const [isDragging, setIsDragging] = useState(false);
  const [isSnapping, setIsSnapping] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const snapTimerRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    };
  }, []);

  const snapTo = useCallback((target: number) => {
    setHasInteracted(true);
    setIsSnapping(true);
    setPos(clampPercent(target));
    if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    snapTimerRef.current = window.setTimeout(() => setIsSnapping(false), 200);
  }, []);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    setPos(clampPercent(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    setHasInteracted(true);
    setIsSnapping(false);
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic capture failures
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
      // Ignore release errors
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      snapTo(pos - step);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      snapTo(pos + step);
    } else if (e.key === 'Home') {
      e.preventDefault();
      snapTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      snapTo(100);
    }
  };

  const roundedPos = Math.round(pos);
  const clipTransition = isSnapping && !isDragging ? 'transition-[clip-path,left] duration-200' : 'transition-none';

  return (
    <div className="proof-card bg-paper-beige dark:bg-night-card overflow-hidden max-w-[540px] mx-auto w-full">
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-[4/5] overflow-hidden touch-pan-y select-none cursor-ew-resize bg-paper-beige dark:bg-night-surface"
      >
        <img
          src={beforeUrl}
          alt={`${alt} (${beforeLabel})`}
          draggable={false}
          className="w-full h-full object-contain select-none pointer-events-none block"
        />
        <img
          src={afterUrl}
          alt={`${alt} (${afterLabel})`}
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          className={`absolute inset-0 w-full h-full object-contain select-none pointer-events-none block ${clipTransition}`}
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-ink/85 text-paper text-[11px] font-semibold transition-opacity ${
            hasInteracted || isDragging ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <MoveHorizontal className="w-3.5 h-3.5 text-brand-300" />
          <span>Kéo để so sánh</span>
        </div>

        {onOpenLightbox && (
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onOpenLightbox();
            }}
            aria-label={`Phóng to so sánh: ${alt}`}
            className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-ink/85 hover:bg-ink text-paper border border-paper/20 text-[11px] font-semibold cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Phóng to</span>
          </button>
        )}

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-3 left-3 z-10 px-2 py-1 rounded-sm bg-ink/85 text-paper text-[10px] font-semibold tracking-wider uppercase transition-opacity ${
            pos < 25 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {afterLabel}
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-3 right-3 z-10 px-2 py-1 rounded-sm bg-ink/85 text-paper text-[10px] font-semibold tracking-wider uppercase transition-opacity ${
            pos > 75 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {beforeLabel}
        </span>

        <div
          role="slider"
          tabIndex={0}
          aria-label={`Thanh kéo so sánh ${afterLabel} và ${beforeLabel}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={roundedPos}
          onKeyDown={handleKeyDown}
          style={{ left: `${pos}%` }}
          className={`absolute top-0 bottom-0 z-10 -translate-x-1/2 flex flex-col items-center justify-center focus:outline-none ${clipTransition}`}
        >
          <span aria-hidden="true" className="w-[2px] h-full bg-paper shadow-[0_0_12px_rgba(18,18,18,0.65)]" />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-paper text-ink border-2 border-brand-500 shadow-lg flex items-center justify-center"
          >
            <ChevronLeft className="w-4 h-4 -mr-0.5" />
            <ChevronRight className="w-4 h-4 -ml-0.5" />
          </span>
        </div>
      </div>

      <div className="border-t-2 border-ink dark:border-night-border bg-paper dark:bg-night-surface px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
        <div className="inline-flex items-center gap-1" role="group" aria-label="Chế độ xem nhanh">
          {[
            { label: 'After', value: 100 },
            { label: '50/50', value: 50 },
            { label: 'Before', value: 0 },
          ].map((preset) => {
            const active = Math.abs(roundedPos - preset.value) <= 3;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => snapTo(preset.value)}
                className={`px-2.5 py-1 rounded-sm font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'bg-ink text-paper dark:bg-night-lamp dark:text-ink'
                    : 'text-paper-text dark:text-night-text hover:bg-paper-beige dark:hover:bg-night-card'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        <span className="text-paper-muted dark:text-night-muted font-medium">
          After {roundedPos}% · Before {100 - roundedPos}%
        </span>
      </div>
    </div>
  );
};
