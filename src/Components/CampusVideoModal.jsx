import { useEffect, useRef } from 'react';
import { ExternalLink, RotateCcw, X } from 'lucide-react';
import { HERO_VIDEO } from '../data/snmvData';

export default function CampusVideoModal({ isOpen, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleReplay = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play().catch(() => {});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-label="SNMV Campus Film"
    >
      <div
        className="animate-modal-fade fixed inset-0 bg-navy-deep/92 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-modal-panel relative z-10 w-full max-w-5xl overflow-hidden border border-white/15 bg-[#0d102b] shadow-[0_36px_90px_rgba(0,0,0,0.6)]">
        {/* Top Cinema Bar */}
        <div className="bg-navy-architectural flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3.5 text-white">
          <div>
            <p className="font-display text-[10.5px] font-bold uppercase tracking-[0.16em] text-gold-light">
              Campus Film · Malumachampatti
            </p>
            <h2 className="font-serif text-lg font-semibold text-white">
              Shri Nehru Maha Vidyalaya (SNMV) College of Arts &amp; Science
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay campus film"
              className="inline-flex h-9 items-center gap-1.5 border border-white/25 px-3 font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-white hover:text-navy-deep"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Replay</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close campus film"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-navy-deep"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Full Video Player */}
        <div className="aspect-video w-full bg-black">
          <video
            ref={videoRef}
            src={HERO_VIDEO.src}
            poster={HERO_VIDEO.poster}
            controls
            autoPlay
            playsInline
            loop
            className="h-full w-full object-cover"
          />
        </div>

        {/* Footer Info & Official Tour Link */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/15 bg-navy-architectural px-5 py-3.5 text-white sm:flex-row sm:items-center">
          <p className="text-xs text-white/75">
            50-acre serene green campus · UG, PG, MBA &amp; Ph.D Research Programmes · Est. 1989
          </p>
          <a
            href="https://www.youtube.com/results?search_query=SNMV+College+Coimbatore+virtual+campus+tour"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap font-display text-[11px] font-bold uppercase tracking-[0.08em] text-gold-light transition-colors hover:text-white"
          >
            <span>More Campus Tours on YouTube</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
