import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryItem } from '../data/restaurantData';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-5xl rounded-2xl border border-[#C99E46]/25 bg-[#140F0B] overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#C99E46]/15 px-5 py-3.5">
          <div className="text-xs text-[#CBBBA6]">
            <span>{current.category}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span className="tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99E46]/30 text-[#F6F0E6] hover:border-[#C99E46] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative bg-[#0A0705]">
          <img
            src={current.image}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[68vh] w-full object-contain"
          />

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C99E46]/40 bg-[#0F0B08]/80 text-[#F6F0E6] hover:bg-[#C99E46] hover:text-[#0F0B08] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#C99E46]/40 bg-[#0F0B08]/80 text-[#F6F0E6] hover:bg-[#C99E46] hover:text-[#0F0B08] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-4 space-y-1">
          <h3 className="font-display text-2xl font-semibold text-[#F6F0E6]">
            {current.title}
          </h3>
          <p className="text-sm text-[#CBBBA6]">{current.caption}</p>
        </div>
      </div>
    </div>
  );
}
