import { useEffect } from 'react';
import { ArrowRight, Calendar, Newspaper, X } from 'lucide-react';

export default function MediaReleaseModal({
  item,
  onClose,
  onOpenAdmission,
}) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-release-title"
    >
      <div
        className="animate-modal-fade fixed inset-0 bg-navy-deep/75 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <article className="animate-modal-panel relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border border-line-strong bg-white shadow-[0_32px_80px_rgba(16,20,66,0.4)]">
        {/* Publication Header Bar */}
        <div className="bg-navy-architectural flex items-center justify-between gap-4 border-b-2 border-gold px-6 py-4 text-white sm:px-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <Newspaper className="h-4 w-4 text-gold-light" aria-hidden="true" />
            <span className="font-display font-bold uppercase tracking-[0.14em] text-gold-light">
              {item.source}
            </span>
            <span className="text-white/30" aria-hidden="true">
              /
            </span>
            <span className="text-white/80">{item.edition}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close press release"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-navy-deep"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="aspect-[16/9] w-full overflow-hidden bg-canvas-deep">
            <img
              src={item.image}
              alt={item.title}
              className={`h-full w-full object-cover ${item.imagePosition} ${
                item.imageScale || ''
              }`}
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="px-6 py-6 sm:px-8 sm:py-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-ink-subtle">
              <span className="inline-flex items-center gap-1.5 font-display font-bold uppercase tracking-[0.08em] text-crimson tabular-nums">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {item.date}
              </span>
              <span aria-hidden="true">·</span>
              <span>Coimbatore Press Dispatch</span>
            </div>

            <h2
              id="media-release-title"
              className="mt-2.5 font-serif text-2xl font-semibold leading-tight text-navy-deep sm:text-3xl"
            >
              {item.title}
            </h2>

            <p className="mt-4 text-[15px] leading-[1.78] text-ink-muted">
              {item.summary}
            </p>
            <p className="mt-4 text-[15px] leading-[1.78] text-ink-muted">
              {item.releaseBody}
            </p>

            {item.highlights?.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                  Key Coverage Highlights
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-crimson"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas-mist px-6 py-4 sm:px-8">
          <span className="text-xs text-ink-subtle">
            Shri Nehru Maha Vidyalaya College of Arts &amp; Science
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="border border-line-strong bg-white px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] text-navy transition-colors hover:bg-navy hover:text-white"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAdmission();
              }}
              className="inline-flex items-center gap-1.5 bg-crimson px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-crimson-deep"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
