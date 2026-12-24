import React from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { F1Car3DStage } from './F1Car3DStage';

interface PodWorkflowBannerProps {
  onZoomImage: (url: string, caption: string) => void;
}

export const PodWorkflowBanner: React.FC<PodWorkflowBannerProps> = ({ onZoomImage }) => {
  return (
    <div className="proof-card bg-paper dark:bg-night-card p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-600 dark:text-night-lamp">
            Workflow Showcase · Racing 3D AOP
          </span>
          <h2 className="font-heading text-lg sm:text-xl font-extrabold mt-0.5">
            Ideas → Template → Mockup
          </h2>
        </div>
        <span className="text-[11px] text-paper-muted dark:text-night-muted">
          Kéo xe 3D để xoay 360° · Bấm Template / Mockup để phóng to
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3.5 items-center">
        {/* Step 1: Ideas — img2threejs procedural 3D transparent-bg Lotus 99T #12 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="px-2 py-0.5 rounded bg-ink text-paper dark:bg-night-lamp dark:text-ink text-[10px] font-mono">
              01 · IDEAS
            </span>
            <span className="text-paper-muted dark:text-night-muted text-[11px]">Three.js 3D · 360°</span>
          </div>
          <F1Car3DStage />
          <p className="text-[11px] text-paper-muted dark:text-night-muted">
            Mô hình Lotus 99T F1 #12 dựng bằng mã nguồn Three.js (`img2threejs`), nền trong suốt xoay 360° giữ trọn DNA logo.
          </p>
        </div>

        <ArrowRight className="w-5 h-5 text-brand-500 mx-auto rotate-90 lg:rotate-0 shrink-0" />

        {/* Step 2: AOP Template */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="px-2 py-0.5 rounded bg-ink text-paper dark:bg-night-lamp dark:text-ink text-[10px] font-mono">
              02 · TEMPLATE
            </span>
            <span className="text-paper-muted dark:text-night-muted text-[11px]">Rập 3D AOP 5 mảnh</span>
          </div>
          <button
            type="button"
            onClick={() =>
              onZoomImage(
                '/projects/pod-design/f1-aop-template.webp',
                '02 · Template rập 3D AOP 5 mảnh (Front, Back, Left/Right Sleeve, Bo cổ/tay/gấu)'
              )
            }
            className="group relative block w-full aspect-square rounded-lg overflow-hidden border border-[#4a3728]/20 dark:border-night-border bg-white cursor-pointer"
          >
            <img
              src="/projects/pod-design/f1-aop-template.webp"
              alt="Template rập 3D AOP 5 mảnh Racing Ugly Sweater"
              className="w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-300"
            />
            <span className="absolute bottom-2 right-2 p-1.5 rounded-sm bg-ink/80 text-paper">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </button>
          <p className="text-[11px] text-paper-muted dark:text-night-muted">
            Chuyển hóa bảng màu & họa tiết len dệt vào đủ 5 mảnh rập chuẩn xưởng (Front, Back, 2 tay & bo đỏ).
          </p>
        </div>

        <ArrowRight className="w-5 h-5 text-brand-500 mx-auto rotate-90 lg:rotate-0 shrink-0" />

        {/* Step 3: Final Mockup */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="px-2 py-0.5 rounded bg-brand-500 text-paper text-[10px] font-mono">
              03 · MOCKUP
            </span>
            <span className="text-paper-muted dark:text-night-muted text-[11px]">Thành phẩm bán hàng</span>
          </div>
          <button
            type="button"
            onClick={() =>
              onZoomImage(
                '/projects/pod-design/ayrton-senna-1987-f1-a251014001-ugly-sweater-3.webp',
                '03 · Mockup thành phẩm Racing 3D AOP Ugly Sweater hoàn chỉnh'
              )
            }
            className="group relative block w-full aspect-square rounded-lg overflow-hidden border border-[#4a3728]/20 dark:border-night-border bg-white cursor-pointer"
          >
            <img
              src="/projects/pod-design/ayrton-senna-1987-f1-a251014001-ugly-sweater-3.webp"
              alt="Mockup thành phẩm Racing 3D AOP Ugly Sweater"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            <span className="absolute bottom-2 right-2 p-1.5 rounded-sm bg-ink/80 text-paper">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </button>
          <p className="text-[11px] text-paper-muted dark:text-night-muted">
            Mockup 2 mặt trước/sau sắc nét, khớp từng đường may và tỷ lệ họa tiết sẵn sàng lên store.
          </p>
        </div>
      </div>
    </div>
  );
};
