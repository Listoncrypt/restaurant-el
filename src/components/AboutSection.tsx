import React from 'react';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#f7f4ec] text-[#181715] py-20 lg:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="min-h-[300px] flex items-center justify-center text-center">
          <Reveal className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b93815]">
              About Us
            </p>
            <h2
              id="about-heading"
              className="font-display uppercase text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05] tracking-wide font-bold text-[#181715] [text-wrap:balance]"
            >
              Coming Soon
            </h2>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
