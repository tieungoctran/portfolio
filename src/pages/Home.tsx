import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { profileData } from '../data/profile';
import { projectsData, type Project } from '../data/projects';
import { articlesData } from '../data/articles';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { Copy, Check } from 'lucide';
import { MorphIcon } from 'morphicons/react';
import { CmykStrip, CropMarks, PenLeader, RegistrationMark } from '../components/print/PrintMarks';
import { usePageMeta } from '../lib/page-meta';
import { Reveal } from '../components/motion/Reveal';
import { CountUp } from '../components/motion/CountUp';

// Measured results only (PRODUCT.md): never add self-scored or unverified numbers here.
const heroMetrics = [
  { value: '6,500+', label: 'thiết kế 4+ năm' },
  { value: '~$25K', label: 'lợi nhuận D2C Q4' },
  { value: '−40%', label: 'nhờ PS Scripts' },
  { value: '<0.4%', label: 'tỷ lệ lỗi in' },
];

const craftSeparations = [
  {
    letter: 'C',
    ink: '#3fa7cf',
    title: 'Ad Creatives & E-commerce Visuals',
    proof: 'Meta Ads, Google Ads, Naver, Kakao, hero banner và 15+ mẫu email Klaviyo (28% open rate).',
  },
  {
    letter: 'M',
    ink: '#c8467f',
    title: 'Packaging, POD & Chế bản 300 DPI',
    proof: 'Bao bì quà tặng, ấn phẩm in tràn viền All-Over-Print và tách lớp Halftone DTG chuẩn xưởng (<0.4% lỗi in).',
  },
  {
    letter: 'Y',
    ink: '#e8c547',
    title: 'AI có gu, Wacom hoàn thiện',
    proof: 'Dùng AI mở nhanh moodboard và ánh sáng gấp 3 lần; giữ 100% nét vẽ, typography và quyết định thẩm mỹ bằng tay.',
  },
  {
    letter: 'K',
    ink: '#121212',
    title: 'Tự động hóa Photoshop',
    proof: 'Actions (.atn) & ExtendScript (.jsx) tự viết giúp giảm ~40% thời gian sản xuất và 99% lỗi đặt tên SKU.',
  },
] as const;

// Keeps hyphenated compounds such as "E-commerce" from breaking at the hyphen
const keepCompounds = (text: string): React.ReactNode =>
  text.split(/(E-commerce|E-Commerce|2D\/3D)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );

const sectionShell = 'max-w-6xl mx-auto px-4 sm:px-6';

const SectionHead: React.FC<{ id: string; title: string; intro?: string; link?: { to: string; label: string } }> = ({
  id,
  title,
  intro,
  link,
}) => (
  <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-4 items-end mb-10 sm:mb-14">
    <h2 id={id} className="lg:col-span-7 font-heading font-bold text-3xl sm:text-4xl leading-[1.2] sm:leading-[1.2] text-ink dark:text-paper">
      {keepCompounds(title)}
    </h2>
    <div className="lg:col-span-5 space-y-2.5">
      {intro && <p className="text-[15px] leading-relaxed text-paper-text dark:text-editorial-textDark">{intro}</p>}
      {link && (
        <Link
          to={link.to}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink dark:text-paper underline decoration-brand-500 dark:decoration-brand-300 decoration-2 hover:text-brand-600 dark:hover:text-brand-300"
        >
          {link.label}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  </Reveal>
);

const GalleryFrame: React.FC<{
  project: Project;
  aspectClass: string;
  children?: React.ReactNode;
}> = ({ project, aspectClass, children }) => (
  <Link to={`/projects/${project.slug}`} className="group block">
    <div className="relative m-3 sm:m-4">
      <CropMarks offset={6} length={12} />
      <div className={`${aspectClass} overflow-hidden bg-paper-beige dark:bg-editorial-cardDark`}>
        <img
          src={project.coverImage}
          alt={`${project.title}: thiết kế bởi Trần Tiểu Ngọc`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
    {children}
  </Link>
);

export const Home: React.FC = () => {
  usePageMeta(
    'Trần Tiểu Ngọc | E-commerce Graphic Designer, TP.HCM',
    'Portfolio Trần Tiểu Ngọc, E-commerce Graphic Designer tại TP.HCM. Bao bì, Ad Creatives, Mascot & tự động hóa Photoshop, 6,500+ thiết kế trong 4+ năm.'
  );

  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeProject = projectsData[activeHeroIdx] ?? projectsData[0];
  const [p1, p2, p3, p4, p5, p6] = projectsData;
  const recentArticles = articlesData.slice(0, 3);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <div className="overflow-x-clip">
      {/* Hero Proof Sheet: Artwork leads from the first viewport */}
      <section aria-labelledby="hero-title" className="bg-paper-beige dark:bg-editorial-dark overflow-hidden">
        <div className={`${sectionShell} pt-5 pb-14 sm:pb-20`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-paper-text dark:text-editorial-textDark">
            <p className="flex items-center gap-2">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#3f9a6b]" />
              <span className="font-semibold text-ink dark:text-paper">{profileData.jobPreferences.status}</span>
              <span className="hidden md:inline">· sẵn sàng nhận việc trong 2–4 tuần</span>
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto text-xs font-medium text-ink dark:text-paper hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
            >
              <MorphIcon
                icon={copiedEmail ? Check : Copy}
                size={13}
                reducedMotion="user"
                className={copiedEmail ? 'text-[#3f9a6b]' : undefined}
              />
              <span aria-live="polite">{copiedEmail ? 'Đã sao chép email' : profileData.email}</span>
            </button>
          </div>

          <div className="relative mt-7 sm:mt-10 mx-4 sm:mx-7">
            <CropMarks offset={8} length={14} />
            <div className="relative bg-paper dark:bg-editorial-surfaceDark shadow-[0_24px_48px_-28px_rgba(18,18,18,0.45)] dark:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.9)]">
              <CmykStrip className="h-2 lg:hidden" />
              <CmykStrip orientation="vertical" className="hidden lg:flex absolute right-0 inset-y-0 w-2.5" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 px-5 sm:px-9 lg:pr-14 pt-8 sm:pt-11 pb-8 sm:pb-10 items-stretch">
                {/* Left Column: Identity, Poetic Tagline, Dual CTA & Compact Metrics */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-8 min-w-0">
                  <div>
                    <h1
                      id="hero-title"
                      className="font-heading font-bold text-[clamp(2.25rem,4.4vw,3.35rem)] leading-[1.12] sm:leading-[1.12] tracking-[-0.03em] text-ink dark:text-paper"
                    >
                      Trần Tiểu Ngọc
                    </h1>
                    <p className="mt-2 font-heading font-semibold text-base sm:text-lg text-brand-600 dark:text-brand-300">
                      {keepCompounds(profileData.role)}
                    </p>

                    <blockquote className="mt-7 sm:mt-9">
                      <p className="font-quote italic text-2xl sm:text-[1.7rem] leading-snug text-ink dark:text-paper">
                        Đủ đẹp để muốn cầm về.
                      </p>
                      <p className="font-quote italic mt-1 text-sm text-paper-muted dark:text-editorial-textDark">
                        Made to be held and bought.
                      </p>
                    </blockquote>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <a
                        href="#selected-works"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-ink text-paper dark:bg-paper dark:text-ink font-semibold text-sm hover:bg-brand-600 dark:hover:bg-brand-300 transition-colors"
                      >
                        <span>Xem tác phẩm</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a
                        href={profileData.cvRequestUrl}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-ink dark:border-paper text-ink dark:text-paper font-semibold text-sm hover:bg-paper-beige dark:hover:bg-editorial-cardDark transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Nhận CV</span>
                      </a>
                    </div>
                  </div>

                  {/* Compact 2x2 Proof Metrics */}
                  <dl className="grid grid-cols-2 border-t border-l border-paper-line dark:border-editorial-borderDark">
                    {heroMetrics.map((m, i) => (
                      <div
                        key={m.label}
                        className="p-3.5 sm:p-4 border-r border-b border-paper-line dark:border-editorial-borderDark"
                      >
                        <dd className="font-heading font-extrabold text-2xl sm:text-[1.7rem] tracking-[-0.02em] tabular-nums text-ink dark:text-paper leading-none">
                          <CountUp value={m.value} delay={i * 80} />
                        </dd>
                        <dt className="mt-1.5 text-xs text-paper-muted dark:text-editorial-textDark leading-snug">
                          {m.label}
                        </dt>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Right Column: Interactive Hero Art Plate */}
                <div className="lg:col-span-7 flex flex-col justify-between min-w-0">
                  <div>
                    <Link to={`/projects/${activeProject.slug}`} className="group block">
                      <div className="relative m-2 sm:m-3">
                        <CropMarks offset={6} length={12} />
                        <div
                          className={`aspect-[4/3] overflow-hidden ${
                            activeProject.coverAspect === 'wide'
                              ? 'bg-[#141312]'
                              : 'bg-paper-beige dark:bg-editorial-cardDark'
                          }`}
                        >
                          <img
                            key={activeProject.slug}
                            src={activeProject.coverImage}
                            alt={`${activeProject.title}: tác phẩm của Trần Tiểu Ngọc`}
                            className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                              activeProject.coverAspect === 'wide' ? 'object-contain' : 'object-cover'
                            }`}
                          />
                        </div>
                      </div>
                      <div className="mt-3 px-2 sm:px-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 tabular-nums text-paper-muted dark:text-editorial-textDark">
                          <RegistrationMark className="w-3 h-3 text-ink dark:text-paper" />
                          <span>
                            PLATE {activeProject.plateNo} / 0{projectsData.length} · {activeProject.title}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-ink dark:text-paper group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                          <span>Xem chi tiết</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </Link>

                    {/* 6-Plate Switcher */}
                    <div
                      role="tablist"
                      aria-label="Chọn tác phẩm nổi bật trên tờ in thử"
                      className="mt-4 mx-2 sm:mx-3 grid grid-cols-3 sm:grid-cols-6 border-t border-paper-line dark:border-editorial-borderDark"
                    >
                      {projectsData.map((proj, idx) => {
                        const selected = idx === activeHeroIdx;
                        return (
                          <button
                            key={proj.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveHeroIdx(idx)}
                            className={`text-left px-2 sm:px-3 py-2.5 -mt-px border-t-2 transition-colors ${
                              selected
                                ? 'border-brand-500 dark:border-brand-300 bg-paper-beige/80 dark:bg-editorial-cardDark text-ink dark:text-paper font-semibold'
                                : 'border-transparent text-paper-muted dark:text-editorial-textDark hover:text-ink dark:hover:text-paper'
                            }`}
                          >
                            <span className="block text-[11px] tabular-nums">{proj.plateNo}</span>
                            <span className="hidden sm:block text-xs truncate mt-0.5">{proj.shortTitle}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="hidden sm:flex items-center justify-end gap-2 mt-3 pr-3">
                    <PenLeader className="w-10 h-7 -mt-2 rotate-180 text-brand-500 dark:text-brand-300 flex-shrink-0" />
                    <p className="font-hand text-[1.65rem] leading-none text-brand-600 dark:text-brand-300 -rotate-2">
                      từng khung hình đều qua tay mình
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-paper-line dark:border-editorial-borderDark px-5 sm:px-9 lg:pr-14 py-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
                <span className="inline-flex items-center gap-1.5">
                  <RegistrationMark className="w-3 h-3" />
                  Tờ in thử TN·2026
                </span>
                <span>Vani Ecommerce · 08/2022 – nay</span>
                <span>HCMUTE · Thiết kế Đồ họa 2018 – 2022</span>
                <span>TP. Hồ Chí Minh</span>
                <span>CMYK · 300 DPI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Works: Asymmetric Editorial Art Gallery */}
      <section id="selected-works" aria-labelledby="projects-title" className={`${sectionShell} py-14 sm:py-28`}>
        <SectionHead
          id="projects-title"
          title="Tác phẩm chọn lọc"
          intro="Sáu dự án trọn vẹn về bao bì, quảng cáo hiệu suất và nhân vật."
          link={{ to: '/projects', label: `Tất cả dự án (0${projectsData.length})` }}
        />

        <div className="space-y-16 sm:space-y-24">
          {/* Plate 01: Full-width Lead Spread */}
          {p1 && (
            <Reveal>
              <Link to={`/projects/${p1.slug}`} className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                <div className="lg:col-span-7 relative m-3 sm:m-4">
                  <CropMarks offset={6} length={12} />
                  <div className="aspect-[4/3] overflow-hidden bg-paper-beige dark:bg-editorial-cardDark">
                    <img
                      src={p1.coverImage}
                      alt={`${p1.title}: thiết kế bởi Trần Tiểu Ngọc`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className="lg:col-span-5 space-y-3 px-1">
                  <p className="inline-flex items-center gap-1.5 text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
                    <RegistrationMark className="w-3 h-3" />
                    <span>
                      PLATE {p1.plateNo} · {p1.category} · {p1.year}
                    </span>
                  </p>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl leading-snug sm:leading-snug text-ink dark:text-paper group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                    {keepCompounds(p1.title)}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-paper-text dark:text-editorial-textDark">
                    {p1.tagline}
                  </p>
                  <p className="text-xs text-paper-muted dark:text-editorial-textDark">{p1.scope}</p>
                  <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-ink dark:text-paper">
                    <span>Xem case study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Plates 02 & 04: Staggered Asymmetric Editorial Duo */}
          {(p2 || p4) && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
              {p2 && (
                <Reveal className="md:col-span-7">
                  <GalleryFrame project={p2} aspectClass="aspect-square">
                    <div className="mt-4 px-3 sm:px-4 space-y-2">
                      <p className="inline-flex items-center gap-1.5 text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
                        <RegistrationMark className="w-3 h-3" />
                        <span>
                          PLATE {p2.plateNo} · {p2.category} · {p2.year}
                        </span>
                      </p>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-heading font-bold text-xl sm:text-2xl leading-snug sm:leading-snug text-ink dark:text-paper group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                          {keepCompounds(p2.title)}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-ink dark:text-paper transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="text-sm leading-relaxed text-paper-text dark:text-editorial-textDark max-w-[54ch]">
                        {p2.tagline}
                      </p>
                    </div>
                  </GalleryFrame>
                </Reveal>
              )}

              {p4 && (
                <Reveal delay={90} className="md:col-span-5 md:mt-20">
                  <GalleryFrame project={p4} aspectClass="aspect-[4/3]">
                    <div className="mt-4 px-3 sm:px-4 space-y-2">
                      <p className="inline-flex items-center gap-1.5 text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
                        <RegistrationMark className="w-3 h-3" />
                        <span>
                          PLATE {p4.plateNo} · {p4.category} · {p4.year}
                        </span>
                      </p>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-heading font-bold text-xl sm:text-2xl leading-snug sm:leading-snug text-ink dark:text-paper group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                          {keepCompounds(p4.title)}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-ink dark:text-paper transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="text-sm leading-relaxed text-paper-text dark:text-editorial-textDark">
                        {p4.tagline}
                      </p>
                    </div>
                  </GalleryFrame>
                </Reveal>
              )}
            </div>
          )}

          {/* Plate 03: Full-width Panoramic Dark Plate */}
          {p3 && (
            <Reveal>
              <GalleryFrame project={p3} aspectClass="aspect-[16/9]">
                <div className="mt-4 px-3 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                  <div className="md:col-span-4 space-y-1">
                    <p className="inline-flex items-center gap-1.5 text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
                      <RegistrationMark className="w-3 h-3" />
                      <span>
                        PLATE {p3.plateNo} · {p3.category} · {p3.year}
                      </span>
                    </p>
                    {p3.ndaNote && (
                      <p className="text-[11px] text-brand-600 dark:text-brand-300">Ẩn danh thương hiệu · NDA</p>
                    )}
                  </div>
                  <div className="md:col-span-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                    <div className="space-y-1.5 max-w-[58ch]">
                      <h3 className="font-heading font-bold text-xl sm:text-2xl leading-snug sm:leading-snug text-ink dark:text-paper group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                        {keepCompounds(p3.title)}
                      </h3>
                      <p className="text-sm leading-relaxed text-paper-text dark:text-editorial-textDark">
                        {p3.tagline}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 shrink-0 text-sm font-semibold text-ink dark:text-paper">
                      <span>Xem case study</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </GalleryFrame>
            </Reveal>
          )}

          {/* Plate 05: Full-width Reversed Editorial Packaging Spread */}
          {p5 && (
            <Reveal>
              <Link to={`/projects/${p5.slug}`} className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1 space-y-3 px-1">
                  <p className="inline-flex items-center gap-1.5 text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
                    <RegistrationMark className="w-3 h-3" />
                    <span>
                      PLATE {p5.plateNo} · {p5.category} · {p5.year}
                    </span>
                  </p>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl leading-snug sm:leading-snug text-ink dark:text-paper group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                    {keepCompounds(p5.title)}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-paper-text dark:text-editorial-textDark">
                    {p5.tagline}
                  </p>
                  <p className="text-xs text-paper-muted dark:text-editorial-textDark">{p5.scope}</p>
                  <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-ink dark:text-paper">
                    <span>Xem case study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                <div className="lg:col-span-7 order-1 lg:order-2 relative m-3 sm:m-4">
                  <CropMarks offset={6} length={12} />
                  <div className="aspect-[4/3] overflow-hidden bg-paper-beige dark:bg-editorial-cardDark">
                    <img
                      src={p5.coverImage}
                      alt={`${p5.title}: thiết kế bởi Trần Tiểu Ngọc`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Plate 06: Full-width CÚ MÈO Packaging & D2C Case Study Spread */}
          {p6 && (
            <Reveal>
              <Link to={`/projects/${p6.slug}`} className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                <div className="lg:col-span-7 relative m-3 sm:m-4">
                  <CropMarks offset={6} length={12} />
                  <div className="aspect-[4/3] overflow-hidden bg-paper-beige dark:bg-editorial-cardDark">
                    <img
                      src={p6.coverImage}
                      alt={`${p6.title}: thiết kế bởi Trần Tiểu Ngọc`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className="lg:col-span-5 space-y-3 px-1">
                  <p className="inline-flex items-center gap-1.5 text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
                    <RegistrationMark className="w-3 h-3" />
                    <span>
                      PLATE {p6.plateNo} · {p6.category} · {p6.year}
                    </span>
                  </p>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl leading-snug sm:leading-snug text-ink dark:text-paper group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                    {keepCompounds(p6.title)}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-paper-text dark:text-editorial-textDark">
                    {p6.tagline}
                  </p>
                  <p className="text-xs text-paper-muted dark:text-editorial-textDark">{p6.scope}</p>
                  <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-ink dark:text-paper">
                    <span>Xem case study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      {/* Compact Craft & AI Editorial Strip */}
      <section aria-labelledby="craft-title" className="bg-paper-beige dark:bg-editorial-surfaceDark border-y border-paper-line dark:border-editorial-borderDark">
        <div className={`${sectionShell} py-14 sm:py-24`}>
          <h2 id="craft-title" className="sr-only">
            Cách mình làm nghề và ứng dụng AI
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <blockquote className="font-quote italic text-2xl sm:text-[1.75rem] leading-snug text-ink dark:text-paper">
                  AI lo tốc độ, đôi tay mình giữ cái hồn và độ chuẩn khi ra xưởng.
                </blockquote>
                <p className="mt-4 font-hand text-[2.25rem] leading-none text-brand-600 dark:text-brand-300">
                  Tiểu Ngọc
                </p>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-ink dark:text-paper underline decoration-brand-500 dark:decoration-brand-300 decoration-2 hover:text-brand-600 dark:hover:text-brand-300"
              >
                <span>Xem quy trình &amp; 4+ năm kinh nghiệm</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-7 border-y border-paper-line dark:border-editorial-borderDark divide-y divide-paper-line dark:divide-editorial-borderDark">
              {craftSeparations.map((sep) => (
                <div key={sep.letter} className="py-5 flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className={`flex-shrink-0 w-7 h-7 mt-0.5 grid place-items-center font-heading font-bold text-[13px] ${
                      sep.letter === 'K' ? 'dark:ring-1 dark:ring-paper/40' : ''
                    }`}
                    style={{ backgroundColor: sep.ink, color: sep.letter === 'Y' ? '#121212' : '#fdfbf7' }}
                  >
                    {sep.letter}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-heading font-bold text-base leading-snug text-ink dark:text-paper">
                      {keepCompounds(sep.title)}
                    </h3>
                    <p className="text-sm leading-relaxed text-paper-text dark:text-editorial-textDark">
                      {sep.proof}
                    </p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Compact Journal Index */}
      <section aria-labelledby="journal-title" className={`${sectionShell} py-14 sm:py-24`}>
        <SectionHead
          id="journal-title"
          title="Nhật ký làm nghề"
          link={{ to: '/blog', label: 'Đọc tất cả bài viết' }}
        />
        <ul className="border-t border-paper-line dark:border-editorial-borderDark divide-y divide-paper-line dark:divide-editorial-borderDark">
          {recentArticles.map((article, i) => (
            <Reveal as="li" key={article.id} delay={i * 60}>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-1.5 py-5 sm:py-6 items-baseline"
              >
                <p className="order-2 md:order-none md:col-span-3 text-xs tabular-nums text-paper-muted dark:text-editorial-textDark">
                  <span className="font-semibold text-ink dark:text-paper">{article.platform}</span>
                  <span> · {article.date}</span>
                </p>
                <h3 className="order-1 md:order-none md:col-span-7 font-heading font-semibold text-lg leading-snug text-ink dark:text-paper group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                  {article.title}
                </h3>
                <p className="order-3 md:order-none md:col-span-2 md:text-right text-xs text-paper-muted dark:text-editorial-textDark inline-flex md:justify-end items-center gap-1.5">
                  {article.readTime}
                  <ArrowUpRight className="w-3.5 h-3.5 text-ink dark:text-paper transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="sr-only">(mở trong tab mới)</span>
                </p>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Sign-off: Minimal Dark Approval Block */}
      <section aria-labelledby="signoff-title" className={sectionShell}>
        <Reveal className="relative bg-ink text-paper dark:bg-editorial-cardDark">
          <CmykStrip className="h-1.5" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 px-5 sm:px-10 lg:px-14 py-10 sm:py-16 items-center">
            <div className="lg:col-span-8">
              <h2
                id="signoff-title"
                className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.2] sm:leading-[1.2] lg:leading-[1.2]"
              >
                Có brief là mình làm, từ bao bì đến ảnh quảng cáo
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-paper/80 max-w-[58ch]">
                Mình đang tìm vị trí Full-time E-commerce Graphic Designer tại TP.HCM, sẵn sàng nhận việc trong 2–4 tuần. Nhắn mình để nhận CV đầy đủ hoặc hẹn trao đổi trực tiếp.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={profileData.cvRequestUrl}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-paper text-ink font-semibold text-sm hover:bg-brand-300 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Nhận CV qua email</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-paper/40 font-semibold text-sm hover:border-paper transition-colors"
                >
                  <span>Liên hệ hợp tác</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-4 max-w-[13rem] sm:max-w-[15rem] w-full mx-auto lg:mx-0 lg:ml-auto">
              <div className="relative m-3">
                <CropMarks offset={6} length={12} className="text-paper/50" />
                <img
                  src={profileData.avatarUrl}
                  alt="Chân dung Trần Tiểu Ngọc, E-commerce Graphic Designer"
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
              <figcaption className="mt-4 px-3">
                <span className="block font-hand text-[2.5rem] leading-none text-brand-300 -rotate-2">Tiểu Ngọc</span>
                <span className="block mt-1.5 text-xs text-paper/70">{keepCompounds(profileData.role)}</span>
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
