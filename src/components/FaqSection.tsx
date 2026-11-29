import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/restaurantData';
import { RESTAURANT_EASE, Reveal } from './Reveal';

export const FaqSection: React.FC = () => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    where: true,
    reservations: true,
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#f7f4ec] text-[#181715] py-20 lg:py-28 scroll-mt-16 lg:scroll-mt-20"
    >
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10 lg:px-12">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b93815] mb-2">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display uppercase text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05] tracking-wide font-bold text-[#181715]"
          >
            Good to Know
          </h2>
        </Reveal>

        <Reveal delay={0.06} className="border-t border-stone-300/90">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="border-b border-stone-300/90">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 group focus-visible:outline-2 focus-visible:outline-[#b93815] cursor-pointer"
                  >
                    <span className="font-display uppercase text-lg sm:text-xl tracking-[0.04em] text-[#181715] group-hover:text-[#b93815] transition-colors duration-200">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-stone-600 shrink-0 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'rotate-180 text-[#b93815]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: RESTAURANT_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pr-8 text-base leading-relaxed text-stone-700">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};
