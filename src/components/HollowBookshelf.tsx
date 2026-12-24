import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Heart, Sparkles, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { ShopCaseStudy } from '../data/shops';

export interface HollowBookshelfProps {
  shops: ShopCaseStudy[];
}

// Slight organic variation in hardcover standing height & spine thickness like Hollow
const BOOK_HEIGHTS = [272, 256, 282, 260, 276, 254, 284, 264, 270, 278, 262];
const BOOK_SPINE_W = [48, 44, 52, 46, 50, 48, 52, 46, 48, 50, 48];
const MOBILE_BOOK_HEIGHTS = [206, 194, 214, 198, 210, 192, 216, 200, 204, 210, 198];
const MOBILE_SPINE_W = [32, 30, 34, 31, 33, 32, 34, 31, 32, 33, 32];

const TEAR_SCRAPS = [
  { x: '48%', y: '18%', tx: '-54px', ty: '-48px', rot: '-85deg', w: 18, h: 12, delay: '0ms' },
  { x: '51%', y: '31%', tx: '62px', ty: '-36px', rot: '110deg', w: 14, h: 10, delay: '30ms' },
  { x: '49%', y: '44%', tx: '-42px', ty: '28px', rot: '-140deg', w: 20, h: 11, delay: '45ms' },
  { x: '50%', y: '58%', tx: '58px', ty: '42px', rot: '95deg', w: 16, h: 12, delay: '60ms' },
  { x: '48%', y: '72%', tx: '-64px', ty: '52px', rot: '-120deg', w: 15, h: 9, delay: '20ms' },
  { x: '52%', y: '84%', tx: '46px', ty: '64px', rot: '130deg', w: 17, h: 10, delay: '50ms' },
];

export const HollowBookshelf: React.FC<HollowBookshelfProps> = ({ shops }) => {
  const { isNight } = useTheme();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileExpandedIdx, setMobileExpandedIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [tearingShop, setTearingShop] = useState<ShopCaseStudy | null>(null);
  const [tearKey, setTearKey] = useState(0);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showBagDrawer, setShowBagDrawer] = useState(false);
  const [pillSquish, setPillSquish] = useState(false);
  const [bubbleBump, setBubbleBump] = useState(false);

  const timerRef = useRef<number>(0);
  const bagBubbleRef = useRef<HTMLSpanElement | null>(null);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const openBook = useCallback(
    (idx: number) => {
      const shop = shops[idx];
      if (!shop) return;
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setShowBagDrawer(false);
      setHoveredIdx(null);
      setMobileExpandedIdx(null);
      setSelectedIdx(idx);

      if (reducedMotion) {
        setTearingShop(null);
        return;
      }

      setTearingShop(shop);
      setTearKey((k) => k + 1);
      timerRef.current = window.setTimeout(() => {
        setTearingShop(null);
      }, 720);
    },
    [reducedMotion, shops]
  );

  const stepBook = useCallback(
    (delta: number) => {
      if (selectedIdx === null || shops.length === 0) return;
      const nextIdx = (selectedIdx + delta + shops.length) % shops.length;
      openBook(nextIdx);
    },
    [openBook, selectedIdx, shops.length]
  );

  const closeBook = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setTearingShop(null);
    setMobileExpandedIdx(null);
    setSelectedIdx(null);
  }, []);

  const handleToggleSave = useCallback((shop: ShopCaseStudy) => {
    setSavedIds((prev) => (prev.includes(shop.id) ? prev : [...prev, shop.id]));
    setPillSquish(true);
    setBubbleBump(true);
    window.setTimeout(() => {
      setPillSquish(false);
      setBubbleBump(false);
    }, 480);
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeBook();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepBook(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBook(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeBook, selectedIdx, stepBook]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const activeShop = selectedIdx !== null ? shops[selectedIdx] : null;
  const focusedShop =
    hoveredIdx !== null ? shops[hoveredIdx] : activeShop ?? shops[0] ?? null;
  const savedShops = useMemo(
    () => shops.filter((s) => savedIds.includes(s.id)),
    [savedIds, shops]
  );

  const getCoverSrc = (shop: ShopCaseStudy) =>
    shop.bookCover ?? shop.shelfThumb ?? shop.coverImage;

  return (
    <section
      id="work"
      aria-label={`Kệ sách ${shops.length} dự án thực chiến màu nước`}
      className="relative max-w-[1320px] mx-auto px-3 sm:px-6 py-12 sm:py-16 space-y-5"
    >
      {/* Top Section Header (transparent directly over WatercolorBackdrop) */}
      <div className="px-1 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
            Hollow Watercolor Bookshelf · 01 đến {String(shops.length).padStart(2, '0')}
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold mt-1">
            Dự Án Thực Chiến & Tương Tác
          </h2>
        </div>

        {/* Frosted Collection Pill + Bag Drawer */}
        <div className="relative z-40">
          <div className={pillSquish ? 'animate-puffle-squish' : ''}>
            <button
              type="button"
              onClick={() => setShowBagDrawer((v) => !v)}
              aria-label="Mở giỏ dự án đã lưu"
              className={`h-[38px] sm:h-[42px] pl-4 pr-2 rounded-full border backdrop-blur-md text-xs sm:text-[13px] inline-flex items-center transition-colors cursor-pointer ${
                isNight
                  ? 'border-[#f8efe4]/24 bg-[#140f0b]/55 text-[#f8efe4] hover:border-[#f5d09f]/60'
                  : 'border-[#4a3728]/26 bg-[#fffaf0]/80 text-[#2d1e15] hover:border-brand-500/60 shadow-sm'
              }`}
            >
              <span className="hidden sm:inline font-medium">Kệ sách</span>
              <span className="hidden sm:inline mx-2.5 opacity-60">·</span>
              <span className="font-medium">Đã lưu</span>
              <span
                ref={bagBubbleRef}
                className={`ml-2.5 w-[22px] h-[22px] rounded-full text-[10.5px] font-bold inline-flex items-center justify-center tabular-nums ${
                  isNight ? 'bg-[#f8efe4] text-[#1b130d]' : 'bg-brand-500 text-paper'
                } ${bubbleBump ? 'animate-puffle-bump' : ''}`}
              >
                {savedIds.length}
              </span>
            </button>
          </div>

          {showBagDrawer && (
            <div
              className={`absolute right-0 mt-2 w-[280px] sm:w-[310px] rounded-2xl border backdrop-blur-xl p-4 shadow-2xl text-left ${
                isNight
                  ? 'border-[#f8efe4]/20 bg-[#121628]/95 text-[#f8efe4]'
                  : 'border-[#4a3728]/24 bg-[#fffaf2]/96 text-[#2d1e15]'
              }`}
            >
              <div
                className={`flex items-center justify-between pb-2.5 border-b ${
                  isNight ? 'border-[#f8efe4]/15' : 'border-[#4a3728]/15'
                }`}
              >
                <span className="font-atelier text-sm font-medium">
                  Sách đã lưu ({savedShops.length})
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
                  Chạm vào một cuốn sách trên kệ để xé mở trang nội dung và lưu dự án yêu thích gửi nhà tuyển dụng.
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
                            src={getCoverSrc(item)}
                            alt={item.shortTitle}
                            className="w-8 h-11 rounded-sm object-cover border border-[#4a3728]/20 dark:border-[#f8efe4]/15 shrink-0"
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
                              onClick={() => openBook(idxInList)}
                              className="text-[10px] uppercase tracking-wider text-brand-600 dark:text-[#f5d09f] hover:underline cursor-pointer"
                            >
                              Mở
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
      </div>

      {/* Main Hollow Bookshelf Stage (transparent sky above warm oak wood plank) */}
      <div
        className={`relative w-full min-h-[540px] sm:min-h-[600px] rounded-[24px] overflow-hidden flex flex-col justify-between transition-colors ${
          isNight ? 'text-[#f8efe4]' : 'text-[#2b2017]'
        }`}
      >
        {/* Soft Diagonal Reading-Room Sunlight / Moonlight Shaft */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isNight
              ? 'radial-gradient(65% 58% at 50% 42%, rgba(242,195,90,0.08), transparent 72%), linear-gradient(125deg, rgba(162,192,245,0.09) 0%, transparent 45%)'
              : 'radial-gradient(65% 58% at 50% 42%, rgba(255,244,212,0.52), transparent 72%), linear-gradient(125deg, rgba(255,232,175,0.28) 0%, transparent 48%)',
          }}
        />

        {/* Editorial Serif Title & Active Book Caption */}
        <div className="relative z-10 text-center pt-7 sm:pt-10 px-4">
          <div
            className={`font-atelier text-[10px] sm:text-[11px] tracking-[0.26em] uppercase ${
              isNight ? 'text-[#f8efe4]/68' : 'text-[#6c4f38]/85'
            }`}
          >
            {activeShop ? `Đang mở tập ${activeShop.shopOrder} / 0${shops.length}` : 'TIỂU NGỌC · ATELIER LIBRARY'}
          </div>
          <h3 className="font-atelier text-[30px] sm:text-[48px] font-normal leading-tight tracking-[-0.015em] mt-1">
            Kệ sách{' '}
            <span className={`italic ${isNight ? 'text-[#f5d09f]' : 'text-brand-600'}`}>
              thực chiến
            </span>
          </h3>
          {focusedShop && !activeShop && (
            <p
              className={`mt-1.5 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase transition-all ${
                isNight ? 'text-[#f5d09f]/90' : 'text-[#5b3d28]'
              }`}
            >
              N°{focusedShop.shopOrder} · {focusedShop.shortTitle} · {focusedShop.category}
            </p>
          )}
          {!activeShop && (
            <p
              className={`md:hidden mt-1 text-[10.5px] font-medium ${
                isNight ? 'text-[#f8efe4]/60' : 'text-[#6c4f38]/78'
              }`}
            >
              {mobileExpandedIdx !== null
                ? 'Chạm lần nữa vào bìa sách để xé mở nội dung'
                : 'Chạm vào gáy sách để rút bìa ra xem'}
            </p>
          )}
        </div>

        {/* DESKTOP (md+): Standing 3D Watercolor Hardcover Books on Oak Wooden Shelf */}
        {!activeShop && (
          <div className="relative z-20 flex-1 flex flex-col justify-end">
            {/* Desktop Row */}
            <div
              className="hidden md:flex items-end justify-center gap-3 lg:gap-4 px-8 pt-12 pb-0 mx-auto max-w-[1180px]"
              style={{ perspective: '1600px' }}
            >
              {shops.map((shop, idx) => {
                const isHovered = hoveredIdx === idx;
                const h = BOOK_HEIGHTS[idx % BOOK_HEIGHTS.length];
                const wSpine = BOOK_SPINE_W[idx % BOOK_SPINE_W.length];
                const coverW = Math.round(h * 0.67);
                const shiftX =
                  hoveredIdx === null
                    ? 0
                    : idx < hoveredIdx
                    ? -20
                    : idx > hoveredIdx
                    ? 20
                    : 0;
                const spineColor = shop.spineColor ?? '#5c4030';
                const spineText = shop.spineText ?? '#f8efe4';

                return (
                  <button
                    key={shop.id}
                    type="button"
                    onClick={() => openBook(idx)}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
                    aria-label={`Mở sách dự án ${shop.shortTitle}, N°${shop.shopOrder}`}
                    className="group relative shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2c35a] rounded-sm"
                    style={{
                      width: `${isHovered ? coverW : wSpine}px`,
                      height: `${h}px`,
                      transform: `translate3d(${shiftX}px, ${isHovered ? -22 : 0}px, ${isHovered ? 40 : 0}px)`,
                      transition: 'width 460ms cubic-bezier(0.22, 1, 0.36, 1), transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                      zIndex: isHovered ? 30 : 10 + idx,
                    }}
                  >
                    {/* Standing Spine View (visible when resting) */}
                    <div
                      className="absolute inset-0 rounded-t-[4px] overflow-hidden flex flex-col items-center justify-between py-3 px-1 border border-black/20"
                      style={{
                        background: `linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.14) 22%, rgba(255,255,255,0) 55%, rgba(0,0,0,0.26) 100%), ${spineColor}`,
                        opacity: isHovered ? 0 : 1,
                        transition: 'opacity 220ms ease',
                        boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.18), 0 8px 14px rgba(0,0,0,0.28)',
                      }}
                    >
                      {/* Top raised gold foil bands */}
                      <div className="w-full space-y-1">
                        <div className="h-[2px] w-full bg-[#e8cf97]/75" />
                        <div className="text-[9px] font-atelier tracking-[0.14em] text-center opacity-85" style={{ color: spineText }}>
                          {shop.shopOrder}
                        </div>
                      </div>

                      {/* Vertical book title label on cream archival strip */}
                      <div
                        className="my-2 px-1 py-2.5 rounded-[2px] flex items-center justify-center shadow-inner"
                        style={{
                          backgroundColor: 'rgba(253, 248, 238, 0.88)',
                          writingMode: 'vertical-rl',
                          textOrientation: 'mixed',
                          maxHeight: '148px',
                        }}
                      >
                        <span className="font-atelier text-[11px] font-medium tracking-[0.06em] text-[#2b2017] whitespace-nowrap overflow-hidden text-ellipsis">
                          {shop.shortTitle}
                        </span>
                      </div>

                      {/* Bottom ornament bands */}
                      <div className="w-full space-y-1">
                        <div className="w-1.5 h-1.5 mx-auto rotate-45 bg-[#e8cf97]/80" />
                        <div className="h-[2px] w-full bg-[#e8cf97]/75" />
                      </div>
                    </div>

                    {/* Pulled-Forward 2:3 Watercolor Storybook Front Cover (visible on hover) */}
                    <div
                      className="absolute inset-0 rounded-[5px] overflow-hidden border border-[#4a3728]/30 bg-[#fdf8ee]"
                      style={{
                        opacity: isHovered ? 1 : 0,
                        transition: 'opacity 320ms ease 60ms',
                        boxShadow: isNight
                          ? '-6px 14px 32px rgba(0,0,0,0.68), 6px 0 0 #e9dec7, 8px 0 0 #c9bc9f'
                          : '-6px 14px 28px rgba(56,36,20,0.34), 6px 0 0 #f1e8d6, 8px 0 0 #d5c6ac',
                      }}
                    >
                      <img
                        src={getCoverSrc(shop)}
                        alt={shop.title}
                        className="w-full h-full object-cover"
                      />
                      {/* Subtle spine crease highlight on left edge */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-3"
                        style={{
                          background: 'linear-gradient(90deg, rgba(0,0,0,0.22), rgba(255,255,255,0.16) 45%, transparent)',
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* MOBILE (< md): Standing 3D Watercolor Hardcover Spine Bookshelf matching Desktop */}
            <div
              className={`md:hidden flex items-end ${
                mobileExpandedIdx === null ? 'justify-center' : 'justify-start'
              } gap-1 px-3 pt-10 pb-0 overflow-x-auto no-scrollbar`}
              style={{ perspective: '1200px' }}
            >
              {shops.map((shop, idx) => {
                const isExpanded = mobileExpandedIdx === idx;
                const h = MOBILE_BOOK_HEIGHTS[idx % MOBILE_BOOK_HEIGHTS.length];
                const wSpine = MOBILE_SPINE_W[idx % MOBILE_SPINE_W.length];
                const coverW = Math.round(h * 0.67);
                const spineColor = shop.spineColor ?? '#5c4030';
                const spineText = shop.spineText ?? '#f8efe4';

                return (
                  <button
                    key={shop.id}
                    type="button"
                    data-mobile-spine={idx}
                    onClick={(e) => {
                      if (mobileExpandedIdx === idx) {
                        openBook(idx);
                      } else {
                        setMobileExpandedIdx(idx);
                        setHoveredIdx(idx);
                        const btn = e.currentTarget;
                        window.setTimeout(() => {
                          btn.scrollIntoView({
                            behavior: 'smooth',
                            inline: 'center',
                            block: 'nearest',
                          });
                        }, 180);
                      }
                    }}
                    aria-label={
                      isExpanded
                        ? `Xé mở sách dự án ${shop.shortTitle}, N°${shop.shopOrder}`
                        : `Rút bìa sách dự án ${shop.shortTitle}, N°${shop.shopOrder}`
                    }
                    className="group relative shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2c35a] rounded-sm"
                    style={{
                      width: `${isExpanded ? coverW : wSpine}px`,
                      height: `${h}px`,
                      transform: `translate3d(0, ${isExpanded ? -16 : 0}px, ${isExpanded ? 24 : 0}px)`,
                      transition:
                        'width 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                      zIndex: isExpanded ? 30 : 10 + idx,
                    }}
                  >
                    {/* Standing Spine View (visible at rest) */}
                    <div
                      className="absolute inset-0 rounded-t-[3px] overflow-hidden flex flex-col items-center justify-between py-2.5 px-0.5 border border-black/20"
                      style={{
                        background: `linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.14) 22%, rgba(255,255,255,0) 55%, rgba(0,0,0,0.26) 100%), ${spineColor}`,
                        opacity: isExpanded ? 0 : 1,
                        transition: 'opacity 200ms ease',
                        boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.18), 0 6px 10px rgba(0,0,0,0.26)',
                      }}
                    >
                      {/* Top raised gold foil band */}
                      <div className="w-full space-y-0.5">
                        <div className="h-[1.5px] w-full bg-[#e8cf97]/75" />
                        <div
                          className="text-[8px] font-atelier tracking-[0.08em] text-center opacity-90"
                          style={{ color: spineText }}
                        >
                          {shop.shopOrder}
                        </div>
                      </div>

                      {/* Vertical book title label on cream archival strip */}
                      <div
                        className="my-1.5 px-0.5 py-2 rounded-[2px] flex items-center justify-center shadow-inner"
                        style={{
                          backgroundColor: 'rgba(253, 248, 238, 0.9)',
                          writingMode: 'vertical-rl',
                          textOrientation: 'mixed',
                          maxHeight: '116px',
                        }}
                      >
                        <span className="font-atelier text-[9.5px] font-medium tracking-[0.04em] text-[#2b2017] whitespace-nowrap overflow-hidden text-ellipsis">
                          {shop.shortTitle}
                        </span>
                      </div>

                      {/* Bottom ornament band */}
                      <div className="w-full space-y-0.5">
                        <div className="w-1 h-1 mx-auto rotate-45 bg-[#e8cf97]/80" />
                        <div className="h-[1.5px] w-full bg-[#e8cf97]/75" />
                      </div>
                    </div>

                    {/* Pulled-Forward 2:3 Watercolor Storybook Front Cover (visible on first tap) */}
                    <div
                      className="absolute inset-0 rounded-[4px] overflow-hidden border border-[#4a3728]/30 bg-[#fdf8ee]"
                      style={{
                        opacity: isExpanded ? 1 : 0,
                        transition: 'opacity 280ms ease 50ms',
                        boxShadow: isNight
                          ? '-4px 12px 24px rgba(0,0,0,0.68), 4px 0 0 #e9dec7, 6px 0 0 #c9bc9f'
                          : '-4px 12px 20px rgba(56,36,20,0.34), 4px 0 0 #f1e8d6, 6px 0 0 #d5c6ac',
                      }}
                    >
                      <img
                        src={getCoverSrc(shop)}
                        alt={shop.title}
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-2.5"
                        style={{
                          background: 'linear-gradient(90deg, rgba(0,0,0,0.22), rgba(255,255,255,0.16) 45%, transparent)',
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Warm Painted Oak Wooden Shelf Plank (Hollow Foreground Anchor) */}
            <div className="relative w-full mt-0">
              {/* Top sunlit/moonlit wooden edge */}
              <div
                className="w-full h-4 sm:h-6 rounded-t-[4px]"
                style={{
                  background: isNight
                    ? 'linear-gradient(180deg, #5d412c 0%, #442d1e 100%)'
                    : 'linear-gradient(180deg, #c79a66 0%, #a57748 100%)',
                  boxShadow: isNight
                    ? 'inset 0 2px 3px rgba(242,195,90,0.18), 0 -10px 24px rgba(0,0,0,0.32)'
                    : 'inset 0 2px 4px rgba(255,244,214,0.45), 0 -6px 18px rgba(74,55,40,0.16)',
                }}
              />
              {/* Front vertical wood plank face with grain & soft shadow */}
              <div
                className="relative w-full h-14 sm:h-20 overflow-hidden"
                style={{
                  background: isNight
                    ? 'linear-gradient(180deg, #332014 0%, #1c110b 100%)'
                    : 'linear-gradient(180deg, #8b5e36 0%, #5c3c22 100%)',
                  boxShadow: 'inset 0 2px 0 rgba(255,220,165,0.18)',
                }}
              >
                {/* Delicate horizontal wood-grain lines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(2deg, transparent 0px, transparent 11px, rgba(0,0,0,0.35) 12px, transparent 14px)',
                  }}
                />
                <div className="relative z-10 h-full flex items-center justify-center px-4 text-center">
                  <p
                    className={`font-atelier text-[10px] sm:text-[11px] tracking-[0.24em] uppercase ${
                      isNight ? 'text-[#f8efe4]/62' : 'text-[#fff4e0]/85'
                    }`}
                  >
                    Rê chuột xoay bìa màu nước · Nhấn vào sách để xé giấy mở xem dự án
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* OPEN HOLLOW SPREAD (revealed right under the Paper-Tear Motion) */}
        {activeShop && (
          <div className="relative z-20 flex-1 flex flex-col justify-between">
            <div className="px-4 sm:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center max-w-[1080px] mx-auto w-full animate-hollow-spread">
              {/* Left Page: Minimalist 2-Page Cream Spread Preview */}
              <div className="lg:col-span-6">
                <div
                  className="relative rounded-xl overflow-hidden flex flex-row sm:grid sm:grid-cols-2 border border-[#4a3728]/25 bg-[#fdf8ee] text-[#2b2017]"
                  style={{
                    boxShadow: isNight
                      ? '0 22px 48px rgba(0,0,0,0.68)'
                      : '0 18px 40px rgba(62,40,22,0.28)',
                  }}
                >
                  {/* Watercolor Cover Page */}
                  <div className="relative w-[122px] shrink-0 sm:w-auto min-h-[180px] sm:min-h-[340px] bg-[#f4ece0] overflow-hidden">
                    <img
                      src={getCoverSrc(activeShop)}
                      alt={activeShop.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-7"
                      style={{
                        background: 'linear-gradient(270deg, rgba(43,32,23,0.24), transparent)',
                      }}
                    />
                  </div>

                  {/* Facing Editorial Paper Page */}
                  <div className="relative flex-1 min-w-0 p-3.5 sm:p-6 flex flex-col justify-between bg-[#fdf8ee]">
                    <div
                      aria-hidden="true"
                      className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-6"
                      style={{
                        background: 'linear-gradient(90deg, rgba(43,32,23,0.16), transparent)',
                      }}
                    />
                    <div>
                      <span className="text-[8.5px] sm:text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#7a5c44]">
                        From the Press of · Tiểu Ngọc
                      </span>
                      <h4 className="font-atelier text-lg sm:text-xl font-medium leading-snug mt-1.5 sm:mt-2 text-[#2b2017]">
                        {activeShop.shortTitle}
                      </h4>
                      <div className="w-8 h-[1.5px] bg-brand-500 my-2 sm:my-3" />
                      <p className="font-quote italic text-[11px] sm:text-xs leading-relaxed text-[#4f3a2c] line-clamp-4 sm:line-clamp-none">
                        "{activeShop.tagline}"
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#4a3728]/15 flex items-center justify-between text-[10px] font-semibold text-[#7a5c44]">
                      <span>PLATE N°{activeShop.shopOrder}</span>
                      <span>{activeShop.year}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Translucent Frosted Hollow Detail Card */}
              <div
                className="lg:col-span-6 rounded-2xl border backdrop-blur-xl p-5 sm:p-7 space-y-5 shadow-2xl text-[#f8efe4]"
                style={{
                  backgroundColor: isNight ? 'rgba(18, 22, 40, 0.92)' : 'rgba(42, 29, 21, 0.92)',
                  borderColor: isNight ? 'rgba(248, 239, 228, 0.22)' : 'rgba(245, 208, 159, 0.34)',
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#f5d09f] inline-flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      {activeShop.shopBadge}
                    </span>
                    <h3 className="font-atelier text-2xl sm:text-3xl font-normal leading-tight mt-1 text-[#fdf6eb]">
                      {activeShop.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeBook}
                    aria-label="Đóng và về kệ sách"
                    className="p-2 rounded-full border border-[#fdf6eb]/25 hover:border-[#f5d09f] hover:text-[#f5d09f] cursor-pointer shrink-0 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* 3 Metadata Rows */}
                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-3.5 border-y text-xs"
                  style={{ borderColor: 'rgba(253, 246, 235, 0.18)' }}
                >
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.18em] text-[#fdf6eb]/55">
                      Vai trò
                    </div>
                    <div className="mt-1 font-semibold text-[#fdf6eb] line-clamp-2">
                      {activeShop.role}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.18em] text-[#fdf6eb]/55">
                      Phạm vi
                    </div>
                    <div className="mt-1 font-semibold text-[#fdf6eb] line-clamp-2">
                      {activeShop.scope}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.18em] text-[#fdf6eb]/55">
                      Công cụ
                    </div>
                    <div className="mt-1 font-semibold text-[#fdf6eb] line-clamp-2">
                      {activeShop.tools.slice(0, 3).join(' · ')}
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/work/${activeShop.slug}?from=read`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#fdf6eb] hover:bg-[#f5d09f] text-[#1c130d] px-5 py-2.5 text-xs font-extrabold transition-colors"
                  >
                    <span>Mở Case chi tiết</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleToggleSave(activeShop)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#fdf6eb]/30 hover:border-[#f5d09f] hover:text-[#f5d09f] px-4 py-2.5 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        savedIds.includes(activeShop.id)
                          ? 'fill-brand-500 text-brand-500'
                          : ''
                      }`}
                    />
                    <span>
                      {savedIds.includes(activeShop.id) ? 'Đã lưu' : 'Lưu vào kệ'}
                    </span>
                  </button>
                </div>

                {/* Footer Navigation */}
                <div className="flex items-center justify-between pt-2 text-[10px] uppercase tracking-[0.2em]">
                  <button
                    type="button"
                    onClick={closeBook}
                    className="inline-flex items-center gap-1.5 text-[#fdf6eb]/85 hover:text-[#f5d09f] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Về kệ sách (Esc)</span>
                  </button>

                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepBook(-1)}
                      aria-label="Sách trước"
                      className="w-8 h-8 rounded-full border border-[#fdf6eb]/25 inline-flex items-center justify-center hover:border-[#f5d09f] hover:text-[#f5d09f] cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="min-w-[44px] text-center tabular-nums text-[#fdf6eb]/70">
                      {String((selectedIdx ?? 0) + 1).padStart(2, '0')} / 0{shops.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepBook(1)}
                      aria-label="Sách tiếp"
                      className="w-8 h-8 rounded-full border border-[#fdf6eb]/25 inline-flex items-center justify-center hover:border-[#f5d09f] hover:text-[#f5d09f] cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle oak shelf anchor under open spread */}
            <div
              className="w-full h-10 sm:h-12"
              style={{
                background: isNight
                  ? 'linear-gradient(180deg, #4b3322 0%, #24160e 100%)'
                  : 'linear-gradient(180deg, #b68856 0%, #684426 100%)',
              }}
            />
          </div>
        )}

        {/* PAPER-TEAR MOTION OVERLAY (rips two jagged deckled watercolor halves apart on click!) */}
        {tearingShop && (
          <div
            key={`tear-${tearKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-50 overflow-hidden"
          >
            {/* Left Torn Watercolor Paper Half */}
            <div
              className="animate-tear-left absolute inset-0"
              style={{
                backgroundColor: tearingShop.spineColor ?? '#e9dcc6',
                clipPath:
                  'polygon(0% 0%, 51% 0%, 48% 12%, 52% 24%, 47% 37%, 51% 50%, 48% 63%, 52% 76%, 47% 89%, 50% 100%, 0% 100%)',
                boxShadow: 'inset -10px 0 18px rgba(255,248,236,0.9)',
              }}
            >
              <div className="wc-paper-grain absolute inset-0 opacity-60" />
              {/* Torn white cotton fiber edge highlight */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <polyline
                  points="51,0 48,12 52,24 47,37 51,50 48,63 52,76 47,89 50,100"
                  fill="none"
                  stroke="#fdf8ee"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* Right Torn Watercolor Paper Half */}
            <div
              className="animate-tear-right absolute inset-0"
              style={{
                backgroundColor: tearingShop.spineColor ?? '#e9dcc6',
                clipPath:
                  'polygon(51% 0%, 100% 0%, 100% 100%, 50% 100%, 47% 89%, 52% 76%, 48% 63%, 51% 50%, 47% 37%, 52% 24%, 48% 12%)',
                boxShadow: 'inset 10px 0 18px rgba(255,248,236,0.9)',
              }}
            >
              <div className="wc-paper-grain absolute inset-0 opacity-60" />
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <polyline
                  points="51,0 48,12 52,24 47,37 51,50 48,63 52,76 47,89 50,100"
                  fill="none"
                  stroke="#fdf8ee"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* Fluttering Torn Paper Scraps */}
            {TEAR_SCRAPS.map((s, idx) => (
              <span
                key={idx}
                className="animate-tear-scrap absolute rounded-[2px] bg-[#fdf8ee] shadow-sm"
                style={
                  {
                    left: s.x,
                    top: s.y,
                    width: `${s.w}px`,
                    height: `${s.h}px`,
                    animationDelay: s.delay,
                    '--tx': s.tx,
                    '--ty': s.ty,
                    '--rot': s.rot,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
