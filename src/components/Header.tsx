import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Facebook, MapPin, Menu, X, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { getActiveSectionFromPositions, getScrollBehavior } from '../utils/menuAndForm';
import { BrandLogo } from './BrandLogo';
import { RESTAURANT_EASE } from './Reveal';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const positions = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        return {
          id: link.id,
          top: el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY,
        };
      });

      setActiveSection(getActiveSectionFromPositions(positions, 150, 'home'));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTarget = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: getScrollBehavior(prefersReduced), block: 'start' });
    setMobileMenuOpen(false);
  };

  return (
    <header
      data-scrolled={scrolled ? 'true' : 'false'}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled || mobileMenuOpen
          ? 'bg-[#0a0a0a]/96 backdrop-blur-md border-b border-white/15 shadow-[0_6px_28px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#0a0a0a]/90 via-[#0a0a0a]/60 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Emblem */}
        <a
          href="#home"
          onClick={(e) => scrollToTarget(e, 'home')}
          aria-label={`${RESTAURANT_INFO.name} Home`}
          className="shrink-0 flex items-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] focus-visible:outline-2 focus-visible:outline-[#b6a16d]"
        >
          <BrandLogo className="w-20 sm:w-24 lg:w-28 h-auto" />
        </a>

        {/* Zone 2: Desktop Horizontal Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => scrollToTarget(e, link.id)}
                className={`font-display uppercase text-sm tracking-[0.12em] whitespace-nowrap shrink-0 py-1.5 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] border-b-2 hover:-translate-y-[1px] ${
                  isActive
                    ? 'text-[#b6a16d] border-[#b6a16d]'
                    : 'text-white/90 border-transparent hover:text-[#b6a16d]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Socials & Phone CTA */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="hidden xl:flex items-center gap-3 text-[#b6a16d]">
            <a
              href={RESTAURANT_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${RESTAURANT_INFO.name} on Facebook`}
              className="p-1.5 hover:text-white hover:-translate-y-[1px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <Facebook className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${RESTAURANT_INFO.name} on Google Maps`}
              className="p-1.5 hover:text-white hover:-translate-y-[1px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 min-h-[40px] border border-[#8c7744] text-[#b6a16d] hover:bg-[#b6a16d] hover:text-[#0a0a0a] hover:-translate-y-[1px] font-display text-sm sm:text-base tracking-[0.1em] tabular-nums whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            <Phone className="w-3.5 h-3.5 sm:hidden" aria-hidden="true" />
            <span>{RESTAURANT_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-white/20 text-white hover:text-[#b6a16d] hover:border-[#b6a16d] transition-colors duration-200"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: RESTAURANT_EASE }}
            className="lg:hidden bg-[#0a0a0a] border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => scrollToTarget(e, link.id)}
                      className={`font-display uppercase text-lg tracking-[0.12em] py-3 border-b border-white/10 transition-colors duration-200 ${
                        isActive ? 'text-[#b6a16d]' : 'text-white hover:text-[#b6a16d]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-5 pt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-white/80">
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#b6a16d] hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.streetAddress}</span>
                </a>
                <div className="flex items-center gap-4 text-[#b6a16d]">
                  <a
                    href={RESTAURANT_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="p-2 hover:text-white transition-colors"
                  >
                    <Facebook className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
