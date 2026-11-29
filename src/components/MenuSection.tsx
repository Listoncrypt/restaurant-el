import React, { useEffect, useState } from 'react';
import {
  MENU_CATEGORIES,
  RESTAURANT_INFO,
  type MenuCategoryId,
} from '../data/restaurantData';
import { getActiveSectionFromPositions, getScrollBehavior } from '../utils/menuAndForm';
import { Reveal } from './Reveal';

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('desayunos');

  useEffect(() => {
    const handleScroll = () => {
      const positions = MENU_CATEGORIES.map((category) => {
        const el = document.getElementById(`menu-${category.id}`);
        return {
          id: category.id,
          top: el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY,
        };
      });

      const current = getActiveSectionFromPositions(
        positions,
        220,
        MENU_CATEGORIES[0].id
      ) as MenuCategoryId;
      setActiveCategory(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectCategory = (categoryId: MenuCategoryId) => {
    setActiveCategory(categoryId);
    const target = document.getElementById(`menu-${categoryId}`);
    if (!target) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: getScrollBehavior(prefersReduced),
      block: 'start',
    });
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#f7f4ec] text-[#181715] py-16 sm:py-20 lg:py-24 border-t border-stone-300/70 scroll-mt-16 lg:scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Menu Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-300/80">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b93815] mb-2">
              Cocina Tradicional Poblana
            </p>
            <h2
              id="menu-heading"
              className="font-display uppercase text-[clamp(2.75rem,5vw,4.5rem)] leading-none tracking-wide font-bold text-[#181715]"
            >
              Menú
            </h2>
          </div>

          <div className="space-y-1 text-sm text-stone-700 md:text-right">
            <p className="font-medium text-[#181715]">
              {RESTAURANT_INFO.name} · {RESTAURANT_INFO.cityStateZip}
            </p>
            <p className="text-xs text-stone-600">
              Precios en pesos mexicanos · Confirma disponibilidad al ordenar
            </p>
          </div>
        </Reveal>

        {/* Horizontal Scrollable Category Tabs (Smooth-scroll + scroll-spy active state) */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-4 border-b border-stone-300/70 sticky top-16 lg:top-20 z-30 bg-[#f7f4ec]/95 backdrop-blur-sm"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`menu-${category.id}`}
                onClick={() => handleSelectCategory(category.id)}
                className={`px-4 py-2 min-h-[40px] font-display uppercase tracking-[0.1em] text-sm whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] active:translate-y-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#b93815] text-white shadow-sm'
                    : 'bg-[#efe9dc] text-stone-700 hover:text-[#181715] hover:bg-[#e5decb]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* All Menu Categories Rendered for Smooth Scrolling */}
        <div className="mt-12 space-y-16" data-testid="menu-categories-list">
          {MENU_CATEGORIES.map((category) => (
            <Reveal
              key={category.id}
              id={`menu-${category.id}`}
              className="scroll-mt-36 lg:scroll-mt-40"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b-2 border-[#181715]">
                <h3 className="font-display uppercase text-2xl sm:text-3xl tracking-[0.06em] font-bold text-[#181715]">
                  {category.label}
                </h3>
                {category.subtitle && (
                  <p className="text-sm font-medium text-[#b93815]">
                    {category.subtitle}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                {category.items.map((item) => (
                  <article
                    key={item.id}
                    className="py-5 border-b border-stone-300/75 flex flex-col justify-between transition-colors duration-200 hover:border-stone-400"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="text-base sm:text-lg font-semibold text-[#181715] leading-snug">
                          {item.name}
                          {item.dietary && item.dietary.length > 0 && (
                            <span className="ml-2 text-xs font-normal tracking-wider text-stone-500 uppercase">
                              ({item.dietary.join(' · ')})
                            </span>
                          )}
                        </h4>
                        <span className="font-mono text-sm sm:text-base font-semibold text-[#181715] tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>

                      {item.description && (
                        <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {item.note && (
                      <p className="mt-2 text-xs font-medium text-[#8c7744]">
                        {item.note}
                      </p>
                    )}
                  </article>
                ))}
              </div>

              {category.addonsNote && (
                <p className="mt-4 text-sm text-stone-700 bg-[#efe9dc]/75 px-4 py-3 border border-stone-300/60">
                  <span className="font-semibold text-[#181715]">Kitchen Add-Ons: </span>
                  {category.addonsNote}
                </p>
              )}
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};
