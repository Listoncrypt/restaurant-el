import React from 'react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { getScrollBehavior } from '../utils/menuAndForm';
import { RestaurantImage } from './RestaurantImage';
import { Reveal } from './Reveal';

export const IntroSection: React.FC = () => {
  const handleScrollToMenu = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('menu');
    if (!target) return;
    event.preventDefault();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: getScrollBehavior(prefersReduced), block: 'start' });
  };

  return (
    <section
      aria-labelledby="intro-heading"
      className="bg-[#f7f4ec] text-[#181715] pt-16 sm:pt-20 lg:pt-28 pb-20 lg:pb-28"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Large Portrait Restaurant Photo */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[750/920] overflow-hidden bg-[#e5decb]">
              <RestaurantImage
                src={RESTAURANT_IMAGES.introMain.src}
                alt={RESTAURANT_IMAGES.introMain.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs tracking-wide text-stone-600 uppercase">
              {RESTAURANT_INFO.tagline}
            </p>
          </Reveal>

          {/* Right: Restaurant Intro Copy */}
          <div className="lg:col-span-6 lg:pt-6 space-y-8">
            <Reveal delay={0.06} className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b93815]">
                Puebla, Mexico
              </p>
              <h2
                id="intro-heading"
                className="font-display uppercase text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] tracking-wide text-[#181715] font-bold [text-wrap:balance]"
              >
                Welcome to Restaurant Bar El Parian
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.7] text-stone-700 max-w-xl">
                Visit Restaurant Bar El Parian at Av 7 Ote 215 in Puebla. We look forward to
                welcoming you.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="pt-2 space-y-4">
              <p className="text-base leading-[1.7] text-stone-700">
                Find us in the Centro histórico de Puebla for food and drinks.
              </p>
              <a
                href="#menu"
                onClick={handleScrollToMenu}
                className="inline-block font-display uppercase tracking-[0.12em] text-sm text-[#b93815] border-b border-[#b93815] pb-1 hover:text-[#181715] hover:border-[#181715] hover:-translate-y-[1px] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                Ver menú completo
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
