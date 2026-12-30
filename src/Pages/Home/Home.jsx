import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Newspaper,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { InstagramIcon } from '../../Components/SocialIcons';
import { RecruiterLogoMark } from '../../Components/RecruiterLogos';
import GalleryLightbox from '../../Components/GalleryLightbox';
import MediaReleaseModal from '../../Components/MediaReleaseModal';
import Hero from './Hero';
import { useCountUp, useScrollReveal } from '../../hooks/useScrollReveal';
import {
  CONTACT_INFO,
  COURSES_DATA,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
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

const COURSE_TABS = [
  { key: 'all', label: 'All Programmes' },
  { key: 'ug', label: 'UG Programmes' },
  { key: 'pg', label: 'PG Programmes' },
  { key: 'research', label: 'Research (Ph.D)' },
];

const FEEDBACK_TABS = [
  { key: 'all', label: 'All Voices' },
  { key: 'student', label: 'Student Feedback' },
  { key: 'alumni', label: 'Alumni Feedback' },
];

function LedgerStat({ item, isVisible }) {
  const count = useCountUp(item.value, isVisible, 1200);
  const formatted = count.toLocaleString('en-IN');

  return (
    <div className="group relative px-6 py-8 transition-colors duration-200 hover:bg-white sm:px-7 lg:py-10">
      <div
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 ease-smooth group-hover:scale-x-100"
        aria-hidden="true"
      />
      <div className="font-serif text-[38px] font-semibold leading-none tracking-[-0.025em] text-navy-deep tabular-nums sm:text-[42px]">
        {formatted}
        {item.suffix && (
          <span
            className={
              item.suffix.trim() === '+'
                ? 'text-crimson font-normal ml-0.5'
                : 'ml-1.5 font-sans text-lg font-medium text-ink-muted'
            }
          >
            {item.suffix.trim()}
          </span>
        )}
      </div>
      <div className="mt-3 font-display text-[13px] font-bold text-ink">{item.label}</div>
    </div>
  );
}

export default function Home({
  activeCourseTab,
  onChangeCourseTab,
  activeFeedbackTab = 'all',
  onChangeFeedbackTab,
  onNavigateSection,
  onOpenAnnouncements,
  onOpenAdmission,
}) {
  const [leadIdx, setLeadIdx] = useState(0);
  const [showAllNews, setShowAllNews] = useState(false);
  const [courseSearch, setCourseSearch] = useState('');
  const [recruiterFilter, setRecruiterFilter] = useState('All Partners');
  const [galleryCategory, setGalleryCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const [showAllMedia, setShowAllMedia] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);

  const [statsRef, statsVisible] = useScrollReveal({ threshold: 0.15 });
  const [newsRef, newsVisible] = useScrollReveal({ threshold: 0.1 });
  const [aboutRef, aboutVisible] = useScrollReveal({ threshold: 0.12 });
  const [coursesRef, coursesVisible] = useScrollReveal({ threshold: 0.1 });
  const [whyRef, whyVisible] = useScrollReveal({ threshold: 0.12 });
  const [recRef, recVisible] = useScrollReveal({ threshold: 0.1 });
  const [galleryRef, galleryVisible] = useScrollReveal({ threshold: 0.08 });
  const [socialRef, socialVisible] = useScrollReveal({ threshold: 0.1 });
  const [quoteRef, quoteVisible] = useScrollReveal({ threshold: 0.12 });
  const [mediaRef, mediaVisible] = useScrollReveal({ threshold: 0.1 });

  const effectiveTab = courseSearch.trim() ? 'all' : activeCourseTab;

  const allFlatCourses = useMemo(() => {
    const list = [];
    ['ug', 'pg', 'research'].forEach((tier) => {
      COURSES_DATA[tier].groups.forEach((group) => {
        group.items.forEach((name) => {
          list.push({
            name,
            tier,
            tierLabel: COURSES_DATA[tier].label,
            group: group.title,
          });
        });
      });
    });
    return list;
  }, []);

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    return allFlatCourses.filter((c) => {
      const matchTab = effectiveTab === 'all' || c.tier === effectiveTab;
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.tierLabel.toLowerCase().includes(q);
      return matchTab && matchQuery;
    });
  }, [allFlatCourses, effectiveTab, courseSearch]);

  const filteredRecruiters =
    recruiterFilter === 'All Partners'
      ? RECRUITER_DIRECTORY
      : RECRUITER_DIRECTORY.filter((item) => item.category === recruiterFilter);

  const marqueeRecruiters = useMemo(
    () => [...RECRUITER_DIRECTORY.slice(0, 12), ...RECRUITER_DIRECTORY.slice(0, 12)],
    []
  );

  const filteredGallery = useMemo(
    () =>
      galleryCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === galleryCategory),
    [galleryCategory]
  );

  const filteredTestimonials = useMemo(
    () =>
      activeFeedbackTab === 'all'
        ? TESTIMONIALS
        : TESTIMONIALS.filter((item) => item.audience === activeFeedbackTab),
    [activeFeedbackTab]
  );

  const safeQuoteIdx =
    filteredTestimonials.length > 0
      ? Math.min(activeQuoteIdx, filteredTestimonials.length - 1)
      : 0;
  const activeQuote = filteredTestimonials[safeQuoteIdx] || TESTIMONIALS[0];

  const leadStory = NEWSROOM_CARDS[leadIdx];
  const subStories = [
    NEWSROOM_CARDS[(leadIdx + 1) % NEWSROOM_CARDS.length],
    NEWSROOM_CARDS[(leadIdx + 2) % NEWSROOM_CARDS.length],
  ];
  const noticeItems = showAllNews ? NEWS_ITEMS : NEWS_ITEMS.slice(0, 8);
  const displayedMedia = showAllMedia ? MEDIA_ITEMS : MEDIA_ITEMS.slice(0, 3);

  const handleNextLead = () =>
    setLeadIdx((prev) => (prev + 1) % NEWSROOM_CARDS.length);
  const handlePrevLead = () =>
    setLeadIdx((prev) => (prev - 1 + NEWSROOM_CARDS.length) % NEWSROOM_CARDS.length);

  return (
    <main className="overflow-x-clip bg-canvas">
      {/* 1. Full-Bleed College Video Flash Screen */}
      <Hero
        onNavigateSection={onNavigateSection}
        onOpenAnnouncements={onOpenAnnouncements}
        onOpenAdmission={onOpenAdmission}
      />

      {/* 2. Architectural Institutional Ledger */}
      <section
        ref={statsRef}
        aria-label="Key Institutional Figures"
        className="bg-surface-mist border-b border-line-strong/80"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-line border-x border-line bg-white/60 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {PLUM_STATS.map((item) => (
              <LedgerStat key={item.id} item={item} isVisible={statsVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Broadsheet Newsroom — Highlights, News & Events */}
      <section
        id="news"
        ref={newsRef}
        className="scroll-mt-24 bg-canvas py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col justify-between gap-4 border-b border-line-strong pb-6 sm:flex-row sm:items-end ${
              newsVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                01 · Campus Chronicle
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.02em] text-navy-deep sm:text-[42px]">
                Highlights, News &amp; Events
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrevLead}
                  aria-label="Previous featured story"
                  className="flex h-9 w-9 items-center justify-center border border-line-strong text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextLead}
                  aria-label="Next featured story"
                  className="flex h-9 w-9 items-center justify-center border border-line-strong text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowAllNews((prev) => !prev)}
                className="inline-flex items-center gap-1.5 border-b border-navy pb-1 font-display text-xs font-bold uppercase tracking-[0.06em] text-navy transition-colors hover:border-crimson hover:text-crimson"
              >
                <span>{showAllNews ? 'Show Recent' : 'View All News'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 cols: Lead Story + 2 Sub-stories */}
            <div className="lg:col-span-7">
              <article key={leadStory.id} className="animate-content-fade group">
                <div className="aspect-[16/9] w-full overflow-hidden bg-canvas-mist">
                  <img
                    src={leadStory.image}
                    alt={leadStory.title}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03] ${leadStory.imagePosition}`}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-xs text-ink-subtle">
                  <span className="font-display font-bold uppercase tracking-[0.08em] text-crimson tabular-nums">
                    {leadStory.date}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>Featured Dispatch</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-navy-deep sm:text-3xl">
                  {leadStory.title}
                </h3>
                <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-ink-muted">
                  {leadStory.excerpt}
                </p>
                <button
                  type="button"
                  onClick={onOpenAnnouncements}
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.06em] text-navy transition-colors hover:text-crimson"
                >
                  <span>Read Full Notice</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </article>

              <div className="mt-9 grid grid-cols-1 gap-7 border-t border-line pt-8 sm:grid-cols-2">
                {subStories.map((story) => (
                  <article
                    key={story.id}
                    className="group cursor-pointer"
                    onClick={() => setLeadIdx(NEWSROOM_CARDS.findIndex((c) => c.id === story.id))}
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-canvas-mist">
                      <img
                        src={story.image}
                        alt={story.title}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.04] ${story.imagePosition}`}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <time className="mt-3 block font-display text-[11px] font-bold tracking-[0.08em] text-crimson tabular-nums">
                      {story.date}
                    </time>
                    <h4 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-navy-deep transition-colors group-hover:text-crimson">
                      {story.title}
                    </h4>
                  </article>
                ))}
              </div>
            </div>

            {/* Right 5 cols: Crisp Framed Campus Noticeboard */}
            <aside className="border border-line-strong bg-white p-6 shadow-[0_8px_24px_rgba(16,20,66,0.04)] lg:col-span-5 lg:p-7">
              <div className="flex items-center justify-between border-b-2 border-navy pb-3">
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-navy">
                  Campus Updates &amp; Archive
                </h3>
                <button
                  type="button"
                  onClick={onOpenAnnouncements}
                  className="font-display text-[11px] font-bold uppercase tracking-[0.06em] text-crimson hover:underline"
                >
                  Open Notices
                </button>
              </div>

              <div className="divide-y divide-line">
                {noticeItems.map((item) => (
                  <article key={item.id} className="group py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-display text-[14px] font-semibold leading-snug text-ink transition-colors group-hover:text-navy">
                        {item.title}
                      </h4>
                      <time className="shrink-0 whitespace-nowrap font-display text-[11px] font-bold text-crimson tabular-nums">
                        {item.date}
                      </time>
                    </div>
                    <p className="mt-1 text-xs text-ink-subtle">{item.category}</p>
                  </article>
                ))}
              </div>

              {!showAllNews && (
                <button
                  type="button"
                  onClick={() => setShowAllNews(true)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-line-strong py-3 font-display text-xs font-bold uppercase tracking-[0.08em] text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <span>Show All {NEWS_ITEMS.length} Updates</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Heritage Essay — About SNMV */}
      <section
        id="about"
        ref={aboutRef}
        className="scroll-mt-24 bg-surface-parchment border-y border-line py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left 5 cols: Title + Framed Photograph with Editorial Caption */}
            <div className={`reveal lg:col-span-5 ${aboutVisible ? 'is-visible' : ''}`}>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                02 · Heritage &amp; Purpose
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-navy-deep sm:text-[40px]">
                Shri Nehru Maha Vidyalaya
              </h2>
              <p className="mt-2 font-serif text-lg italic text-ink-muted">
                Coimbatore Welfare Association · Promoted in 1989
              </p>

              <figure className="mt-8">
                <div className="overflow-hidden border border-line-strong bg-white p-2">
                  <img
                    src={IMAGES.campusCourtyard}
                    alt="Central colonnade and courtyard at SNMV College, Malumachampatti"
                    className="aspect-[4/3] w-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 font-serif text-xs italic text-ink-subtle">
                  <span>Fig. 01 — Campus colonnade, Malumachampatti</span>
                  <span className="not-italic font-display text-[10.5px] uppercase tracking-[0.08em] tabular-nums">
                    50 Acres
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Right 7 cols: Essay Prose + Credentials Ledger */}
            <div
              className={`reveal reveal-delay-1 flex flex-col justify-center lg:col-span-7 lg:pl-6 ${
                aboutVisible ? 'is-visible' : ''
              }`}
            >
              <div className="space-y-5 text-[15.5px] leading-[1.82] text-ink-muted max-w-[65ch]">
                <p className="editorial-lead">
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

              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line-strong pt-7 sm:grid-cols-4">
                <div>
                  <dt className="font-display text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-subtle">
                    Status
                  </dt>
                  <dd className="mt-1 font-serif text-base font-semibold text-navy-deep">
                    Autonomous
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-subtle">
                    Accreditation
                  </dt>
                  <dd className="mt-1 font-serif text-base font-semibold text-crimson">
                    NAAC “A+” Grade
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-subtle">
                    Affiliation
                  </dt>
                  <dd className="mt-1 font-serif text-base font-semibold text-navy-deep">
                    Bharathiar Univ.
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-subtle">
                    Approval
                  </dt>
                  <dd className="mt-1 font-serif text-base font-semibold text-navy-deep">
                    AICTE Approved
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Searchable Programme Directory (with Subtle Education Backdrop Image) */}
      <section
        id="courses"
        ref={coursesRef}
        className="relative scroll-mt-24 overflow-hidden border-b border-line bg-canvas-deep py-16 sm:py-20 lg:py-24"
      >
        <img
          src={IMAGES.educationBackdrop}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.22] grayscale-[35%]"
          referrerPolicy="no-referrer"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#ECEFF3]/92 via-[#F0F2F6]/86 to-[#ECEFF3]/94"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col gap-6 border-b border-line-strong pb-6 lg:flex-row lg:items-end lg:justify-between ${
              coursesVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                03 · Academic Directory
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.02em] text-navy-deep sm:text-[42px]">
                Courses Offered
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
                Browse 39 UG, PG, and Research programmes complemented by fourteen UGC value
                addition courses. Click any programme to start an enquiry.
              </p>
            </div>

            {/* Live Search Field */}
            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                aria-hidden="true"
              />
              <input
                type="text"
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder="Search B.Sc, FinTech, MBA, Ph.D..."
                aria-label="Search courses offered"
                className="w-full border border-line-strong bg-white py-2.5 pl-10 pr-9 text-sm text-ink shadow-sm transition-colors focus:border-navy focus:outline-none"
              />
              {courseSearch && (
                <button
                  type="button"
                  onClick={() => setCourseSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-subtle hover:text-navy"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Crisp Underline Filter Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-line">
            <div className="flex flex-wrap items-center gap-6">
              {COURSE_TABS.map((tab) => {
                const isActive = effectiveTab === tab.key;
                const count =
                  tab.key === 'all'
                    ? allFlatCourses.length
                    : allFlatCourses.filter((c) => c.tier === tab.key).length;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setCourseSearch('');
                      onChangeCourseTab(tab.key);
                    }}
                    className={`relative whitespace-nowrap pb-3.5 font-display text-xs font-bold uppercase tracking-[0.06em] transition-colors sm:text-[12.5px] ${
                      isActive ? 'text-navy' : 'text-ink-subtle hover:text-navy'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="ml-1.5 font-normal tabular-nums text-ink-subtle">
                      ({count})
                    </span>
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-crimson" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="pb-3.5 text-xs text-ink-subtle tabular-nums">
              Showing {filteredCourses.length} of {allFlatCourses.length}
            </div>
          </div>

          {/* Hairline-Ruled 3-Column Index */}
          {filteredCourses.length > 0 ? (
            <div
              key={`${effectiveTab}-${courseSearch}`}
              className="animate-content-fade mt-4 grid grid-cols-1 gap-x-8 gap-y-0 border border-line-strong/80 bg-white/85 px-4 backdrop-blur-[1px] sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8"
            >
              {filteredCourses.map((course) => (
                <button
                  key={course.name}
                  type="button"
                  onClick={() => onOpenAdmission(course.name)}
                  className="group flex items-center justify-between gap-4 border-b border-line py-4 text-left transition-colors hover:border-navy"
                >
                  <div className="min-w-0">
                    <div className="font-display text-[14.5px] font-bold text-ink transition-colors group-hover:text-navy">
                      {course.name}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-ink-subtle">
                      {course.group}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-line-strong transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crimson"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          ) : (
            <div className="border-b border-line py-14 text-center">
              <p className="font-serif text-xl text-navy-deep">
                No programmes matched “{courseSearch}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCourseSearch('');
                  onChangeCourseTab('all');
                }}
                className="mt-3 font-display text-xs font-bold uppercase tracking-[0.08em] text-crimson underline underline-offset-4"
              >
                Reset Directory Filter
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6. Dark Royal Navy Architectural Band — Why SNMV? (No blur blobs!) */}
      <section
        id="why-snmv"
        ref={whyRef}
        className="scroll-mt-24 bg-navy-architectural text-white"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:grid-cols-12">
          <div className="px-4 py-16 sm:px-6 sm:py-20 lg:col-span-7 lg:px-12 lg:py-24">
            <div className={`reveal ${whyVisible ? 'is-visible' : ''}`}>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light">
                04 · Institutional Advantage
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-white sm:text-[42px]">
                Why Shri Nehru Maha Vidyalaya?
              </h2>
            </div>

            <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
              {WHY_SNMV_ITEMS.map((item, idx) => (
                <div
                  key={item.index}
                  className={`reveal reveal-delay-${idx + 1} grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6 ${
                    whyVisible ? 'is-visible' : ''
                  }`}
                >
                  <div className="font-serif text-3xl font-medium text-gold-light tabular-nums sm:col-span-2">
                    {item.index}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-display text-xs font-semibold uppercase tracking-[0.06em] text-gold-light">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-white/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[360px] lg:col-span-5">
            <img
              src={IMAGES.libraryIas}
              alt="SNMV IAS Academy reference library and reading hall"
              className="h-full w-full scale-[1.12] object-cover object-bottom"
              referrerPolicy="no-referrer"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="font-display text-[10.5px] font-bold uppercase tracking-[0.14em] text-gold-light">
                Reading Hall &amp; Civil Services Wing
              </p>
              <p className="mt-1 font-serif text-xl italic text-white">
                Free IAS Coaching &amp; Active Science Club
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Top Recruiters — Architectural Hairline Corporate Logo Wall */}
      <section
        id="recruiters"
        ref={recRef}
        className="scroll-mt-24 bg-surface-mist py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col justify-between gap-6 border-b border-line-strong pb-6 lg:flex-row lg:items-end ${
              recVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                05 · Placement Network
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.02em] text-navy-deep sm:text-[42px]">
                Our Top Recruiters
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {RECRUITER_CATEGORIES.map((category) => {
                const isActive = recruiterFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setRecruiterFilter(category)}
                    className={`relative whitespace-nowrap pb-1.5 font-display text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                      isActive ? 'text-navy' : 'text-ink-subtle hover:text-navy'
                    }`}
                  >
                    <span>{category}</span>
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-crimson" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Razor-Sharp Border-Collapse Style Logo Grid */}
          <div
            key={recruiterFilter}
            className="animate-content-fade mt-10 grid grid-cols-2 border-l border-t border-line-strong bg-white sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {filteredRecruiters.map((company) => (
              <div
                key={company.name}
                className="group flex min-h-[112px] flex-col items-center justify-center border-b border-r border-line-strong px-4 py-6 text-center transition-colors duration-150 hover:bg-canvas-mist"
              >
                <div className="transition-transform duration-200 group-hover:scale-105">
                  <RecruiterLogoMark name={company.name} />
                </div>
                <span className="mt-2.5 text-[11px] text-ink-subtle">{company.subtitle}</span>
              </div>
            ))}
          </div>

          {/* Quiet Auto-Scrolling Partner Strip */}
          <div className="marquee-wrapper relative mt-8 overflow-hidden border-y border-line bg-white py-5">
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
                <div key={`${company.name}-${idx}`} className="shrink-0 opacity-85">
                  <RecruiterLogoMark name={company.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Dedicated Campus Gallery Section with Filter Tabs & Lightbox */}
      <section
        id="gallery"
        ref={galleryRef}
        className="scroll-mt-24 border-y border-line bg-surface-slate py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col justify-between gap-6 border-b border-line-strong pb-6 lg:flex-row lg:items-end ${
              galleryVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                06 · Visual Tour
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.02em] text-navy-deep sm:text-[42px]">
                Campus Gallery
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
                Explore our 50-acre Malumachampatti campus, auditorium lectures, research
                laboratories, cultural celebrations, and sports grounds.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = galleryCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setGalleryCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`relative whitespace-nowrap pb-1.5 font-display text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                      isActive ? 'text-navy' : 'text-ink-subtle hover:text-navy'
                    }`}
                  >
                    <span>{category}</span>
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-crimson" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={galleryCategory}
            className="animate-content-fade mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group flex flex-col overflow-hidden border border-line-strong bg-white text-left shadow-[0_6px_18px_rgba(16,20,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-navy hover:shadow-[0_14px_30px_rgba(16,20,66,0.1)] ${
                  galleryCategory === 'All' && idx === 0
                    ? 'sm:col-span-2 lg:col-span-2'
                    : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-canvas-deep ${
                    galleryCategory === 'All' && idx === 0
                      ? 'aspect-[16/9] lg:aspect-[16/9]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105 ${item.imagePosition} ${
                      item.imageScale || ''
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  <div
                    className="absolute inset-0 bg-navy-deep/0 transition-colors duration-200 group-hover:bg-navy-deep/25"
                    aria-hidden="true"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center bg-navy-deep/80 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10.5px]">
                      <span className="font-display font-bold uppercase tracking-[0.1em] text-crimson">
                        {item.category}
                      </span>
                      <span className="font-display text-ink-subtle tabular-nums">
                        {item.date}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-navy-deep transition-colors group-hover:text-crimson">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Asymmetric Editorial Mosaic — Life@SNMV Social Media */}
      <section
        id="social"
        ref={socialRef}
        className="scroll-mt-24 bg-canvas py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col justify-between gap-4 border-b border-line-strong pb-6 sm:flex-row sm:items-end ${
              socialVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                07 · Campus Life
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.02em] text-navy-deep sm:text-[42px]">
                SNMV on Social Media
              </h2>
            </div>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-navy bg-white px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.06em] text-navy transition-colors hover:bg-navy hover:text-white"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              <span>View on Instagram</span>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {SOCIAL_POSTS.slice(0, 7).map((post, idx) => {
              const isHeroTile = idx === 0;
              return (
                <a
                  key={post.id}
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className={`reveal reveal-delay-${(idx % 4) + 1} group relative overflow-hidden bg-navy ${
                    isHeroTile
                      ? 'min-h-[340px] sm:col-span-2 lg:col-span-2 lg:row-span-2'
                      : 'aspect-[4/3]'
                  } ${socialVisible ? 'is-visible' : ''}`}
                >
                  {post.image ? (
                    <>
                      <img
                        src={post.image}
                        alt={post.title}
                        className={`h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105 ${post.imagePosition}`}
                        referrerPolicy="no-referrer"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col justify-between p-5 ${
                        post.tone === 'gold' ? 'bg-navy-architectural' : 'bg-[#8F1219]'
                      }`}
                    >
                      <InstagramIcon className="h-5 w-5 text-gold-light" />
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="flex items-center justify-between font-display text-[10.5px] uppercase tracking-[0.1em] text-gold-light">
                      <span>instagram</span>
                      <span>{post.handle}</span>
                    </div>
                    <h3
                      className={`mt-1 font-serif font-semibold leading-snug ${
                        isHeroTile ? 'text-2xl sm:text-3xl' : 'text-base'
                      }`}
                    >
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/80">{post.caption}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Interactive Editorial Pull-Quote Reader — Valued Testimonials & Feedback */}
      <section
        id="testimonials"
        ref={quoteRef}
        className="scroll-mt-24 border-y border-line bg-surface-parchment py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col justify-between gap-6 border-b border-line-strong pb-6 lg:flex-row lg:items-end ${
              quoteVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                08 · Community Voices &amp; Feedback
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.02em] text-navy-deep sm:text-[42px]">
                Valued Testimonials
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {FEEDBACK_TABS.map((tab) => {
                const isActive = activeFeedbackTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      onChangeFeedbackTab?.(tab.key);
                      setActiveQuoteIdx(0);
                    }}
                    className={`relative whitespace-nowrap pb-1.5 font-display text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                      isActive ? 'text-navy' : 'text-ink-subtle hover:text-navy'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isActive && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-crimson" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Active Large Pull Quote */}
            <div className="flex flex-col justify-between border border-line-strong bg-white p-7 shadow-[0_8px_24px_rgba(16,20,66,0.04)] sm:p-10 lg:col-span-7">
              <blockquote key={activeQuote.name} className="animate-content-fade">
                <div className="font-serif text-5xl leading-none text-gold" aria-hidden="true">
                  “
                </div>
                <p className="mt-2 font-serif text-2xl italic leading-[1.45] text-navy-deep sm:text-[28px]">
                  {activeQuote.quote}
                </p>
                <footer className="mt-8 border-t border-line pt-5">
                  <div className="font-display text-base font-bold text-navy-deep">
                    {activeQuote.name}
                  </div>
                  <div className="mt-0.5 text-sm text-ink-muted">
                    {activeQuote.role} <span aria-hidden="true">·</span> {activeQuote.org}
                  </div>
                </footer>
              </blockquote>
            </div>

            {/* Selectable Voices Ledger */}
            <div className="divide-y divide-line border border-line-strong bg-white/80 lg:col-span-5">
              {filteredTestimonials.map((item, idx) => {
                const isActive = idx === safeQuoteIdx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveQuoteIdx(idx)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                      isActive
                        ? 'bg-navy text-white'
                        : 'text-ink-muted hover:bg-canvas-mist hover:text-navy'
                    }`}
                  >
                    <div>
                      <div
                        className={`font-display text-sm font-bold ${
                          isActive ? 'text-white' : 'text-ink'
                        }`}
                      >
                        {item.name}
                      </div>
                      <div
                        className={`mt-0.5 text-xs ${
                          isActive ? 'text-white/75' : 'text-ink-subtle'
                        }`}
                      >
                        {item.role} · {item.org}
                      </div>
                    </div>
                    <span
                      className={`font-display text-[11px] font-bold tabular-nums ${
                        isActive ? 'text-gold-light' : 'text-line-strong'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Framed Press Coverage — SNMV @ Media */}
      <section
        id="media"
        ref={mediaRef}
        className="scroll-mt-24 bg-canvas py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div
            className={`reveal flex flex-col justify-between gap-4 border-b border-line-strong pb-6 sm:flex-row sm:items-end ${
              mediaVisible ? 'is-visible' : ''
            }`}
          >
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-crimson">
                09 · Press &amp; Coverage
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.02em] text-navy-deep sm:text-[42px]">
                SNMV @ Media
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
                Featured coverage, press dispatches, and academic highlights from leading regional
                editions and campus bulletins.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllMedia((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border border-navy bg-white px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.06em] text-navy transition-colors hover:bg-navy hover:text-white"
            >
              <span>{showAllMedia ? 'Show Less' : 'View More Coverage'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {displayedMedia.map((item, idx) => (
              <article
                key={item.id}
                className={`reveal reveal-delay-${(idx % 3) + 1} group flex h-full flex-col border border-line-strong bg-white shadow-[0_6px_18px_rgba(16,20,66,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-navy hover:shadow-[0_14px_30px_rgba(16,20,66,0.1)] ${
                  mediaVisible ? 'is-visible' : ''
                }`}
              >
                {/* Press Masthead Header */}
                <div className="flex items-center justify-between gap-3 border-b border-line bg-canvas-mist px-5 py-2.5">
                  <div className="flex items-center gap-2 text-[10.5px]">
                    <Newspaper className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                    <span className="font-display font-bold uppercase tracking-[0.1em] text-navy">
                      {item.source}
                    </span>
                  </div>
                  <time className="font-display text-[11px] font-semibold text-ink-subtle tabular-nums">
                    {item.date}
                  </time>
                </div>

                {/* Framed Press Photograph */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-canvas-deep">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.04] ${item.imagePosition} ${
                      item.imageScale || ''
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Editorial Excerpt & Action */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="font-display text-[10.5px] font-semibold uppercase tracking-[0.08em] text-crimson">
                      {item.edition}
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-navy-deep transition-colors group-hover:text-crimson">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted line-clamp-3">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedMedia(item)}
                      className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-navy transition-colors hover:text-crimson"
                    >
                      <span>Read Release</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Dignified Institutional Admissions Band with Subtle Education Backdrop */}
      <section className="relative overflow-hidden border-t-2 border-gold bg-navy-architectural py-14 text-white sm:py-16">
        <img
          src={IMAGES.educationBackdrop}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.14]"
          referrerPolicy="no-referrer"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy/82 to-navy-deep/88"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light">
              For Admissions Contact
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl tabular-nums">
              {CONTACT_INFO.admissionPhones.join(' · ')}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/80">
              Speak directly with the SNMV Admissions Office for UG, PG, MBA, Ph.D programmes,
              scholarships, and residential facilities.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenAdmission()}
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap bg-crimson px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-crimson-deep"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap border border-white/35 px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-white hover:text-navy-deep tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Modals */}
      <GalleryLightbox
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
      <MediaReleaseModal
        item={selectedMedia}
        onClose={() => setSelectedMedia(null)}
        onOpenAdmission={() => onOpenAdmission()}
      />
    </main>
  );
}
