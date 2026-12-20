import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Heart, Sparkles, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { ShopCaseStudy } from '../data/shops';

interface PuffleProjectsShelfProps {
  shops: ShopCaseStudy[];
}

function splitAtelierTitle(title: string): { lead: string; accent: string } {
  const clean = title.trim();
  const dotParts = clean.split('·').map((s) => s.trim()).filter(Boolean);
  if (dotParts.length >= 2) {
    return { lead: dotParts[0], accent: dotParts.slice(1).join(' · ') };
  }
  const words = clean.split(/\s+/);
  if (words.length <= 1) return { lead: clean, accent: '' };
  const splitAt = Math.max(1, Math.ceil(words.length / 2));
  return {
    lead: words.slice(0, splitAt).join(' '),
    accent: words.slice(splitAt).join(' '),
  };
}

function getRelativeOffsetRect(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  let cur: HTMLElement | null = el;
  while (cur && cur !== ancestor) {
    x += cur.offsetLeft;
    y += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

export const PuffleProjectsShelf: React.FC<PuffleProjectsShelfProps> = ({ shops }) => {
  const { isNight } = useTheme();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [panelStagger, setPanelStagger] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showBagDrawer, setShowBagDrawer] = useState(false);
  const [pillSquish, setPillSquish] = useState(false);
  const [bubbleBump, setBubbleBump] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 820 : false
  );
  const [cameraStyle, setCameraStyle] = useState<{
    transform: string;
    durationMs: number;
    easing: string;
  }>({
    transform: 'translate3d(0px, 0px, 0) scale(1)',
    durationMs: 0,
    easing: 'cubic-bezier(0.55, 0, 0.22, 1)',
  });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const reflectionLayerRef = useRef<HTMLDivElement | null>(null);
  const nicheRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const coverRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bagBubbleRef = useRef<HTMLSpanElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const dur = useCallback((ms: number) => (reducedMotion ? 0 : ms), [reducedMotion]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const animateBlurTargets = useCallback(
    (
      focusedIdx: number | null,
      keyframes: Keyframe[],
      durationMs: number,
      easing = 'ease-in-out'
    ) => {
      const targets: HTMLElement[] = [];
      if (reflectionLayerRef.current) targets.push(reflectionLayerRef.current);
      nicheRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (focusedIdx !== null && idx === focusedIdx) {
          el.getAnimations?.().forEach((a) => a.cancel());
          el.style.filter = 'none';
          return;
        }
        targets.push(el);
      });

      if (durationMs <= 0) {
        const finalFilter = (keyframes[keyframes.length - 1]?.filter as string) || 'none';
        targets.forEach((t) => {
          t.getAnimations?.().forEach((a) => a.cancel());
          t.style.filter = finalFilter;
        });
        return;
      }

      targets.forEach((t) => {
        t.getAnimations?.().forEach((a) => a.cancel());
        t.animate(keyframes, {
          duration: durationMs,
          easing,
          fill: 'forwards',
        });
      });
    },
    []
  );

  const computeDollyTransform = useCallback((idx: number) => {
    const stageEl = stageRef.current;
    const cameraEl = cameraRef.current;
    const nicheEl = nicheRefs.current[idx];
    if (!stageEl || !cameraEl || !nicheEl) {
      return 'translate3d(0px, 0px, 0) scale(1)';
    }

    const W = stageEl.clientWidth;
    const H = stageEl.clientHeight;
    const rect = getRelativeOffsetRect(nicheEl, cameraEl);
    const mobile = W < 820;

    const rawScale = mobile
      ? Math.min((0.68 * W) / rect.w, (0.38 * H) / rect.h)
      : Math.min((0.30 * W) / rect.w, (0.62 * H) / rect.h);
    const S = Math.max(mobile ? 1.15 : 1.38, Math.min(mobile ? 2.15 : 2.55, rawScale));

    const targetX = mobile ? 0.5 * W : 0.65 * W;
    const targetY = mobile ? 0.31 * H : 0.52 * H;

    const cx = rect.x + rect.w / 2;
    const cy = rect.y + rect.h / 2;
    const tx = targetX - cx * S;
    const ty = targetY - cy * S;

    return `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${S.toFixed(4)})`;
  }, []);

  const openNiche = useCallback(
    (idx: number) => {
      clearTimers();
      setShowBagDrawer(false);
      setHoveredIdx(null);
      setPanelStagger(false);
      setSelectedIdx(idx);

      const transform = computeDollyTransform(idx);
      setCameraStyle({
        transform,
        durationMs: dur(1400),
        easing: 'cubic-bezier(0.55, 0, 0.22, 1)',
      });

      if (isMobile && stageRef.current) {
        stageRef.current.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }

      const midDim = isNight ? 'brightness(0.7) blur(5px)' : 'brightness(0.76) blur(5px)';
      const finalDim = isNight ? 'brightness(0.32) blur(1.8px)' : 'brightness(0.52) blur(1.6px)';

      animateBlurTargets(
        idx,
        [
          { filter: 'brightness(1) blur(0px)' },
          { filter: midDim, offset: 0.4 },
          { filter: finalDim },
        ],
        dur(1400),
        'ease-in-out'
      );

      scheduleTimer(() => setPanelStagger(true), dur(240));
    },
    [animateBlurTargets, clearTimers, computeDollyTransform, dur, isMobile, isNight, reducedMotion, scheduleTimer]
  );

  const stepNiche = useCallback(
    (delta: number) => {
      if (selectedIdx === null || shops.length === 0) return;
      clearTimers();
      const nextIdx = (selectedIdx + delta + shops.length) % shops.length;
      setPanelStagger(false);

      const midDim = isNight ? 'brightness(0.55) blur(5px)' : 'brightness(0.68) blur(5px)';
      const finalDim = isNight ? 'brightness(0.32) blur(1.8px)' : 'brightness(0.52) blur(1.6px)';

      scheduleTimer(() => {
        setSelectedIdx(nextIdx);
        const transform = computeDollyTransform(nextIdx);
        setCameraStyle({
          transform,
          durationMs: dur(1400),
          easing: 'cubic-bezier(0.55, 0, 0.22, 1)',
        });

        animateBlurTargets(
          nextIdx,
          [
            { filter: finalDim },
            { filter: midDim, offset: 0.4 },
            { filter: finalDim },
          ],
          dur(1400),
          'ease-in-out'
        );

        scheduleTimer(() => setPanelStagger(true), dur(280));
      }, dur(180));
    },
    [animateBlurTargets, clearTimers, computeDollyTransform, dur, isNight, scheduleTimer, selectedIdx, shops.length]
  );

  const handleBack = useCallback(() => {
    if (selectedIdx === null) return;
    clearTimers();
    setPanelStagger(false);

    const startDim = isNight ? 'brightness(0.32) blur(1.8px)' : 'brightness(0.52) blur(1.6px)';
    const midDim = isNight ? 'brightness(0.7) blur(4px)' : 'brightness(0.78) blur(4px)';

    scheduleTimer(() => {
      setSelectedIdx(null);
      setCameraStyle({
        transform: 'translate3d(0px, 0px, 0) scale(1)',
        durationMs: dur(1250),
        easing: 'cubic-bezier(0.5, 0, 0.3, 1)',
      });

      animateBlurTargets(
        null,
        [
          { filter: startDim },
          { filter: midDim, offset: 0.5 },
          { filter: 'brightness(1) blur(0px)' },
        ],
        dur(1250),
        'ease-in-out'
      );
    }, dur(160));
  }, [animateBlurTargets, clearTimers, dur, isNight, scheduleTimer, selectedIdx]);

  const handleAddToBag = useCallback(
    (shop: ShopCaseStudy, idx: number) => {
      const bubbleEl = bagBubbleRef.current;
      const coverEl = coverRefs.current[idx];

      if (reducedMotion || !bubbleEl || !coverEl) {
        setSavedIds((prev) => (prev.includes(shop.id) ? prev : [...prev, shop.id]));
        setPillSquish(true);
        setBubbleBump(true);
        window.setTimeout(() => {
          setPillSquish(false);
          setBubbleBump(false);
        }, 480);
        return;
      }

      const srcRect = coverEl.getBoundingClientRect();
      const bagRect = bubbleEl.getBoundingClientRect();
      const side = Math.max(48, Math.min(srcRect.width, srcRect.height) * 0.86);

      const startX = srcRect.left + srcRect.width / 2 - side / 2;
      const startY = srcRect.top + srcRect.height / 2 - side / 2;
      const bagCx = bagRect.left + bagRect.width / 2 - side / 2;
      const bagCy = bagRect.top + bagRect.height / 2 - side / 2;
      const dx = bagCx - startX;
      const dy = bagCy - startY;
      const peakY = Math.max(bagRect.top + bagRect.height / 2 - 22 - startY - side / 2, -startY + 6);

      const flyOuter = document.createElement('div');
      flyOuter.style.position = 'fixed';
      flyOuter.style.left = `${startX}px`;
      flyOuter.style.top = `${startY}px`;
      flyOuter.style.width = `${side}px`;
      flyOuter.style.height = `${side}px`;
      flyOuter.style.pointerEvents = 'none';
      flyOuter.style.zIndex = '9999';

      const flyInner = document.createElement('div');
      flyInner.style.width = '100%';
      flyInner.style.height = '100%';
      flyInner.style.backgroundImage = `url("${shop.shelfThumb ?? shop.coverImage}")`;
      flyInner.style.backgroundSize = 'cover';
      flyInner.style.backgroundPosition = 'center';
      flyInner.style.boxShadow = '0 10px 30px rgba(0,0,0,0.48), 0 0 0 1px rgba(248,239,228,0.22)';
      flyInner.style.borderRadius = '18%';
      flyOuter.appendChild(flyInner);
      document.body.appendChild(flyOuter);

      flyOuter.animate(
        [
          { transform: 'translate3d(0px, 0px, 0)' },
          { transform: `translate3d(${dx}px, 0px, 0)` },
        ],
        {
          duration: 702,
          easing: 'cubic-bezier(0.4, 0, 0.3, 1)',
          fill: 'forwards',
        }
      );

      flyInner.animate(
        [
          { transform: 'translate3d(0px, 0px, 0) scale(1)', borderRadius: '18%', opacity: 1 },
          { transform: `translate3d(0px, ${dy * 0.45}px, 0) scale(0.5)`, borderRadius: '50%', opacity: 1, offset: 0.4 },
          { transform: `translate3d(0px, ${peakY}px, 0) scale(0.22)`, borderRadius: '50%', opacity: 0.96, offset: 0.72 },
          { transform: `translate3d(0px, ${dy}px, 0) scale(0.06)`, borderRadius: '50%', opacity: 0.85 },
        ],
        {
          duration: 900,
          easing: 'linear',
          fill: 'forwards',
        }
      );

      window.setTimeout(() => {
        flyOuter.remove();
        setSavedIds((prev) => (prev.includes(shop.id) ? prev : [...prev, shop.id]));
        setPillSquish(true);
        setBubbleBump(true);
        window.setTimeout(() => {
          setPillSquish(false);
          setBubbleBump(false);
        }, 480);
      }, 900);
    },
    [reducedMotion]
  );

  // Sync niche blur when toggling Day/Night during zoom
  useEffect(() => {
    if (selectedIdx === null) {
      animateBlurTargets(null, [{ filter: 'brightness(1) blur(0px)' }], 0);
      return;
    }
    const finalDim = isNight ? 'brightness(0.32) blur(1.8px)' : 'brightness(0.52) blur(1.6px)';
    animateBlurTargets(selectedIdx, [{ filter: finalDim }], 0);
  }, [animateBlurTargets, isNight, selectedIdx]);

  // Keyboard navigation while zoomed in detail state
  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleBack();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepNiche(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepNiche(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleBack, selectedIdx, stepNiche]);

  // Responsive breakpoint reset + resize target re-snap
  useEffect(() => {
    const onResize = () => {
      const mobileNow = window.innerWidth < 820;
      if (mobileNow !== isMobile) {
        setIsMobile(mobileNow);
        if (selectedIdx !== null) {
          clearTimers();
          setPanelStagger(false);
          setSelectedIdx(null);
          setCameraStyle({
            transform: 'translate3d(0px, 0px, 0) scale(1)',
            durationMs: 0,
            easing: 'ease-out',
          });
          animateBlurTargets(null, [{ filter: 'brightness(1) blur(0px)' }], 0);
        }
      } else if (selectedIdx !== null) {
        setCameraStyle({
          transform: computeDollyTransform(selectedIdx),
          durationMs: 0,
          easing: 'ease-out',
        });
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [animateBlurTargets, clearTimers, computeDollyTransform, isMobile, selectedIdx]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Desktop 5 over 4; Mobile 2 over 3 over 2 over 2
  const rows = useMemo(() => {
    if (isMobile) {
      const result: Array<{ items: Array<{ shop: ShopCaseStudy; idx: number }> }> = [];
      let cursor = 0;
      const sizes = [2, 3, 2, 2];
      for (const sz of sizes) {
        if (cursor >= shops.length) break;
        const slice = shops.slice(cursor, cursor + sz).map((shop, k) => ({
          shop,
          idx: cursor + k,
        }));
        result.push({ items: slice });
        cursor += sz;
      }
      if (cursor < shops.length) {
        result.push({
          items: shops.slice(cursor).map((shop, k) => ({ shop, idx: cursor + k })),
        });
      }
      return result;
    }

    if (shops.length > 5) {
      return [
        { items: shops.slice(0, 5).map((shop, idx) => ({ shop, idx })) },
        { items: shops.slice(5).map((shop, k) => ({ shop, idx: k + 5 })) },
      ];
    }
    return [{ items: shops.map((shop, idx) => ({ shop, idx })) }];
  }, [isMobile, shops]);

  const bottomRow = rows[rows.length - 1]?.items ?? [];
  const activeShop = selectedIdx !== null ? shops[selectedIdx] : null;
  const isZoomed = selectedIdx !== null;
  const splitTitle = activeShop ? splitAtelierTitle(activeShop.title) : null;
  const savedShops = useMemo(
    () => shops.filter((s) => savedIds.includes(s.id)),
    [savedIds, shops]
  );

  const useLightChromeText = isNight || isZoomed;
  const frameImgUrl = isNight ? '/art/niche-frame-night.webp' : '/art/niche-frame-day.webp';

  return (
    <section
      id="work"
      aria-label="9 Dự án thực chiến Press Proof Atelier"
      className="max-w-[1380px] mx-auto px-3 sm:px-6 py-12 sm:py-16 space-y-4"
    >
      {/* Clean Section Title (no filter buttons on right) */}
      <div className="px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
          Selected Press Proofs · 01 đến 0{shops.length}
        </span>
        <h2 className="font-heading text-2xl sm:text-4xl font-extrabold mt-1">
          9 Dự Án Thực Chiến & Tương Tác
        </h2>
      </div>

      {/* Completely Transparent, Borderless PUFFLE Exhibition Stage */}
      <div
        ref={stageRef}
        className={`isolate scroll-mt-14 relative w-full overflow-hidden bg-transparent border-0 shadow-none select-none ${
          isZoomed ? 'rounded-[24px] sm:rounded-[28px]' : ''
        } ${
          isNight ? 'text-[#f8efe4]' : 'text-[#2d1e15]'
        } ${
          isMobile && isZoomed
            ? 'h-[690px]'
            : 'min-h-[690px] sm:min-h-[800px] lg:min-h-[824px]'
        }`}
      >
        {/* LAYER 1: Camera container that dollies & scales cleanly into any clicked watercolor frame */}
        <div
          ref={cameraRef}
          className={`relative w-full origin-top-left will-change-transform flex flex-col justify-between bg-transparent ${
            isMobile && isZoomed
              ? 'h-[690px]'
              : 'min-h-[690px] sm:min-h-[800px] lg:min-h-[824px]'
          }`}
          style={{
            transform: cameraStyle.transform,
            transitionProperty: 'transform',
            transitionDuration: `${cameraStyle.durationMs}ms`,
            transitionTimingFunction: cameraStyle.easing,
          }}
        >
          {/* Soft atmospheric dusk backdrop only while zoomed so edge frames have cohesive ground */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[150%] transition-opacity duration-[900ms] ease-out -z-10"
            style={{
              opacity: isZoomed ? 0.92 : 0,
              backgroundColor: isNight ? '#0a0f1f' : '#332116',
            }}
          />

          {/* Hand-Painted Watercolor Arch Frame Rows (transparent directly over site WatercolorBackdrop) */}
          <div className="relative z-10 w-full max-w-[1160px] mx-auto px-4 sm:px-8 pt-16 sm:pt-20 pb-6 sm:pb-36 flex-1 flex flex-col justify-start sm:justify-center gap-3 sm:gap-5">
            {rows.map((row, rowIdx) => (
              <div key={`row-${rowIdx}`} className="relative">
                <div
                  className={`grid gap-2.5 sm:gap-5 mx-auto justify-center items-start ${
                    isMobile
                      ? row.items.length === 2
                        ? 'grid-cols-2 max-w-[224px]'
                        : 'grid-cols-3 max-w-[330px]'
                      : row.items.length === 5
                      ? 'grid-cols-5 max-w-[930px]'
                      : row.items.length === 4
                      ? 'grid-cols-4 max-w-[740px]'
                      : row.items.length === 3
                      ? 'grid-cols-3 max-w-[555px]'
                      : 'grid-cols-2 max-w-[370px]'
                  }`}
                >
                  {row.items.map(({ shop, idx }) => {
                    const isSelected = selectedIdx === idx;
                    const isHovered = hoveredIdx === idx && !isZoomed;
                    const showGlow = isSelected || isHovered;
                    const showLabel = isHovered && !isZoomed;
                    const isSaved = savedIds.includes(shop.id);

                    return (
                      <div key={shop.id} className="relative flex flex-col items-center">
                        <button
                          ref={(el) => {
                            nicheRefs.current[idx] = el;
                          }}
                          type="button"
                          onClick={() => openNiche(idx)}
                          onMouseEnter={() => {
                            if (!isZoomed) setHoveredIdx(idx);
                          }}
                          onMouseLeave={() => {
                            if (!isZoomed) setHoveredIdx((h) => (h === idx ? null : h));
                          }}
                          onFocus={() => {
                            if (!isZoomed) setHoveredIdx(idx);
                          }}
                          onBlur={() => {
                            if (!isZoomed) setHoveredIdx((h) => (h === idx ? null : h));
                          }}
                          aria-label={`${shop.shortTitle}, Plate ${shop.shopOrder}`}
                          className="group relative w-full aspect-[520/660] bg-transparent border-0 shadow-none p-0 flex flex-col items-center justify-end overflow-visible cursor-pointer transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-1 focus-visible:outline-brand-500 focus-visible:outline-offset-4"
                        >
                          {/* Hand-Painted Watercolor Arch Frame (transparent outside organic deckled edges) */}
                          <img
                            src={frameImgUrl}
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 w-full h-full object-fill select-none"
                          />

                          {/* Numbered badge nestled cleanly between crown stars */}
                          <span
                            className={`relative z-10 mt-[14%] mb-auto font-atelier text-[9.5px] sm:text-[11px] tracking-[0.22em] uppercase ${
                              isNight ? 'text-[#f8efe4]/82' : 'text-[#5b3d28]/90'
                            }`}
                          >
                            N°{shop.shopOrder}
                          </span>

                          {/* Case Study Artwork nested inside the arched watercolor aperture */}
                          <div
                            ref={(el) => {
                              coverRefs.current[idx] = el;
                            }}
                            className={`relative z-10 w-[72%] aspect-[4/4.05] mb-[14%] rounded-t-[20px] sm:rounded-t-[26px] rounded-b-[9px] overflow-hidden transition-transform duration-300 group-hover:scale-[1.03] ${
                              isNight
                                ? 'shadow-[0_10px_20px_rgba(0,0,0,0.62)] border border-[#f5d09f]/28 bg-[#19130e]'
                                : 'shadow-[0_8px_16px_rgba(74,55,40,0.22)] border border-[#785033]/25 bg-[#fffaf0]'
                            }`}
                          >
                            <img
                              src={shop.shelfThumb ?? shop.coverImage}
                              alt={shop.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>

                          {/* Soft Circular Candle Glow Aura on Hover/Select (no hard rectangle border) */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-2 rounded-full transition-opacity duration-300 ease-out z-20"
                            style={{
                              opacity: showGlow ? (isSelected ? 0.95 : 0.78) : 0,
                              mixBlendMode: 'screen',
                              background:
                                'radial-gradient(62% 58% at 50% 52%, rgba(255,214,154,0.34), rgba(245,190,140,0.12) 55%, transparent 76%)',
                            }}
                          />
                        </button>

                        {/* Hover Label centered neatly below the watercolor arch */}
                        <div
                          aria-hidden={!showLabel}
                          className="pointer-events-none absolute top-full mt-1 left-1/2 -translate-x-1/2 flex flex-col items-center text-center whitespace-nowrap transition-opacity duration-250 ease-out z-30"
                          style={{ opacity: showLabel ? 1 : 0 }}
                        >
                          <span
                            className={`font-atelier text-[14px] sm:text-[17px] tracking-[-0.005em] font-medium ${
                              isNight ? 'text-[#f8efe4]' : 'text-[#2d1e15]'
                            }`}
                          >
                            {shop.shortTitle}
                          </span>
                          <span
                            className={`mt-0.5 inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] ${
                              isNight ? 'text-[#f8efe4]/78' : 'text-[#5c4030]/90'
                            }`}
                          >
                            <Heart
                              className={`w-2.5 h-2.5 ${
                                isSaved
                                  ? 'fill-brand-500 text-brand-500'
                                  : isNight
                                  ? 'text-[#f8efe4]/80'
                                  : 'text-[#8c4330]'
                              }`}
                            />
                            <span>
                              N°{shop.shopOrder} · {shop.year}
                            </span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Transparent Soft Mirrored Reflections only (zero opaque floor box!) */}
          <div
            ref={reflectionLayerRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 inset-x-0 h-[110px] sm:h-[140px] overflow-hidden"
          >
            <div className="max-w-[1160px] mx-auto px-4 sm:px-8 h-full flex items-start justify-center">
              <div
                className={`grid gap-2.5 sm:gap-5 w-full mx-auto opacity-[0.14] ${
                  isMobile
                    ? bottomRow.length === 2
                      ? 'grid-cols-2 max-w-[224px]'
                      : 'grid-cols-3 max-w-[330px]'
                    : bottomRow.length === 5
                    ? 'grid-cols-5 max-w-[930px]'
                    : bottomRow.length === 4
                    ? 'grid-cols-4 max-w-[740px]'
                    : bottomRow.length === 3
                    ? 'grid-cols-3 max-w-[555px]'
                    : 'grid-cols-2 max-w-[370px]'
                }`}
                style={{
                  transform: 'scaleY(-1)',
                  maskImage: 'linear-gradient(180deg, transparent 25%, rgba(0,0,0,0.85) 100%)',
                  WebkitMaskImage: 'linear-gradient(180deg, transparent 25%, rgba(0,0,0,0.85) 100%)',
                }}
              >
                {bottomRow.map(({ shop }) => (
                  <div key={`refl-${shop.id}`} className="aspect-[5/2.6] rounded-[12px] overflow-hidden blur-[3px] px-4">
                    <img
                      src={shop.shelfThumb ?? shop.coverImage}
                      alt=""
                      className="w-full h-full object-cover opacity-70"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* LAYER 2: Feathered Editorial Scrim only during zoom so global theme stays 100% open on shelf */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-[1200ms] ease-out"
          style={{
            opacity: isZoomed ? 1 : 0,
            transitionDelay: isZoomed ? '180ms' : '0ms',
            background: isMobile
              ? isNight
                ? 'linear-gradient(180deg, rgba(11,14,27,0) 36%, rgba(11,14,27,0.92) 56%, rgba(11,14,27,0.98) 100%)'
                : 'linear-gradient(180deg, rgba(48,31,21,0) 36%, rgba(48,31,21,0.92) 56%, rgba(48,31,21,0.98) 100%)'
              : isNight
              ? 'linear-gradient(90deg, rgba(11,14,27,0.96) 0%, rgba(15,20,38,0.88) 30%, rgba(19,27,48,0.34) 50%, rgba(19,27,48,0) 68%)'
              : 'linear-gradient(90deg, rgba(48,31,21,0.94) 0%, rgba(64,42,29,0.84) 30%, rgba(84,56,39,0.32) 50%, rgba(84,56,39,0) 68%)',
          }}
        />

        {/* LAYER 3: Clean Floating Gallery Chrome directly over watercolor backdrop */}
        <div className="pointer-events-none absolute top-0 inset-x-0 z-30 flex items-start justify-between px-4 sm:px-9 pt-4 sm:pt-6">
          <div>
            <div
              className={`font-atelier text-[15px] sm:text-[20px] tracking-[0.28em] uppercase transition-colors duration-500 ${
                useLightChromeText ? 'text-[#f8efe4]' : 'text-[#2d1e15]'
              }`}
            >
              TIỂU NGỌC
            </div>
            <div
              className={`font-atelier text-[8px] sm:text-[9px] tracking-[0.3em] uppercase mt-0.5 transition-colors duration-500 ${
                useLightChromeText ? 'text-[#f8efe4]/72' : 'text-[#5c4030]/85'
              }`}
            >
              WATERCOLOR PRESS ATELIER
            </div>
            <p
              className={`hidden sm:block font-atelier text-[8.5px] tracking-[0.28em] uppercase mt-2.5 transition-opacity duration-300 ${
                useLightChromeText ? 'text-[#f8efe4]/58' : 'text-[#5c4030]/78'
              }`}
              style={{ opacity: isZoomed ? 0 : 1 }}
            >
              CHỌN MỘT Ô TỦ ĐỂ XEM GẦN
            </p>
          </div>

          <div
            className={`hidden sm:block font-atelier text-[9px] tracking-[0.24em] uppercase pt-1 transition-colors duration-500 ${
              useLightChromeText ? 'text-[#f8efe4]/58' : 'text-[#5c4030]/78'
            }`}
          >
            {shops.length} PLATES ĐANG TRƯNG BÀY
          </div>
        </div>

        {/* Centered / Right Frosted Glass Collection Pill + Bag Count Bubble */}
        <div
          className={`pointer-events-auto absolute top-3.5 sm:top-5 right-4 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 z-40 ${
            pillSquish ? 'animate-puffle-squish' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => setShowBagDrawer((v) => !v)}
            className={`h-[36px] sm:h-[42px] pl-4 pr-2 sm:pl-5 sm:pr-2.5 rounded-full border backdrop-blur-md text-[11.5px] sm:text-[13px] inline-flex items-center transition-colors cursor-pointer ${
              useLightChromeText
                ? 'border-[#f8efe4]/24 bg-[#140f0b]/50 text-[#f8efe4] hover:border-[#f5d09f]/55'
                : 'border-[#4a3728]/26 bg-[#fffaf0]/75 text-[#2d1e15] hover:border-brand-500/60 shadow-sm'
            }`}
            aria-label="Mở giỏ dự án đã lưu"
          >
            <span className="hidden sm:inline">Bộ sưu tập</span>
            <span className="hidden sm:inline mx-3 opacity-65">·</span>
            <span>Đã lưu</span>
            <span
              ref={bagBubbleRef}
              className={`ml-2.5 w-[22px] h-[22px] rounded-full text-[10.5px] font-semibold inline-flex items-center justify-center tabular-nums ${
                useLightChromeText ? 'bg-[#f8efe4] text-[#1b130d]' : 'bg-brand-500 text-paper'
              } ${bubbleBump ? 'animate-puffle-bump' : ''}`}
            >
              {savedIds.length}
            </span>
          </button>

          {showBagDrawer && (
            <div
              className={`mt-2 w-[275px] sm:w-[310px] rounded-2xl border backdrop-blur-xl p-4 shadow-2xl text-left ${
                isNight
                  ? 'border-[#f8efe4]/20 bg-[#121628]/95 text-[#f8efe4]'
                  : 'border-[#4a3728]/25 bg-[#fffaf2]/96 text-[#2d1e15]'
              }`}
            >
              <div
                className={`flex items-center justify-between pb-2.5 border-b ${
                  isNight ? 'border-[#f8efe4]/15' : 'border-[#4a3728]/15'
                }`}
              >
                <span className="font-atelier text-sm font-medium">
                  Giỏ dự án quan tâm ({savedShops.length})
                </span>
                <button
                  type="button"
                  onClick={() => setShowBagDrawer(false)}
                  aria-label="Đóng giỏ dự án"
                  className="p-1 opacity-70 hover:text-brand-500 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              {savedShops.length === 0 ? (
                <p className="text-[11px] opacity-75 py-4 leading-relaxed">
                  Chưa có dự án nào được lưu. Chị chạm vào một ô tủ rồi bấm "Lưu vào giỏ dự án" để gom những case thích hợp gửi nhà tuyển dụng.
                </p>
              ) : (
                <ul
                  className={`divide-y max-h-60 overflow-y-auto mt-1 ${
                    isNight ? 'divide-[#f8efe4]/10' : 'divide-[#4a3728]/10'
                  }`}
                >
                  {savedShops.map((item) => {
                    const idxInList = shops.findIndex((s) => s.id === item.id);
                    return (
                      <li key={item.id} className="py-2.5 flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={item.shelfThumb ?? item.coverImage}
                            alt={item.shortTitle}
                            className="w-9 h-9 rounded-md object-cover border border-[#4a3728]/20 dark:border-[#f8efe4]/15 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold truncate">
                              N°{item.shopOrder} · {item.shortTitle}
                            </div>
                            <div className="text-[10px] opacity-65 truncate">
                              {item.category}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {idxInList >= 0 && (
                            <button
                              type="button"
                              onClick={() => openNiche(idxInList)}
                              className="text-[10px] uppercase tracking-wider text-brand-600 dark:text-[#f5d09f] hover:underline cursor-pointer"
                            >
                              Soi
                            </button>
                          )}
                          <Link
                            to={`/work/${item.slug}?from=read`}
                            className="p-1 opacity-75 hover:text-brand-500"
                            title="Mở chi tiết"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setSavedIds((prev) => prev.filter((x) => x !== item.id))
                            }
                            aria-label={`Bỏ ${item.shortTitle}`}
                            className="p-1 opacity-55 hover:text-brand-500 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Bottom Shelf Headline Copy directly over site watercolor background */}
        <div
          className="pointer-events-none relative sm:absolute sm:inset-x-0 sm:bottom-6 px-5 pt-2 pb-6 sm:p-0 text-center z-20 transition-opacity duration-300"
          style={{
            opacity: isZoomed ? 0 : 1,
            display: isMobile && isZoomed ? 'none' : undefined,
          }}
        >
          <div
            className={`font-atelier text-[10px] sm:text-[12px] tracking-[0.22em] uppercase ${
              isNight ? 'text-[#f8efe4]/75' : 'text-[#5c4030]/85'
            }`}
          >
            Selected Works · 2022–2026
          </div>
          <h3
            className={`font-atelier text-[32px] sm:text-[52px] font-normal leading-none tracking-[-0.015em] mt-2 ${
              isNight ? 'text-[#f8efe4]' : 'text-[#2d1e15]'
            }`}
          >
            Phòng trưng bày{' '}
            <span className={`italic ${isNight ? 'text-[#f5d09f]' : 'text-brand-600'}`}>
              thực chiến
            </span>
          </h3>
          <p
            className={`text-[12px] sm:text-[14px] mt-2.5 max-w-md mx-auto ${
              isNight ? 'text-[#f8efe4]/85' : 'text-[#4a3426]/90'
            }`}
          >
            Chín khung tranh màu nước tương tác, rọi sáng từng chiến dịch bao bì, D2C và Print-on-Demand.
          </p>
          <p
            className={`sm:hidden font-atelier text-[8.5px] tracking-[0.28em] uppercase mt-3 ${
              isNight ? 'text-[#f8efe4]/65' : 'text-[#5c4030]/80'
            }`}
          >
            CHẠM VÀO KHUNG TRANH ĐỂ XEM GẦN
          </p>
        </div>

        {/* LAYER 4: Staggered Editorial Detail Panel on Zoom */}
        {activeShop && splitTitle && (
          <section
            aria-live="polite"
            className="absolute z-30 left-5 right-5 bottom-4 sm:left-12 sm:right-auto sm:bottom-auto sm:top-1/2 sm:-translate-y-[46%] sm:w-[340px] text-[#fdf6eb]"
          >
            <div
              className="transition-all duration-[420ms] ease-out"
              style={{
                opacity: panelStagger ? 1 : 0,
                transform: panelStagger ? 'translateY(0)' : 'translateY(10px)',
              }}
            >
              <span className="text-[9.5px] uppercase tracking-[0.22em] text-[#fdf6eb]/65">
                PLATE {activeShop.shopOrder} · {activeShop.category}
              </span>
            </div>

            <div
              className="mt-2.5 sm:mt-3.5 transition-all duration-[420ms] ease-out"
              style={{
                opacity: panelStagger ? 1 : 0,
                transform: panelStagger ? 'translateY(0)' : 'translateY(10px)',
                transitionDelay: panelStagger ? '130ms' : '0ms',
              }}
            >
              <h3 className="font-atelier text-[28px] sm:text-[38px] leading-[1.06] tracking-[-0.015em] font-normal text-[#fdf6eb]">
                {splitTitle.lead}{' '}
                {splitTitle.accent && (
                  <span className="italic text-[#f5d09f] block sm:inline">{splitTitle.accent}</span>
                )}
              </h3>
              <p className="mt-2.5 sm:mt-3.5 text-[12px] sm:text-[12.5px] leading-[1.55] text-[#fdf6eb]/85 max-w-[310px] line-clamp-3">
                {activeShop.tagline}
              </p>
            </div>

            <div
              className="hidden sm:block mt-5 border-t border-[#fdf6eb]/18 transition-all duration-[420ms] ease-out"
              style={{
                opacity: panelStagger ? 1 : 0,
                transform: panelStagger ? 'translateY(0)' : 'translateY(10px)',
                transitionDelay: panelStagger ? '260ms' : '0ms',
              }}
            >
              <div className="flex items-baseline py-2.5 border-b border-[#fdf6eb]/18 text-[11.5px] gap-3">
                <span className="w-[74px] shrink-0 text-[9px] uppercase tracking-[0.16em] text-[#fdf6eb]/62">
                  Vai trò
                </span>
                <span className="text-[#fdf6eb]/94 truncate">{activeShop.role}</span>
              </div>
              <div className="flex items-baseline py-2.5 border-b border-[#fdf6eb]/18 text-[11.5px] gap-3">
                <span className="w-[74px] shrink-0 text-[9px] uppercase tracking-[0.16em] text-[#fdf6eb]/62">
                  Phạm vi
                </span>
                <span className="text-[#fdf6eb]/94 line-clamp-1">{activeShop.scope}</span>
              </div>
              <div className="flex items-baseline py-2.5 border-b border-[#fdf6eb]/18 text-[11.5px] gap-3">
                <span className="w-[74px] shrink-0 text-[9px] uppercase tracking-[0.16em] text-[#fdf6eb]/62">
                  Công cụ
                </span>
                <span className="text-[#fdf6eb]/94 truncate">
                  {activeShop.tools.slice(0, 4).join(' · ')}
                </span>
              </div>
            </div>

            <div
              className="mt-4 sm:mt-5 transition-all duration-[420ms] ease-out"
              style={{
                opacity: panelStagger ? 1 : 0,
                transform: panelStagger ? 'translateY(0)' : 'translateY(10px)',
                transitionDelay: panelStagger ? '390ms' : '0ms',
              }}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-atelier text-[24px] sm:text-[26px] text-[#fdf6eb]">
                  {activeShop.year}
                </span>
                <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#fdf6eb]/65 inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#f5d09f]" />
                  {activeShop.shopBadge}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => handleAddToBag(activeShop, selectedIdx!)}
                  className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#fdf6eb] hover:text-[#f5d09f] pb-1.5 border-b border-[#f5d09f] transition-colors cursor-pointer"
                >
                  {savedIds.includes(activeShop.id) ? 'Đã lưu trong giỏ ✓' : 'Lưu vào giỏ dự án'}
                </button>

                <Link
                  to={`/work/${activeShop.slug}?from=read`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-500 hover:bg-brand-600 text-paper px-3.5 py-1.5 text-[11px] font-bold transition-colors"
                >
                  <span>Mở Case chi tiết</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              <div className="mt-4 sm:mt-8 flex items-center justify-between text-[9.5px] uppercase tracking-[0.2em]">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 min-h-[34px] text-[#fdf6eb]/90 hover:text-[#f5d09f] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Về tủ trưng bày</span>
                </button>

                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepNiche(-1)}
                    aria-label="Dự án trước"
                    className="w-[30px] h-[30px] sm:w-[28px] sm:h-[28px] rounded-full border border-[#fdf6eb]/25 inline-flex items-center justify-center text-[#fdf6eb] hover:border-[#f5d09f] hover:text-[#f5d09f] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[46px] text-center text-[#fdf6eb]/65 tabular-nums">
                    {String((selectedIdx ?? 0) + 1).padStart(2, '0')} /{' '}
                    {String(shops.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepNiche(1)}
                    aria-label="Dự án tiếp"
                    className="w-[30px] h-[30px] sm:w-[28px] sm:h-[28px] rounded-full border border-[#fdf6eb]/25 inline-flex items-center justify-center text-[#fdf6eb] hover:border-[#f5d09f] hover:text-[#f5d09f] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </section>
  );
};
