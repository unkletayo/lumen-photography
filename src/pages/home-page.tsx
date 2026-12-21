import React from 'react';
import { Hero } from '../sections/hero/hero';
import { ManifestoSection } from '../sections/manifesto/manifesto-section';
import { BentoGrid } from '../sections/bento-grid/bento-grid';
import { KeynoteSection } from '../sections/keynote/keynote-section';
import { DirectorsSection } from '../sections/directors/directors-section';
import { ExhibitionsSection } from '../sections/exhibitions/exhibitions-section';
import { CollectiveSection } from '../sections/collective/collective-section';
import { WorkshopsSection } from '../sections/workshops/workshops-section';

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
