import { useEffect } from 'react';
import { ArrowRight, Phone, X } from 'lucide-react';
import { ANNOUNCEMENTS, CONTACT_INFO } from '../data/snmvData';

const SNMV_LOGO = '/assets/aistudio/image_081441d3.png';

export default function AnnouncementModal({
  isOpen,
  onClose,
  onViewNews,
  onOpenAdmission,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="announcement-modal-title"
    >
      <div
        className="animate-modal-fade fixed inset-0 bg-navy-deep/75 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-modal-panel relative z-10 w-full max-w-2xl border border-line-strong bg-white shadow-[0_32px_80px_rgba(16,20,66,0.4)]">
        <div className="bg-navy-architectural flex items-start justify-between gap-4 border-b-2 border-gold px-6 py-5 text-white sm:px-8">
          <div className="space-y-3">
            <div className="inline-block bg-white px-2.5 py-1.5">
              <img
                src={SNMV_LOGO}
                alt="SNMV College Logo"
                className="h-8 w-auto object-contain sm:h-9"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <p className="font-display text-[10.5px] font-bold uppercase tracking-[0.16em] text-gold-light">
                Campus Noticeboard
              </p>
              <h2
                id="announcement-modal-title"
                className="mt-1 font-serif text-2xl font-semibold text-white"
              >
                Important Announcements
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close announcements popup"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-navy-deep"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[54vh] divide-y divide-line overflow-y-auto px-6 py-2 sm:px-8">
          {ANNOUNCEMENTS.map((item) => (
            <article key={item.title} className="py-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                <span className="font-display font-bold uppercase tracking-[0.06em] text-crimson">
                  {item.label}
                </span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums font-medium">{item.date}</span>
              </div>
              <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy-deep">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-line bg-canvas-mist px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2 text-xs text-ink-muted tabular-nums">
            <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            <span>
              Admissions: <strong className="text-navy">{CONTACT_INFO.admissionPhones[0]}</strong> /{' '}
              {CONTACT_INFO.admissionPhones[1]}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onViewNews();
              }}
              className="whitespace-nowrap border border-navy/30 bg-white px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] text-navy hover:bg-navy hover:text-white transition-colors"
            >
              View All News
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAdmission();
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap bg-crimson px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] text-white hover:bg-crimson-deep transition-colors"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
