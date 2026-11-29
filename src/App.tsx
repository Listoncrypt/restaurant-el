/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { MenuSection } from './components/MenuSection';
import { PhotoBreakSection } from './components/PhotoBreakSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { NewsletterFooter } from './components/NewsletterFooter';
import { IntroTransition } from './components/IntroTransition';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#f7f4ec] text-[#181715]">
        <IntroTransition />
        <Header />
        <main className="flex-1">
          <HeroSection />
          <IntroSection />
          <MenuSection />
          <PhotoBreakSection />
          <AboutSection />
          <FaqSection />
          <ContactSection />
        </main>
        <NewsletterFooter />
      </div>
    </MotionConfig>
  );
}
