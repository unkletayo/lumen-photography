import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ScribbleOval } from '../assets/icons';
import './subpages.css';

const TRACKS = [
  {
    tag: 'TRACK 01 — 4 WEEKS',
    title: 'FOUNDATIONS IN 35MM',
    desc: 'Master manual exposure, zone-system metering, film stock selection, and building a cohesive 36-frame visual essay.',
    img: '/images/workshops.jpg',
  },
  {
    tag: 'TRACK 02 — 6 WEEKS',
    title: 'PORTRAIT LIGHTING LAB',
    desc: 'Explore shaped tungsten, natural window ratios, and medium-format direction to craft timeless, unguarded portraits.',
    img: '/images/bento-2.jpg',
  },
  {
    tag: 'TRACK 03 — 6 WEEKS',
    title: 'DARKROOM & SILVER GELATIN',
    desc: 'Hands-on chemical development, dodging and burning under the enlarger, archival fiber washing, and toning.',
    img: '/images/bento-1.jpg',
  },
  {
    tag: 'TRACK 04 — 8 WEEKS',
    title: 'VISUAL MONOGRAPH INTENSIVE',
    desc: 'Sequence, edit, and print a finished 32-page risograph or linen photobook ready for gallery exhibition.',
    img: '/images/bento-5.jpg',
  },
];

export const WorkshopsPage: React.FC = () => {
  const [experience, setExperience] = useState<'Beginner' | 'Intermediate'>('Beginner');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="subpage-hero">
        <div className="container subpage-hero_inner">
          <span className="eyebrow eyebrow--dark">EDUCATION &amp; LABS</span>
          <h1 className="subpage-hero_title">WORKSHOPS</h1>
          <p className="subpage-hero_sub">
            Small-cohort darkroom intensives, lighting labs, and portfolio critiques designed to
            sharpen your craft.
          </p>
        </div>
      </section>

      <section className="surface-white">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="eyebrow eyebrow--yellow">CURRICULUM</span>
            <h2 className="heading-display" style={{ marginTop: '0.5rem' }}>
              WORKSHOP{' '}
              <span className="scribble-word">
                TRACKS
                <ScribbleOval color="#FFC634" active />
              </span>
            </h2>
          </div>

          <div className="cards-grid-2">
            {TRACKS.map((track) => (
              <article key={track.title} className="editorial-card">
                <div className="editorial-card_media">
                  <img src={track.img} alt={track.title} loading="lazy" />
                </div>
                <div className="editorial-card_body">
                  <span className="eyebrow eyebrow--yellow">{track.tag}</span>
                  <h3 className="editorial-card_title">{track.title}</h3>
                  <p className="editorial-card_text">{track.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-white" style={{ paddingTop: 0 }}>
        <div className="container director-row">
          <div>
            <span className="eyebrow eyebrow--yellow">NEXT COHORT — AUTUMN</span>
            <h2 className="heading-h3" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
              RESERVE YOUR DARKROOM BENCH
            </h2>
            <p className="editorial-card_text">
              Cohorts are capped at 12 photographers per city so every participant receives
              dedicated enlarger access and 1-on-1 portfolio feedback from our directors.
            </p>
          </div>

          <form className="workshop-form" onSubmit={handleSubmit}>
            <span className="eyebrow eyebrow--dark">COHORT REGISTRATION</span>
            <div className="form-field">
              <label htmlFor="ws-name" className="eyebrow">FULL NAME</label>
              <input id="ws-name" type="text" required className="form-input" placeholder="Alex Rivera" />
            </div>
            <div className="form-field">
              <label htmlFor="ws-email" className="eyebrow">EMAIL</label>
              <input id="ws-email" type="email" required className="form-input" placeholder="alex@studio.com" />
            </div>
            <div className="form-field">
              <label htmlFor="ws-city" className="eyebrow">STUDIO LOCATION</label>
              <select id="ws-city" className="form-select">
                <option>Austin — Eastside Foundry</option>
                <option>Toronto — Queen West</option>
                <option>London — Shoreditch Print House</option>
                <option>Berlin — Mitte Projektraum</option>
              </select>
            </div>
            <div className="form-field">
              <span className="eyebrow">EXPERIENCE LEVEL</span>
              <div className="pill-toggle-row">
                {(['Beginner', 'Intermediate'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`pill-toggle ${experience === lvl ? 'is-active' : ''}`}
                    onClick={() => setExperience(lvl)}
                  >
                    {lvl.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" className="btn btn--yellow" style={{ width: '100%' }}>
              {submitted ? 'APPLICATION RECEIVED ✓' : 'APPLY FOR COHORT'}
            </button>
          </form>
        </div>
      </section>

      <div className="cross-links-bar">
        <div className="container cross-links-row">
          <Link to="/collective" className="cross-link-big">
            COLLECTIVE <ArrowUpRight size={22} />
          </Link>
          <Link to="/exhibitions" className="cross-link-big">
            EXHIBITIONS <ArrowUpRight size={22} />
          </Link>
        </div>
      </div>
    </div>
  );
};
