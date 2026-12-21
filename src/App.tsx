import React, { useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/Hero/Hero';
import { ManifestoSection } from './sections/Manifesto/ManifestoSection';
import { BentoGrid } from './sections/BentoGrid/BentoGrid';
import { KeynoteSection } from './sections/Keynote/KeynoteSection';
import { DirectorsSection } from './sections/Directors/DirectorsSection';
import { ExhibitionsSection } from './sections/Exhibitions/ExhibitionsSection';
import { CollectiveSection } from './sections/Collective/CollectiveSection';
import { WorkshopsSection } from './sections/Workshops/WorkshopsSection';

export const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 96);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="page-wrapper">
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <ManifestoSection />
        <BentoGrid />
        <KeynoteSection />
        <DirectorsSection />
        <ExhibitionsSection />
        <CollectiveSection />
        <WorkshopsSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
