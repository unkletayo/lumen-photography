import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '../assets/icons';
import { COMMUNITY_ITEMS } from '../data/site-data';
import './subpages.css';

const COLLECTIVE_IMAGES = [
  '/images/community-accent.jpg',
  '/images/workshops.jpg',
  '/images/bento-2.jpg',
  '/images/bento-5.jpg',
];

const SPECIALTIES = [
  {
    title: 'PORTRAITURE',
    desc: 'Natural-light and studio-strobe portrait sessions focused on unhurried human connection.',
  },
  {
    title: 'ARCHITECTURAL',
    desc: 'Large-format tilt-shift studies of brutalist concrete, timber, and shifting daylight.',
  },
  {
    title: 'DOCUMENTARY',
    desc: 'Long-form visual essays capturing neighborhoods, makers, and everyday cultural rituals.',
  },
  {
    title: 'LIGHTING & GRIP',
    desc: 'Hands-on gaffer workshops covering continuous tungsten, modifiers, and color temperature.',
  },
  {
    title: 'CURATION & FRAMING',
    desc: 'Archival matting, gallery wall sequencing, and exhibition lighting design.',
  },
  {
    title: 'ZINE PRESS',
    desc: 'Independent risograph and offset printing for seasonal photography monographs.',
  },
];

export const CollectivePage: React.FC = () => {
  return (
    <div>
      <section className="subpage-hero">
        <div className="container subpage-hero_inner">
          <span className="eyebrow eyebrow--dark">CREATIVE COMMUNITY</span>
          <h1 className="subpage-hero_title">COLLECTIVE</h1>
          <p className="subpage-hero_sub">
            Print clubs, darkroom labs, and production crews where photographers collaborate,
            critique work, and publish together.
          </p>
        </div>
      </section>

      <section className="surface-white">
        <div className="container">
          <div className="cards-grid-2">
            {COMMUNITY_ITEMS.map((item, idx) => (
              <article key={item.id} className="editorial-card">
                <div className="editorial-card_media">
                  <img
                    src={COLLECTIVE_IMAGES[idx % COLLECTIVE_IMAGES.length]}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>
                <div className="editorial-card_body">
                  <span className="eyebrow eyebrow--yellow">0{idx + 1}</span>
                  <h2 className="editorial-card_title">{item.title}</h2>
                  <p className="editorial-card_text">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-white" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="eyebrow eyebrow--yellow">PRACTICE GROUPS</span>
            <h2 className="heading-display" style={{ marginTop: '0.5rem' }}>
              STUDIO DISCIPLINES
            </h2>
          </div>

          <div className="cards-grid-3">
            {SPECIALTIES.map((spec) => (
              <div key={spec.title} className="editorial-card">
                <div className="editorial-card_body">
                  <h3 className="editorial-card_title">{spec.title}</h3>
                  <p className="editorial-card_text">{spec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="cross-links-bar">
        <div className="container cross-links-row">
          <Link to="/workshops" className="cross-link-big">
            WORKSHOPS <ArrowUpRight size={22} />
          </Link>
          <Link to="/directors" className="cross-link-big">
            DIRECTORS <ArrowUpRight size={22} />
          </Link>
        </div>
      </div>
    </div>
  );
};
