import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, DoorOpen, Home, Sparkles } from 'lucide-react';
import { CmykStrip, ThemeToggle } from '../components/PrintMarks';
import { StreetWalkerThree } from '../components/StreetWalkerThree';
import { StudioInteriorModal } from '../components/StudioInteriorModal';
import { TwinklingStarsLayer } from '../components/TwinklingStarsLayer';
import { useTheme } from '../contexts/ThemeContext';
import { SHOPS_DATA, STUDIO_BUILDING } from '../data/shops';

const SHOP_STEP = 460;
const PROP_STEP = 480;
const PROP_COUNT = 6;
const PROP_SPAN = PROP_STEP * PROP_COUNT;

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function signedLoopDelta(target: number, current: number, span: number): number {
  return mod(target - current + span / 2, span) - span / 2;
}

export const StreetPage: React.FC = () => {
  const { isNight } = useTheme();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [viewportW, setViewportW] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  useEffect(() => {
    const onResize = () => setViewportW(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const totalStops = SHOPS_DATA.length + 1; // 9 shops + 1 studio = 10 circular stops
  const loopSpan = totalStops * SHOP_STEP;

  const initialShopSlug = searchParams.get('shop');
  const initialX = useMemo(() => {
    if (!initialShopSlug) return 0;
    if (initialShopSlug === STUDIO_BUILDING.slug) {
      return SHOPS_DATA.length * SHOP_STEP;
    }
    const idx = SHOPS_DATA.findIndex((s) => s.slug === initialShopSlug);
    return idx >= 0 ? idx * SHOP_STEP : 0;
  }, [initialShopSlug]);

  // Unbounded rawScrollX enables endless circular walking in both directions (10 -> 01 and 01 -> 10)
  const [rawScrollX, setRawScrollX] = useState<number>(initialX);
  const [facing, setFacing] = useState<'right' | 'left'>('right');
  const [isWalking, setIsWalking] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);

  const walkTimeoutRef = useRef<number>(0);
  const dragStartRef = useRef<{ x: number; startScroll: number } | null>(null);
  const touchStartRef = useRef<{ x: number; startScroll: number } | null>(null);

  const nudgeWalk = useCallback((delta: number) => {
    if (Math.abs(delta) < 0.5) return;
    setFacing(delta >= 0 ? 'right' : 'left');
    setIsWalking(true);
    setRawScrollX((prev) => prev + delta);
    if (walkTimeoutRef.current) window.clearTimeout(walkTimeoutRef.current);
    walkTimeoutRef.current = window.setTimeout(() => setIsWalking(false), 240);
  }, []);

  useEffect(() => {
    return () => {
      if (walkTimeoutRef.current) window.clearTimeout(walkTimeoutRef.current);
    };
  }, []);

  // Mouse wheel -> seamless circular horizontal street stroll
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (studioOpen) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) > 0) {
        e.preventDefault();
        nudgeWalk(delta * 0.9);
      }
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [nudgeWalk, studioOpen]);

  // Arrow keys navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (studioOpen) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nudgeWalk(120);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        nudgeWalk(-120);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nudgeWalk, studioOpen]);

  // Pointer drag on street
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a,button')) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, startScroll: rawScrollX };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = dragStartRef.current.x - e.clientX;
    setFacing(dx >= 0 ? 'right' : 'left');
    setIsWalking(Math.abs(dx) > 3);
    setRawScrollX(dragStartRef.current.startScroll + dx * 1.25);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    setIsWalking(false);
    dragStartRef.current = null;
  };

  // Touch swipe on mobile
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a,button')) return;
    touchStartRef.current = { x: e.touches[0].clientX, startScroll: rawScrollX };
  };
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const dx = touchStartRef.current.x - e.touches[0].clientX;
    setFacing(dx >= 0 ? 'right' : 'left');
    setIsWalking(true);
    setRawScrollX(touchStartRef.current.startScroll + dx * 1.15);
  };
  const handleTouchEnd = () => {
    touchStartRef.current = null;
    setIsWalking(false);
  };

  const jumpToIndex = (idx: number) => {
    const delta = signedLoopDelta(idx * SHOP_STEP, rawScrollX, loopSpan);
    setFacing(delta >= 0 ? 'right' : 'left');
    setIsWalking(true);
    setRawScrollX((prev) => prev + delta);
    window.setTimeout(() => setIsWalking(false), 320);
  };

  // Walker's horizontal anchor point on the screen
  const walkerCenterX = viewportW >= 640 ? viewportW * 0.22 + 137 : viewportW * 0.5;

  const activeStopIndex = useMemo(() => {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < totalStops; i++) {
      const dist = Math.abs(signedLoopDelta(i * SHOP_STEP, rawScrollX, loopSpan));
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    return best;
  }, [loopSpan, rawScrollX, totalStops]);

  const activeShop = activeStopIndex < SHOPS_DATA.length ? SHOPS_DATA[activeStopIndex] : null;

  // Gentle bounded sky drift (never enlarges sky past viewport or crops Moon & Pisces)
  const skyDriftPct = Math.sin((rawScrollX / loopSpan) * Math.PI * 2) * 1.4;

  // Red mailbox landmark positioned cleanly between Stop 10 and Stop 01 on the circle
  const mailboxRel = signedLoopDelta(-SHOP_STEP * 0.5, rawScrollX, loopSpan);
  const mailboxScreenX = walkerCenterX + mailboxRel;
  const mailboxVisible = mailboxScreenX > -280 && mailboxScreenX < viewportW + 280;

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative h-[100dvh] w-full overflow-hidden select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${isNight ? 'bg-night-sky text-night-text' : 'bg-[#dceef7] text-ink'}`}
    >
      {/* LAYER 0: Seamless Two-Tier Watercolor Sky (zero hard edges on ultrawide 2560px+, Moon & Pisces always visible) */}
      <div
        className="absolute inset-0 pointer-events-none flex items-end justify-center overflow-hidden"
        style={{
          background: isNight
            ? 'linear-gradient(180deg, #0d162c 0%, #1d2b4c 58%, #2e3447 100%)'
            : 'linear-gradient(180deg, #f3ebda 0%, #fbf5e8 58%, #e4d8c0 100%)',
        }}
      >
        {/* Full-bleed ambient watercolor wash carrying cloud & horizon hues into ultrawide wings (no moon ghosting in Dark mode) */}
        {isNight ? (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: [
                'radial-gradient(45% 42% at 6% 32%, rgba(36, 56, 102, 0.72), transparent 72%)',
                'radial-gradient(45% 42% at 94% 34%, rgba(38, 58, 106, 0.70), transparent 72%)',
                'radial-gradient(60% 38% at 10% 80%, rgba(124, 96, 118, 0.42), transparent 70%)',
                'radial-gradient(60% 38% at 90% 80%, rgba(118, 92, 116, 0.42), transparent 70%)',
                'radial-gradient(50% 24% at 50% 96%, rgba(188, 152, 128, 0.25), transparent 75%)',
              ].join(', '),
            }}
          />
        ) : (
          <img
            src="/art/sky-day.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-[26px] opacity-85"
          />
        )}
        {/* Crisp centerpiece 16:9 sky feathered smoothly along its actual painted edges */}
        <div
          className="relative h-full aspect-[16/9] max-w-none shrink-0"
          style={{
            transform: `translate3d(${skyDriftPct.toFixed(2)}%, 0, 0) scale(1.03)`,
            maskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 10%, black 22%, black 78%, rgba(0,0,0,0.45) 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 10%, black 22%, black 78%, rgba(0,0,0,0.45) 90%, transparent 100%)',
          }}
        >
          <img
            src={isNight ? '/art/sky-night.webp' : '/art/sky-day.webp'}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* Overhead Twinkling Starfield / Sunlit Dust Layer */}
      <TwinklingStarsLayer isNight={isNight} density="sky" className="z-[1]" />

      {/* LAYER 1: Midground Saigon Street Props (0.52x infinite loop speed) */}
      <div className="absolute bottom-[98px] inset-x-0 h-64 pointer-events-none z-[2]">
        {Array.from({ length: PROP_COUNT }).map((_, i) => {
          const relProp = signedLoopDelta(i * PROP_STEP, rawScrollX * 0.52, PROP_SPAN);
          const screenX = walkerCenterX + relProp - 160;
          if (screenX < -520 || screenX > viewportW + 300) return null;
          return (
            <div
              key={i}
              style={{ transform: `translate3d(${screenX}px, 0, 0)` }}
              className="absolute bottom-0 left-0 flex items-end gap-32 will-change-transform"
            >
              <img
                src="/art/prop-tree.webp"
                alt=""
                aria-hidden="true"
                className="h-52 w-auto object-contain opacity-90"
              />
              <img
                src="/art/prop-lamp.webp"
                alt=""
                aria-hidden="true"
                className={`h-44 w-auto object-contain ${isNight ? 'animate-lantern' : ''}`}
              />
              {i % 2 === 0 && (
                <img
                  src="/art/prop-bench.webp"
                  alt=""
                  aria-hidden="true"
                  className="h-24 w-auto object-contain"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Continuous Full-Viewport Sidewalk & Brick Curb */}
      <div
        aria-hidden="true"
        className={`fixed bottom-0 left-0 right-0 h-[112px] border-t-2 z-[3] ${
          isNight
            ? 'bg-[#211e1b] border-night-lamp/40'
            : 'bg-[#eadfcd] border-[#4a3728]/45'
        }`}
      >
        <div
          className="h-4 w-full opacity-20"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent 0 42px, #4a3728 42px 44px)',
            backgroundPositionX: `${-mod(rawScrollX, 44)}px`,
          }}
        />
      </div>

      {/* LAYER 2: Circular Loop of 9 Storefronts + Stop 10 Xưởng Wacom + Start Mailbox */}
      <div className="absolute inset-y-0 inset-x-0 z-10 pointer-events-none">
        {/* Red Mailbox Landmark between Stop 10 and Stop 01 */}
        {mailboxVisible && (
          <div
            style={{ transform: `translate3d(${mailboxScreenX - 68}px, 0, 0)` }}
            className="absolute bottom-[112px] left-0 w-[136px] flex flex-col items-center pointer-events-auto will-change-transform"
          >
            <div className="hidden sm:block proof-card bg-paper/95 dark:bg-night-card/95 px-3 py-1.5 text-center mb-2">
              <div className="text-[9px] font-bold uppercase text-brand-600 dark:text-night-lamp">
                Vòng lặp phố in
              </div>
              <div className="font-heading text-[11px] font-extrabold leading-tight">
                10 ↔ 01 bất tận →
              </div>
            </div>
            <img src="/art/prop-mailbox.webp" alt="Hòm thư đỏ đầu phố" className="h-24 w-auto object-contain" />
          </div>
        )}

        {/* 9 Storefronts positioned around circular loop */}
        {SHOPS_DATA.map((shop, idx) => {
          const rel = signedLoopDelta(idx * SHOP_STEP, rawScrollX, loopSpan);
          const halfW = viewportW >= 640 ? 175 : 160;
          const screenX = walkerCenterX + rel - halfW;
          if (screenX < -460 || screenX > viewportW + 260) return null;
          const isNear = activeStopIndex === idx;
          return (
            <div
              key={shop.id}
              style={{ transform: `translate3d(${screenX}px, 0, 0)` }}
              className="absolute bottom-[104px] left-0 w-[320px] sm:w-[350px] flex flex-col items-center group pointer-events-auto will-change-transform"
            >
              <Link
                to={`/work/${shop.slug}?from=street`}
                className={`mb-2 px-4 py-1.5 rounded-2xl border transition-all text-center ${
                  isNear
                    ? 'bg-brand-500 text-paper border-brand-600 shadow-lg -translate-y-1'
                    : 'bg-paper/95 dark:bg-night-card/95 text-ink dark:text-night-text border-[#4a3728]/30 dark:border-night-border shadow-sm hover:-translate-y-1'
                }`}
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-90">
                  TIỆM {shop.shopOrder} · {shop.shopBadge}
                </div>
                <div className="font-heading text-sm font-extrabold flex items-center justify-center gap-1">
                  <span>{shop.shopName}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link
                to={`/work/${shop.slug}?from=street`}
                className="relative block cursor-pointer transition-transform duration-200 group-hover:-translate-y-1.5"
              >
                {isNight && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-8 rounded-full bg-night-lamp/30 blur-2xl pointer-events-none"
                  />
                )}
                <img
                  src={shop.shopArt}
                  alt={shop.shopName}
                  className="relative z-10 w-72 sm:w-80 h-auto object-contain drop-shadow-[0_8px_12px_rgba(74,55,40,0.18)]"
                />
              </Link>
            </div>
          );
        })}

        {/* Stop 10: Enterable Xưởng Wacom Tiểu Ngọc (loops right before 01!) */}
        {(() => {
          const studioIdx = SHOPS_DATA.length;
          const rel = signedLoopDelta(studioIdx * SHOP_STEP, rawScrollX, loopSpan);
          const halfW = viewportW >= 640 ? 185 : 170;
          const screenX = walkerCenterX + rel - halfW;
          if (screenX < -480 || screenX > viewportW + 280) return null;
          const isNear = activeStopIndex === studioIdx;
          return (
            <div
              key={STUDIO_BUILDING.slug}
              style={{ transform: `translate3d(${screenX}px, 0, 0)` }}
              className="absolute bottom-[104px] left-0 w-[340px] sm:w-[370px] flex flex-col items-center group pointer-events-auto will-change-transform"
            >
              <button
                type="button"
                onClick={() => setStudioOpen(true)}
                className={`mb-2 px-4 py-2 rounded-2xl border transition-all cursor-pointer text-center ${
                  isNear
                    ? 'bg-brand-500 text-paper border-brand-600 shadow-lg -translate-y-1'
                    : 'bg-paper/95 dark:bg-night-card/95 text-ink dark:text-night-text border-[#4a3728]/35 dark:border-night-lamp/50 shadow-sm hover:-translate-y-1'
                }`}
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-90">
                  SỐ {STUDIO_BUILDING.order} · BƯỚC VÀO TRONG
                </div>
                <div className="font-heading text-sm font-extrabold inline-flex items-center gap-1.5">
                  <DoorOpen className="w-4 h-4" />
                  <span>{STUDIO_BUILDING.name}</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setStudioOpen(true)}
                className="relative block cursor-pointer transition-transform duration-200 group-hover:-translate-y-1.5"
              >
                {isNight && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-6 rounded-full bg-night-lamp/35 blur-2xl pointer-events-none"
                  />
                )}
                <img
                  src={STUDIO_BUILDING.art}
                  alt={STUDIO_BUILDING.name}
                  className="relative z-10 w-72 sm:w-80 h-auto object-contain drop-shadow-[0_10px_14px_rgba(74,55,40,0.22)]"
                />
              </button>
            </div>
          );
        })()}
      </div>

      {/* LAYER 3: Three.js Animated Walking Chibi Tiểu Ngọc + 10-Frame Bé Milk */}
      <div className="pointer-events-none fixed bottom-[16px] sm:bottom-[14px] left-1/2 -translate-x-1/2 sm:left-[22%] sm:translate-x-0 z-20 flex flex-col items-center">
        {!isWalking && (
          <div className="hidden sm:flex items-center gap-1.5 -mb-2 bg-paper/95 dark:bg-night-card/95 text-ink dark:text-night-text border border-[#4a3728]/35 dark:border-night-lamp/50 shadow-sm px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap z-10">
            <Sparkles className="w-3 h-3 text-brand-500" />
            <span>
              {activeShop
                ? `Đang trước ${activeShop.shopName}`
                : 'Tới Xưởng Wacom của Ngọc rồi!'}
            </span>
          </div>
        )}
        <StreetWalkerThree isWalking={isWalking} facing={facing} isNight={isNight} />
      </div>

      {/* Top HUD Bar */}
      <header className="fixed top-0 left-0 right-0 z-30 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <Link
            to="/read"
            className="proof-btn px-3 min-h-[38px] py-2 bg-paper/95 dark:bg-night-card/95 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5 text-brand-500" />
            <span>Chế độ Đọc</span>
          </Link>
          <Link
            to="/"
            aria-label="Về cổng vào"
            className="proof-btn w-9 h-9 bg-paper/95 dark:bg-night-card/95 inline-flex items-center justify-center"
          >
            <Home className="w-4 h-4" />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-paper/90 dark:bg-night-card/90 border border-[#4a3728]/30 dark:border-night-lamp/40 shadow-sm pointer-events-auto">
          <CmykStrip />
          <span className="text-xs font-bold">
            Phố Xưởng In Sài Gòn · Dạo vòng lặp 10 trạm không điểm dừng
          </span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => nudgeWalk(-280)}
            aria-label="Đi sang trái"
            className="proof-btn w-9 h-9 bg-paper/95 dark:bg-night-card/95 inline-flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => nudgeWalk(280)}
            aria-label="Đi sang phải"
            className="proof-btn w-9 h-9 bg-paper/95 dark:bg-night-card/95 inline-flex items-center justify-center cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <ThemeToggle compact />
        </div>
      </header>

      {/* Bottom Jump-to-Shop Rail & Loop Indicator */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 bg-paper/95 dark:bg-night-surface/95 border-t border-[#4a3728]/25 dark:border-night-border px-3 py-2 flex items-center justify-between gap-3 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {SHOPS_DATA.map((shop, idx) => {
            const active = activeStopIndex === idx;
            return (
              <button
                key={shop.id}
                type="button"
                onClick={() => jumpToIndex(idx)}
                className={`shrink-0 px-3 py-2 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand-500 text-paper border-brand-600 shadow-sm'
                    : 'bg-paper-beige dark:bg-night-card text-ink dark:text-night-text border-[#4a3728]/20 dark:border-night-border hover:border-[#4a3728]/50'
                }`}
              >
                {shop.shopOrder} · {shop.shortTitle}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              jumpToIndex(SHOPS_DATA.length);
              setStudioOpen(true);
            }}
            className={`shrink-0 px-3 py-2 rounded-full text-[11px] font-bold border cursor-pointer ${
              activeStopIndex === SHOPS_DATA.length
                ? 'bg-brand-500 text-paper border-brand-600 shadow-sm'
                : 'bg-paper-beige dark:bg-night-card text-ink dark:text-night-text border-[#4a3728]/20 dark:border-night-border'
            }`}
          >
            10 · Xưởng Wacom
          </button>
        </div>

        <div className="shrink-0 flex items-center gap-2 text-xs font-extrabold tabular-nums">
          {activeShop ? (
            <button
              type="button"
              onClick={() => navigate(`/work/${activeShop.slug}?from=street`)}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1 bg-brand-500 text-paper rounded-full border border-brand-600 shadow-sm cursor-pointer"
            >
              <span>Vào tiệm</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1 bg-brand-500 text-paper rounded-full border border-brand-600 shadow-sm cursor-pointer"
            >
              <span>Mở Xưởng</span>
            </button>
          )}
          <span
            title="Phố lặp vòng vô tận 10 ↔ 01"
            className="px-2.5 py-0.5 bg-paper-beige dark:bg-night-card border border-[#4a3728]/25 rounded-full"
          >
            ∞ {String(activeStopIndex + 1).padStart(2, '0')}/{totalStops}
          </span>
        </div>
      </footer>

      <StudioInteriorModal open={studioOpen} onClose={() => setStudioOpen(false)} />
    </div>
  );
};
