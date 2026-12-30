import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const handleLinkClick = (event, href, tab) => {
    event.preventDefault();
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigateSection(href, tab);
  };

  return (
    <>
      {/* Top Royal Navy Gradient Utility Bar with Gold Hairline Accent */}
      <div className="bg-hero-bar-gradient border-b-2 border-gold/80 text-white">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-2 text-[11px] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
            {TOP_DISCLOSURES.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="whitespace-nowrap font-medium tracking-wide text-white/90 transition-colors duration-150 hover:text-gold-light focus-visible:outline-none focus-visible:underline"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-gold-light transition-colors hover:text-white tabular-nums pr-1"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{CONTACT_INFO.admissionPhones[0]}</span>
            </a>
            <button
              type="button"
              onClick={onOpenAnnouncements}
              className="whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-3.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
            >
              Announcements
            </button>
            <button
              type="button"
              onClick={onOpenAdmission}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-1 text-[11px] font-bold text-navy shadow-sm transition-all duration-150 hover:bg-gold-pale hover:text-navy-deep hover:scale-[1.03]"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-3 w-3 text-crimson" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Crisp White Navigation Bar */}
      <header
        ref={navRef}
        className={`sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled
            ? 'border-line shadow-[0_12px_34px_rgba(17,22,71,0.1)]'
            : 'border-line'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:gap-6 lg:px-8 lg:py-3">
          {/* Official SNMV Logo */}
          <Link
            to="/"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            aria-label="Shri Nehru Maha Vidyalaya Home"
          >
            <img
              src={SNMV_LOGO}
              alt="Shri Nehru Maha Vidyalaya College of Arts and Science (SNMV) Autonomous"
              className="h-10 w-auto object-contain sm:h-11 xl:h-12"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Navigation with Smooth Fade Dropdowns */}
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
                    className="group relative whitespace-nowrap shrink-0 rounded px-2.5 py-2 font-display text-[13px] font-semibold text-ink transition-colors duration-150 hover:text-navy xl:px-3 xl:text-[13.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40"
                  >
                    <span>{item.label}</span>
                    <span className="absolute inset-x-2.5 bottom-1 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-navy to-crimson transition-transform duration-200 ease-smooth group-hover:scale-x-100" />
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
                    className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded px-2.5 py-2 font-display text-[13px] font-semibold transition-colors duration-150 xl:px-3 xl:text-[13.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40 ${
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

                  {/* Smooth Fade Dropdown Panel */}
                  <div
                    role="menu"
                    aria-label={`${item.label} submenu`}
                    className={`absolute left-0 top-full w-72 pt-2.5 transition-all duration-200 ease-smooth ${
                      isOpen
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 translate-y-2 pointer-events-none'
                    }`}
                  >
                    <div className="overflow-hidden rounded-xl border border-line border-t-2 border-t-gold bg-white p-2 shadow-[0_22px_52px_rgba(17,22,71,0.16)]">
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub.title}
                          role="menuitem"
                          href={sub.href}
                          onClick={(e) => handleLinkClick(e, sub.href, sub.tab)}
                          className="group/item block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-gradient-to-r hover:from-navy-soft hover:to-white focus-visible:bg-navy-soft focus-visible:outline-none"
                        >
                          <div className="font-display text-sm font-bold text-navy transition-colors group-hover/item:text-crimson">
                            {sub.title}
                          </div>
                          <div className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                            {sub.desc}
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenAdmission}
              className="hidden whitespace-nowrap rounded-full bg-crimson-gradient px-4 py-2 font-display text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-95 sm:inline-flex"
            >
              Apply Now
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-navy transition-colors hover:bg-navy-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Fade Navigation Drawer */}
        <div
          className={`overflow-hidden border-t border-line bg-white transition-all duration-200 ease-smooth lg:hidden ${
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
                          className="block rounded-lg px-2.5 py-2 hover:bg-navy-soft"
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
                className="min-h-[44px] w-full rounded-full bg-crimson-gradient px-4 py-2.5 font-display text-sm font-bold text-white"
              >
                Apply Now / Enquire
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAnnouncements();
                }}
                className="min-h-[44px] w-full rounded-full border border-navy/25 px-4 py-2.5 font-display text-sm font-semibold text-navy hover:bg-navy-soft"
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
