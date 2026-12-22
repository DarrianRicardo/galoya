import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ChevronDown, ChevronRight, ArrowRight } from 'lucide-react';
import { HEADER_NAV_LINKS, NavLinkItem, PageRoute, PRIMARY_NAV_LINKS } from '../data/galOyaData';
import { BotanicalBackground } from './BotanicalBackground';
import { BrandEmblem } from './BrandEmblem';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, section?: string) => void;
  variant?: 'overlay' | 'solid';
}

const EASE_DRAWER: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Navbar({
  currentRoute,
  onNavigate,
  variant = 'overlay',
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [drawerExpanded, setDrawerExpanded] = useState<string | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const openedByClickRef = useRef<string | null>(null);
  const prefersReduced = useReducedMotion();
  // Once the page scrolls past the header, the bar sticks to the top in white.
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setStuck(window.scrollY > 120);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setOpenDropdown(null);
        openedByClickRef.current = null;
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        openedByClickRef.current = null;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleLinkClick = (route: PageRoute, section?: string) => {
    setMenuOpen(false);
    setOpenDropdown(null);
    openedByClickRef.current = null;
    onNavigate(route, section);
  };

  const handleTopTriggerClick = (item: NavLinkItem) => {
    if (!item.dropdown || item.dropdown.length === 0) {
      handleLinkClick(item.route, item.section);
      return;
    }
    if (openDropdown === item.label && openedByClickRef.current === item.label) {
      setOpenDropdown(null);
      openedByClickRef.current = null;
      return;
    }
    openedByClickRef.current = item.label;
    setOpenDropdown(item.label);
  };

  return (
    <>
      <header
        ref={navContainerRef}
        className={`w-full z-40 h-20 md:h-24 transition-colors ${
          variant === 'overlay'
            ? 'relative text-white'
            : 'relative bg-[#20372f] forest-contour-bg text-white border-b border-white/10'
        }`}
      >
        {/* Bar: in place (transparent over the hero) at the top, fixed white once scrolled */}
        <div
          className={
            stuck
              ? 'fixed inset-x-0 top-0 z-40 bg-white/95 text-[#20372f] shadow-[0_6px_24px_-12px_rgba(32,55,47,0.35)] backdrop-blur-md animate-[nav-slide-down_0.45s_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none'
              : 'relative'
          }
        >
        {/* Single-Row Header Matching Reference Structure: Brand Left | 5 Nav Links + Divider + Minimal Hamburger Right */}
        <div className={`max-w-[1360px] mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-2 sm:gap-4 border-b transition-[height] duration-300 ${
          stuck ? 'h-16 md:h-20 border-transparent' : 'h-20 md:h-24 border-white/15'
        }`}>
          {/* Left: Gal Oya Paddy Huts Sanctuary Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            aria-label="Gal Oya Paddy Huts Home"
            className="group cursor-pointer shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c89d54]"
          >
            <BrandEmblem
              tone={stuck ? 'dark' : 'light'}
              showName
              className={stuck ? 'w-12 h-12 md:w-14 md:h-14' : undefined}
            />
          </button>

          {/* Right: Inline Top Nav (Desktop lg+) + Vertical Divider + Staggered Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-5 xl:gap-7 shrink-0">
            <nav aria-label="Primary Navigation" className="hidden lg:block">
              <ul className="flex items-center gap-6 xl:gap-8">
                {HEADER_NAV_LINKS.map((item) => {
                  const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                  const isOpen = openDropdown === item.label;
                  const isActive = currentRoute === item.route;

                  return (
                    <li
                      key={item.label}
                      className="relative flex items-center"
                      onMouseEnter={() => {
                        if (hasDropdown) {
                          setOpenDropdown(item.label);
                        }
                      }}
                      onMouseLeave={() => {
                        if (hasDropdown) {
                          openedByClickRef.current = null;
                          setOpenDropdown((prev) => (prev === item.label ? null : prev));
                        }
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleTopTriggerClick(item)}
                        aria-expanded={hasDropdown ? isOpen : undefined}
                        aria-haspopup={hasDropdown ? 'menu' : undefined}
                        className={`inline-flex items-center gap-1.5 py-2 text-[14px] font-normal tracking-[0.02em] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54] ${
                          stuck
                            ? isActive || isOpen ? 'text-[#b0843f]' : 'text-[#20372f] hover:text-[#b0843f]'
                            : isActive || isOpen ? 'text-[#f0c778]' : 'text-white/95 hover:text-[#f0c778]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {hasDropdown && (
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isOpen ? `rotate-180 ${stuck ? 'text-[#b0843f]' : 'text-[#f0c778]'}` : 'opacity-85'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      <AnimatePresence>
                        {hasDropdown && isOpen && (
                          <motion.div
                            role="menu"
                            aria-label={`${item.label} submenu`}
                            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                            transition={{ duration: prefersReduced ? 0.05 : 0.22, ease: EASE_DRAWER }}
                            className="absolute left-0 top-full pt-2.5 z-50 min-w-[260px]"
                          >
                            <div className="bg-white text-[#2e4343] rounded-[3px] shadow-2xl border border-[#2e4343]/15 p-2 text-left">
                              <div className="px-3 py-2 border-b border-[#2e4343]/10 mb-1 flex items-center justify-between gap-3">
                                <span className="text-[11px] uppercase tracking-[0.16em] text-[#46665b] font-medium">
                                  {item.label}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleLinkClick(item.route, item.section)}
                                  className="inline-flex items-center gap-1 text-[11px] text-[#20372f] hover:text-[#c89d54] transition-colors cursor-pointer"
                                >
                                  <span>View All</span>
                                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                </button>
                              </div>

                              <div className="flex flex-col">
                                {item.dropdown!.map((sub) => (
                                  <button
                                    key={sub.label}
                                    type="button"
                                    role="menuitem"
                                    onClick={() => handleLinkClick(sub.route, sub.section)}
                                    className="w-full text-left px-3 py-2.5 border-b border-[#2e4343]/10 last:border-b-0 hover:bg-[#faf9f5] transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#c89d54]"
                                  >
                                    <span className="block text-[13px] font-medium text-[#20372f] group-hover:text-[#46665b] transition-colors">
                                      {sub.label}
                                    </span>
                                    <span className="block text-[11px] text-[#2e4343]/65 leading-snug mt-0.5">
                                      {sub.description}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Thin Vertical Divider */}
            <span className={`hidden lg:block w-px h-7 ${stuck ? 'bg-[#20372f]/20' : 'bg-white/30'}`} aria-hidden="true" />

            {/* Minimal Staggered 3-Line Menu Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className={`inline-flex items-center justify-center min-w-[40px] min-h-[44px] sm:min-w-[44px] transition-colors ${stuck ? 'text-[#20372f] hover:text-[#b0843f]' : 'text-white hover:text-[#f0c778]'} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54]`}
            >
              <svg
                width="28"
                height="16"
                viewBox="0 0 28 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 sm:w-7 h-auto"
                aria-hidden="true"
              >
                <line x1="1" y1="2" x2="27" y2="2" stroke="currentColor" strokeWidth="1.6" />
                <line x1="1" y1="8" x2="21" y2="8" stroke="currentColor" strokeWidth="1.6" />
                <line x1="1" y1="14" x2="14" y2="14" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>

          </div>
        </div>
        </div>
      </header>

      {/* Clean Editorial White Left Slide-In Panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Village Sanctuary Navigation"
            className="fixed inset-0 z-50 flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.05 : 0.25 }}
          >
            {/* Dimmed Right Backdrop */}
            <div
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/45"
            />

            {/* Crisp White Left Side Panel */}
            <motion.aside
              initial={prefersReduced ? { opacity: 0 } : { x: '-100%' }}
              animate={{ x: '0%', opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { x: '-100%' }}
              transition={{ duration: prefersReduced ? 0.08 : 0.45, ease: EASE_DRAWER }}
              className="relative z-10 w-[86vw] max-w-[390px] h-full bg-white text-[#2e4343] overflow-hidden shadow-2xl"
            >
              <BotanicalBackground placement="drawer" />

              <div className="relative z-10 h-full overflow-y-auto flex flex-col justify-between px-8 sm:px-10 py-8">
                {/* Minimal Top-Left Close X */}
                <div className="flex items-center justify-start">
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 -ml-2 text-[#2e4343]/80 hover:text-[#20372f] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c89d54]"
                  >
                    <X className="w-5 h-5 stroke-[1.5]" />
                  </button>
                </div>

                {/* Clean Stacked Uppercase Menu with Hairline Dividers */}
                <nav aria-label="Menu drawer navigation" className="my-auto py-8">
                  <ul className="flex flex-col">
                    {PRIMARY_NAV_LINKS.map((item) => {
                      const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                      const isExpanded = drawerExpanded === item.label;
                      const isActive =
                        currentRoute === item.route &&
                        (!item.section || item.section === window.location.hash.slice(1));

                      return (
                        <li
                          key={item.label}
                          className={`border-b transition-colors ${
                            isActive ? 'border-[#20372f] border-b-[1.5px]' : 'border-[#2e4343]/15'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => handleLinkClick(item.route, item.section)}
                              className={`flex-1 text-left py-3 font-heading text-[15px] uppercase tracking-[0.06em] transition-colors cursor-pointer hover:text-[#20372f] ${
                                isActive ? 'text-[#20372f] font-medium' : 'text-[#2e4343]'
                              }`}
                            >
                              {item.label}
                            </button>

                            {hasDropdown && (
                              <button
                                type="button"
                                onClick={() =>
                                  setDrawerExpanded((prev) =>
                                    prev === item.label ? null : item.label
                                  )
                                }
                                aria-label={`Toggle ${item.label} sublinks`}
                                aria-expanded={isExpanded}
                                className="w-9 h-9 -mr-1.5 text-[#2e4343]/70 hover:text-[#20372f] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                              >
                                <ChevronRight
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                    isExpanded ? 'rotate-90 text-[#20372f]' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                            )}
                          </div>

                          <AnimatePresence initial={false}>
                            {hasDropdown && isExpanded && (
                              <motion.div
                                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                                transition={{ duration: prefersReduced ? 0.05 : 0.24, ease: EASE_DRAWER }}
                                className="overflow-hidden"
                              >
                                <div className="flex flex-col pb-2.5 pl-3 border-l border-[#c89d54]/50 ml-1 mb-1">
                                  {item.dropdown!.map((sub) => (
                                    <button
                                      key={sub.label}
                                      type="button"
                                      onClick={() => handleLinkClick(sub.route, sub.section)}
                                      className="text-left py-1.5 text-xs tracking-[0.04em] text-[#2e4343]/80 hover:text-[#20372f] transition-colors cursor-pointer"
                                    >
                                      {sub.label}
                                    </button>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Quiet Footer Contact Line */}
                <div className="pt-4 border-t border-[#2e4343]/10 text-[11px] tracking-[0.08em] uppercase text-[#46665b] flex items-center justify-between gap-2">
                  <a href="tel:+94743625066" className="hover:text-[#20372f] transition-colors">
                    +94 74 362 5066
                  </a>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/contact', 'enquiries')}
                    className="hover:text-[#20372f] transition-colors cursor-pointer"
                  >
                    Enquiries
                  </button>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
