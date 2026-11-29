import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export const IntroTransition: React.FC = () => {
  const [isVisible, setIsVisible] = useState(() =>
    typeof window === 'undefined' ||
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!isVisible) return;

    const timeoutId = window.setTimeout(() => setIsVisible(false), 2500);
    return () => window.clearTimeout(timeoutId);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="restaurant-intro"
          aria-label="Restaurant Bar El Parian"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#927542] text-[#17140f]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.035 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="flex flex-col items-center text-center"
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              className="mb-4 h-12 w-12 sm:h-16 sm:w-16"
              fill="none"
            >
              <motion.path
                d="M32 5 38.7 23.7 58 24.5 43 36.9 48.2 55.5 32 44.8 15.8 55.5 21 36.9 6 24.5 25.3 23.7 32 5Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
            </motion.svg>

            <motion.div
              className="font-display uppercase leading-[0.94] tracking-[0.12em]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[clamp(1.2rem,3vw,1.7rem)]">Restaurant</p>
              <p className="mt-1 text-[clamp(2rem,6vw,3.5rem)] font-bold tracking-[0.08em]">
                Bar El Parian
              </p>
              <p className="mt-1 text-[clamp(1.2rem,3vw,1.7rem)]">Kitchen</p>
              <p className="mt-3 font-sans text-[0.62rem] italic normal-case tracking-[0.22em] opacity-80">
                Puebla
              </p>
            </motion.div>
          </motion.div>

          <button
            type="button"
            onClick={() => setIsVisible(false)}
            className="absolute bottom-6 right-6 min-h-11 px-4 font-display text-xs uppercase tracking-[0.16em] text-[#17140f]/75 transition-colors hover:text-[#17140f] focus-visible:outline-2 focus-visible:outline-[#17140f]"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
