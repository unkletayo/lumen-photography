import React from 'react';
import { Hero } from '../sections/Hero/Hero';
import { ManifestoSection } from '../sections/Manifesto/ManifestoSection';
import { BentoGrid } from '../sections/BentoGrid/BentoGrid';
import { KeynoteSection } from '../sections/Keynote/KeynoteSection';
import { DirectorsSection } from '../sections/Directors/DirectorsSection';
import { ExhibitionsSection } from '../sections/Exhibitions/ExhibitionsSection';
import { CollectiveSection } from '../sections/Collective/CollectiveSection';
import { WorkshopsSection } from '../sections/Workshops/WorkshopsSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <ManifestoSection />
      <BentoGrid />
      <KeynoteSection />
      <DirectorsSection />
      <ExhibitionsSection />
      <CollectiveSection />
      <WorkshopsSection />
    </>
  );
};
