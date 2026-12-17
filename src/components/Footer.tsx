import { FooterPlatforms } from './FooterPlatforms';
import { BotanicalBackground } from './BotanicalBackground';
import { ChevronUp } from 'lucide-react';
import { PageRoute } from '../data/galOyaData';
import { WhatsAppGlyph } from './WhatsAppButton';

interface FooterProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, section?: string) => void;
  onOpenReservation: () => void;
}

const PRIMARY_FOOTER_ITEMS: { label: string; route: PageRoute; section?: string }[] = [
  { label: 'PROPERTY OVERVIEW', route: '/' },
  { label: 'ABOUT US', route: '/about' },
  { label: 'ACCOMMODATION', route: '/', section: 'huts' },
  { label: 'EXPERIENCES', route: '/seasonal-experiences' },
  { label: 'GALLERY', route: '/', section: 'gallery' },
];

const SECONDARY_FOOTER_COL_1: { label: string; route: PageRoute; section?: string }[] = [
  { label: 'Our Story', route: '/about', section: 'our-story' },
  { label: 'Property', route: '/about', section: 'property' },
  { label: 'Nature & Safaris', route: '/seasonal-experiences', section: 'nature' },
  { label: 'Ayurveda & Stream', route: '/spa-wellness' },
  { label: 'Online Journal', route: '/', section: 'journal' },
  { label: 'Contact Us', route: '/contact' },
];

export function Footer({ currentRoute, onNavigate, onOpenReservation }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };


  return (
    <footer className="relative overflow-hidden bg-white text-[#2e4343] border-t border-[#2e4343]/10">
      <BotanicalBackground placement="footer" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand, Contact & Sanctuary Seals Column */}
        <div className="lg:col-span-5 bg-[#f7f7f4]/55 px-8 sm:px-12 py-14 lg:py-16 flex flex-col items-center justify-center text-center border-b lg:border-b-0 lg:border-r border-[#2e4343]/10">
          {/* Centered Vertical Crest Lockup */}
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex flex-col items-center group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20372f]"
            aria-label="Gal Oya Paddy Huts Home"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 56"
              fill="none"
              className="w-16 h-14 text-[#20372f] mb-2.5"
              aria-hidden="true"
            >
              <circle cx="32" cy="24" r="19" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.1" />
              <path
                d="M24 23C24 18.6 27.6 15 32 15C36.4 15 40 18.6 40 23H24Z"
                stroke="#46665b"
                strokeWidth="1.4"
              />
              <path
                d="M32 9V12M20 13L22.2 15.2M44 13L41.8 15.2M15 24H18.5M45.5 24H49"
                stroke="#c89d54"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M15 32.5C21 29.5 26.5 29.5 32 32.5C37.5 35.5 43 35.5 49 32.5"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              <path
                d="M19 39C24 36.6 28.2 36.6 32 39C35.8 41.4 40 41.4 45 39"
                stroke="currentColor"
                strokeOpacity="0.55"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-heading text-3xl text-[#20372f] tracking-[0.02em] leading-tight">
              Gal Oya Paddy Huts
            </span>
          </button>

          {/* Address */}
          <div className="mt-8 space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#2e4343]/60 font-medium">
              Address
            </p>
            <p className="text-sm leading-[1.65] text-[#20372f]">
              Gal Oya Paddy Huts,
              <br />
              Paddy Bund Lane, Senanayake Samudraya,
              <br />
              Inginiyagala, Sri Lanka.
            </p>
          </div>

          {/* Phone */}
          <div className="mt-6 space-y-1">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#2e4343]/60 font-medium">
              Phone
            </p>
            <a
              href="tel:+94632247810"
              className="text-sm text-[#20372f] hover:text-[#46665b] transition-colors tabular-nums"
            >
              +94 63 224 7810
            </a>
          </div>

          {/* Email */}
          <div className="mt-5 space-y-1">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#2e4343]/60 font-medium">
              Email
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact', 'enquiries')}
              className="text-sm text-[#20372f] hover:text-[#46665b] transition-colors cursor-pointer"
            >
              stay@galoyapaddyhuts.lk
            </button>
          </div>

          {/* Circular Social Media Icons */}
          <div className="flex items-center justify-center gap-3 mt-7">
            <a
              href="https://wa.me/94632247810"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Concierge"
              className="w-9 h-9 rounded-full border border-[#2e4343]/35 text-[#2e4343] hover:bg-[#20372f] hover:text-white hover:border-[#20372f] transition-colors flex items-center justify-center"
            >
              <WhatsAppGlyph className="w-4 h-4" />
            </a>
          </div>

          <hr className="w-full max-w-[300px] border-t border-[#2e4343]/15 my-8" />

          {/* Two Monochrome Sanctuary Heritage Emblems */}
          <div className="flex items-center justify-center gap-8 text-[#2e4343]/75">
            <div className="flex flex-col items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 40 40"
                fill="none"
                className="w-9 h-9"
                aria-hidden="true"
              >
                <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M20 9C16.5 14.5 16.5 22 20 29C23.5 22 23.5 14.5 20 9Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M12 21C15 21 17.5 23 20 26.5C22.5 23 25 21 28 21"
                  stroke="currentColor"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-[9px] uppercase tracking-[0.14em] leading-tight">
                Zero-Tree Canopy
                <br />
                Retreat
              </span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 40 40"
                fill="none"
                className="w-9 h-9"
                aria-hidden="true"
              >
                <path
                  d="M8 25C12 22.5 16 22.5 20 25C24 27.5 28 27.5 32 25"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  d="M11 30C14 28 17 28 20 30C23 32 26 32 29 30"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="14" r="5" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              <span className="text-[9px] uppercase tracking-[0.14em] leading-tight">
                Gal Oya
                <br />
                Sri Lanka
              </span>
            </div>
          </div>
        </div>

        {/* Right Crisp White Navigation, Newsletter & Legal Column */}
        <div className="lg:col-span-7 bg-white/40 px-8 sm:px-12 lg:px-16 pt-12 pb-24 lg:pb-12 flex flex-col justify-between relative">
          {/* Top-Right Back-To-Top Circle */}
          <div className="flex justify-end mb-4 lg:mb-0 lg:absolute lg:top-8 lg:right-8">
            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Scroll back to top"
              className="w-10 h-10 rounded-full bg-[#e6e6e3] hover:bg-[#d8d8d4] text-[#2e4343] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#20372f]"
            >
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Footer navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-10 lg:pr-12 pt-2">
            {/* Primary Uppercase Serif Links */}
            <nav aria-label="Footer Primary Navigation" className="sm:col-span-5">
              <ul className="space-y-3.5">
                {PRIMARY_FOOTER_ITEMS.map((item) => {
                  const isActive = currentRoute === item.route &&
                    (item.section || '') === (globalThis.location?.hash.slice(1) || '');
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => onNavigate(item.route, item.section)}
                        className={`font-heading text-base uppercase tracking-[0.06em] transition-colors cursor-pointer text-left ${
                          isActive
                            ? 'text-[#2e6b3e] border-b border-[#2e6b3e] pb-0.5'
                            : 'text-[#20372f] hover:text-[#2e6b3e]'
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Secondary navigation and reservations */}
            <div className="sm:col-span-7 flex flex-col justify-between gap-10">
              <nav
                aria-label="Footer Secondary Navigation"
                className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[14px]"
              >
                <ul className="space-y-2.5">
                  {SECONDARY_FOOTER_COL_1.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => onNavigate(link.route, link.section)}
                        className="text-[#2e4343]/85 hover:text-[#20372f] transition-colors cursor-pointer text-left"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="w-fit max-w-full">
                  <button
                    type="button"
                    onClick={onOpenReservation}
                    className="cursor-pointer text-[#2e4343]/85 transition-colors hover:text-[#20372f]"
                  >
                    Reservations
                  </button>
                  <FooterPlatforms />
                </div>
              </nav>

            </div>
          </div>

          {/* Bottom Hairline Legal & Location Credit */}
          <div className="mt-14 pt-6 border-t border-[#2e4343]/15 space-y-2.5 text-xs text-[#2e4343]/70">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <button
                type="button"
                onClick={() => onNavigate('/about', 'our-story')}
                className="hover:text-[#20372f] transition-colors cursor-pointer"
              >
                Our Story
              </button>
              <span aria-hidden="true" className="text-[#2e4343]/30">|</span>
              <button
                type="button"
                onClick={() => onNavigate('/contact', 'location')}
                className="hover:text-[#20372f] transition-colors cursor-pointer"
              >
                Directions &amp; Transfers
              </button>
              <span aria-hidden="true" className="text-[#2e4343]/30">|</span>
              <button
                type="button"
                onClick={() => onNavigate('/contact', 'enquiries')}
                className="hover:text-[#20372f] transition-colors cursor-pointer"
              >
                Enquiries
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:pr-44 lg:pr-48">
              <p>© 2026 Gal Oya Paddy Huts. All Rights Reserved.</p>
              <p>Sanctuary in Inginiyagala · Eastern Sri Lanka</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
