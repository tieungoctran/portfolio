import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { projectsData, type GalleryPlate } from '../data/projects';
import { profileData } from '../data/profile';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Mail, Maximize2, X } from 'lucide-react';
import { CmykStrip, CropMarks, RegistrationMark } from '../components/print/PrintMarks';
import { usePageMeta } from '../lib/page-meta';
import { Reveal } from '../components/motion/Reveal';
import { BeforeAfterSlider } from '../components/motion/BeforeAfterSlider';
import { ProductAnatomyStage } from '../components/motion/ProductAnatomyStage';

const keepCompounds = (text: string): React.ReactNode =>
  text.split(/(E-commerce|E-Commerce|2D\/3D|Print-on-Demand)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );

const sectionShell = 'max-w-6xl mx-auto px-4 sm:px-6';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectsData[projectIndex];

  usePageMeta(
    project ? `${project.title} | Trần Tiểu Ngọc` : 'Dự án | Trần Tiểu Ngọc',
    project ? project.tagline : 'Case study thiết kế đồ họa E-commerce của Trần Tiểu Ngọc.'
  );

  // Reset lightbox when navigating to another project
  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  const allPlates: Array<{
    url: string;
    caption: string;
    beforeAfter?: GalleryPlate['beforeAfter'];
    anatomyMotion?: GalleryPlate['anatomyMotion'];
  }> = project
    ? [
        { url: project.coverImage, caption: `${project.title} · Cover Plate` },
        ...project.galleryImages.map((g, i) => ({
          url: g.url,
          caption: `FIG ${String(i + 1).padStart(2, '0')} · ${g.caption}`,
          beforeAfter: g.beforeAfter,
          anatomyMotion: g.anatomyMotion,
        })),
      ]
    : [];

  // Keyboard navigation & scroll lock for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (target?.closest('[role="slider"]') || target?.closest('input[type="range"]')) {
        return;
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % allPlates.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + allPlates.length) % allPlates.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, allPlates.length]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const nextProjectIndex = (projectIndex + 1) % projectsData.length;
  const nextProject = projectsData[nextProjectIndex];

  const coverFrameClass =
    project.coverAspect === 'wide'
      ? 'aspect-[16/9]'
      : project.coverAspect === 'landscape'
      ? 'aspect-[4/3] max-w-4xl mx-auto'
      : 'aspect-square max-w-3xl mx-auto';

  const currentPlate = lightboxIndex !== null ? allPlates[lightboxIndex] : null;

  return (
    <div className="pb-14 sm:pb-28 overflow-x-clip">
      {/* Editorial Proof Header */}
      <section className="bg-paper-beige dark:bg-editorial-surfaceDark border-b border-paper-line dark:border-editorial-borderDark">
        <div className={`${sectionShell} py-10 sm:py-16`}>
          <Reveal className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-paper-line dark:border-editorial-borderDark text-[11px] tabular-nums text-paper-muted dark:text-editorial-textDark">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-semibold text-ink dark:text-paper hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Tất cả dự án</span>
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <RegistrationMark className="w-3.5 h-3.5 text-ink dark:text-paper" />
              <span>
                PLATE {project.plateNo} / 0{projectsData.length} · {project.category} · {project.year}
              </span>
            </span>
          </Reveal>

          <Reveal className="pt-8 sm:pt-12 max-w-4xl space-y-4">
            <h1 className="font-heading font-bold text-3xl sm:text-5xl leading-[1.15] sm:leading-[1.15] tracking-[-0.03em] text-ink dark:text-paper">
              {keepCompounds(project.title)}
            </h1>
            <p className="text-base sm:text-xl leading-relaxed text-paper-text dark:text-editorial-textDark max-w-[62ch]">
              {keepCompounds(project.tagline)}
            </p>
          </Reveal>

          {/* Horizontal 4-Column Metadata Strip */}
          <Reveal
            delay={80}
            className="mt-8 sm:mt-10 border border-paper-line dark:border-editorial-borderDark bg-paper dark:bg-editorial-dark grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-paper-line dark:divide-editorial-borderDark text-xs"
          >
            <div className="p-4 space-y-1">
              <span className="block text-[11px] text-paper-muted dark:text-editorial-textDark">Khách hàng</span>
              <span className="block font-semibold text-ink dark:text-paper">{project.client}</span>
            </div>
            <div className="p-4 space-y-1">
              <span className="block text-[11px] text-paper-muted dark:text-editorial-textDark">Vai trò</span>
              <span className="block font-semibold text-ink dark:text-paper">{keepCompounds(project.role)}</span>
            </div>
            <div className="p-4 space-y-1">
              <span className="block text-[11px] text-paper-muted dark:text-editorial-textDark">Phạm vi</span>
              <span className="block font-semibold text-ink dark:text-paper">{project.scope}</span>
            </div>
            <div className="p-4 space-y-1">
              <span className="block text-[11px] text-paper-muted dark:text-editorial-textDark">Công cụ</span>
              <span className="block font-semibold text-ink dark:text-paper">{project.tools.join(' · ')}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Cover Plate (Click to Lightbox) */}
      <section className={`${sectionShell} pt-10 sm:pt-16`}>
        <Reveal>
          <figure className={`relative m-3 sm:m-5 ${project.coverAspect === 'wide' ? '' : 'max-w-4xl mx-auto'}`}>
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label={`Phóng to ảnh bìa ${project.title}`}
              className="group relative block w-full text-left cursor-zoom-in"
            >
              <CropMarks offset={8} length={16} />
              <div className={`${coverFrameClass} overflow-hidden bg-paper-beige dark:bg-editorial-cardDark border border-paper-line dark:border-editorial-borderDark`}>
                <img
                  src={project.coverImage}
                  alt={`${project.title}: ảnh bìa dự án của Trần Tiểu Ngọc`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 pt-3 text-xs tabular-nums text-paper-muted dark:text-editorial-textDark">
                <span className="inline-flex items-center gap-1.5">
                  <RegistrationMark className="w-3 h-3" />
                  <span>COVER PLATE · {project.shortTitle}</span>
                </span>
                <span className="inline-flex items-center gap-3">
                  {project.ndaNote && (
                    <span className="text-brand-600 dark:text-brand-300">{project.ndaNote}</span>
                  )}
                  <span className="inline-flex items-center gap-1 text-ink dark:text-paper font-medium">
                    <Maximize2 className="w-3 h-3" />
                    Bấm để phóng to
                  </span>
                </span>
              </figcaption>
            </button>
          </figure>
        </Reveal>
      </section>

      {/* Narrative & AI vs Human Boundary */}
      <section className={`${sectionShell} pt-14 sm:pt-20`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-6 space-y-5">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl leading-[1.2] sm:leading-[1.2] text-ink dark:text-paper">
              Bối cảnh &amp; Ràng buộc
            </h2>
            <p className="text-[15px] leading-relaxed text-paper-text dark:text-editorial-textDark">
              {project.story}
            </p>
            <ul className="space-y-2.5 pt-2">
              {project.constraints.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-paper-text dark:text-editorial-textDark"
                >
                  <span aria-hidden="true" className="mt-[7px] w-1.5 h-1.5 flex-shrink-0 bg-brand-500 dark:bg-brand-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-6">
            <div className="border border-paper-line dark:border-editorial-borderDark bg-paper-beige dark:bg-editorial-surfaceDark divide-y divide-paper-line dark:divide-editorial-borderDark">
              <div className="px-6 py-4 flex items-center justify-between gap-2">
                <h2 className="font-heading font-bold text-lg sm:text-xl leading-snug text-ink dark:text-paper">
                  AI hỗ trợ · Mình quyết định
                </h2>
                <RegistrationMark className="w-3.5 h-3.5 text-ink dark:text-paper" />
              </div>

              <div className="p-6 space-y-2">
                <p className="text-[11px] tabular-nums uppercase tracking-wider text-paper-muted dark:text-editorial-textDark">
                  AI &amp; Công cụ phụ trợ
                </p>
                <p className="text-sm leading-relaxed text-paper-text dark:text-editorial-textDark">
                  {project.aiVsHuman.aiAssisted}
                </p>
              </div>

              <div className="p-6 space-y-2 bg-paper dark:bg-editorial-dark">
                <p className="inline-flex items-center gap-2 text-[11px] tabular-nums uppercase tracking-wider font-semibold text-brand-600 dark:text-brand-300">
                  <span aria-hidden="true" className="w-1.5 h-1.5 bg-brand-500 dark:bg-brand-300" />
                  <span>Đôi tay &amp; Quyết định của Designer</span>
                </p>
                <p className="text-sm leading-relaxed font-medium text-ink dark:text-paper">
                  {project.aiVsHuman.humanCraft}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual Exhibition Gallery */}
      {project.galleryImages.length > 0 && (
        <section className={`${sectionShell} pt-14 sm:pt-24 space-y-10`}>
          <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-paper-line dark:border-editorial-borderDark pb-5">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl leading-[1.2] sm:leading-[1.2] text-ink dark:text-paper">
              Chi tiết tác phẩm
            </h2>
            <span className="text-xs tabular-nums text-paper-muted dark:text-editorial-textDark">
              {project.galleryImages.length} BẢN IN · BẤM ĐỂ PHÓNG TO
            </span>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            {project.galleryImages.map((img, index) => (
              <Reveal
                key={img.url + index}
                delay={(index % 2) * 80}
                className={img.layout === 'wide' ? 'md:col-span-2' : ''}
              >
                <figure className="relative m-2 sm:m-3">
                  {img.anatomyMotion ? (
                    <>
                      <CropMarks offset={6} length={12} />
                      <ProductAnatomyStage
                        config={img.anatomyMotion}
                        onOpenLightbox={() => setLightboxIndex(index + 1)}
                      />
                      <figcaption className="flex items-start justify-between gap-3 pt-2.5 text-xs text-paper-text dark:text-editorial-textDark">
                        <span className="inline-flex items-start gap-1.5">
                          <RegistrationMark className="w-3 h-3 mt-0.5 shrink-0 text-paper-muted" />
                          <span>
                            FIG {String(index + 1).padStart(2, '0')} · {img.caption}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(index + 1)}
                          aria-label={`Phóng to hình ${index + 1}: ${img.caption}`}
                          className="shrink-0 mt-0.5 text-paper-muted hover:text-brand-600 dark:hover:text-brand-300 transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </figcaption>
                    </>
                  ) : img.beforeAfter ? (
                    <>
                      <CropMarks offset={6} length={12} />
                      <BeforeAfterSlider
                        beforeUrl={img.beforeAfter.beforeUrl}
                        afterUrl={img.beforeAfter.afterUrl}
                        beforeLabel={img.beforeAfter.beforeLabel}
                        afterLabel={img.beforeAfter.afterLabel}
                        alt={img.caption}
                        initialPosition={img.beforeAfter.initialPosition}
                        onOpenLightbox={() => setLightboxIndex(index + 1)}
                      />
                      <figcaption className="flex items-start justify-between gap-3 pt-2.5 text-xs text-paper-text dark:text-editorial-textDark">
                        <span className="inline-flex items-start gap-1.5">
                          <RegistrationMark className="w-3 h-3 mt-0.5 shrink-0 text-paper-muted" />
                          <span>
                            FIG {String(index + 1).padStart(2, '0')} · {img.caption}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(index + 1)}
                          aria-label={`Phóng to hình ${index + 1}: ${img.caption}`}
                          className="shrink-0 mt-0.5 text-paper-muted hover:text-brand-600 dark:hover:text-brand-300 transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </figcaption>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index + 1)}
                      aria-label={`Phóng to hình ${index + 1}: ${img.caption}`}
                      className="group block w-full text-left cursor-zoom-in"
                    >
                      <CropMarks offset={6} length={12} />
                      <div className="overflow-hidden bg-paper-beige dark:bg-editorial-cardDark border border-paper-line dark:border-editorial-borderDark">
                        <img
                          src={img.url}
                          alt={img.caption}
                          loading="lazy"
                          className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                      <figcaption className="flex items-start justify-between gap-3 pt-2.5 text-xs text-paper-text dark:text-editorial-textDark">
                        <span className="inline-flex items-start gap-1.5">
                          <RegistrationMark className="w-3 h-3 mt-0.5 shrink-0 text-paper-muted" />
                          <span>
                            FIG {String(index + 1).padStart(2, '0')} · {img.caption}
                          </span>
                        </span>
                        <Maximize2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-paper-muted group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors" />
                      </figcaption>
                    </button>
                  )}
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Highlights Strip */}
      <section className={`${sectionShell} pt-14 sm:pt-24`}>
        <Reveal className="border border-paper-line dark:border-editorial-borderDark bg-paper-beige dark:bg-editorial-surfaceDark p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-paper-line dark:border-editorial-borderDark">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl leading-[1.2] sm:leading-[1.2] text-ink dark:text-paper">
              Điểm nhấn bàn giao
            </h2>
            <RegistrationMark className="w-4 h-4 text-ink dark:text-paper" />
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.highlights.map((item, idx) => (
              <li
                key={idx}
                className="p-5 bg-paper dark:bg-editorial-dark border border-paper-line dark:border-editorial-borderDark space-y-2"
              >
                <span className="text-[11px] tabular-nums font-semibold text-brand-600 dark:text-brand-300 block">
                  0{idx + 1}
                </span>
                <p className="text-sm leading-relaxed text-ink dark:text-paper font-medium">{item}</p>
              </li>
            ))}
          </ul>

          {project.behanceUrl && (
            <div className="pt-2">
              <a
                href={project.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-ink dark:border-paper text-ink dark:text-paper text-xs font-semibold hover:bg-paper dark:hover:bg-editorial-cardDark transition-colors"
              >
                <span>Xem thêm trên Behance</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </Reveal>
      </section>

      {/* Recruiter CTA */}
      <section className={`${sectionShell} pt-12 sm:pt-16`}>
        <Reveal className="relative bg-ink text-paper dark:bg-editorial-cardDark">
          <CmykStrip className="h-1.5" />
          <div className="px-5 sm:px-10 lg:px-14 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl leading-[1.2] sm:leading-[1.2]">
                {keepCompounds('Team bạn đang tìm E-commerce Graphic Designer?')}
              </h2>
              <p className="text-sm leading-relaxed text-paper/80 max-w-[60ch]">
                Mình đang tìm vị trí toàn thời gian tại TP.HCM. Nhắn mình để nhận CV 1 trang A4 hoặc xem thêm các case study thực chiến trong buổi phỏng vấn.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={profileData.cvRequestUrl}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-paper text-ink font-semibold text-sm hover:bg-brand-300 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Nhận CV qua email</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm border border-paper/40 text-paper font-semibold text-sm hover:border-paper transition-colors"
              >
                <span>Mời phỏng vấn</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Next Project Navigation */}
      <section className={`${sectionShell} pt-10 sm:pt-14`}>
        <Reveal>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group block p-6 sm:p-8 border border-paper-line dark:border-editorial-borderDark bg-paper dark:bg-editorial-dark hover:bg-paper-beige dark:hover:bg-editorial-surfaceDark transition-colors"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] tabular-nums uppercase tracking-wider text-paper-muted dark:text-editorial-textDark inline-flex items-center gap-1.5">
                  <RegistrationMark className="w-3 h-3" />
                  <span>
                    TỜ PROOF TIẾP THEO · PLATE {nextProject.plateNo} · {nextProject.category}
                  </span>
                </span>
                <h3 className="font-heading font-bold text-xl sm:text-2xl leading-snug sm:leading-snug text-ink dark:text-paper group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                  {keepCompounds(nextProject.title)}
                </h3>
              </div>
              <span className="w-11 h-11 shrink-0 rounded-sm bg-ink text-paper dark:bg-paper dark:text-ink flex items-center justify-center group-hover:bg-brand-600 dark:group-hover:bg-brand-300 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </span>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* Lightbox Modal */}
      {currentPlate && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh phóng to"
          className="fixed inset-0 z-50 bg-ink/95 text-paper flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex items-center justify-between gap-4 text-xs tabular-nums"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-paper/70">
              {String(lightboxIndex + 1).padStart(2, '0')} / {String(allPlates.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Đóng trình xem ảnh"
              className="p-2 rounded-sm bg-paper/10 hover:bg-paper/20 text-paper transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex-1 flex items-center justify-center min-h-0 my-3 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {allPlates.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + allPlates.length) % allPlates.length)
                }
                aria-label="Ảnh trước"
                className="hidden sm:flex absolute left-2 p-3 rounded-sm bg-paper/10 hover:bg-paper/20 text-paper transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {currentPlate.anatomyMotion ? (
              <div className="w-full max-w-[min(90vw,1040px)] max-h-[80vh] overflow-y-auto bg-paper dark:bg-editorial-dark p-3 sm:p-4 border border-paper-line dark:border-editorial-borderDark text-ink dark:text-paper">
                <ProductAnatomyStage config={currentPlate.anatomyMotion} enableAutoPlay={false} />
              </div>
            ) : currentPlate.beforeAfter ? (
              <div className="w-full max-w-[min(86vw,calc(74vh*0.8))]">
                <BeforeAfterSlider
                  beforeUrl={currentPlate.beforeAfter.beforeUrl}
                  afterUrl={currentPlate.beforeAfter.afterUrl}
                  beforeLabel={currentPlate.beforeAfter.beforeLabel}
                  afterLabel={currentPlate.beforeAfter.afterLabel}
                  alt={currentPlate.caption}
                  initialPosition={currentPlate.beforeAfter.initialPosition}
                  aspectClassName="aspect-[4/5]"
                  enableAutoDemo={false}
                />
              </div>
            ) : (
              <img
                src={currentPlate.url}
                alt={currentPlate.caption}
                className="max-h-[80vh] max-w-[92vw] sm:max-w-[82vw] object-contain"
              />
            )}

            {allPlates.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % allPlates.length)}
                aria-label="Ảnh tiếp theo"
                className="hidden sm:flex absolute right-2 p-3 rounded-sm bg-paper/10 hover:bg-paper/20 text-paper transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-4xl mx-auto w-full text-center sm:text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs sm:text-sm text-paper/85 leading-relaxed">{currentPlate.caption}</p>
            {allPlates.length > 1 && (
              <div className="flex sm:hidden items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + allPlates.length) % allPlates.length)
                  }
                  aria-label="Ảnh trước"
                  className="p-2.5 rounded-sm bg-paper/10 text-paper"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % allPlates.length)}
                  aria-label="Ảnh tiếp theo"
                  className="p-2.5 rounded-sm bg-paper/10 text-paper"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
