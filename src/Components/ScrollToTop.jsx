import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/snmvData';

export default function ScrollToTop({ onOpenAdmission }) {
  const { pathname, hash } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Vertical Floating "ENQUIRE NOW" Tab in SNMV Crimson Gradient */}
      <button
        type="button"
        onClick={onOpenAdmission}
        className="bg-crimson-gradient fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 items-center justify-center rounded-l-xl border-y border-l border-white/25 px-2.5 py-5 font-display text-[11px] font-bold tracking-[0.16em] text-white shadow-[0_10px_28px_rgba(217,27,34,0.34)] transition-all duration-200 ease-smooth hover:pr-3.5 md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        style={{ writingMode: 'vertical-rl' }}
      >
        ENQUIRE NOW
      </button>

      {/* Bottom Right Floating Stack */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Scroll back to top"
          className={`flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white shadow-lg transition-all duration-200 ease-smooth hover:bg-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
            visible
              ? 'translate-y-0 opacity-100 pointer-events-auto'
              : 'translate-y-3 opacity-0 pointer-events-none'
          }`}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>

        <a
          href={`https://wa.me/91${CONTACT_INFO.phones[0]}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with SNMV Admissions on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1FAF54] text-white shadow-[0_10px_24px_rgba(31,175,84,0.36)] transition-transform duration-200 ease-smooth hover:scale-105 hover:bg-[#199947] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1FAF54] focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
