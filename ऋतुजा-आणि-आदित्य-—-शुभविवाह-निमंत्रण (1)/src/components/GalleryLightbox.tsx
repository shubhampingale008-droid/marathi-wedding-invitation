import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {type TouchEvent, useEffect, useRef} from 'react';
import {GALLERY_PHOTOS, toDevanagari} from '../data/wedding';

interface GalleryLightboxProps {
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({currentIndex, onChangeIndex, onClose}: GalleryLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const total = GALLERY_PHOTOS.length;
  const photo = GALLERY_PHOTOS[currentIndex];

  const goPrev = () => onChangeIndex((currentIndex - 1 + total) % total);
  const goNext = () => onChangeIndex((currentIndex + 1) % total);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + total) % total);
      else if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % total);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentIndex, onChangeIndex, onClose, total]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 48) {
      if (diff > 0) goPrev();
      else goNext();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="फोटो गॅलरी मोठे दृश्य"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1e1a12]/90 p-4 backdrop-blur-sm sm:p-6"
    >
      {/* Top bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mb-3 flex w-full max-w-5xl items-center justify-between text-[#fbf5e5]"
      >
        <span className="tabular-nums text-[0.95rem] font-medium tracking-[0.04em]">
          {toDevanagari(currentIndex + 1)} / {toDevanagari(total)} · फोटो गॅलरी
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="गॅलरी बंद करा"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c9ab6f]/50 bg-[#2f281a]/80 text-[#fbf5e5] transition-colors hover:bg-[#c9ab6f] hover:text-[#2f281a]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main photo frame + prev/next */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="मागील फोटो"
          className="absolute left-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c9ab6f]/55 bg-[#2f281a]/80 text-[#fbf5e5] transition-colors hover:bg-[#c9ab6f] hover:text-[#2f281a] sm:left-3 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>

        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          className="max-h-[72svh] max-w-full rounded-xl border border-[#c9ab6f]/35 object-contain shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        />

        <button
          type="button"
          onClick={goNext}
          aria-label="पुढील फोटो"
          className="absolute right-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c9ab6f]/55 bg-[#2f281a]/80 text-[#fbf5e5] transition-colors hover:bg-[#c9ab6f] hover:text-[#2f281a] sm:right-3 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {/* Caption */}
      <p
        onClick={(e) => e.stopPropagation()}
        className="mt-4 max-w-lg text-center font-serif-mr text-[1rem] text-[#f6eedb]"
      >
        {photo.caption}
      </p>
    </div>
  );
}
