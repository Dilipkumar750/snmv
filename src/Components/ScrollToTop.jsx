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
      {/* Sharp Vertical Edge Admissions Tab */}
      <button
        type="button"
        onClick={onOpenAdmission}
        className="fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 items-center justify-center border-y border-l border-gold/50 bg-crimson px-2 py-4 font-display text-[10.5px] font-bold uppercase tracking-[0.18em] text-white transition-all duration-150 hover:bg-crimson-deep hover:pr-3 md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        style={{ writingMode: 'vertical-rl' }}
      >
        Admission Enquiry
      </button>

      {/* Bottom Right Minimal Utility Stack */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Scroll back to top"
          className={`flex h-10 w-10 items-center justify-center border border-line-strong bg-[#F8F9FB] text-navy shadow-md transition-all duration-200 hover:bg-navy hover:text-white ${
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
          className="flex h-11 w-11 items-center justify-center bg-[#199947] text-white shadow-md transition-transform duration-150 hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
