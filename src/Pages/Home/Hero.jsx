import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../../data/snmvData';

const SLIDE_DURATION = 6000;

export default function Hero({ onNavigateSection }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];
  const nextIndex = (activeIndex + 1) % total;
  const nextSlide = HERO_SLIDES[nextIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(goNext, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [isPaused, goNext, activeIndex]);

  const formatNum = (num) => String(num + 1).padStart(2, '0');

  return (
    <section
      id="home"
      className="relative h-[560px] w-full overflow-hidden bg-navy-deep sm:h-[610px] lg:h-[650px]"
      aria-label="Campus Highlights Carousel"
    >
      {/* Background Crossfade Slides with Gentle Ken Burns Zoom */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-smooth ${
              isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              key={`${slide.id}-${isActive ? 'active' : 'idle'}`}
              src={slide.image}
              alt={slide.title}
              className={`h-full w-full object-cover ${slide.imagePosition} ${
                isActive && !isPaused ? 'animate-hero-zoom' : ''
              }`}
              referrerPolicy="no-referrer"
            />
          </div>
        );
      })}

      {/* Royal Navy Gradient Scrim */}
      <div
        className="absolute inset-0 z-[2] bg-gradient-to-t from-navy-deep/92 via-navy-deep/48 to-navy-deep/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[2] bg-gradient-to-r from-navy-deep/88 via-navy-deep/42 to-transparent"
        aria-hidden="true"
      />

      {/* Slide Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-4 pb-8 pt-20 sm:px-6 sm:pb-11 lg:px-8 lg:pb-12">
        <div key={activeSlide.id} className="animate-hero-text max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-gold" aria-hidden="true" />
            <p className="font-display text-[11px] font-bold tracking-[0.15em] text-gold-light sm:text-xs">
              {activeSlide.kicker}
            </p>
          </div>
          <h1 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.75rem)] font-extrabold leading-[1.07] tracking-[-0.025em] text-white">
            {activeSlide.title}
          </h1>
          <p className="mt-3.5 max-w-2xl text-sm font-medium text-white/85 sm:text-base">
            {activeSlide.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateSection(activeSlide.ctaTarget)}
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-lg bg-crimson-gradient px-6 py-3 font-display text-xs font-bold tracking-[0.06em] text-white shadow-[0_12px_28px_rgba(217,27,34,0.38)] transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(217,27,34,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep sm:text-[13px]"
            >
              <span>{activeSlide.ctaLabel.toUpperCase()}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Controls + Up Next White-Framed Preview Card */}
        <div className="mt-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/20 bg-navy-deep/75 px-4 py-2 backdrop-blur-md">
            <div className="font-display text-xs font-semibold tabular-nums text-white/75">
              <span className="text-sm font-extrabold text-gold-light">
                {formatNum(activeIndex)}
              </span>{' '}
              / {formatNum(total - 1)}
            </div>

            <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Choose slide">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-1 overflow-hidden rounded-full bg-white/30 transition-all duration-200 ${
                      isActive ? 'w-9' : 'w-4 hover:bg-white/55'
                    }`}
                  >
                    {isActive && (
                      <span
                        key={`${activeIndex}-${isPaused}`}
                        className={`block h-full w-full bg-gold-light ${
                          isPaused ? '' : 'animate-progress-fill'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 pl-1">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/20"
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Crisp White/Glass Up Next Card */}
          <button
            type="button"
            onClick={goNext}
            className="hidden items-center gap-3.5 rounded-2xl border border-white/25 bg-white/95 p-2 pr-5 text-left shadow-[0_18px_40px_rgba(17,22,71,0.3)] backdrop-blur-md transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:bg-white md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <img
              src={nextSlide.image}
              alt={nextSlide.nextLabel}
              className={`h-14 w-20 shrink-0 rounded-xl object-cover ${nextSlide.imagePosition}`}
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0 max-w-[200px]">
              <div className="font-display text-[10px] font-bold tracking-[0.12em] text-crimson tabular-nums">
                UP NEXT · {formatNum(nextIndex)}
              </div>
              <div className="mt-0.5 truncate font-display text-xs font-extrabold text-navy">
                {activeSlide.nextLabel}
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
