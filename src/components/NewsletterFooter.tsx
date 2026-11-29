import React from 'react';
import { Facebook, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { getScrollBehavior } from '../utils/menuAndForm';
import { BrandLogo } from './BrandLogo';

export const NewsletterFooter: React.FC = () => {
  const handleScrollTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('home');
    if (!target) return;
    event.preventDefault();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: getScrollBehavior(prefersReduced), block: 'start' });
  };

  return (
    <footer className="bg-[#0a0a0a] text-[#f8f6f0]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/15">
          <a
            href="#home"
            onClick={handleScrollTop}
            aria-label={`Back to ${RESTAURANT_INFO.name} home`}
            className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px]"
          >
            <BrandLogo className="w-32 h-auto" />
          </a>

          <div className="text-center md:text-left space-y-1 text-sm text-stone-300">
            <p className="font-display tracking-[0.04em] text-[#b6a16d]">
              {RESTAURANT_INFO.streetAddress}, {RESTAURANT_INFO.cityStateZip}
            </p>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="text-white hover:text-[#b6a16d] tabular-nums transition-colors duration-200"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>

          <div className="flex items-center gap-4 text-[#b6a16d]">
            <a
              href={RESTAURANT_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${RESTAURANT_INFO.name} on Facebook`}
              className="p-2 border border-white/15 hover:border-[#b6a16d] hover:text-white hover:-translate-y-[1px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <Facebook className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Find ${RESTAURANT_INFO.name} on Google Maps`}
              className="p-2 border border-white/15 hover:border-[#b6a16d] hover:text-white hover:-translate-y-[1px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.
          </p>
          <p>{RESTAURANT_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
