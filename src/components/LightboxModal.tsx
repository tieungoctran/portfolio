import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxImage {
  url: string;
  caption: string;
}

export interface LightboxModalProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}) => {
  useEffect(() => {
    if (currentIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + images.length) % images.length);
      else if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIndex, images.length, onClose, onChangeIndex]);

  if (currentIndex === null || !images[currentIndex]) return null;
  const active = images[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Xem ảnh phóng to"
      className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-paper dark:bg-night-card border-2 border-ink dark:border-night-lamp shadow-proof-lg p-3 sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-paper-line dark:border-night-border">
          <span className="text-xs font-bold tabular-nums text-paper-muted dark:text-night-muted">
            {currentIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="p-1.5 rounded-sm border border-ink/25 dark:border-night-border hover:bg-brand-500 hover:text-paper cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative my-3 flex items-center justify-center bg-paper-beige dark:bg-night-surface max-h-[72vh] overflow-hidden">
          <img
            src={active.url}
            alt={active.caption}
            className="max-h-[70vh] w-auto max-w-full object-contain mx-auto"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
                aria-label="Ảnh trước"
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-paper/90 text-ink border-2 border-ink shadow-md hover:bg-brand-500 hover:text-paper cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
                aria-label="Ảnh kế tiếp"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-paper/90 text-ink border-2 border-ink shadow-md hover:bg-brand-500 hover:text-paper cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <p className="text-xs sm:text-sm font-medium text-ink dark:text-night-text text-center">
          {active.caption}
        </p>
      </div>
    </div>
  );
};
