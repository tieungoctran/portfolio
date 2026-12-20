import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { LixiShowcaseConfig } from '../data/shops';

export interface LixiCollectionStageProps {
  config: LixiShowcaseConfig;
  onZoomImage?: (url: string, caption: string) => void;
}

export const LixiCollectionStage: React.FC<LixiCollectionStageProps> = ({ config, onZoomImage }) => {
  const [tab, setTab] = useState<'vn' | 'gz' | 'back'>('vn');

  const activeItems = tab === 'vn' ? config.vnSet : config.gzSet;

  return (
    <div className="proof-card bg-paper dark:bg-night-card overflow-hidden">
      <div className="border-b-2 border-ink dark:border-night-border bg-paper-beige dark:bg-night-surface px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Chọn bộ bao lì xì">
          {[
            { id: 'vn' as const, label: 'Bộ A · Vani Công Sở (10 mẫu)' },
            { id: 'gz' as const, label: 'Bộ B · Gen Z Meme (10 mẫu)' },
            { id: 'back' as const, label: 'Poster & Mặt Sau Cá Nhân Hóa' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`px-3 py-1.5 rounded-sm text-xs font-bold border-2 cursor-pointer transition-colors ${
                tab === item.id
                  ? 'bg-brand-500 text-paper border-ink dark:border-paper'
                  : 'bg-paper dark:bg-night-card text-ink dark:text-night-text border-ink/30 dark:border-night-border hover:border-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-semibold text-paper-muted dark:text-night-muted">
          Bấm vào từng bao để phóng to xem nét chữ & chibi
        </span>
      </div>

      {tab === 'back' ? (
        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { url: config.posterA, caption: 'Poster tổng hợp Bộ A · Vani Công Sở Mix' },
            { url: config.posterB, caption: 'Poster tổng hợp Bộ B · 100% Gen Z Meme' },
            { url: config.posterBack, caption: 'Mặt sau Phiếu Duyệt Lộc tick tay & ô dán QR' },
          ].map((p) => (
            <button
              key={p.url}
              type="button"
              onClick={() => onZoomImage?.(p.url, p.caption)}
              className="group text-left border-2 border-ink dark:border-night-border bg-paper-beige dark:bg-night-surface overflow-hidden cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img src={p.url} alt={p.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute top-2 right-2 p-1.5 rounded-sm bg-ink/80 text-paper opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-2.5 text-xs font-semibold text-ink dark:text-night-text">{p.caption}</div>
            </button>
          ))}
        </div>
      ) : (
        <div className="p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
          {activeItems.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onZoomImage?.(item.imageUrl, `${item.code} · ${item.title} (${item.subtitle})`)}
              className="group text-left border-2 border-ink dark:border-night-border bg-paper-beige dark:bg-night-surface rounded-sm overflow-hidden hover:-translate-y-1 transition-transform cursor-pointer"
            >
              <div className="relative aspect-[9/16] overflow-hidden bg-ink/5">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-sm bg-ink/85 text-paper text-[10px] font-bold">
                  {item.code}
                </span>
              </div>
              <div className="p-2">
                <div className="text-[11px] font-bold text-ink dark:text-night-text leading-snug line-clamp-2">
                  {item.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
