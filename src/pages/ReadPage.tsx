import React, { useCallback, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Compass,
  GraduationCap,
  Mail,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';
import { CmykStrip, CropMarks, ThemeToggle } from '../components/PrintMarks';
import { ChibiLoadingOverlay } from '../components/ChibiLoadingOverlay';
import { ChibiMilkThreeStage } from '../components/ChibiMilkThreeStage';
import { ChibiSitThreeStage } from '../components/ChibiSitThreeStage';
import { ChibiStandThreePortrait } from '../components/ChibiStandThreePortrait';
import { HollowBookshelf } from '../components/HollowBookshelf';
import { ContactModal } from '../components/ContactModal';
import { CollapsibleSidebar } from '../components/CollapsibleSidebar';
import { ScrollReveal } from '../components/ScrollReveal';
import { TwinklingStarsLayer } from '../components/TwinklingStarsLayer';
import { useTheme } from '../contexts/ThemeContext';
import {
  CRAFT_PILLARS,
  DESK_HOTSPOTS,
  NOTES_DATA,
  PROFILE,
  WATERCOLOR_TOOLS,
  type CraftPillar,
} from '../data/profile';
import { SHOPS_DATA } from '../data/shops';

export const ReadPage: React.FC = () => {
  const { isNight } = useTheme();
  const navigate = useNavigate();
  const [streetLoading, setStreetLoading] = useState(false);
  const openStreet = useCallback(() => {
    setMobileMenuOpen(false);
    setStreetLoading(true);
  }, []);
  const handleStreetReady = useCallback(() => {
    navigate('/street');
  }, [navigate]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pillarIdx, setPillarIdx] = useState(0);
  const [noteIdx, setNoteIdx] = useState(0);
  const [activePillarModal, setActivePillarModal] = useState<CraftPillar | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const currentPillar = CRAFT_PILLARS[pillarIdx];
  const currentNote = NOTES_DATA[noteIdx];

  const openPillarModal = (pillar: CraftPillar) => {
    setActivePillarModal(pillar);
    setTimeout(() => dialogRef.current?.showModal(), 0);
  };

  const closePillarModal = () => {
    dialogRef.current?.close();
    setActivePillarModal(null);
  };

  return (
    <div className="min-h-screen bg-transparent text-ink dark:text-night-text">
      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#4a3728]/20 dark:border-night-border bg-paper/85 dark:bg-night-surface/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link to="/" className="inline-flex items-center gap-2.5 font-heading font-extrabold text-sm sm:text-base">
            <CmykStrip />
            <span>tieungoc.site</span>
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-xs font-bold uppercase tracking-wide">
            <a href="#work" className="py-2 whitespace-nowrap hover:text-brand-600 dark:hover:text-night-lamp">Dự án</a>
            <a href="#about" className="py-2 hover:text-brand-600 dark:hover:text-night-lamp">Về mình</a>
            <a href="#experience" className="py-2 hover:text-brand-600 dark:hover:text-night-lamp">Kinh nghiệm</a>
            <a href="#notes" className="py-2 hover:text-brand-600 dark:hover:text-night-lamp">Góc viết</a>
            <a href="#contact" className="py-2 hover:text-brand-600 dark:hover:text-night-lamp">Liên hệ</a>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle compact />
            <a
              href={PROFILE.cvRequestUrl}
              className="proof-btn px-3.5 py-1.5 bg-paper-beige dark:bg-night-card text-xs font-bold inline-flex items-center gap-1"
            >
              <span>Nhận CV</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={openStreet}
              className="proof-btn px-3.5 py-1.5 bg-brand-500 text-paper text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Dạo Phố</span>
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle compact />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileMenuOpen}
              className="proof-btn p-2 bg-paper dark:bg-night-card cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Collapsible Sidebar (#417) */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed right-5 top-[72px] z-50">
            <CollapsibleSidebar
              isNight={isNight}
              projectCount={SHOPS_DATA.length}
              cvRequestUrl={PROFILE.cvRequestUrl}
              onClose={() => setMobileMenuOpen(false)}
              onOpenStreet={openStreet}
            />
          </div>
        )}
      </header>

      {/* Sky-to-Paper Hero: preserves full Moon & Pisces constellation across all desktop sizes */}
      <section className="relative overflow-hidden border-b border-[#4a3728]/20 dark:border-night-border">
        <div
          className="absolute inset-0 z-0 flex justify-center overflow-hidden"
          style={{
            background: isNight
              ? 'linear-gradient(180deg, #101b36 0%, #1d2a49 54%, #263149 100%)'
              : 'linear-gradient(180deg, #f3ebda 0%, #f9f3e6 60%, #e9dec7 100%)',
          }}
        >
          <div
            className="relative h-full aspect-[16/9] max-w-none shrink-0"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, black 22%, black 78%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 22%, black 78%, transparent 100%)',
            }}
          >
            <img
              src={isNight ? '/art/sky-night.webp' : '/art/sky-day.webp'}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center opacity-95"
            />
          </div>
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${
              isNight
                ? 'bg-gradient-to-b from-night-sky/20 via-night-sky/18 to-transparent'
                : 'bg-gradient-to-b from-paper/20 via-paper/28 to-transparent'
            }`}
          />
          <TwinklingStarsLayer isNight={isNight} density="sky" />
        </div>
        <CropMarks />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-paper/95 dark:bg-night-card/95 border border-[#4a3728]/30 dark:border-night-lamp/45 shadow-sm text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span>{PROFILE.role} · Open to Work TP.HCM</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-[1.15]">
              Xin chào, mình là{' '}
              <span className="text-brand-600 dark:text-night-lamp">{PROFILE.name}</span>.
            </h1>

            <p className="text-base sm:text-lg font-medium text-ink dark:text-night-text max-w-2xl leading-relaxed">
              {PROFILE.summary} <span className="font-quote italic font-semibold">"{PROFILE.taglineVi}"</span>
            </p>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-paper-muted dark:text-night-muted">
              {PROFILE.subRole}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#work" className="proof-btn px-5 py-2.5 bg-brand-500 text-paper text-sm font-bold">
                Xem Case Studies
              </a>
              <button
                type="button"
                onClick={openStreet}
                className="proof-btn px-5 py-2.5 bg-paper dark:bg-night-card text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-brand-500" />
                <span>Dạo Phố Xưởng In</span>
              </button>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="proof-btn px-5 py-2.5 bg-paper-beige dark:bg-night-card text-sm font-bold cursor-pointer"
              >
                Nhận JD ↗
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ChibiMilkThreeStage isNight={isNight} />
          </div>
        </div>
      </section>

      {/* #work: Hollow Watercolor Bookshelf + Paper-Tear Motion */}
      <ScrollReveal>
        <HollowBookshelf shops={SHOPS_DATA} />
      </ScrollReveal>

      {/* #about: Bio + 6 Watercolor Tools */}
      <section id="about" className="border-y border-[#4a3728]/20 dark:border-night-border bg-paper-beige/30 dark:bg-night-card/25 backdrop-blur-[1px]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-12">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="proof-card bg-paper dark:bg-night-card p-6 max-w-sm w-full text-center relative">
                <ChibiStandThreePortrait isNight={isNight} />
                <span className="font-hand text-3xl text-brand-600 dark:text-night-lamp block mt-1">
                  Song Ngư · Sinh năm 2000
                </span>
                <p className="text-xs text-paper-muted dark:text-night-muted mt-1">{PROFILE.location}</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                Một chút về mình
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
                Làm thiết kế cho E-commerce: vừa phải chạm gu, vừa phải ra đơn.
              </h2>
              <p className="text-sm leading-relaxed text-paper-text dark:text-night-muted">
                Tốt nghiệp chuyên ngành Thiết kế Đồ họa và Truyền thông tại {PROFILE.education.school} ({PROFILE.education.period}), mình gắn bó hơn 4 năm tại Vani Ecommerce. Mình biến tính tỉ mỉ của cung Song Ngư thành sự chuẩn mực trong từng file in 300 DPI, kết hợp AI có gu để lên ý tưởng nhanh gấp 3 lần và tự viết Photoshop Script (.jsx) giải phóng 40% thời gian thao tác lặp lại.
              </p>

              <div>
                <h3 className="font-heading text-xs font-bold uppercase tracking-wider mb-2">
                  Chuyên môn thực chiến (theo thứ tự thế mạnh):
                </h3>
                <p className="text-xs sm:text-sm font-semibold leading-relaxed text-ink dark:text-night-text">
                  {PROFILE.skills.join(' · ')}
                </p>
              </div>
            </div>
          </div>
          </ScrollReveal>

          <div>
            <ScrollReveal>
              <h3 className="font-heading text-xl font-extrabold mb-5">
                6 Đồ Nghề Màu Nước Tại Xưởng
              </h3>
            </ScrollReveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {WATERCOLOR_TOOLS.map((tool, idx) => (
                <ScrollReveal key={tool.id} delayMs={idx * 55}>
                  <div className="proof-card group bg-paper dark:bg-night-card p-3.5 text-center h-full">
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      className="w-[72px] h-[72px] mx-auto object-contain mb-3 drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
                    />
                    <div className="font-heading text-xs font-extrabold">{tool.name}</div>
                    <div className="text-[11px] text-paper-muted dark:text-night-muted mt-1 leading-snug">{tool.role}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* #experience: Vani Ecommerce Timeline */}
      <section id="experience" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <ScrollReveal>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
              Hành trình thực chiến
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mt-1">
              Kinh Nghiệm & Học Vấn
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ScrollReveal className="lg:col-span-8">
            <div className="proof-card bg-paper dark:bg-night-card p-6 space-y-4 h-full">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-heading font-extrabold text-lg">
                <Briefcase className="w-5 h-5 text-brand-500" />
                <span>{PROFILE.experience.role} · {PROFILE.experience.company}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-paper-beige dark:bg-night-surface border border-[#4a3728]/25 text-xs font-bold">
                {PROFILE.experience.period}
              </span>
            </div>
            <p className="text-sm text-paper-text dark:text-night-muted leading-relaxed">
              {PROFILE.experience.summary}
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {PROFILE.experience.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="text-brand-500 font-extrabold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-4">
            <div className="proof-card bg-paper-beige dark:bg-night-card p-6 flex flex-col justify-between gap-4 h-full">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-heading font-extrabold text-base">
                <GraduationCap className="w-5 h-5 text-brand-500" />
                <span>Học vấn chính quy</span>
              </div>
              <h3 className="font-heading font-bold text-sm">{PROFILE.education.degree}</h3>
              <p className="text-xs font-semibold text-brand-600 dark:text-night-lamp">
                {PROFILE.education.school} ({PROFILE.education.period})
              </p>
              <p className="text-xs text-paper-text dark:text-night-muted leading-relaxed">
                Đào tạo nền tảng bài bản về Mỹ thuật ứng dụng, Lý thuyết màu sắc, Typography, Nhận diện thương hiệu và Kỹ thuật chế bản in ấn.
              </p>
            </div>
            <div className="pt-3 border-t border-paper-line dark:border-night-border">
              <span className="font-hand text-2xl text-brand-600 dark:text-night-lamp">
                Luôn sẵn sàng cho thử thách mới
              </span>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* #pillars: Perched Chibi Sitting Squarely ON Top Card Border */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <ScrollReveal>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
              Quy trình Con người dẫn dắt, AI tăng tốc
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mt-1">
              4 Nguyên Tắc Làm Nghề Của Ngọc
            </h2>
          </div>

          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPillarIdx((i) => (i - 1 + CRAFT_PILLARS.length) % CRAFT_PILLARS.length)}
              aria-label="Nguyên tắc trước"
              className="proof-btn p-2 bg-paper dark:bg-night-card cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-extrabold tabular-nums px-2">
              {pillarIdx + 1} / {CRAFT_PILLARS.length}
            </span>
            <button
              type="button"
              onClick={() => setPillarIdx((i) => (i + 1) % CRAFT_PILLARS.length)}
              aria-label="Nguyên tắc tiếp"
              className="proof-btn p-2 bg-paper dark:bg-night-card cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Perched Sitting Chibi: palms & hips rest pixel-flush ON top border, swinging legs dangle cleanly below */}
        <div className="relative pt-[122px] sm:pt-[143px]">
          <ChibiSitThreeStage
            isNight={isNight}
            className="absolute top-0 right-3 sm:right-10 z-20"
          />
          <div className="proof-card bg-paper dark:bg-night-card p-6 sm:p-8 relative z-10">
            <div className="max-w-2xl sm:pr-28">
              <div className="inline-block px-3 py-0.5 rounded-full bg-brand-500 text-paper text-[11px] font-bold uppercase tracking-wider mb-3">
                {currentPillar.code}
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold">
                {currentPillar.title}
              </h3>
              <p className="font-quote italic text-sm sm:text-base text-paper-text dark:text-night-muted mt-3 leading-relaxed">
                "{currentPillar.shortQuote}"
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-paper-line dark:border-night-border flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-extrabold text-brand-600 dark:text-night-lamp">
                Minh chứng: {currentPillar.proofBadge}
              </span>
              <button
                type="button"
                onClick={() => openPillarModal(currentPillar)}
                className="proof-btn px-4 py-2 min-h-[38px] bg-paper-beige dark:bg-night-surface text-xs font-bold cursor-pointer"
              >
                Đọc chi tiết →
              </button>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* #notes: 1/6 Notes Carousel */}
      <section id="notes" className="border-t border-[#4a3728]/20 dark:border-night-border bg-paper-beige/60 dark:bg-night-card/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-6">
          <ScrollReveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                Substack & LinkedIn
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mt-1">
                Góc Viết & Nhật Ký Làm Nghề
              </h2>
            </div>

            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => setNoteIdx((i) => (i - 1 + NOTES_DATA.length) % NOTES_DATA.length)}
                aria-label="Bài viết trước"
                className="proof-btn p-2 bg-paper dark:bg-night-card cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-extrabold tabular-nums px-2">
                {noteIdx + 1} / {NOTES_DATA.length}
              </span>
              <button
                type="button"
                onClick={() => setNoteIdx((i) => (i + 1) % NOTES_DATA.length)}
                aria-label="Bài viết tiếp"
                className="proof-btn p-2 bg-paper dark:bg-night-card cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="proof-card bg-paper dark:bg-night-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-bold text-brand-600 dark:text-night-lamp">
                {currentNote.platform} · {currentNote.readTime}
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-extrabold">
                {currentNote.title}
              </h3>
              <p className="text-xs sm:text-sm text-paper-text dark:text-night-muted leading-relaxed">
                {currentNote.excerpt}
              </p>
            </div>
            <a
              href={currentNote.url}
              target="_blank"
              rel="noreferrer"
              className="proof-btn shrink-0 px-4 py-2.5 bg-brand-500 text-paper text-xs font-bold inline-flex items-center gap-1.5"
            >
              <span>Đọc trên {currentNote.platform}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* #contact: Interactive Wacom Desk with Light Airy Pills */}
      <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-6">
        <ScrollReveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
              Kết nối công việc & Freelance
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold mt-1">
              Mời Bạn Ghé Bàn Vẽ Của Ngọc.
            </h2>
            <p className="text-xs sm:text-sm text-paper-text dark:text-night-muted mt-1">
              Chạm vào các thẻ nhẹ trên bàn vẽ Wacom bên dưới để gửi Email, xem Behance, LinkedIn, Substack hoặc Pinterest.
            </p>
          </div>
          <div className="text-xs font-bold">
            Email: <a href={`mailto:${PROFILE.email}`} className="underline text-brand-600 dark:text-night-lamp">{PROFILE.email}</a> · SĐT: {PROFILE.phoneMasked}
          </div>
        </div>

        <div className="proof-card relative overflow-hidden bg-paper-beige dark:bg-[#0e1220]">
          <img
            src={isNight ? '/art/contact-desk-night.webp' : '/art/contact-desk.webp'}
            alt="Bàn vẽ Wacom cùng khung ảnh bé Milk và phong thư sáp san hô"
            className="w-full h-auto aspect-video object-cover block transition-opacity duration-500"
          />
          {isNight && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[31%] top-[25%] -translate-x-1/2 -translate-y-1/2 w-[26%] aspect-square rounded-full animate-lantern"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,244,196,0.52) 0%, rgba(255,208,107,0.22) 38%, rgba(255,190,82,0) 72%)',
                mixBlendMode: 'screen',
              }}
            />
          )}
          {DESK_HOTSPOTS.map((spot) => (
            <a
              key={spot.id}
              href={spot.url}
              target={spot.id === 'email' ? undefined : '_blank'}
              rel={spot.id === 'email' ? undefined : 'noreferrer'}
              style={{ left: `${spot.leftPct}%`, top: `${spot.topPct}%` }}
              className="desk-pill hidden sm:inline-flex items-center gap-1.5 absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1 text-[11px] font-bold hover:-translate-y-[60%] whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 inline-block" aria-hidden="true" />
              <span>{spot.platform}</span>
              <ArrowUpRight className="w-3 h-3 opacity-75" />
            </a>
          ))}
        </div>

        {/* Mobile Channel Pills */}
        <div className="grid grid-cols-2 sm:hidden gap-2.5">
          {DESK_HOTSPOTS.map((spot) => (
            <a
              key={spot.id}
              href={spot.url}
              target={spot.id === 'email' ? undefined : '_blank'}
              rel={spot.id === 'email' ? undefined : 'noreferrer'}
              className="proof-btn p-2.5 bg-paper dark:bg-night-card text-xs font-bold flex items-center justify-between"
            >
              <span>{spot.platform}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
        </ScrollReveal>
      </section>

      {/* Sky Footer Inviting to Interactive Street */}
      <footer className="relative overflow-hidden border-t border-[#4a3728]/20 dark:border-night-border">
        <div
          className="absolute inset-0 z-0 flex justify-center overflow-hidden"
          style={{
            background: isNight
              ? 'linear-gradient(180deg, #101a32 0%, #1c2742 100%)'
              : 'linear-gradient(180deg, #f4ece0 0%, #e7dac3 100%)',
          }}
        >
          <div
            className="relative h-full aspect-[16/9] max-w-none shrink-0"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, black 22%, black 78%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 22%, black 78%, transparent 100%)',
            }}
          >
            <img
              src={isNight ? '/art/sky-night.webp' : '/art/sky-day.webp'}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center opacity-85"
            />
          </div>
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${isNight ? 'bg-night-surface/50' : 'bg-paper/45'}`}
          />
          <TwinklingStarsLayer isNight={isNight} density="sky" />
        </div>
        <ScrollReveal>
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold">
              Muốn đi dạo trực tiếp qua từng cửa tiệm dự án?
            </h2>
            <p className="text-xs sm:text-sm text-paper-text dark:text-night-muted">
              Trải nghiệm phiên bản Phố Xưởng In Sài Gòn cuộn ngang cùng Chibi Tiểu Ngọc & bé Milk.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="proof-btn px-4 py-2.5 bg-paper dark:bg-night-card text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Nhắn Ngọc ngay</span>
            </button>
            <button
              type="button"
              onClick={openStreet}
              className="proof-btn px-5 py-2.5 bg-brand-500 text-paper text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Dạo Phố Xưởng In →</span>
            </button>
          </div>
        </div>
        </ScrollReveal>
      </footer>

      {/* Accessible Native Dialog for Craft Pillar Details */}
      <dialog
        ref={dialogRef}
        onCancel={closePillarModal}
        className="backdrop:bg-ink/70 bg-paper dark:bg-night-card text-ink dark:text-night-text proof-card p-6 max-w-lg w-[92vw]"
      >
        {activePillarModal && (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <span className="px-2.5 py-0.5 rounded-full bg-brand-500 text-paper text-[11px] font-bold uppercase">
                {activePillarModal.code}
              </span>
              <button
                type="button"
                onClick={closePillarModal}
                aria-label="Đóng"
                className="p-1.5 rounded-lg border border-[#4a3728]/30 dark:border-night-border cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-heading text-xl font-extrabold">{activePillarModal.title}</h3>
            <p className="text-sm leading-relaxed text-paper-text dark:text-night-muted">
              {activePillarModal.fullStory}
            </p>
            <div className="pt-3 border-t border-paper-line dark:border-night-border text-xs font-extrabold text-brand-600 dark:text-night-lamp">
              Kết quả thực tế: {activePillarModal.proofBadge}
            </div>
          </div>
        )}
      </dialog>

      {/* Contact Popup Modal with Waving Chibi Motion */}
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      <ChibiLoadingOverlay
        open={streetLoading}
        label="Đang mở cổng Phố Xưởng In…"
        onComplete={handleStreetReady}
      />
    </div>
  );
};
