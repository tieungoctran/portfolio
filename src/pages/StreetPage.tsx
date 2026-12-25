import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, DoorOpen, Home, Sparkles } from 'lucide-react';
import { MathUtils } from 'three';
import { ChibiLoadingOverlay } from '../components/ChibiLoadingOverlay';
import { ChibiWalkIntoShopThree } from '../components/ChibiWalkIntoShopThree';
import { CmykStrip, ThemeToggle } from '../components/PrintMarks';
import { StreetWalkerThree } from '../components/StreetWalkerThree';
import { StudioInteriorModal } from '../components/StudioInteriorModal';
import { TwinklingStarsLayer } from '../components/TwinklingStarsLayer';
import { useTheme } from '../contexts/ThemeContext';
import { SHOPS_DATA, STUDIO_BUILDING, type ShopCaseStudy } from '../data/shops';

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
  const [entering, setEntering] = useState<{ shop: ShopCaseStudy; phase: 'walk' | 'loading' } | null>(null);

  const handleEnterShop = useCallback((shop: ShopCaseStudy) => {
    setEntering({ shop, phase: 'walk' });
  }, []);

  const handleWalkArrived = useCallback(() => {
    setEntering((prev) => (prev ? { ...prev, phase: 'loading' } : null));
  }, []);

  const handleEnterComplete = useCallback(() => {
    if (entering) {
      navigate(`/work/${entering.shop.slug}?from=street`);
    }
  }, [entering, navigate]);

  const [rawViewport, setRawViewport] = useState<{ w: number; h: number }>(() =>
    typeof window !== 'undefined'
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1440, h: 900 }
  );

  useEffect(() => {
    const onResize = () => setRawViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Lock desktop scene proportions to the cozy ~980×610 reference ratio regardless of window size
  const isDesktop = rawViewport.w >= 768;
  const sceneScale = isDesktop
    ? Math.max(0.88, Math.min(2.1, Math.min(rawViewport.w / 980, rawViewport.h / 610)))
    : 1;
  const viewportW = isDesktop ? rawViewport.w / sceneScale : rawViewport.w;
  const viewportH = isDesktop ? rawViewport.h / sceneScale : rawViewport.h;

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
  const [walkSpeed, setWalkSpeed] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [activeHoldDir, setActiveHoldDir] = useState<-1 | 0 | 1>(0);
  const [studioOpen, setStudioOpen] = useState(false);

  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const targetScrollXRef = useRef<number>(initialX);
  const currentScrollXRef = useRef<number>(initialX);
  const lastRenderedXRef = useRef<number>(initialX);
  const holdDirRef = useRef<-1 | 0 | 1>(0);
  const holdRampRef = useRef<number>(0);
  const holdTimerRef = useRef<number>(0);
  const facingRef = useRef<'right' | 'left'>('right');
  const isWalkingRef = useRef<boolean>(false);
  const walkSpeedRef = useRef<number>(0);
  const studioOpenRef = useRef<boolean>(studioOpen);
  const dragStartRef = useRef<{ x: number; startTarget: number; moved: boolean } | null>(null);

  useEffect(() => {
    studioOpenRef.current = studioOpen;
    if (studioOpen) {
      if (holdTimerRef.current) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = 0;
      }
      holdDirRef.current = 0;
      setActiveHoldDir(0);
    }
  }, [studioOpen]);

  // Keep refs synced when route query changes initialX
  useEffect(() => {
    targetScrollXRef.current = initialX;
    currentScrollXRef.current = initialX;
    lastRenderedXRef.current = initialX;
    setRawScrollX(initialX);
  }, [initialX]);

  const setFacingSafe = useCallback((dir: 'right' | 'left') => {
    if (facingRef.current !== dir) {
      facingRef.current = dir;
      setFacing(dir);
    }
  }, []);

  const startHold = useCallback(
    (dir: -1 | 1) => {
      if (studioOpenRef.current) return;
      if (holdTimerRef.current) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = 0;
      }
      holdDirRef.current = dir;
      setActiveHoldDir(dir);
      setFacingSafe(dir > 0 ? 'right' : 'left');
    },
    [setFacingSafe]
  );

  const stopHold = useCallback(() => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = 0;
    }
    if (holdDirRef.current !== 0) {
      holdDirRef.current = 0;
      setActiveHoldDir(0);
    }
  }, []);

  const nudgeWalk = useCallback(
    (delta: number) => {
      if (Math.abs(delta) < 0.5) return;
      setFacingSafe(delta >= 0 ? 'right' : 'left');
      targetScrollXRef.current += delta;
    },
    [setFacingSafe]
  );

  // Three.js MathUtils.damp smooth-scrolling loop (60fps, frame-rate independent)
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const holdDir = studioOpenRef.current ? 0 : holdDirRef.current;
      if (holdDir !== 0) {
        holdRampRef.current = reducedMotion ? 1 : MathUtils.damp(holdRampRef.current, 1, 6, dt);
        targetScrollXRef.current += holdDir * (370 * holdRampRef.current) * dt;
        setFacingSafe(holdDir > 0 ? 'right' : 'left');
      } else {
        holdRampRef.current = reducedMotion ? 0 : MathUtils.damp(holdRampRef.current, 0, 8, dt);
      }

      const prevCurrent = currentScrollXRef.current;
      const target = targetScrollXRef.current;
      let nextCurrent = reducedMotion
        ? target
        : MathUtils.damp(prevCurrent, target, 7.2, dt);

      if (Math.abs(target - nextCurrent) < 0.08 && holdDir === 0) {
        nextCurrent = target;
      }
      currentScrollXRef.current = nextCurrent;

      const rawVel = Math.abs(nextCurrent - prevCurrent) / (dt * 320);
      const clampedSpeed = holdDir !== 0 ? Math.min(1.6, Math.max(0.35, rawVel)) : Math.min(1.6, rawVel);
      const walkingNow = holdDir !== 0 || clampedSpeed > 0.05;

      if (Math.abs(nextCurrent - lastRenderedXRef.current) >= 0.08) {
        lastRenderedXRef.current = nextCurrent;
        setRawScrollX(nextCurrent);
      }
      if (walkingNow !== isWalkingRef.current) {
        isWalkingRef.current = walkingNow;
        setIsWalking(walkingNow);
      }
      const nextSpeed = walkingNow ? clampedSpeed : 0;
      if (
        Math.abs(nextSpeed - walkSpeedRef.current) > 0.04 ||
        (nextSpeed === 0 && walkSpeedRef.current !== 0)
      ) {
        walkSpeedRef.current = nextSpeed;
        setWalkSpeed(nextSpeed);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, setFacingSafe]);

  // Safety cleanup when window loses focus or touch ends outside stage
  useEffect(() => {
    const onRelease = () => {
      stopHold();
      dragStartRef.current = null;
      setIsDragging(false);
    };
    window.addEventListener('blur', onRelease);
    window.addEventListener('pointerup', onRelease);
    window.addEventListener('pointercancel', onRelease);
    return () => {
      window.removeEventListener('blur', onRelease);
      window.removeEventListener('pointerup', onRelease);
      window.removeEventListener('pointercancel', onRelease);
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    };
  }, [stopHold]);

  // Mouse wheel -> seamless circular horizontal street stroll
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (studioOpen) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) > 0) {
        e.preventDefault();
        nudgeWalk(delta * 0.95);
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
        nudgeWalk(180);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        nudgeWalk(-180);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nudgeWalk, studioOpen]);

  // Unified pointer handler: mobile/touch press-and-hold (110ms) + smooth drag (> 14px)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (studioOpen || (e.target as HTMLElement).closest('a,button')) return;
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = 0;
    }
    dragStartRef.current = { x: e.clientX, startTarget: targetScrollXRef.current, moved: false };

    const holdDir: -1 | 1 = e.clientX >= rawViewport.w / 2 ? 1 : -1;
    const isTouchLike = e.pointerType !== 'mouse';
    if (isTouchLike) {
      holdTimerRef.current = window.setTimeout(() => {
        holdTimerRef.current = 0;
        if (dragStartRef.current && !dragStartRef.current.moved) {
          startHold(holdDir);
        }
      }, 110);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    if (!drag) return;
    const rawDx = drag.x - e.clientX;
    if (!drag.moved) {
      if (Math.abs(rawDx) <= 14) return;
      stopHold();
      drag.moved = true;
      drag.x = e.clientX;
      drag.startTarget = targetScrollXRef.current;
      setIsDragging(true);
      return;
    }
    const dx = drag.x - e.clientX;
    setFacingSafe(dx >= 0 ? 'right' : 'left');
    targetScrollXRef.current = drag.startTarget + dx * 1.25;
  };

  const handlePointerUp = () => {
    stopHold();
    dragStartRef.current = null;
    setIsDragging(false);
  };

  const jumpToIndex = (idx: number) => {
    stopHold();
    const delta = signedLoopDelta(idx * SHOP_STEP, targetScrollXRef.current, loopSpan);
    setFacingSafe(delta >= 0 ? 'right' : 'left');
    targetScrollXRef.current += delta;
  };

  // Walker's horizontal anchor point on the screen (centered so active shop sits cleanly between moon & Pisces at any width)
  const walkerCenterX = viewportW * 0.5;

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
      className={`relative h-[100dvh] w-full overflow-hidden select-none touch-none ${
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

      {/* Proportional Scaled Desktop World (keeps exact ~980×610 storybook ratio on every desktop size) */}
      <div
        className="absolute top-0 left-0 origin-top-left pointer-events-none z-[2]"
        style={{
          width: `${viewportW}px`,
          height: `${viewportH}px`,
          transform: sceneScale === 1 ? undefined : `scale(${sceneScale})`,
        }}
      >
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
        className={`absolute bottom-0 left-0 right-0 h-[112px] border-t-2 z-[3] ${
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
                {STUDIO_BUILDING.order} ↔ 01 bất tận →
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
              <button
                type="button"
                onClick={() => handleEnterShop(shop)}
                className={`mb-2 px-4 py-1.5 rounded-2xl border transition-all text-center cursor-pointer ${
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
              </button>

              <button
                type="button"
                onClick={() => handleEnterShop(shop)}
                aria-label={`Vào ${shop.shopName}`}
                className="relative block cursor-pointer transition-transform duration-200 group-hover:-translate-y-1.5 bg-transparent border-0 p-0"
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
                {entering?.phase === 'walk' && entering.shop.id === shop.id && (
                  <ChibiWalkIntoShopThree onArrived={handleWalkArrived} renderScale={sceneScale} />
                )}
              </button>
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

      {/* LAYER 3: Three.js Animated Walking Chibi Tiểu Ngọc + 10-Frame Bé Milk (hides seamlessly while entering a shop so there is never a duplicate!) */}
      <div
        className={`pointer-events-none absolute bottom-[16px] sm:bottom-[14px] left-1/2 -translate-x-1/2 sm:left-[22%] sm:translate-x-0 z-20 flex flex-col items-center transition-opacity duration-150 ${
          entering ? 'opacity-0' : 'opacity-100'
        }`}
      >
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
        <StreetWalkerThree
          isWalking={isWalking}
          facing={facing}
          isNight={isNight}
          walkSpeed={walkSpeed}
          renderScale={sceneScale}
        />
      </div>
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
            Phố Xưởng In Sài Gòn · Dạo vòng lặp {totalStops} trạm không điểm dừng
          </span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              nudgeWalk(-150);
              startHold(-1);
            }}
            onPointerUp={stopHold}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') stopHold();
            }}
            onPointerCancel={stopHold}
            onContextMenu={(e) => e.preventDefault()}
            onClick={(e) => {
              if (e.detail === 0) nudgeWalk(-260);
            }}
            aria-label="Đi hoặc nhấn giữ sang trái"
            className={`proof-btn w-9 h-9 inline-flex items-center justify-center cursor-pointer touch-none select-none transition-colors ${
              activeHoldDir === -1
                ? 'bg-brand-500 text-paper border-brand-600 shadow-md scale-95'
                : 'bg-paper/95 dark:bg-night-card/95'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              nudgeWalk(150);
              startHold(1);
            }}
            onPointerUp={stopHold}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') stopHold();
            }}
            onPointerCancel={stopHold}
            onContextMenu={(e) => e.preventDefault()}
            onClick={(e) => {
              if (e.detail === 0) nudgeWalk(260);
            }}
            aria-label="Đi hoặc nhấn giữ sang phải"
            className={`proof-btn w-9 h-9 inline-flex items-center justify-center cursor-pointer touch-none select-none transition-colors ${
              activeHoldDir === 1
                ? 'bg-brand-500 text-paper border-brand-600 shadow-md scale-95'
                : 'bg-paper/95 dark:bg-night-card/95'
            }`}
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <ThemeToggle compact />
        </div>
      </header>

      {/* Mobile subtle hint pill right below header (does not block storefronts or Chibi) */}
      <div className="sm:hidden fixed top-[58px] left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <div
          className={`px-3 py-1 rounded-full text-[11px] font-bold border shadow-sm transition-opacity duration-200 whitespace-nowrap ${
            activeHoldDir !== 0 ? 'opacity-0' : 'opacity-95'
          } ${
            isNight
              ? 'bg-night-card/90 text-night-text border-night-lamp/40'
              : 'bg-paper/90 text-ink border-[#4a3728]/30'
          }`}
        >
          Nhấn giữ màn hình hoặc nút ← → để đi
        </div>
      </div>

      {/* Mobile tactile flanking Press-and-Hold controls (clear of centered Chibi & Milk) */}
      <div className="sm:hidden fixed bottom-[64px] left-2.5 right-2.5 z-30 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            nudgeWalk(-110);
            startHold(-1);
          }}
          onPointerUp={stopHold}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') stopHold();
          }}
          onPointerCancel={stopHold}
          onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => {
            if (e.detail === 0) nudgeWalk(-240);
          }}
          aria-label="Nhấn giữ để đi sang trái"
          className={`pointer-events-auto proof-btn min-h-[40px] px-3 rounded-full text-xs font-extrabold inline-flex items-center gap-1 touch-none select-none cursor-pointer transition-all shadow-md ${
            activeHoldDir === -1
              ? 'bg-brand-500 text-paper border-brand-600 scale-95'
              : 'bg-paper/95 dark:bg-night-card/95 text-ink dark:text-night-text border-[#4a3728]/35 dark:border-night-lamp/45'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Giữ</span>
        </button>

        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            nudgeWalk(110);
            startHold(1);
          }}
          onPointerUp={stopHold}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') stopHold();
          }}
          onPointerCancel={stopHold}
          onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => {
            if (e.detail === 0) nudgeWalk(240);
          }}
          aria-label="Nhấn giữ để đi sang phải"
          className={`pointer-events-auto proof-btn min-h-[40px] px-3 rounded-full text-xs font-extrabold inline-flex items-center gap-1 touch-none select-none cursor-pointer transition-all shadow-md ${
            activeHoldDir === 1
              ? 'bg-brand-500 text-paper border-brand-600 scale-95'
              : 'bg-paper/95 dark:bg-night-card/95 text-ink dark:text-night-text border-[#4a3728]/35 dark:border-night-lamp/45'
          }`}
        >
          <span>Giữ</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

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
            {STUDIO_BUILDING.order} · Xưởng Wacom
          </button>
        </div>

        <div className="shrink-0 flex items-center gap-2 text-xs font-extrabold tabular-nums">
          {activeShop ? (
            <button
              type="button"
              onClick={() => handleEnterShop(activeShop)}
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
            title={`Phố lặp vòng vô tận ${STUDIO_BUILDING.order} ↔ 01`}
            className="px-2.5 py-0.5 bg-paper-beige dark:bg-night-card border border-[#4a3728]/25 rounded-full"
          >
            ∞ {String(activeStopIndex + 1).padStart(2, '0')}/{totalStops}
          </span>
        </div>
      </footer>

      <StudioInteriorModal open={studioOpen} onClose={() => setStudioOpen(false)} />

      <ChibiLoadingOverlay
        open={entering?.phase === 'loading'}
        label={entering ? `Đang mở ${entering.shop.shortTitle}…` : 'Đang tải…'}
        onComplete={handleEnterComplete}
      />
    </div>
  );
};
