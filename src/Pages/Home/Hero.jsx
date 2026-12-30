import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import CampusVideoModal from '../../Components/CampusVideoModal';
import { HERO_VIDEO } from '../../data/snmvData';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Hero({
  onNavigateSection,
  onOpenAnnouncements,
  onOpenAdmission,
}) {
  const videoRef = useRef(null);
  const [isPaused, setIsPaused] = useState(() => prefersReducedMotion());
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(HERO_VIDEO.duration);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const chapters = HERO_VIDEO.chapters;

  // Determine active chapter based on live video playback timestamp
  const activeIndex = Math.max(
    0,
    chapters.findIndex((ch) => currentTime >= ch.start && currentTime < ch.end)
  );
  const activeChapter = chapters[activeIndex] || chapters[0];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPaused || videoModalOpen) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay may be blocked in strict environments; poster stays visible.
      });
    }
  }, [isPaused, videoModalOpen]);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setCurrentTime(video.currentTime);
  }, []);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    setDuration(video.duration);
  }, []);

  const handleTogglePlay = () => {
    setIsPaused((prev) => !prev);
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setCurrentTime(0);
    setIsPaused(false);
    video.play().catch(() => {});
  };

  const handleSeekChapter = (startSeconds) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = startSeconds;
    setCurrentTime(startSeconds);
    if (isPaused) {
      setIsPaused(false);
    }
  };

  const formatNum = (num) => String(num + 1).padStart(2, '0');
  const formatClock = (sec) => {
    const whole = Math.max(0, Math.floor(sec));
    const mins = Math.floor(whole / 60);
    const rem = whole % 60;
    return `${mins}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <section
      id="home"
      className="relative h-[78vh] min-h-[560px] max-h-[820px] w-full overflow-hidden bg-navy-deep"
      aria-label="SNMV Campus Video Flash Screen"
    >
      {/* Full-Bleed Autoplay College Video */}
      <video
        ref={videoRef}
        src={HERO_VIDEO.src}
        poster={HERO_VIDEO.poster}
        autoPlay={!isPaused}
        muted
        loop
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Editorial Navy Contrast Scrims */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-navy-deep/92 via-navy-deep/40 to-navy-deep/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-navy-deep/85 via-navy-deep/35 to-transparent"
        aria-hidden="true"
      />

      {/* Foreground Copy & Synced Video Timeline */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-between px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 font-display text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-light">
            <span>Campus Film</span>
            <span className="text-white/35" aria-hidden="true">
              /
            </span>
            <span className="tabular-nums text-white/80">
              {formatClock(currentTime)} — {formatClock(duration)}
            </span>
          </div>

          <p className="hidden font-display text-[11px] font-medium tracking-[0.14em] text-white/80 md:block">
            Autonomous · NAAC “A+” Grade · Affiliated to Bharathiar University
          </p>
        </div>

        <div className="pb-9 lg:pb-12">
          <div key={activeChapter.id} className="animate-hero-text max-w-3xl">
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
              {activeChapter.kicker}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4.7vw,4.2rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
              {activeChapter.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-base">
              {activeChapter.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => onNavigateSection('#courses')}
                className="inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap bg-crimson px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-crimson-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
              >
                <span>Explore Programmes</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {onOpenAdmission && (
                <button
                  type="button"
                  onClick={() => onOpenAdmission()}
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap border border-white/40 bg-navy-deep/45 px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-navy-deep"
                >
                  <span>Admission Enquiry</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenAnnouncements}
                className="whitespace-nowrap border-b border-gold-light/70 pb-1 font-display text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:text-gold-light"
              >
                Announcements
              </button>
            </div>
          </div>

          {/* Architectural Live Video Control & Chapter Rail */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/20 pt-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <div className="font-display text-xs font-medium tabular-nums text-white/75">
                <span className="text-sm font-bold text-white">{formatNum(activeIndex)}</span>
                <span className="mx-1.5 text-white/40">/</span>
                {formatNum(chapters.length - 1)}
              </div>

              {/* Interactive Video Chapter Progress Bars */}
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Campus film chapters"
              >
                {chapters.map((chapter, idx) => {
                  const isActive = idx === activeIndex;
                  const segDuration = Math.max(0.1, chapter.end - chapter.start);
                  const fillRatio =
                    currentTime >= chapter.end
                      ? 1
                      : currentTime <= chapter.start
                      ? 0
                      : (currentTime - chapter.start) / segDuration;

                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Jump to ${chapter.label}`}
                      onClick={() => handleSeekChapter(chapter.start)}
                      className={`group relative h-[3px] overflow-hidden bg-white/25 transition-all duration-200 ${
                        isActive ? 'w-12 sm:w-14' : 'w-5 hover:bg-white/50 sm:w-7'
                      }`}
                    >
                      <span
                        className="block h-full origin-left bg-gold-light transition-transform duration-150"
                        style={{ transform: `scaleX(${fillRatio})` }}
                      />
                    </button>
                  );
                })}
              </div>

              <span className="hidden font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-white/80 sm:inline">
                {activeChapter.label}
              </span>
            </div>

            {/* Video Playback Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPaused ? 'Play campus video' : 'Pause campus video'}
                className="inline-flex h-9 items-center gap-1.5 border border-white/25 bg-navy-deep/50 px-3 font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-navy-deep"
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{isPaused ? 'Play' : 'Pause'}</span>
              </button>

              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay campus video"
                className="flex h-9 w-9 items-center justify-center border border-white/25 bg-navy-deep/50 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-navy-deep"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="inline-flex h-9 items-center gap-2 border border-gold/60 bg-navy-deep/65 px-3.5 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-gold-light backdrop-blur-sm transition-colors hover:bg-gold hover:text-navy-deep"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Watch Campus Film</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <CampusVideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
      />
    </section>
  );
}
