import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, Pause, Play, RotateCcw } from 'lucide-react';
import type { AnatomyMotionConfig } from '../data/shops';

export interface ProductAnatomyStageProps {
  config: AnatomyMotionConfig;
  onOpenLightbox?: () => void;
}

const DURATION = 5.0;

const easeOutCubic = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

export const ProductAnatomyStage: React.FC<ProductAnatomyStageProps> = ({
  config,
  onOpenLightbox,
}) => {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [mode, setMode] = useState<'exploded' | 'anatomy'>('exploded');
  const [currentTime, setCurrentTime] = useState<number>(DURATION);
  const [playing, setPlaying] = useState<boolean>(false);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const rafRef = useRef<number>(0);
  const lastTsRef = useRef<number | null>(null);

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
      if (reduced) {
        setCurrentTime(DURATION);
        setPlaying(false);
        return;
      }
      if (fromZero) setCurrentTime(0);
      else setCurrentTime((prev) => (prev >= DURATION - 0.05 ? 0 : prev));
      lastTsRef.current = null;
      setPlaying(true);
    },
    [reduced]
  );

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
    if (playing) stopLoop();
    else startLoop(false);
  };

  const t = currentTime;
  const beatStarts = useMemo(() => [0.25, 1.0, 1.8, 2.6, 3.4], []);

  const renderCallouts = activeConfig.callouts.map((c, idx) => {
    const start = beatStarts[idx] ?? 0.3 + idx * 0.7;
    const p = easeOutCubic((t - start) / 0.55);
    const len1 = Math.hypot(c.ex - c.ax, c.ay - c.ay);
    const len2 = Math.abs(c.lx - c.ex);
    const totalLen = len1 + len2;
    const dashOffset = totalLen * (1 - p);
    const isPinned = pinnedId === c.id;

    return { ...c, p, totalLen, dashOffset, isPinned };
  });

  return (
    <div className="proof-card bg-[#141312] text-paper overflow-hidden">
      <div className="border-b border-paper/15 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 bg-[#1a1817]">
        <div className="inline-flex items-center gap-1.5" role="tablist" aria-label="Chế độ giải phẫu sản phẩm">
          {(['exploded', 'anatomy'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => handleModeSwitch(m)}
              className={`px-3 py-1.5 rounded-sm text-xs font-semibold cursor-pointer transition-colors ${
                mode === m
                  ? 'bg-brand-500 text-paper'
                  : 'bg-paper/10 text-paper/80 hover:bg-paper/20'
              }`}
            >
              {config[m].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-paper/10 hover:bg-paper/20 text-xs font-semibold cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Tạm dừng' : 'Phát 5s'}</span>
          </button>
          <button
            type="button"
            onClick={() => startLoop(true)}
            aria-label="Phát lại"
            className="p-1.5 rounded-sm bg-paper/10 hover:bg-paper/20 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          {onOpenLightbox && (
            <button
              type="button"
              onClick={onOpenLightbox}
              aria-label="Phóng to ảnh giải phẫu"
              className="p-1.5 rounded-sm bg-paper/10 hover:bg-paper/20 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="relative w-full aspect-video bg-[#111] overflow-hidden">
        <img
          src={activeConfig.imageUrl}
          alt={activeConfig.imageAlt}
          className="w-full h-full object-cover block"
        />

        <svg
          viewBox="0 0 1280 720"
          preserveAspectRatio="xMidYMid slice"
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {renderCallouts.map((c) => (
            <g key={c.id} style={{ opacity: c.p > 0.02 ? 1 : 0 }}>
              <circle cx={c.ax} cy={c.ay} r={c.isPinned ? 7 : 5} fill="#d34e36" stroke="#fdfbf7" strokeWidth="2" />
              <polyline
                points={`${c.ax},${c.ay} ${c.ex},${c.ay} ${c.lx},${c.ay}`}
                fill="none"
                stroke={c.isPinned ? '#f2c35a' : '#fdfbf7'}
                strokeWidth={c.isPinned ? 2.5 : 1.75}
                strokeDasharray={c.totalLen}
                strokeDashoffset={c.dashOffset}
              />
            </g>
          ))}
        </svg>

        <div className="hidden md:block absolute inset-0 pointer-events-none">
          {renderCallouts.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setPinnedId((prev) => (prev === c.id ? null : c.id))}
              style={{
                top: `${c.topPct}%`,
                left: c.side === 'left' ? '2%' : undefined,
                right: c.side === 'right' ? '2%' : undefined,
                opacity: c.p,
              }}
              className={`pointer-events-auto absolute max-w-[235px] text-left px-2.5 py-1.5 rounded-sm border backdrop-blur-sm transition-colors cursor-pointer ${
                c.isPinned
                  ? 'bg-brand-500 text-paper border-paper'
                  : 'bg-ink/80 text-paper border-paper/25 hover:border-brand-300'
              }`}
            >
              <div className="text-[11px] font-bold leading-tight">{c.title}</div>
              <div className="text-[10px] text-paper/75 leading-tight mt-0.5">{c.spec}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="md:hidden p-3 space-y-2 border-t border-paper/15 bg-[#1a1817]">
        {activeConfig.callouts.map((c) => (
          <div key={c.id} className="border border-paper/15 rounded-sm px-3 py-2 bg-ink/50">
            <div className="text-xs font-bold text-brand-300">{c.title}</div>
            <div className="text-[11px] text-paper/80 mt-0.5">{c.spec}</div>
          </div>
        ))}
      </div>

      <div className="px-4 py-2 border-t border-paper/15 flex items-center gap-3 text-[11px] tabular-nums bg-[#1a1817]">
        <span className="text-paper/70">{t.toFixed(1)}s / {DURATION.toFixed(1)}s</span>
        <input
          type="range"
          min={0}
          max={DURATION}
          step={0.05}
          value={t}
          aria-label="Tua thời gian minh họa giải phẫu"
          onChange={(e) => {
            stopLoop();
            setCurrentTime(parseFloat(e.target.value));
          }}
          className="flex-1 accent-brand-500 cursor-pointer"
        />
      </div>
    </div>
  );
};
