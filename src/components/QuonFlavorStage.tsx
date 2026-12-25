import React, { useState } from 'react';
import { Maximize2, Sparkles } from 'lucide-react';
import type { QuonFlavorSku } from '../data/shops';

export interface QuonFlavorStageProps {
  flavors: QuonFlavorSku[];
  onZoomImage?: (url: string, caption: string) => void;
}

export const QuonFlavorStage: React.FC<QuonFlavorStageProps> = ({ flavors, onZoomImage }) => {
  const [selectedIdx, setSelectedIdx] = useState(1); // Default Matcha Latte (Master v2b)
  const active = flavors[selectedIdx] ?? flavors[0];

  return (
    <div className="proof-card overflow-hidden bg-paper dark:bg-night-card">
      <div
        className="p-5 sm:p-8 transition-all duration-500 text-paper relative"
        style={{ background: active.gradient }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-square rounded-tl-[36px] rounded-br-[36px] rounded-tr-md rounded-bl-md overflow-hidden border-2 border-paper/40 bg-[#F4F0E8] shadow-xl group">
              <img
                src={active.imageUrl}
                alt={`${active.name} · QUỠN Matcha`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {onZoomImage && (
                <button
                  type="button"
                  onClick={() => onZoomImage(active.imageUrl, `${active.code} · ${active.name} (${active.price} · ${active.kcal})`)}
                  aria-label="Phóng to ly Matcha"
                  className="absolute top-2.5 right-2.5 p-2 rounded-sm bg-ink/80 text-paper hover:bg-ink cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="md:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-paper/15 border border-paper/25 text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{active.code} · Size M 500 ml</span>
            </div>

            <div>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold">{active.name}</h3>
              <p className="text-paper/90 text-sm sm:text-base mt-2 leading-relaxed">{active.note}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <div className="px-3.5 py-2 rounded-sm bg-paper text-ink border-2 border-ink">
                <div className="text-[10px] uppercase tracking-wider text-paper-muted font-bold">Giá bán</div>
                <div className="font-heading font-extrabold text-base">{active.price}</div>
              </div>
              <div className="px-3.5 py-2 rounded-sm bg-paper text-ink border-2 border-ink">
                <div className="text-[10px] uppercase tracking-wider text-paper-muted font-bold">Năng lượng</div>
                <div className="font-heading font-extrabold text-base">{active.kcal}</div>
              </div>
            </div>

            <div className="pt-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-paper/80 mb-2">
                Chạm chọn 1 trong 7 vị Matcha phối nông sản:
              </div>
              <div className="flex flex-wrap gap-2">
                {flavors.map((sku, idx) => {
                  const isActive = idx === selectedIdx;
                  return (
                    <button
                      key={sku.id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`px-3 py-1.5 rounded-sm text-xs font-bold border-2 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-paper text-ink border-ink shadow-proof-sm -translate-y-0.5'
                          : 'bg-ink/35 text-paper border-paper/35 hover:bg-ink/60'
                      }`}
                    >
                      {sku.name.replace('Matcha ', '')}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
