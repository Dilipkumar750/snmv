import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !activeItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${activeItem.title}`}
    >
      <div
        className="animate-modal-fade fixed inset-0 bg-navy-deep/90 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-modal-panel relative z-10 flex w-full max-w-5xl flex-col overflow-hidden border border-white/15 bg-[#121630] shadow-[0_36px_90px_rgba(0,0,0,0.55)]">
        {/* Top Lightbox Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3.5 text-white">
          <div className="flex items-center gap-3 text-xs">
            <span className="font-display font-bold uppercase tracking-[0.14em] text-gold-light">
              {activeItem.category}
            </span>
            <span className="text-white/30" aria-hidden="true">
              /
            </span>
            <span className="font-display tabular-nums text-white/75">
              {String(activeIndex + 1).padStart(2, '0')} of{' '}
              {String(items.length).padStart(2, '0')}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery viewer"
            className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-navy-deep"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Main Image Frame */}
        <div className="relative flex max-h-[68vh] min-h-[300px] items-center justify-center overflow-hidden bg-black/50 sm:min-h-[420px]">
          <img
            key={activeItem.id}
            src={activeItem.image}
            alt={activeItem.title}
            className={`animate-content-fade max-h-[68vh] w-full object-cover ${activeItem.imagePosition} ${
              activeItem.imageScale || ''
            }`}
            referrerPolicy="no-referrer"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-navy-deep/75 text-white transition-colors hover:bg-white hover:text-navy-deep sm:left-5"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-navy-deep/75 text-white transition-colors hover:bg-white hover:text-navy-deep sm:right-5"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Caption Bar */}
        <div className="flex flex-col justify-between gap-2 border-t border-white/15 bg-navy-architectural px-5 py-4 text-white sm:flex-row sm:items-end sm:px-7">
          <div>
            <h3 className="font-serif text-xl font-semibold text-white">
              {activeItem.title}
            </h3>
            <p className="mt-1 text-sm text-white/75">{activeItem.caption}</p>
          </div>
          <span className="shrink-0 font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-gold-light tabular-nums">
            {activeItem.date}
          </span>
        </div>
      </div>
    </div>
  );
}
