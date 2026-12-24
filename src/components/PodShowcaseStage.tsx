import React, { useMemo, useState } from 'react';
import { ExternalLink, Factory, Handshake, Headphones, Layers, Maximize2, Package, RefreshCw, Sparkles, Store } from 'lucide-react';

export interface PodMetric {
  value: string;
  label: string;
  note: string;
}

export interface PodStoreLink {
  name: string;
  url: string;
}

export interface PodSpotlightCard {
  id: string;
  no: string;
  name: string;
  tag: string;
  store: string;
  storeUrl?: string;
  imageUrl: string;
  backImageUrl?: string;
  mockupType?: 'photo' | 'wash-2side';
  fit: 'cover' | 'contain';
  palette: string[];
}

export interface PodCatalogItem {
  id: string;
  category: 'shoes' | 'anime' | 'tshirt' | 'ugly' | 'wooden';
  title: string;
  subtitle: string;
  imageUrl: string;
  teeSide?: 'front' | 'back';
  fit: 'cover' | 'contain';
}

export interface PodCollabPillar {
  id: 'seller' | 'cs' | 'vendor';
  title: string;
  badge: string;
  desc: string;
}

export interface PodShowcaseConfig {
  metrics: PodMetric[];
  platforms: string[];
  productLines?: string[];
  niches?: string[];
  collaborations?: PodCollabPillar[];
  stores: PodStoreLink[];
  spotlights: PodSpotlightCard[];
  items: PodCatalogItem[];
  categories: { id: 'all' | PodCatalogItem['category']; label: string; countLabel: string }[];
}

const TEE_FRONT = '/projects/pod-design/tee-front.webp';
const TEE_BACK = '/projects/pod-design/tee-back.webp';

const WashTeeComposite: React.FC<{ artUrl: string; alt: string; back?: boolean }> = ({
  artUrl,
  alt,
  back = false,
}) => {
  const baseUrl = back ? TEE_BACK : TEE_FRONT;
  return (
    <div
      className="relative w-full h-full aspect-square select-none"
      style={{ backgroundColor: '#f5efe6' }}
    >
      <img
        src={baseUrl}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
      />
      <div
        className="absolute left-[30%] w-[40%] h-[48%] grid place-items-center pointer-events-none"
        style={{ top: back ? '20.5%' : '24%' }}
      >
        <img
          src={artUrl}
          alt={alt}
          className="w-full h-full object-contain opacity-95"
          style={{ filter: 'contrast(1.02) saturate(0.96)' }}
        />
      </div>
      <img
        src={baseUrl}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-contain pointer-events-none opacity-[0.22]"
        style={{ mixBlendMode: 'soft-light' }}
      />
    </div>
  );
};

export interface PodScaleItem {
  id: string;
  productType: string;
  spec: string;
  imageUrl: string;
}

const SCALE_NICHE_ITEMS: PodScaleItem[] = [
  {
    id: 'sn-poster',
    productType: 'Poster 24×36',
    spec: 'Wall Art · 300 DPI',
    imageUrl: '/projects/pod-design/scale-niche/poster-24x36.webp',
  },
  {
    id: 'sn-hoodie',
    productType: 'Hoodie 3D AOP',
    spec: 'All-Over-Print · Apparel',
    imageUrl: '/projects/pod-design/scale-niche/hoodie-3d.webp',
  },
  {
    id: 'sn-polo',
    productType: 'Polo Shirt 3D AOP',
    spec: 'Cut & Sew · Multi-Panel',
    imageUrl: '/projects/pod-design/scale-niche/polo-3d.webp',
  },
  {
    id: 'sn-sweater',
    productType: 'Ugly Sweater AOP',
    spec: '5-Panel Knit · Seasonal',
    imageUrl: '/projects/pod-design/scale-niche/ugly-sweater.webp',
  },
  {
    id: 'sn-phone',
    productType: 'Custom Phone Case',
    spec: 'Hard Case · Accessories',
    imageUrl: '/projects/pod-design/scale-niche/phone-case.webp',
  },
  {
    id: 'sn-shoes',
    productType: 'Custom Low-Top Shoes',
    spec: 'Footwear · All-Over Wrap',
    imageUrl: '/projects/pod-design/scale-niche/monaco-item.webp',
  },
  {
    id: 'sn-carseat',
    productType: 'Car Seat Covers',
    spec: 'Car Interior Accessories',
    imageUrl: '/projects/pod-design/scale-niche/car-seat-covers.webp',
  },
  {
    id: 'sn-tumbler',
    productType: 'Skinny Tumbler 20oz',
    spec: 'Full Wrap · Drinkware',
    imageUrl: '/projects/pod-design/scale-niche/tumbler-20oz.webp',
  },
];

interface PodShowcaseStageProps {
  config: PodShowcaseConfig;
  onZoomImage: (url: string, caption: string) => void;
}

export const PodShowcaseStage: React.FC<PodShowcaseStageProps> = ({ config, onZoomImage }) => {
  const [activeCat, setActiveCat] = useState<'all' | PodCatalogItem['category']>('all');
  const [teeFlipped, setTeeFlipped] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeCat === 'all') {
      // Show a balanced diverse mix across all product lines (not dominated by shoes)
      const order: PodCatalogItem['category'][] = ['tshirt', 'anime', 'ugly', 'shoes', 'wooden'];
      return order.flatMap((cat) => config.items.filter((i) => i.category === cat).slice(0, 4));
    }
    return config.items.filter((item) => item.category === activeCat);
  }, [activeCat, config.items]);

  const collabIcon = (id: PodCollabPillar['id']) => {
    if (id === 'seller') return <Handshake className="w-4 h-4 text-brand-500" />;
    if (id === 'cs') return <Headphones className="w-4 h-4 text-brand-500" />;
    return <Factory className="w-4 h-4 text-brand-500" />;
  };

  return (
    <div className="space-y-8">
      {/* 4 Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {config.metrics.map((m) => (
          <div key={m.label} className="proof-card bg-paper dark:bg-night-card p-3.5 sm:p-4 space-y-1">
            <div className="font-heading text-xl sm:text-3xl font-extrabold text-brand-600 dark:text-night-lamp leading-tight">
              {m.value}
            </div>
            <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider">{m.label}</div>
            <p className="text-[11px] text-paper-muted dark:text-night-muted leading-snug">{m.note}</p>
          </div>
        ))}
      </div>

      {/* Product Range, Niches & Platforms Summary */}
      <div className="proof-card bg-paper-beige dark:bg-night-card p-4 sm:p-5 space-y-3.5 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-extrabold text-brand-600 dark:text-night-lamp uppercase tracking-wider text-[11px] mr-1">
            <Package className="w-3.5 h-3.5" />
            <span>Kênh bán</span>
          </span>
          {config.platforms.map((p) => (
            <span
              key={p}
              className="px-2.5 py-0.5 rounded bg-paper dark:bg-night-surface border border-[#4a3728]/20 dark:border-night-border font-bold text-[11px]"
            >
              {p}
            </span>
          ))}
        </div>

        {config.productLines && config.productLines.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#4a3728]/15 dark:border-night-border">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-paper-muted dark:text-night-muted mr-1">
              Danh mục sản phẩm:
            </span>
            {config.productLines.map((line) => (
              <span
                key={line}
                className="px-2.5 py-0.5 rounded-full bg-paper dark:bg-night-surface border border-[#4a3728]/15 dark:border-night-border font-semibold text-[11px]"
              >
                {line}
              </span>
            ))}
          </div>
        )}

        {config.niches && config.niches.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-paper-muted dark:text-night-muted mr-1">
              Đa dạng niche:
            </span>
            {config.niches.map((n) => (
              <span
                key={n}
                className="px-2 py-0.5 rounded bg-brand-500/10 text-brand-700 dark:text-night-lamp font-bold text-[11px]"
              >
                {n}
              </span>
            ))}
          </div>
        )}

        {config.stores && config.stores.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#4a3728]/15 dark:border-night-border">
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-paper-muted dark:text-night-muted mr-1">
              <Store className="w-3.5 h-3.5 text-brand-500" />
              <span>Store góp phần xây dựng sản phẩm:</span>
            </span>
            {config.stores.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-ink text-paper dark:bg-night-lamp dark:text-ink text-[11px] font-bold hover:opacity-90 transition-opacity"
              >
                <span>{s.name}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Cross-functional Collaboration (Seller · CS · Multi-Vendor) */}
      {config.collaborations && config.collaborations.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-heading text-lg font-extrabold">
            Phối hợp liên phòng ban & Làm việc đa Vendor
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {config.collaborations.map((col) => (
              <div
                key={col.id}
                className="proof-card bg-paper dark:bg-night-card p-4 sm:p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-heading font-extrabold text-sm">
                    {collabIcon(col.id)}
                    <span>{col.title}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-paper-beige dark:bg-night-surface text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-night-lamp">
                    {col.badge}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-paper-text dark:text-night-muted leading-relaxed">
                  {col.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 1 Niche -> Multiple Product Types Scale Showcase */}
      <div className="proof-card bg-paper dark:bg-night-card p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-600 dark:text-night-lamp">
              <Layers className="w-3.5 h-3.5" />
              <span>Scale Niche Strategy · 1 Concept → 8 Product Types</span>
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-extrabold">
              Từ 1 Niche (F1 Racing) mở rộng sang đa dạng sản phẩm
            </h3>
            <p className="text-xs sm:text-[13px] text-paper-text dark:text-night-muted max-w-3xl">
              Cùng một tệp khách hàng yêu thích <strong>F1 Racing</strong>, mình tái cấu trúc bố cục, màu sắc và chuẩn rập linh hoạt để scale sang <strong>Poster, Hoodie 3D, Polo 3D, Ugly Sweater, Phone Case, Shoes, Car Seat Covers, Tumbler 20oz…</strong> giúp Seller khai thác tối đa giá trị mỗi niche.
            </p>
          </div>
          <span className="shrink-0 text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-700 dark:text-night-lamp border border-brand-500/25">
            {SCALE_NICHE_ITEMS.length} dòng sản phẩm
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {SCALE_NICHE_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                onZoomImage(item.imageUrl, `Scale Niche (F1 Racing) → ${item.productType} · ${item.spec}`)
              }
              className="group text-left rounded-xl border border-[#4a3728]/20 dark:border-night-border bg-paper-beige dark:bg-night-surface overflow-hidden hover:border-brand-500/70 transition-colors cursor-pointer"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-white">
                <img
                  src={item.imageUrl}
                  alt={`${item.productType} - F1 Racing niche`}
                  loading="lazy"
                  className="w-full h-full object-contain p-1.5 group-hover:scale-[1.04] transition-transform duration-300"
                />
                <span className="absolute bottom-2 right-2 p-1 rounded-sm bg-ink/75 text-paper opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                </span>
              </div>
              <div className="p-2.5 space-y-0.5">
                <div className="text-xs font-extrabold truncate">{item.productType}</div>
                <div className="text-[11px] text-paper-muted dark:text-night-muted truncate">
                  {item.spec}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 4 Spotlight Cards (balanced across 4 product lines) */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-500" />
          <h3 className="font-heading text-lg font-extrabold">4 Dòng sản phẩm tiêu biểu (Spotlight)</h3>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {config.spotlights.map((spot) => {
            const isWashFlip = spot.mockupType === 'wash-2side' && Boolean(spot.backImageUrl);
            return (
              <div
                key={spot.id}
                className="proof-card bg-paper dark:bg-night-card overflow-hidden flex flex-col justify-between"
              >
                {isWashFlip ? (
                  <button
                    type="button"
                    onClick={() => setTeeFlipped((v) => !v)}
                    aria-label={`Lật mặt ${teeFlipped ? 'trước' : 'sau'} ${spot.name}`}
                    className="group relative aspect-square w-full overflow-hidden cursor-pointer block"
                    style={{ backgroundColor: '#f5efe6' }}
                  >
                    <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300">
                      <WashTeeComposite
                        artUrl={teeFlipped ? spot.backImageUrl! : spot.imageUrl}
                        alt={spot.name}
                        back={teeFlipped}
                      />
                    </div>
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-ink/85 text-paper text-[10px] font-mono font-bold">
                      {spot.no} · {teeFlipped ? 'BACK' : 'FRONT'}
                    </span>
                    <span className="absolute bottom-2 right-2 px-2 py-1 rounded-sm bg-ink/85 text-paper text-[10px] font-bold inline-flex items-center gap-1">
                      <RefreshCw className="w-3 h-3" />
                      <span className="hidden sm:inline">LẬT MẶT</span>
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onZoomImage(spot.imageUrl, `${spot.name} · ${spot.tag}`)}
                    className="group relative aspect-square w-full overflow-hidden cursor-pointer block"
                    style={{ backgroundColor: '#f5efe6' }}
                  >
                    <img
                      src={spot.imageUrl}
                      alt={spot.name}
                      className="w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-ink/85 text-paper text-[10px] font-mono font-bold">
                      {spot.no}
                    </span>
                    <span className="absolute bottom-2 right-2 p-1.5 rounded-sm bg-ink/80 text-paper">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                )}

                <div className="p-3 sm:p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-brand-600 dark:text-night-lamp truncate">
                      {spot.tag}
                    </span>
                    <div className="hidden sm:flex items-center gap-1 shrink-0">
                      {spot.palette.map((hex) => (
                        <span
                          key={hex}
                          className="w-2.5 h-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="font-heading text-xs sm:text-sm font-extrabold">{spot.name}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Balanced Filterable Catalog Showcase */}
      <div className="proof-card bg-paper dark:bg-night-card p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-lg font-extrabold">Bộ sưu tập đa dòng sản phẩm & niche</h3>
            <p className="text-xs text-paper-text dark:text-night-muted">
              Hiển thị cân đối các nhóm <strong>T-Shirt 2 mặt</strong>, <strong>Anime Wash Tee</strong>,{' '}
              <strong>3D AOP Ugly Sweater</strong>, <strong>Custom Shoes</strong> (đồng bộ theo branding) và{' '}
              <strong>Wooden Plaque</strong>.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-paper-beige dark:bg-night-surface border border-[#4a3728]/20 dark:border-night-border">
            {filteredItems.length} mẫu hiển thị
          </span>
        </div>

        {/* Scroll-friendly filter tabs on mobile */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {config.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                activeCat === cat.id
                  ? 'bg-brand-500 text-paper border-transparent shadow-sm'
                  : 'bg-paper-beige dark:bg-night-surface border-[#4a3728]/20 dark:border-night-border hover:border-brand-500/60'
              }`}
            >
              <span>{cat.label}</span>
              <span className="text-[10px] opacity-80">{cat.countLabel}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onZoomImage(item.imageUrl, `${item.title} · ${item.subtitle}`)}
              className="group text-left rounded-xl border border-[#4a3728]/20 dark:border-night-border bg-paper-beige dark:bg-night-surface overflow-hidden hover:border-brand-500/70 transition-colors cursor-pointer"
            >
              <div
                className="relative aspect-square w-full overflow-hidden"
                style={{ backgroundColor: '#f5efe6' }}
              >
                {item.teeSide ? (
                  <div className="w-full h-full group-hover:scale-[1.04] transition-transform duration-300">
                    <WashTeeComposite
                      artUrl={item.imageUrl}
                      alt={item.title}
                      back={item.teeSide === 'back'}
                    />
                  </div>
                ) : (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-contain p-1.5 group-hover:scale-[1.04] transition-transform duration-300"
                  />
                )}
                <span className="absolute bottom-2 right-2 p-1 rounded-sm bg-ink/75 text-paper opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                </span>
              </div>
              <div className="p-2.5 space-y-0.5">
                <div className="text-xs font-extrabold truncate">{item.title}</div>
                <div className="text-[11px] text-paper-muted dark:text-night-muted truncate">
                  {item.subtitle}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
