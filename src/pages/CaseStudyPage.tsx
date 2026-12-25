import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass, Cpu, Hand, Maximize2, ShieldAlert } from 'lucide-react';
import { AutomationSuiteStage } from '../components/AutomationSuiteStage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { LightboxModal, type LightboxImage } from '../components/LightboxModal';
import { LixiCollectionStage } from '../components/LixiCollectionStage';
import { PodShowcaseStage } from '../components/PodShowcaseStage';
import { PodWorkflowBanner } from '../components/PodWorkflowBanner';
import { CmykStrip, ThemeToggle } from '../components/PrintMarks';
import { ProductAnatomyStage } from '../components/ProductAnatomyStage';
import { QuonFlavorStage } from '../components/QuonFlavorStage';
import { ScrollReveal } from '../components/ScrollReveal';
import { SHOPS_DATA } from '../data/shops';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const fromStreet = searchParams.get('from') === 'street';

  const currentIdx = SHOPS_DATA.findIndex((s) => s.slug === slug);
  const project = currentIdx >= 0 ? SHOPS_DATA[currentIdx] : SHOPS_DATA[0];
  const prevProject = SHOPS_DATA[(Math.max(0, currentIdx) - 1 + SHOPS_DATA.length) % SHOPS_DATA.length];
  const nextProject = SHOPS_DATA[(Math.max(0, currentIdx) + 1) % SHOPS_DATA.length];

  const hasInteractiveStage = Boolean(
    project.beforeAfter ||
      project.anatomyMotion ||
      project.quonFlavors ||
      project.lixiShowcase ||
      project.automationSuite ||
      project.podShowcase
  );

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [extraZoom, setExtraZoom] = useState<LightboxImage | null>(null);

  const galleryImages: LightboxImage[] = useMemo(
    () => [
      { url: project.coverImage, caption: `${project.title} · Cover` },
      ...project.gallery.map((g) => ({ url: g.url, caption: g.caption })),
    ],
    [project]
  );

  const activeLightboxImages = extraZoom ? [extraZoom] : galleryImages;
  const activeLightboxIdx = extraZoom ? 0 : lightboxIdx;

  const backTo = fromStreet ? `/street?shop=${project.slug}` : '/read#work';
  const backLabel = fromStreet ? 'Quay lại Phố Xưởng In' : 'Quay lại Danh sách dự án';

  return (
    <div className="min-h-screen bg-transparent text-ink dark:text-night-text">
      {/* Sticky Header + Sticky Section TOC */}
      <header className="sticky top-0 z-40 border-b border-[#4a3728]/20 dark:border-night-border bg-paper/95 dark:bg-night-surface/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <Link
            to={backTo}
            className="inline-flex items-center gap-1.5 py-2 text-xs sm:text-sm font-extrabold hover:text-brand-600 dark:hover:text-night-lamp"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{backLabel}</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to={`/street?shop=${project.slug}`}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#4a3728]/25 dark:border-night-border text-xs font-bold hover:border-[#4a3728]/60"
            >
              <Compass className="w-3.5 h-3.5 text-brand-500" />
              <span>Xem trên Phố</span>
            </Link>
            <ThemeToggle compact />
          </div>
        </div>

        {/* Sticky Horizontal Jump Nav */}
        <nav
          aria-label="Mục lục case study"
          className="border-t border-paper-line dark:border-night-border bg-paper-beige/80 dark:bg-night-card/80"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 min-h-[42px] flex items-center gap-5 overflow-x-auto text-xs font-bold whitespace-nowrap">
            <a href="#overview" className="py-2.5 hover:text-brand-600 dark:hover:text-night-lamp">Tổng quan</a>
            {hasInteractiveStage && (
              <a href="#interactive" className="py-2.5 text-brand-600 dark:text-night-lamp underline underline-offset-4">
                Trải nghiệm tương tác
              </a>
            )}
            <a href="#constraints" className="py-2.5 hover:text-brand-600 dark:hover:text-night-lamp">Bài toán & Ràng buộc</a>
            <a href="#ai-human" className="py-2.5 hover:text-brand-600 dark:hover:text-night-lamp">
              {project.aiVsHuman.aiAssisted ? 'AI vs Đôi tay' : 'Đôi tay Designer'}
            </a>
            {project.gallery.length > 0 && (
              <a href="#gallery" className="py-2.5 hover:text-brand-600 dark:hover:text-night-lamp">Thư viện ({project.gallery.length})</a>
            )}
            <a href="#highlights" className="py-2.5 hover:text-brand-600 dark:hover:text-night-lamp">Kết quả</a>
          </div>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-14">
        {/* Hero & Metadata */}
        <section id="overview" className="space-y-6 animate-fade-up">
          <div className="flex flex-wrap items-center gap-3">
            <CmykStrip />
            <span className="px-3 py-0.5 rounded-full bg-brand-500 text-paper border border-[#4a3728]/25 text-xs font-extrabold uppercase">
              TIỆM {project.shopOrder} · {project.category}
            </span>
            <span className="text-xs font-bold text-paper-muted dark:text-night-muted">
              {project.shopBadge}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold leading-[1.15]">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-paper-text dark:text-night-muted max-w-3xl leading-relaxed">
            {project.tagline}
          </p>

          {/* 3-Column Metadata Table */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#4a3728]/20 dark:border-night-border py-4 text-xs sm:text-sm">
            <div>
              <div className="text-[11px] uppercase tracking-wider font-bold text-paper-muted dark:text-night-muted">Phạm vi</div>
              <div className="font-bold mt-0.5">{project.scope}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider font-bold text-paper-muted dark:text-night-muted">Vai trò</div>
              <div className="font-bold mt-0.5">{project.role}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider font-bold text-paper-muted dark:text-night-muted">Công cụ & Chuẩn in</div>
              <div className="font-bold mt-0.5">{project.tools.join(' · ')}</div>
            </div>
          </div>

          {project.ndaNote && (
            <div className="proof-card bg-paper-beige dark:bg-night-card p-3.5 flex items-center gap-2.5 text-xs font-semibold">
              <ShieldAlert className="w-4 h-4 text-brand-500 shrink-0" />
              <span>{project.ndaNote}</span>
            </div>
          )}

          {/* Hero Cover + Story */}
          {project.podShowcase ? (
            <div className="space-y-6">
              <PodWorkflowBanner onZoomImage={(url, caption) => setExtraZoom({ url, caption })} />
              <div className="proof-card bg-paper-beige dark:bg-night-card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img src={project.shopArt} alt={project.shopName} className="w-16 h-16 object-contain shrink-0" />
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] uppercase font-bold text-brand-600 dark:text-night-lamp">
                      Câu chuyện dự án
                    </span>
                    <span className="font-heading font-extrabold text-sm sm:text-base">· {project.shopName}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-paper-text dark:text-night-muted">
                    {project.story}
                  </p>
                </div>
              </div>
            </div>
          ) : project.automationSuite ? (
            <div className="proof-card bg-paper-beige dark:bg-night-card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <img src={project.shopArt} alt={project.shopName} className="w-16 h-16 object-contain shrink-0" />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] uppercase font-bold text-brand-600 dark:text-night-lamp">
                    Câu chuyện dự án
                  </span>
                  <span className="font-heading font-extrabold text-sm sm:text-base">· {project.shopName}</span>
                </div>
                <p className="text-sm leading-relaxed text-paper-text dark:text-night-muted">
                  {project.story}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="max-w-[780px] mx-auto w-full">
                <button
                  type="button"
                  onClick={() => {
                    setExtraZoom(null);
                    setLightboxIdx(0);
                  }}
                  className="proof-card group relative w-full overflow-hidden bg-paper-beige dark:bg-night-surface block cursor-pointer"
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute bottom-3 right-3 p-2 rounded-sm bg-ink/85 text-paper">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>
              </div>
              <div className="proof-card bg-paper-beige dark:bg-night-card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img src={project.shopArt} alt={project.shopName} className="w-16 h-16 object-contain shrink-0" />
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] uppercase font-bold text-brand-600 dark:text-night-lamp">
                      Câu chuyện dự án
                    </span>
                    <span className="font-heading font-extrabold text-sm sm:text-base">· {project.shopName}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-paper-text dark:text-night-muted">
                    {project.story}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Interactive VIP Module Section */}
        {hasInteractiveStage && (
          <ScrollReveal>
          <section id="interactive" className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                Interactive Stage
              </span>
              <h2 className="font-heading text-2xl font-extrabold mt-0.5">
                Trải Nghiệm Tương Tác Trực Tiếp
              </h2>
            </div>

            {project.beforeAfter && (
              <div className="space-y-2">
                <BeforeAfterSlider
                  beforeUrl={project.beforeAfter.beforeUrl}
                  afterUrl={project.beforeAfter.afterUrl}
                  beforeLabel={project.beforeAfter.beforeLabel}
                  afterLabel={project.beforeAfter.afterLabel}
                  alt={project.title}
                  onOpenLightbox={() => {
                    setExtraZoom({
                      url: project.beforeAfter!.afterUrl,
                      caption: project.beforeAfter!.caption,
                    });
                  }}
                />
                <p className="text-xs text-paper-muted dark:text-night-muted">{project.beforeAfter.caption}</p>
              </div>
            )}

            {project.anatomyMotion && (
              <ProductAnatomyStage
                config={project.anatomyMotion}
                onOpenLightbox={() => {
                  setExtraZoom({
                    url: project.anatomyMotion!.exploded.imageUrl,
                    caption: 'Exploded View 5 lớp chai thủy tinh CÚ MÈO 500 ml',
                  });
                }}
              />
            )}

            {project.quonFlavors && (
              <QuonFlavorStage
                flavors={project.quonFlavors}
                onZoomImage={(url, caption) => setExtraZoom({ url, caption })}
              />
            )}

            {project.lixiShowcase && (
              <LixiCollectionStage
                config={project.lixiShowcase}
                onZoomImage={(url, caption) => setExtraZoom({ url, caption })}
              />
            )}

            {project.automationSuite && (
              <AutomationSuiteStage
                config={project.automationSuite}
                onZoomImage={(url, caption) => setExtraZoom({ url, caption })}
              />
            )}

            {project.podShowcase && (
              <PodShowcaseStage
                config={project.podShowcase}
                onZoomImage={(url, caption) => setExtraZoom({ url, caption })}
              />
            )}
          </section>
          </ScrollReveal>
        )}

        {/* Constraints */}
        <ScrollReveal>
        <section id="constraints" className="space-y-4">
          <h2 className="font-heading text-2xl font-extrabold">Bài Toán & Ràng Buộc Kỹ Thuật</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.constraints.map((c, i) => (
              <div key={c} className="proof-card bg-paper-beige dark:bg-night-card p-4 space-y-2">
                <span className="inline-block px-2 py-0.5 bg-ink text-paper dark:bg-night-lamp dark:text-ink text-[11px] font-extrabold">
                  0{i + 1}
                </span>
                <p className="text-xs sm:text-sm leading-relaxed">{c}</p>
              </div>
            ))}
          </div>
        </section>
        </ScrollReveal>

        {/* AI vs Human Craft Split */}
        <ScrollReveal>
        <section
          id="ai-human"
          className={
            project.aiVsHuman.aiAssisted
              ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
              : 'grid grid-cols-1 gap-5'
          }
        >
          {project.aiVsHuman.aiAssisted && (
            <div className="proof-card bg-paper-beige dark:bg-night-card p-5 space-y-2">
              <div className="inline-flex items-center gap-2 font-heading font-extrabold text-sm text-paper-muted dark:text-night-lamp">
                <Cpu className="w-4 h-4" />
                <span>AI hỗ trợ</span>
              </div>
              <p className="text-sm leading-relaxed">{project.aiVsHuman.aiAssisted}</p>
            </div>
          )}
          <div className="proof-card bg-paper dark:bg-night-card p-5 space-y-2">
            <div className="inline-flex items-center gap-2 font-heading font-extrabold text-sm text-brand-600 dark:text-brand-300">
              <Hand className="w-4 h-4" />
              <span>Đôi tay Designer</span>
            </div>
            <p className="text-sm leading-relaxed">{project.aiVsHuman.humanCraft}</p>
          </div>
        </section>
        </ScrollReveal>

        {/* Editorial Gallery (aspect-ratio-matched row rhythm: wide / pair / trio / quad) */}
        {project.gallery.length > 0 && (
        <section id="gallery" className="space-y-5">
          <ScrollReveal>
            <h2 className="font-heading text-2xl font-extrabold">
              Thư Viện Bản In & Thực Chiến ({project.gallery.length} khung)
            </h2>
          </ScrollReveal>
          <div className="space-y-5">
            {project.gallery
              .reduce<{ layout: 'wide' | 'pair' | 'trio' | 'quad'; items: { plate: typeof project.gallery[number]; idx: number }[] }[]>((rows, plate, idx) => {
                const maxPerRow =
                  plate.layout === 'wide' ? 1 : plate.layout === 'pair' ? 2 : plate.layout === 'trio' ? 3 : 4;
                const last = rows[rows.length - 1];
                if (last && last.layout === plate.layout && last.items.length < maxPerRow) {
                  last.items.push({ plate, idx });
                } else {
                  rows.push({ layout: plate.layout, items: [{ plate, idx }] });
                }
                return rows;
              }, [])
              .map((row, rowIdx) => {
                const gridClass =
                  row.layout === 'wide'
                    ? 'grid-cols-1'
                    : row.layout === 'pair'
                    ? 'grid-cols-1 md:grid-cols-2'
                    : row.layout === 'trio'
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : 'grid-cols-2 md:grid-cols-4';
                return (
                  <div key={`row-${rowIdx}-${row.layout}`} className={`grid ${gridClass} gap-4 sm:gap-5 items-stretch`}>
                    {row.items.map(({ plate, idx }, colIdx) => (
                      <ScrollReveal key={plate.url} delayMs={(colIdx % 4) * 55} className="h-full">
                        <div className="proof-card bg-paper dark:bg-night-card overflow-hidden h-full flex flex-col">
                          <button
                            type="button"
                            onClick={() => {
                              setExtraZoom(null);
                              setLightboxIdx(idx + 1);
                            }}
                            className={`group relative w-full block overflow-hidden bg-paper-beige dark:bg-night-surface cursor-pointer ${
                              row.layout === 'wide' ? '' : 'flex-1'
                            }`}
                          >
                            <img
                              src={plate.url}
                              alt={plate.caption}
                              className={`w-full block group-hover:scale-[1.02] transition-transform duration-300 ${
                                row.layout === 'wide' ? 'h-auto' : 'h-full object-cover'
                              }`}
                            />
                            <span className="absolute top-2.5 right-2.5 p-1.5 rounded-sm bg-ink/80 text-paper opacity-0 group-hover:opacity-100 transition-opacity">
                              <Maximize2 className="w-4 h-4" />
                            </span>
                          </button>
                          <div className="p-3 border-t border-paper-line dark:border-night-border text-xs font-medium text-paper-text dark:text-night-muted leading-snug">
                            {plate.caption}
                          </div>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>
                );
              })}
          </div>
        </section>
        )}

        {/* Highlights */}
        <ScrollReveal>
        <section id="highlights" className="proof-card bg-paper-beige dark:bg-night-card p-6 space-y-3">
          <h2 className="font-heading text-xl font-extrabold">Kết Quả & Điểm Nhấn Bàn Giao</h2>
          <ul className="space-y-2 text-sm">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2.5">
                <span className="text-brand-500 font-extrabold">✓</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
        </ScrollReveal>

        {/* Bottom Prev / Next Case Study Loop */}
        <ScrollReveal>
        <nav className="pt-6 border-t border-[#4a3728]/20 dark:border-night-border flex flex-wrap items-center justify-between gap-4">
          <Link
            to={`/work/${prevProject.slug}${fromStreet ? '?from=street' : ''}`}
            className="proof-btn px-4 py-2.5 bg-paper dark:bg-night-card text-xs sm:text-sm font-bold inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Trước: {prevProject.shortTitle}</span>
          </Link>
          <Link
            to={`/work/${nextProject.slug}${fromStreet ? '?from=street' : ''}`}
            className="proof-btn px-4 py-2.5 bg-brand-500 text-paper text-xs sm:text-sm font-bold inline-flex items-center gap-2"
          >
            <span>Tiếp: {nextProject.shortTitle}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </nav>
        </ScrollReveal>
      </main>

      <LightboxModal
        images={activeLightboxImages}
        currentIndex={activeLightboxIdx}
        onClose={() => {
          setLightboxIdx(null);
          setExtraZoom(null);
        }}
        onChangeIndex={(idx) => {
          if (!extraZoom) setLightboxIdx(idx);
        }}
      />
    </div>
  );
};
