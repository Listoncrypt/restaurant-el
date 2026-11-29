import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, ArrowDown } from 'lucide-react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { getScrollBehavior } from '../utils/menuAndForm';
import { RestaurantImage } from './RestaurantImage';
import { RESTAURANT_EASE } from './Reveal';

export const HeroSection: React.FC = () => {
  const handleScrollToSection = (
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
  };

  return (
    <section
      id="home"
      className="relative bg-[#0a0a0a] text-[#f8f6f0] overflow-hidden pt-16 lg:pt-0"
    >
      <div className="lg:hidden max-w-[430px] mx-auto pb-10">
        <div className="relative h-[480px] overflow-hidden">
          <div className="absolute left-0 top-0 w-[64%] h-[210px] overflow-hidden">
            <RestaurantImage
              src={RESTAURANT_IMAGES.heroMain.src}
              alt={RESTAURANT_IMAGES.heroMain.alt}
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a0a0a]/50 pointer-events-none" aria-hidden="true" />
          </div>

          <svg
            viewBox="0 0 24 24"
            className="absolute left-[50%] top-3 w-6 h-6 text-[#b6a16d] z-10"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="12,2 14.9,8.6 22,9.2 16.6,13.9 18.2,21 12,17.3 5.8,21 7.4,13.9 2,9.2 9.1,8.6" />
          </svg>

          <h1 className="absolute z-10 top-10 left-[22%] w-[77%] font-display uppercase text-[#b6a16d] leading-[0.92] tracking-[0.075em] text-[clamp(2.8rem,13vw,3.35rem)] font-bold drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            <span className="[&>span]:block">
              {RESTAURANT_INFO.heroHeadlineTop.split(' ').map((word) => (
                <span key={word}>{word}</span>
              ))}
            </span>
            <span className="block w-fit mx-auto my-1 font-sans lowercase italic font-normal text-[0.31em] tracking-normal border-y border-[#8c7744]/80 px-1.5 py-1 leading-none">
              {RESTAURANT_INFO.heroHeadlineConnector}
            </span>
            <span className="[&>span]:block">
              {RESTAURANT_INFO.heroHeadlineBottom.split(' ').map((word) => (
                <span key={word}>{word}</span>
              ))}
            </span>
          </h1>

          <div className="absolute right-0 top-[280px] w-[68%] h-[170px] overflow-hidden shadow-2xl bg-[#181715]">
            <RestaurantImage
              src={RESTAURANT_IMAGES.heroSecondary.src}
              alt={RESTAURANT_IMAGES.heroSecondary.alt}
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <div className="px-6 pt-1 space-y-6 max-w-[390px] mx-auto">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#9c844e] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="font-display uppercase tracking-[0.045em] text-[13px] leading-[1.35] font-bold">
              <a href={RESTAURANT_INFO.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#b6a16d]">
                {RESTAURANT_INFO.streetAddress}, {RESTAURANT_INFO.cityStateZip}
              </a>
              <p className="text-[#b6a16d] mt-0.5">{RESTAURANT_INFO.locationNote}</p>
              <a href={RESTAURANT_INFO.phoneHref} className="block text-[#b6a16d] mt-0.5 tabular-nums">
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#9c844e] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="font-display uppercase tracking-[0.045em] text-[13px] leading-[1.4] font-bold">
              {RESTAURANT_INFO.hours.map((entry) => (
                <p key={entry.days}>
                  <span className="text-[#b6a16d]">{entry.days}:</span>{' '}
                  <span className="text-white tabular-nums">{entry.time}</span>
                </p>
              ))}
            </div>
          </div>

          <a
            href="#menu"
            onClick={(event) => handleScrollToSection(event, 'menu')}
            className="inline-flex items-center gap-2.5 bg-[#b93815] hover:bg-[#9e2e10] text-white font-display uppercase tracking-[0.12em] text-sm px-6 py-3 min-h-[44px]"
          >
            Ver el menú <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="hidden lg:block max-w-[1440px] mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[760px] items-stretch">
          {/* Left Dramatic Food Photography with black left frame on desktop matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: RESTAURANT_EASE }}
            className="lg:col-span-6 lg:pl-16 xl:pl-24 relative"
          >
            <div className="relative h-[300px] sm:h-[440px] lg:h-full lg:min-h-[760px] overflow-hidden">
              <RestaurantImage
                src={RESTAURANT_IMAGES.heroMain.src}
                alt={RESTAURANT_IMAGES.heroMain.alt}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/15 to-[#0a0a0a]/55 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0a0a0a]/85 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Right Typographic Lockup + Info */}
          <div className="lg:col-span-6 relative flex flex-col justify-center px-6 sm:px-10 lg:pl-6 lg:pr-14 pt-4 pb-12 lg:pt-32 lg:pb-32">
            {/* Overlapping Headline Block matching reference composition */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.06, ease: RESTAURANT_EASE }}
              className="relative z-10 lg:-ml-36 xl:-ml-44 mb-8 lg:mb-10"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7 sm:w-9 sm:h-9 text-[#9c844e] shrink-0 hidden sm:block"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <polygon points="12,2 14.9,8.6 22,9.2 16.6,13.9 18.2,21 12,17.3 5.8,21 7.4,13.9 2,9.2 9.1,8.6" />
                </svg>

                <h1 className="font-display uppercase text-[#b6a16d] leading-[0.95] tracking-[0.1em] text-[clamp(2.35rem,5.2vw,4.75rem)] font-bold drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]">
                  <span className="inline-flex items-baseline gap-3 sm:gap-5 flex-wrap">
                    <span>{RESTAURANT_INFO.heroHeadlineTop}</span>
                    <span className="font-sans lowercase italic font-normal text-[0.42em] tracking-normal text-[#b6a16d] border-b border-t border-[#8c7744]/80 px-1.5 py-0.5 leading-none self-center">
                      {RESTAURANT_INFO.heroHeadlineConnector}
                    </span>
                  </span>
                  <br />
                  <span>{RESTAURANT_INFO.heroHeadlineBottom}</span>
                </h1>
              </div>
            </motion.div>

            {/* Location & Hours Details */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.12, ease: RESTAURANT_EASE }}
              className="relative z-10 max-w-md space-y-5 lg:pl-8"
            >
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#9c844e] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <a
                    href={RESTAURANT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-display uppercase tracking-[0.06em] text-white hover:text-[#b6a16d] transition-colors duration-200 text-base sm:text-lg leading-snug"
                  >
                    {RESTAURANT_INFO.streetAddress}
                    <br />
                    {RESTAURANT_INFO.cityStateZip}
                  </a>
                  <p className="font-display uppercase tracking-[0.08em] text-sm text-white/90">
                    {RESTAURANT_INFO.locationNote}
                  </p>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-block font-display tracking-[0.08em] text-base text-[#b6a16d] hover:text-white tabular-nums transition-colors duration-200 pt-0.5"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#9c844e] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="space-y-1 font-display uppercase tracking-[0.06em] text-sm sm:text-base">
                  {RESTAURANT_INFO.hours.map((entry) => (
                    <p key={entry.days}>
                      <span className="text-[#b6a16d]">{entry.days}:</span>{' '}
                      <span className="text-white tabular-nums">{entry.time}</span>
                    </p>
                  ))}
                  <p className="font-sans normal-case tracking-normal text-sm text-stone-400 pt-1">
                    {RESTAURANT_INFO.tagline}
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href="#menu"
                  onClick={(e) => handleScrollToSection(e, 'menu')}
                  className="inline-flex items-center gap-2.5 bg-[#b93815] hover:bg-[#9e2e10] hover:-translate-y-[1px] active:translate-y-0 text-white font-display uppercase tracking-[0.12em] text-sm px-6 py-3 min-h-[44px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap"
                >
                  <span>Ver el menú</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Overlapping Secondary Food Spread (Banh Mi Sandwiches) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, delay: 0.16, ease: RESTAURANT_EASE }}
          className="px-6 sm:px-10 lg:px-14 pb-8 lg:pb-0 lg:flex lg:justify-end"
        >
          <div className="lg:w-[46%] lg:-mt-24 lg:translate-y-12 relative z-20 shadow-2xl overflow-hidden bg-[#181715]">
            <RestaurantImage
              src={RESTAURANT_IMAGES.heroSecondary.src}
              alt={RESTAURANT_IMAGES.heroSecondary.alt}
              loading="eager"
              className="w-full h-56 sm:h-72 lg:h-64 object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
