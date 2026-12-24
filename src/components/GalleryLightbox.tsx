import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/bullzilla';
import { SafeImage } from './ui/TechnicalPrimitives';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChange,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChange]);

  if (activeIndex === null) return null;

  const item = items[activeIndex];
  const prev = () => onChange((activeIndex - 1 + items.length) % items.length);
  const next = () => onChange((activeIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} full size preview`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040604]/95 p-4 sm:p-6 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-[1020px] flex-col border border-white/15 bg-[#090c09]"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/12 px-4 sm:px-5 py-3">
          <div className="flex items-baseline gap-2 font-condensed text-sm sm:text-base font-bold uppercase tracking-[0.12em]">
            <span className="text-[#76ff03] tabular-nums">{item.code}</span>
            <span className="text-white/30" aria-hidden="true">
              —
            </span>
            <span className="text-[#f2f4f0]">{item.title}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#98a194] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-[#f2f4f0] transition-colors hover:border-[#76ff03] hover:text-[#76ff03] cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Image Stage */}
        <div className="relative flex min-h-[280px] max-h-[70vh] items-center justify-center bg-[#050705] overflow-hidden">
          <SafeImage
            key={item.id}
            src={item.image}
            alt={item.alt}
            className="max-h-[70vh] w-full object-contain transition-opacity duration-200"
            fallbackLabel={item.title}
          />

          <button
            type="button"
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-white/20 bg-[#060806]/80 text-[#f2f4f0] transition-colors hover:border-[#76ff03] hover:text-[#76ff03] cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-white/20 bg-[#060806]/80 text-[#f2f4f0] transition-colors hover:border-[#76ff03] hover:text-[#76ff03] cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Caption footer */}
        <div className="border-t border-white/12 px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm text-[#c5ccc1]">{item.caption}</p>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#98a194] shrink-0">
            Arrow keys to navigate · Esc to close
          </span>
        </div>
      </div>
    </div>
  );
}
