import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Megaphone,
  Phone,
  Users,
} from 'lucide-react';
import { InstagramIcon } from '../../Components/SocialIcons';
import { RecruiterLogoMark } from '../../Components/RecruiterLogos';
import Hero from './Hero';
import { useCountUp, useScrollReveal } from '../../hooks/useScrollReveal';
import {
  CONTACT_INFO,
  COURSES_DATA,
  IMAGES,
  MEDIA_ITEMS,
  NEWS_ITEMS,
  NEWSROOM_CARDS,
  PLUM_STATS,
  RECRUITER_CATEGORIES,
  RECRUITER_DIRECTORY,
  SOCIAL_POSTS,
  TESTIMONIALS,
  WHY_SNMV_ITEMS,
} from '../../data/snmvData';

const TAB_KEYS = ['ug', 'pg', 'research'];

const STAT_ICONS = {
  graduation: GraduationCap,
  book: BookOpen,
  users: Users,
  building: Building2,
  award: Award,
};

function RichStatCard({ item, isVisible, delayClass }) {
  const Icon = STAT_ICONS[item.icon] || Award;
  const count = useCountUp(item.value, isVisible, 1250);
  const formatted = count.toLocaleString('en-IN');

  return (
    <div
      className={`reveal ${delayClass} group relative overflow-hidden rounded-2xl border border-line bg-white p-6 text-center shadow-[0_14px_34px_rgba(17,22,71,0.07)] transition-all duration-200 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_22px_48px_rgba(17,22,71,0.12)] ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Rich Top Royal-to-Gold Bar */}
      <div
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-navy via-navy-bright to-gold"
        aria-hidden="true"
      />
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-soft to-gold-pale text-navy ring-1 ring-gold/30 transition-transform duration-200 group-hover:scale-105">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-deep tabular-nums sm:text-[34px] leading-none">
        {formatted}
        <span className="text-crimson">{item.suffix}</span>
      </div>
      <div className="mt-2 h-[1px] w-10 mx-auto bg-gold/60" aria-hidden="true" />
      <p className="mt-2.5 text-xs font-semibold leading-snug text-ink-muted sm:text-[13px]">
        {item.label}
      </p>
    </div>
  );
}

export default function Home({
  activeCourseTab,
  onChangeCourseTab,
  onNavigateSection,
  onOpenAnnouncements,
  onOpenAdmission,
}) {
  const [newsSlide, setNewsSlide] = useState(0);
  const [showAllNews, setShowAllNews] = useState(false);
  const [showFullCourses, setShowFullCourses] = useState(false);
  const [showAllTestimonials, setShowAllTestimonials] = useState(false);
  const [showAllMedia, setShowAllMedia] = useState(false);
  const [recruiterFilter, setRecruiterFilter] = useState('All Partners');

  const [statsRef, statsVisible] = useScrollReveal({ threshold: 0.15 });
  const [highlightsRef, highlightsVisible] = useScrollReveal({ threshold: 0.12 });
  const [aboutRef, aboutVisible] = useScrollReveal({ threshold: 0.12 });
  const [coursesRef, coursesVisible] = useScrollReveal({ threshold: 0.1 });
  const [whyRef, whyVisible] = useScrollReveal({ threshold: 0.12 });
  const [socialRef, socialVisible] = useScrollReveal({ threshold: 0.1 });
  const [testRef, testVisible] = useScrollReveal({ threshold: 0.12 });
  const [recRef, recVisible] = useScrollReveal({ threshold: 0.1 });
  const [mediaRef, mediaVisible] = useScrollReveal({ threshold: 0.12 });

  const totalNewsPairs = Math.ceil(NEWSROOM_CARDS.length / 2);
  const visibleNewsCards = NEWSROOM_CARDS.slice(newsSlide * 2, newsSlide * 2 + 2);
  const displayedTestimonials = showAllTestimonials ? TESTIMONIALS : TESTIMONIALS.slice(0, 3);
  const displayedMedia = showAllMedia ? MEDIA_ITEMS : MEDIA_ITEMS.slice(0, 3);

  const filteredRecruiters =
    recruiterFilter === 'All Partners'
      ? RECRUITER_DIRECTORY
      : RECRUITER_DIRECTORY.filter((item) => item.category === recruiterFilter);

  const marqueeRecruiters = [...RECRUITER_DIRECTORY.slice(0, 12), ...RECRUITER_DIRECTORY.slice(0, 12)];

  const prevNews = () =>
    setNewsSlide((prev) => (prev - 1 + totalNewsPairs) % totalNewsPairs);
  const nextNews = () => setNewsSlide((prev) => (prev + 1) % totalNewsPairs);

  const upcomingNotices = NEWS_ITEMS.slice(0, 6);

  return (
    <main className="overflow-x-clip bg-white">
      {/* 1. Full-Bleed Animated Hero Carousel */}
      <Hero onNavigateSection={onNavigateSection} />

      {/* 2. REDESIGNED "SNMV at a Glance" — Rich 5-Card Architectural Showcase */}
      <section
        ref={statsRef}
        aria-label="Institution Key Figures"
        className="relative bg-white-gold-mist border-b border-line py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal mb-9 flex flex-col items-center text-center ${
              statsVisible ? 'is-visible' : ''
            }`}
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-7 rounded-full bg-gold" aria-hidden="true" />
              <span className="font-display text-xs font-bold tracking-[0.14em] text-crimson">
                SNMV AT A GLANCE
              </span>
              <span className="h-[2px] w-7 rounded-full bg-gold" aria-hidden="true" />
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-[-0.02em] text-navy-deep sm:text-3xl">
              Three Decades of Academic Excellence &amp; Student Success
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PLUM_STATS.map((item, idx) => (
              <RichStatCard
                key={item.id}
                item={item}
                isVisible={statsVisible}
                delayClass={`reveal-delay-${Math.min(idx + 1, 4)}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Highlights, News & Events (Balanced 8/4 Newsroom + Noticeboard) */}
      <section
        id="news"
        ref={highlightsRef}
        className="scroll-mt-24 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className={`reveal flex flex-col gap-2 ${highlightsVisible ? 'is-visible' : ''}`}>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-gold" aria-hidden="true" />
              <span className="font-display text-xs font-bold tracking-[0.14em] text-crimson">
                CAMPUS CHRONICLE
              </span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-navy-deep sm:text-[42px]">
              Highlights, News &amp; Events
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
            {/* Left: Framed White Newsroom Card Carousel */}
            <div
              className={`reveal reveal-delay-1 flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_22px_54px_rgba(17,22,71,0.08)] lg:col-span-8 ${
                highlightsVisible ? 'is-visible' : ''
              }`}
            >
              <div className="bg-hero-bar-gradient flex flex-wrap items-center justify-between gap-3 border-b-2 border-gold/80 px-6 py-4 text-white sm:px-7">
                <div className="font-display text-xs font-bold tracking-[0.14em] text-gold-light">
                  FROM THE NEWSROOM
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllNews((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-1.5 font-display text-xs font-bold text-navy transition-all duration-150 hover:bg-gold-pale hover:scale-[1.03]"
                >
                  <span>{showAllNews ? 'Show Highlights' : 'View all news'}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex-1 bg-card-white-gradient p-5 sm:p-7">
                <button
                  type="button"
                  onClick={prevNews}
                  aria-label="Previous news highlights"
                  className="absolute left-2.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-navy shadow-md transition-all duration-150 hover:border-navy hover:bg-navy hover:text-white hover:scale-105 sm:left-3"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextNews}
                  aria-label="Next news highlights"
                  className="absolute right-2.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-navy shadow-md transition-all duration-150 hover:border-navy hover:bg-navy hover:text-white hover:scale-105 sm:right-3"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>

                <div
                  key={newsSlide}
                  className="animate-slide-swap grid grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6"
                >
                  {visibleNewsCards.map((card) => (
                    <article
                      key={card.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-200 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_38px_rgba(17,22,71,0.1)]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-navy-soft">
                        <img
                          src={card.image}
                          alt={card.title}
                          className={`h-full w-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105 ${card.imagePosition}`}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <time className="font-display text-[11px] font-bold tracking-[0.08em] text-crimson tabular-nums">
                          {card.date}
                        </time>
                        <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-navy-deep line-clamp-2">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-muted line-clamp-3">
                          {card.excerpt}
                        </p>
                        <button
                          type="button"
                          onClick={onOpenAnnouncements}
                          className="mt-auto inline-flex items-center gap-1 pt-4 font-display text-xs font-bold text-navy transition-colors hover:text-crimson"
                        >
                          <span>Read announcement</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Pagination Dots */}
                <div className="mt-5 flex items-center justify-center gap-2">
                  {Array.from({ length: totalNewsPairs }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Show news slide ${idx + 1}`}
                      onClick={() => setNewsSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        newsSlide === idx ? 'w-7 bg-navy' : 'w-2 bg-line hover:bg-gold'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Rich White/Gold Noticeboard & Recent Dates Card */}
            <aside
              className={`reveal reveal-delay-2 flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_22px_54px_rgba(17,22,71,0.08)] lg:col-span-4 ${
                highlightsVisible ? 'is-visible' : ''
              }`}
            >
              <div className="bg-crimson-gradient flex items-center justify-between border-b-2 border-gold/80 px-6 py-4 text-white">
                <span className="font-display text-xs font-bold tracking-[0.14em]">
                  UPCOMING &amp; RECENT
                </span>
                <Megaphone className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </div>

              <div className="flex flex-1 flex-col divide-y divide-line px-6 py-2">
                {upcomingNotices.map((item) => (
                  <article key={item.id} className="py-3.5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-ink-subtle">
                      <Calendar className="h-3 w-3 text-crimson" aria-hidden="true" />
                      <time className="tabular-nums text-crimson font-bold">{item.date}</time>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>
                    <h3 className="mt-1 font-display text-sm font-bold leading-snug text-navy-deep">
                      {item.title}
                    </h3>
                  </article>
                ))}
              </div>

              <div className="border-t border-line bg-canvas-mist px-6 py-4">
                <button
                  type="button"
                  onClick={onOpenAnnouncements}
                  className="bg-navy-gradient flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full font-display text-xs font-bold text-white transition-transform duration-150 hover:scale-[1.02]"
                >
                  <span>Open Announcement Popup</span>
                  <ArrowRight className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>

          {/* Expandable Full News Archive */}
          {showAllNews && (
            <div className="animate-tab-fade mt-8 rounded-3xl border border-line bg-white-mist p-6 shadow-[0_14px_38px_rgba(17,22,71,0.06)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <h3 className="font-display text-xl font-extrabold text-navy">
                  All Campus News &amp; Updates ({NEWS_ITEMS.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAllNews(false)}
                  className="font-display text-xs font-bold text-crimson hover:underline"
                >
                  Collapse archive
                </button>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-x-8 md:grid-cols-2">
                {NEWS_ITEMS.map((item) => (
                  <article
                    key={item.id}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-3.5"
                  >
                    <div className="min-w-0">
                      <h4 className="font-display text-sm font-bold text-ink">{item.title}</h4>
                      <p className="text-xs text-ink-subtle">{item.category}</p>
                    </div>
                    <time className="shrink-0 whitespace-nowrap font-display text-xs font-bold text-crimson tabular-nums">
                      {item.date}
                    </time>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. About SNMV */}
      <section
        id="about"
        ref={aboutRef}
        className="scroll-mt-24 bg-white-gold-mist border-y border-line py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div
              className={`reveal flex flex-col justify-center lg:col-span-7 ${
                aboutVisible ? 'is-visible' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-gold" aria-hidden="true" />
                <p className="font-display text-xs font-bold tracking-[0.14em] text-crimson">
                  ABOUT OUR INSTITUTION
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy-deep sm:text-[40px]">
                Shri Nehru Maha Vidyalaya (SNMV)
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.78] text-ink-muted max-w-[68ch]">
                <p>
                  Shri Nehru Maha Vidyalaya (SNMV) College of Arts &amp; Science was promoted in
                  1989, the silver jubilee year of CWA (Coimbatore Welfare Association). It is
                  located in a serene campus of 50 acres at Malumachampatti, near the famous
                  Eachanari temple on Coimbatore-Pollachi national highway.
                </p>
                <p>
                  The untiring efforts of CWA have enabled Shri Nehru Maha Vidyalaya (SNMV) to
                  blossom into a centre of learning. Today, it offers rich array of UG and PG
                  programmes along with Research and Doctoral programmes complemented by fourteen
                  value addition courses sponsored by the UGC. The present strength of the college
                  is 3231 students and 147 teaching faculty members &amp; 100 non teaching staff
                  members. The college is approved by AICTE and is affiliated to Bharathiar
                  University.
                </p>
                <p>
                  The aim of Shri Nehru Maha Vidyalaya (SNMV) is to promote student development
                  through value based education. The college strongly believes in enhancing the
                  positive growth of youth in order to establish them as citizens who can make the
                  world a better place. It also aspires to foster the development of the myriad
                  cultures and traditions that India proudly nurtures. On the whole, the college
                  intends to ensure that any student, who enters its portals, emerges holistically
                  and socially capable.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3">
                <div>
                  <div className="font-display text-lg font-extrabold text-navy tabular-nums">
                    Estd. 1989
                  </div>
                  <div className="text-xs text-ink-muted">Silver Jubilee of CWA</div>
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold text-navy">
                    AICTE Approved
                  </div>
                  <div className="text-xs text-ink-muted">Bharathiar University</div>
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold text-crimson">
                    NAAC “A+” Grade
                  </div>
                  <div className="text-xs text-ink-muted">Autonomous Institution</div>
                </div>
              </div>
            </div>

            <div
              className={`reveal reveal-delay-2 lg:col-span-5 ${
                aboutVisible ? 'is-visible' : ''
              }`}
            >
              <div className="h-full rounded-3xl border border-line bg-white p-2.5 shadow-[0_24px_56px_rgba(17,22,71,0.12)]">
                <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl bg-navy">
                  <img
                    src={IMAGES.campusCourtyard}
                    alt="Serene colonnades and green courtyard at SNMV College"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-smooth hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/92 via-navy-deep/40 to-transparent p-6"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="font-display text-[11px] font-bold tracking-[0.12em] text-gold-light">
                      MALUMACHAMPATTI · COIMBATORE
                    </p>
                    <p className="mt-1 font-display text-lg font-bold">
                      Service to Humanity — CWA Heritage Since 1964
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Courses Offered */}
      <section
        id="courses"
        ref={coursesRef}
        className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${
              coursesVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-gold" aria-hidden="true" />
                <p className="font-display text-xs font-bold tracking-[0.14em] text-crimson">
                  ACADEMIC PORTFOLIO
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy-deep sm:text-[40px]">
                Courses Offered
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
                Approved by AICTE and affiliated to Bharathiar University, complemented by fourteen
                UGC-sponsored value addition courses.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowFullCourses((prev) => !prev)}
              className="bg-crimson-gradient inline-flex min-h-[44px] items-center gap-2 self-start whitespace-nowrap rounded-full px-5 py-2.5 font-display text-xs font-bold text-white shadow-[0_10px_24px_rgba(217,27,34,0.28)] transition-transform duration-150 hover:scale-[1.03] md:self-auto"
            >
              <span>{showFullCourses ? 'Show Tabbed View' : 'View Full Courses'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {!showFullCourses && (
            <div className="mt-8 flex w-fit flex-wrap items-center gap-1 rounded-full border border-line bg-canvas-mist p-1.5">
              {TAB_KEYS.map((key) => {
                const isActive = activeCourseTab === key;
                const count = COURSES_DATA[key].groups.reduce(
                  (acc, g) => acc + g.items.length,
                  0
                );
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onChangeCourseTab(key)}
                    className={`whitespace-nowrap rounded-full px-5 py-2 font-display text-xs font-bold transition-all duration-200 sm:text-sm ${
                      isActive
                        ? 'bg-navy-gradient text-white shadow-sm'
                        : 'text-ink-muted hover:text-navy hover:bg-white'
                    }`}
                  >
                    {COURSES_DATA[key].label}{' '}
                    <span
                      className={`ml-1 tabular-nums text-[11px] ${
                        isActive ? 'text-gold-light' : 'text-ink-subtle'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div
            key={showFullCourses ? 'all' : activeCourseTab}
            className="animate-tab-fade mt-8 space-y-10"
          >
            {(showFullCourses ? TAB_KEYS : [activeCourseTab]).map((key) => {
              const section = COURSES_DATA[key];
              return (
                <div key={key}>
                  {showFullCourses && (
                    <div className="mb-5 flex items-baseline justify-between border-b border-line pb-3">
                      <h3 className="font-display text-2xl font-extrabold text-navy">
                        {section.label}
                      </h3>
                      <span className="font-display text-xs font-bold text-crimson tabular-nums">
                        {section.groups.reduce((acc, g) => acc + g.items.length, 0)} Programmes
                      </span>
                    </div>
                  )}

                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      section.groups.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
                    }`}
                  >
                    {section.groups.map((group) => (
                      <div
                        key={group.title}
                        className="bg-card-white-gradient rounded-3xl border border-line border-t-4 border-t-navy p-6 shadow-[0_12px_32px_rgba(17,22,71,0.05)] transition-shadow duration-200 hover:shadow-[0_18px_42px_rgba(17,22,71,0.09)] sm:p-8"
                      >
                        <div className="flex items-baseline justify-between border-b border-line pb-3.5">
                          <h4 className="font-display text-lg font-extrabold text-navy-deep">
                            {group.title}
                          </h4>
                          <span className="font-display text-xs font-bold text-gold-deep tabular-nums">
                            {group.items.length} courses
                          </span>
                        </div>
                        <ul
                          className={`mt-5 grid gap-x-6 gap-y-2.5 ${
                            section.groups.length === 1
                              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                              : 'grid-cols-1 sm:grid-cols-2'
                          }`}
                        >
                          {group.items.map((course) => (
                            <li
                              key={course}
                              className="group flex items-center justify-between border-b border-line/80 pb-2 text-sm font-medium text-ink transition-colors hover:text-navy"
                            >
                              <span>{course}</span>
                              <button
                                type="button"
                                onClick={onOpenAdmission}
                                aria-label={`Enquire about ${course}`}
                                className="text-crimson opacity-0 transition-all duration-150 group-hover:opacity-100 focus-visible:opacity-100"
                              >
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Our Top Recruiters — Upgraded with Real Inline SVG Corporate Logos & Marquee */}
      <section
        id="recruiters"
        ref={recRef}
        className="scroll-mt-24 bg-white-mist border-y border-line py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col items-center text-center ${
              recVisible ? 'is-visible' : ''
            }`}
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-7 rounded-full bg-gold" aria-hidden="true" />
              <p className="font-display text-xs font-bold tracking-[0.14em] text-crimson">
                PLACEMENT NETWORK
              </p>
              <span className="h-[2px] w-7 rounded-full bg-gold" aria-hidden="true" />
            </div>
            <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy-deep sm:text-[42px]">
              Our Top Recruiters
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
              Leading organizations across Information Technology, Banking, Consulting,
              Manufacturing, and Financial Services recruit graduates from SNMV.
            </p>

            {/* Category Filter Controls */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-line bg-white p-1.5 shadow-sm">
              {RECRUITER_CATEGORIES.map((category) => {
                const isActive = recruiterFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setRecruiterFilter(category)}
                    className={`whitespace-nowrap rounded-full px-4 py-1.5 font-display text-xs font-bold transition-all duration-150 ${
                      isActive
                        ? 'bg-navy-gradient text-white shadow-sm'
                        : 'text-ink-muted hover:bg-navy-soft hover:text-navy'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Corporate Logo Card Grid */}
          <div
            key={recruiterFilter}
            className={`animate-tab-fade mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6`}
          >
            {filteredRecruiters.map((company) => (
              <div
                key={company.name}
                className="group flex min-h-[108px] flex-col items-center justify-center rounded-2xl border border-line bg-white px-4 py-5 text-center shadow-[0_6px_18px_rgba(17,22,71,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_14px_30px_rgba(17,22,71,0.1)]"
              >
                <div className="flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <RecruiterLogoMark name={company.name} />
                </div>
                <span className="mt-2.5 text-[11px] font-medium text-ink-subtle">
                  {company.subtitle}
                </span>
              </div>
            ))}
          </div>

          {/* Smooth Auto-Scrolling Logo Marquee Ribbon */}
          <div className="marquee-wrapper relative mt-10 overflow-hidden rounded-2xl border border-line bg-white py-5 shadow-[0_8px_24px_rgba(17,22,71,0.05)]">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent"
              aria-hidden="true"
            />
            <div className="animate-marquee items-center gap-12 px-6">
              {marqueeRecruiters.map((company, idx) => (
                <div
                  key={`${company.name}-${idx}`}
                  className="shrink-0 opacity-85 transition-opacity hover:opacity-100"
                >
                  <RecruiterLogoMark name={company.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Why Shri Nehru Maha Vidyalaya (SNMV)? */}
      <section
        id="why-snmv"
        ref={whyRef}
        className="scroll-mt-24 bg-navy-gradient relative overflow-hidden py-16 text-white sm:py-20 lg:py-24"
      >
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div className={`reveal ${whyVisible ? 'is-visible' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 rounded-full bg-gold" aria-hidden="true" />
                  <p className="font-display text-xs font-bold tracking-[0.14em] text-gold-light">
                    INSTITUTIONAL ADVANTAGE
                  </p>
                </div>
                <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                  Why Shri Nehru Maha Vidyalaya (SNMV)?
                </h2>
              </div>

              <div className="mt-8 space-y-4">
                {WHY_SNMV_ITEMS.map((item, idx) => (
                  <div
                    key={item.index}
                    className={`reveal reveal-delay-${idx + 1} grid grid-cols-1 gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm transition-colors hover:bg-white/[0.11] sm:grid-cols-12 sm:gap-5 ${
                      whyVisible ? 'is-visible' : ''
                    }`}
                  >
                    <div className="font-display text-2xl font-extrabold text-gold-light tabular-nums sm:col-span-2">
                      {item.index}
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-gold-light">
                        {item.subtitle}
                      </p>
                      <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-white/80">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`reveal reveal-delay-2 lg:col-span-5 ${whyVisible ? 'is-visible' : ''}`}>
              <div className="h-full rounded-3xl border border-white/25 bg-white/10 p-2.5 backdrop-blur-sm">
                <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl bg-navy-deep">
                  <img
                    src={IMAGES.libraryIas}
                    alt="SNMV IAS Academy reference library and reading hall"
                    className="h-full w-full scale-[1.18] object-cover object-bottom"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-deep/92 via-navy-deep/45 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-display text-[11px] font-bold tracking-[0.12em] text-gold-light">
                      STUDENT SUPPORT
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-white">
                      Free IAS Coaching &amp; Active Science Club
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SNMV On Social Media */}
      <section
        id="social"
        ref={socialRef}
        className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
              socialVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-gold" aria-hidden="true" />
                <p className="font-display text-xs font-bold tracking-[0.14em] text-crimson">
                  LIFE @ SNMV
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy-deep sm:text-[40px]">
                Shri Nehru Maha Vidyalaya On Social Media
              </h2>
            </div>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="bg-navy-gradient inline-flex min-h-[44px] items-center gap-2 self-start whitespace-nowrap rounded-full px-5 py-2.5 font-display text-xs font-bold text-white shadow-md transition-transform duration-150 hover:scale-[1.03] sm:self-auto"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-gold-light" />
              <span>View on Instagram</span>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_POSTS.map((post, idx) => (
              <a
                key={post.id}
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className={`reveal reveal-delay-${(idx % 4) + 1} group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-[0_12px_28px_rgba(17,22,71,0.08)] ${
                  socialVisible ? 'is-visible' : ''
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-navy">
                  {post.image ? (
                    <>
                      <img
                        src={post.image}
                        alt={post.title}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105 ${post.imagePosition}`}
                        referrerPolicy="no-referrer"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-navy-deep/92 via-navy-deep/25 to-transparent"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col justify-between p-5 ${
                        post.tone === 'gold'
                          ? 'bg-gradient-to-br from-[#8D6C2D] via-[#22297A] to-[#111647]'
                          : 'bg-gradient-to-br from-[#D91B22] via-[#22297A] to-[#111647]'
                      }`}
                    >
                      <InstagramIcon className="h-5 w-5 text-gold-light" />
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <div className="flex items-center justify-between text-[11px] font-medium text-gold-light">
                      <span>instagram</span>
                      <span className="opacity-90">{post.handle}</span>
                    </div>
                    <h3 className="mt-1 font-display text-sm font-bold leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-white/80">{post.caption}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Valued Testimonials */}
      <section
        id="testimonials"
        ref={testRef}
        className="scroll-mt-24 bg-white-gold-mist border-y border-line py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
              testVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-gold" aria-hidden="true" />
                <p className="font-display text-xs font-bold tracking-[0.14em] text-crimson">
                  COMMUNITY VOICES
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy-deep sm:text-[40px]">
                Valued Testimonials
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAllTestimonials((prev) => !prev)}
              className="inline-flex min-h-[42px] items-center gap-2 self-start whitespace-nowrap rounded-full border border-navy/25 bg-white px-5 py-2.5 font-display text-xs font-bold text-navy transition-colors hover:bg-navy hover:text-white sm:self-auto"
            >
              <span>{showAllTestimonials ? 'Show Less' : 'View All'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {displayedTestimonials.map((item, idx) => (
              <blockquote
                key={item.name}
                className={`reveal reveal-delay-${(idx % 3) + 1} flex flex-col justify-between rounded-3xl border border-line border-t-4 border-t-gold bg-white p-7 shadow-[0_14px_34px_rgba(17,22,71,0.06)] transition-transform duration-200 hover:-translate-y-1 ${
                  testVisible ? 'is-visible' : ''
                }`}
              >
                <p className="text-[15px] leading-relaxed text-ink">“{item.quote}”</p>
                <footer className="mt-6 border-t border-line pt-4">
                  <div className="font-display text-sm font-extrabold text-navy">{item.name}</div>
                  <div className="mt-0.5 text-xs text-ink-muted">
                    {item.role} <span aria-hidden="true">·</span> {item.org}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. SNMV @ Media */}
      <section
        id="media"
        ref={mediaRef}
        className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${
              mediaVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-gold" aria-hidden="true" />
                <p className="font-display text-xs font-bold tracking-[0.14em] text-crimson">
                  PRESS &amp; COVERAGE
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy-deep sm:text-[40px]">
                SNMV @ Media
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAllMedia((prev) => !prev)}
              className="inline-flex min-h-[42px] items-center gap-2 self-start whitespace-nowrap rounded-full border border-navy/25 bg-white px-5 py-2.5 font-display text-xs font-bold text-navy transition-colors hover:bg-navy hover:text-white sm:self-auto"
            >
              <span>{showAllMedia ? 'Show Less' : 'View More'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {displayedMedia.map((item, idx) => (
              <article
                key={item.id}
                className={`reveal reveal-delay-${(idx % 3) + 1} group overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-[0_14px_34px_rgba(17,22,71,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(17,22,71,0.11)] ${
                  mediaVisible ? 'is-visible' : ''
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-navy-soft">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105 ${item.imagePosition}`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle">
                    <span className="font-bold text-crimson">{item.source}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-navy-deep">
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Rich Navy-to-Crimson Admissions Contact Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#111647] via-[#22297A] to-[#B0141A] py-14 text-white sm:py-16 border-t-2 border-gold/80">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="font-display text-xs font-bold tracking-[0.14em] text-gold-light">
              FOR ADMISSIONS CONTACT
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl tabular-nums">
              {CONTACT_INFO.admissionPhones.join(' · ')}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/85">
              Speak directly with our admissions office for guidance on UG, PG, MBA, Ph.D
              programmes, scholarships, and hostel facilities.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenAdmission}
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3 font-display text-sm font-bold text-navy shadow-lg transition-all duration-150 hover:bg-gold-pale hover:scale-[1.03]"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4 text-crimson" aria-hidden="true" />
            </button>
            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-full border border-white/40 px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-white/15 tabular-nums"
            >
              <Phone className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span>Call {CONTACT_INFO.admissionPhones[0]}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
