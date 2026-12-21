import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ScribbleOval } from '../assets/icons';
import { BentoGrid } from '../sections/bento-grid/bento-grid';
import './subpages.css';

const MANIFESTO_FAQS = [
  {
    q: 'How do I book darkroom or studio time at Lumen?',
    a: 'Members and workshop alumni can reserve 3-hour darkroom or daylight loft blocks directly through our Exhibitions & Studio Desk.',
  },
  {
    q: 'Which film formats do your darkroom labs support?',
    a: 'Our wet labs are equipped with Beseler and Durst enlargers supporting 35mm, 120 medium format, and 4x5 large-format negatives.',
  },
  {
    q: 'Do I need to shoot analog film to join the collective?',
    a: 'Not at all. While tactile film craft is part of our heritage, our print clubs, critiques, and exhibitions welcome both digital and analog visual storytellers.',
  },
  {
    q: 'How are seasonal cohorts and print swaps organized?',
    a: 'Each quarter we open themed cohorts—portraiture, documentary, and architecture—culminating in a public print-swap evening and zine release.',
  },
  {
    q: 'Can I submit work for upcoming gallery exhibitions?',
    a: 'Yes. Open calls are announced six weeks before each quarterly exhibition at our Austin, Toronto, London, and Berlin spaces.',
  },
];

export const ManifestoPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div>
      <section className="manifesto-hero">
        <div className="container manifesto-hero_stage">
          <span className="eyebrow eyebrow--yellow">OUR STORY &amp; ETHOS</span>
          <h1 className="manifesto-hero_title">MANIFESTO</h1>

          <div className="manifesto-hero_strip">
            <div className="manifesto-hero_card">
              <img src="/images/bento-1.jpg" alt="Architectural light study" />
            </div>
            <div className="manifesto-hero_card">
              <img src="/images/bento-2.jpg" alt="Editorial portrait in warm rim light" />
            </div>
            <div className="manifesto-hero_card">
              <img src="/images/bento-3.jpg" alt="Manual 35mm camera craft" />
            </div>
            <div className="manifesto-hero_card">
              <img src="/images/bento-4.jpg" alt="Analog darkroom process" />
            </div>
          </div>

          <div className="manifesto-pillars">
            <div className="manifesto-pillar">
              <span className="eyebrow eyebrow--yellow">OUR VISION</span>
              <h2 className="heading-h3">
                HONEST FRAMES FOR{' '}
                <span className="scribble-word">
                  EVERY
                  <ScribbleOval color="#FFC634" active />
                </span>{' '}
                CITY.
              </h2>
            </div>

            <div className="manifesto-pillar">
              <span className="eyebrow eyebrow--yellow">OUR MISSION</span>
              <h2 className="heading-h3">
                ONE CONTACT{' '}
                <span className="scribble-word">
                  SHEET
                  <ScribbleOval color="#FFC634" active />
                </span>{' '}
                AT A TIME.
              </h2>
            </div>
          </div>
        </div>
      </section>

      <section className="principles-band">
        <div className="principles-band_bg" aria-hidden="true">
          <img src="/images/community-bg.jpg" alt="" />
        </div>
        <div className="container principles-band_grid">
          <h2 className="heading-display">OUR PRINCIPLES</h2>
          <p className="principles-band_copy">
            WE BELIEVE PHOTOGRAPHY IS AN ACT OF <strong>ATTENTION</strong>. IN A WORLD OF
            DISPOSABLE SCROLLING, WE CHAMPION <strong>TACTILE PRINT</strong>, PATIENT
            OBSERVATION, AND <strong>NATURAL LIGHT</strong>. EVERY FRAME WE MAKE HONORS THE
            SUBJECT, RESPECTS THE <strong>DARKROOM CRAFT</strong>, AND CONTRIBUTES TO A MORE
            THOUGHTFUL VISUAL CULTURE.
          </p>
        </div>
      </section>

      <section className="surface-yellow">
        <div className="container" style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="eyebrow eyebrow--dark">SINCE 2018</span>
              <h2 className="heading-display" style={{ marginTop: '0.5rem' }}>
                THE{' '}
                <span className="scribble-word">
                  ARCHIVE
                  <ScribbleOval color="#FFFFFF" active />
                </span>
              </h2>
            </div>
            <Link to="/exhibitions" className="link-arrow">
              VIEW EXHIBITIONS <ArrowUpRight />
            </Link>
          </div>
        </div>
        <BentoGrid />
      </section>

      <section className="surface-white">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow eyebrow--yellow">STUDIO GUIDE</span>
            <h2 className="heading-display" style={{ marginTop: '0.5rem' }}>
              <span className="scribble-word">
                FAQ
                <ScribbleOval color="#FFC634" active />
              </span>
            </h2>
          </div>

          <div className="faq-list">
            {MANIFESTO_FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className="eyebrow">{isOpen ? '—' : '+'}</span>
                  </button>
                  <div className="faq-answer_wrap">
                    <p className="faq-answer">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
