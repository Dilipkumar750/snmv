import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS, TOP_DISCLOSURES } from '../data/snmvData';

const SNMV_LOGO = '/assets/aistudio/image_081441d3.png';

export default function Header({
  onNavigateSection,
  onOpenAdmission,
  onOpenAnnouncements,
}) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMouseEnter = (label) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => setOpenDropdown(null), 160);
  };

  const handleLinkClick = (event, href, tab, feedbackTab) => {
    event.preventDefault();
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigateSection(href, tab, feedbackTab);
  };

  return (
    <>
      {/* Institutional Accreditation Bar */}
      <div className="bg-masthead-bar border-b border-gold/50 text-white">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-[11px] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
            {TOP_DISCLOSURES.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-3.5">
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href, undefined, item.feedbackTab)}
                  className={`whitespace-nowrap font-display text-[10.5px] tracking-[0.03em] transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:underline ${
                    item.feedbackTab ? 'font-semibold text-gold-light/95' : 'font-medium text-white/85'
                  }`}
                >
                  {item.label}
                </a>
                {idx < TOP_DISCLOSURES.length - 1 && (
                  <span className="hidden text-white/25 xl:inline" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap font-display text-[11px] font-semibold text-gold-light transition-colors hover:text-white tabular-nums"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              <span>{CONTACT_INFO.admissionPhones[0]}</span>
            </a>
            <button
              type="button"
              onClick={onOpenAnnouncements}
              className="whitespace-nowrap font-display text-[11px] font-semibold text-white/90 underline-offset-4 transition-colors hover:text-gold-light hover:underline"
            >
              Notices
            </button>
          </div>
        </div>
      </div>

      {/* Main Crisp Architectural Masthead */}
      <header
        ref={navRef}
        className={`sticky top-0 z-40 w-full border-b bg-[#F8F9FB]/95 backdrop-blur-sm transition-all duration-200 ${
          scrolled
            ? 'border-line-strong shadow-[0_6px_24px_rgba(16,20,66,0.08)]'
            : 'border-line'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:gap-8 lg:px-8 lg:py-3">
          {/* Official SNMV Logo */}
          <Link
            to="/"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            aria-label="Shri Nehru Maha Vidyalaya Home"
          >
            <img
              src={SNMV_LOGO}
              alt="Shri Nehru Maha Vidyalaya College of Arts and Science (SNMV) Autonomous"
              className="h-10 w-auto object-contain sm:h-11 xl:h-[50px]"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Navigation with Smooth Fade Dropdown Panels */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length);
              const isOpen = openDropdown === item.label;

              if (!hasDropdown) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href, item.tab)}
                    className="group relative whitespace-nowrap shrink-0 px-2.5 py-2 font-display text-[13px] font-semibold tracking-[-0.005em] text-ink transition-colors duration-150 hover:text-navy xl:px-3"
                  >
                    <span>{item.label}</span>
                    <span className="absolute inset-x-2.5 bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-crimson transition-transform duration-200 ease-smooth group-hover:scale-x-100" />
                  </a>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2.5 py-2 font-display text-[13px] font-semibold tracking-[-0.005em] transition-colors duration-150 xl:px-3 ${
                      isOpen ? 'text-navy' : 'text-ink hover:text-navy'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ease-smooth ${
                        isOpen ? 'rotate-180 text-crimson' : 'text-ink-subtle'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Architectural Fade Dropdown Panel */}
                  <div
                    role="menu"
                    aria-label={`${item.label} submenu`}
                    className={`absolute left-0 top-full w-[310px] pt-3 transition-all duration-200 ease-smooth ${
                      isOpen
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 translate-y-1.5 pointer-events-none'
                    }`}
                  >
                    <div className="border border-line-strong border-t-2 border-t-navy bg-white shadow-[0_20px_48px_rgba(16,20,66,0.14)]">
                      <div className="border-b border-line bg-canvas-mist px-4 py-2 font-display text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-subtle">
                        {item.label}
                      </div>
                      <div className="divide-y divide-line">
                        {item.dropdown.map((sub) => (
                          <a
                            key={sub.title}
                            role="menuitem"
                            href={sub.href}
                            onClick={(e) => handleLinkClick(e, sub.href, sub.tab)}
                            className="group/item flex items-start justify-between gap-3 px-4 py-3 transition-colors duration-150 hover:bg-canvas-mist focus-visible:bg-canvas-mist focus-visible:outline-none"
                          >
                            <div>
                              <div className="font-display text-[13px] font-bold text-navy-deep transition-colors group-hover/item:text-crimson">
                                {sub.title}
                              </div>
                              <div className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                                {sub.desc}
                              </div>
                            </div>
                            <ArrowUpRight
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-line-strong transition-all duration-150 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-crimson"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Primary Action */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenAdmission}
              className="hidden items-center gap-1.5 whitespace-nowrap bg-crimson px-4 py-2.5 font-display text-xs font-bold tracking-[0.03em] text-white transition-colors duration-150 hover:bg-crimson-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 sm:inline-flex"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center border border-line-strong text-navy transition-colors hover:bg-canvas-mist lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`overflow-hidden border-t border-line bg-[#F8F9FB] transition-all duration-200 ease-smooth lg:hidden ${
            mobileOpen
              ? 'max-h-[82vh] opacity-100 overflow-y-auto'
              : 'max-h-0 opacity-0 pointer-events-none border-t-0'
          }`}
        >
          <div className="mx-auto max-w-[1400px] px-4 py-4 sm:px-6">
            <div className="divide-y divide-line">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = Boolean(item.dropdown?.length);
                const isExpanded = mobileExpanded === item.label;

                if (!hasDropdown) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href, item.tab)}
                      className="flex min-h-[44px] items-center font-display text-sm font-semibold text-ink hover:text-navy"
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                      className="flex min-h-[44px] w-full items-center justify-between font-display text-sm font-semibold text-ink hover:text-navy"
                      aria-expanded={isExpanded}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-ink-subtle transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-crimson' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`overflow-hidden pl-3 transition-all duration-200 ease-smooth ${
                        isExpanded ? 'max-h-96 opacity-100 pb-2' : 'max-h-0 opacity-0'
                      }`}
                    >
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.title}
                          href={sub.href}
                          onClick={(e) => handleLinkClick(e, sub.href, sub.tab)}
                          className="block border-b border-line/60 px-2 py-2.5 last:border-b-0"
                        >
                          <div className="font-display text-sm font-bold text-navy">{sub.title}</div>
                          <div className="text-xs text-ink-muted">{sub.desc}</div>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmission();
                }}
                className="min-h-[44px] w-full bg-crimson px-4 py-2.5 font-display text-sm font-bold text-white"
              >
                Admission Enquiry
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAnnouncements();
                }}
                className="min-h-[44px] w-full border border-navy/30 px-4 py-2.5 font-display text-sm font-semibold text-navy"
              >
                View Announcements
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
