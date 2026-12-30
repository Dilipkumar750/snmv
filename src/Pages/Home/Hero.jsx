import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../../data/snmvData';

const SLIDE_DURATION = 6000;

export default function Hero({ onNavigateSection, onOpenAnnouncements }) {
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
      className="relative h-[560px] w-full overflow-hidden bg-navy-deep sm:h-[620px] lg:h-[660px]"
      aria-label="Campus Highlights Carousel"
    >
      {/* Crossfade Campus Photography */}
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

      {/* Editorial Navy Contrast Scrim */}
      <div
        className="absolute inset-0 z-[2] bg-gradient-to-t from-navy-deep/92 via-navy-deep/45 to-navy-deep/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[2] bg-gradient-to-r from-navy-deep/85 via-navy-deep/40 to-transparent"
        aria-hidden="true"
      />

      {/* Editorial Copy */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-between px-4 pt-12 sm:px-6 lg:px-8">
        <div className="hidden items-center justify-end sm:flex">
          <p className="font-display text-[11px] font-medium tracking-[0.14em] text-white/80">
            Autonomous · NAAC “A+” Grade · Affiliated to Bharathiar University
          </p>
        </div>

        <div className="pb-10 lg:pb-12">
          <div key={activeSlide.id} className="animate-hero-text max-w-3xl">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
              {activeSlide.kicker}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4.6vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
              {activeSlide.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-base">
              {activeSlide.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigateSection(activeSlide.ctaTarget)}
                className="inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap bg-crimson px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-crimson-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenAnnouncements}
                className="whitespace-nowrap border-b border-gold-light/70 pb-1 font-display text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:text-gold-light"
              >
                Latest Announcements
              </button>
            </div>
          </div>

          {/* Architectural Bottom Rail */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-5">
              <div className="font-display text-xs font-medium tabular-nums text-white/70">
                <span className="text-sm font-bold text-white">{formatNum(activeIndex)}</span>
                <span className="mx-1.5 text-white/40">/</span>
                {formatNum(total - 1)}
              </div>

              {/* Hairline Progress Segments */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
                {HERO_SLIDES.map((s, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${idx + 1}: ${s.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative h-[2px] overflow-hidden bg-white/30 transition-all duration-200 ${
                        isActive ? 'w-12' : 'w-5 hover:bg-white/60'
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

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="flex h-8 w-8 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-navy-deep"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                  className="flex h-8 w-8 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-navy-deep"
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
                  className="flex h-8 w-8 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-navy-deep"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Sharp Horizontal Next Slide Preview */}
            <button
              type="button"
              onClick={goNext}
              className="hidden items-center gap-3.5 border border-white/25 bg-navy-deep/70 p-1.5 pr-4 text-left backdrop-blur-sm transition-colors duration-150 hover:bg-white hover:text-navy-deep md:flex group"
            >
              <img
                src={nextSlide.image}
                alt={nextSlide.nextLabel}
                className={`h-11 w-16 shrink-0 object-cover ${nextSlide.imagePosition}`}
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0 max-w-[200px]">
                <div className="font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-light group-hover:text-crimson tabular-nums">
                  Up Next · {formatNum(nextIndex)}
                </div>
                <div className="truncate font-display text-xs font-bold text-white group-hover:text-navy-deep">
                  {activeSlide.nextLabel}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
