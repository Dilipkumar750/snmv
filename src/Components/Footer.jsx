import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './SocialIcons';
import { CONTACT_INFO } from '../data/snmvData';

const SNMV_LOGO = '/assets/aistudio/image_081441d3.png';
const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigateSection }) {
  const handleLinkClick = (event, href, tab) => {
    event.preventDefault();
    onNavigateSection(href, tab);
  };

  return (
    <footer id="contact" className="scroll-mt-24 bg-navy-deep text-white/85">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Contact & Brand */}
          <div className="lg:col-span-4">
            <div className="inline-block rounded-xl bg-white p-3 shadow-lg">
              <img
                src={SNMV_LOGO}
                alt="Shri Nehru Maha Vidyalaya College of Arts and Science"
                className="h-10 w-auto object-contain sm:h-11"
                referrerPolicy="no-referrer"
              />
            </div>

            <h3 className="mt-6 font-display text-base font-bold text-white">Contact Us</h3>
            <address className="mt-3 space-y-2.5 not-italic text-sm leading-relaxed text-white/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                  <br />
                  {CONTACT_INFO.addressLine3}
                </span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>
                  <a
                    href={`tel:${CONTACT_INFO.phones[0]}`}
                    className="transition-colors hover:text-gold-light"
                  >
                    {CONTACT_INFO.phones[0]}
                  </a>{' '}
                  /{' '}
                  <a
                    href={`tel:${CONTACT_INFO.phones[1]}`}
                    className="transition-colors hover:text-gold-light"
                  >
                    {CONTACT_INFO.phones[1]}
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition-colors hover:text-gold-light"
                >
                  E-mail: {CONTACT_INFO.email}
                </a>
              </p>
            </address>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CONTACT_INFO.quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href, item.tab)}
                    className="text-white/75 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Info */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">Help &amp; Info</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CONTACT_INFO.helpLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="text-white/75 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="mt-7 font-display text-sm font-bold text-white">Follow Us On</h4>
            <div className="mt-3 flex items-center gap-2.5">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow SNMV on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white/85 transition-colors hover:border-gold hover:bg-crimson hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow SNMV on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white/85 transition-colors hover:border-gold hover:bg-crimson hover:text-white"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Location Card */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-base font-bold text-white">Location</h3>
            <div className="mt-4 rounded-2xl border border-gold/30 bg-navy-mid/70 p-5 backdrop-blur-sm">
              <p className="font-display text-[11px] font-bold tracking-[0.12em] text-gold-light">
                CAMPUS DIRECTIONS
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Situated on a serene 50-acre campus at Malumachampatti, near the famous Eachanari
                temple on the Coimbatore–Pollachi National Highway.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/70 tabular-nums">
                <span>Coimbatore – 641050</span>
                <span aria-hidden="true">·</span>
                <span>Tamil Nadu, India</span>
              </div>
              <a
                href="https://maps.google.com/?q=Shri+Nehru+Maha+Vidyalaya+College+of+Arts+and+Science+Malumachampatti+Coimbatore+641050"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-bold text-gold-light transition-colors hover:text-white"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#0A0E30]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/60 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center sm:text-left">
            © {CURRENT_YEAR} Shri Nehru Maha Vidyalaya (SNMV) College of Arts &amp; Science. All
            rights reserved.
          </p>
          <p>Affiliated to Bharathiar University · AICTE Approved · NAAC “A+” Grade</p>
        </div>
      </div>
    </footer>
  );
}
