import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '../assets/icons';
import './subpages.css';

const EDITION_TIERS = [
  {
    tag: 'EDITION 01',
    title: 'SILVER GELATIN ARCHIVE',
    detail: '11×14 hand-printed fiber print, signed & numbered edition of 25.',
    code: 'LUMEN-ED01-SG',
  },
  {
    tag: 'EDITION 02',
    title: 'SOLIS MONOGRAPH VOL. IV',
    detail: '240-page linen-bound photobook printed on archival Munken Polar.',
    code: 'LUMEN-MONO-04',
  },
  {
    tag: 'RESIDENCY PATRON',
    title: 'DARKROOM FELLOWSHIP',
    detail: 'Sponsors 12 weeks of chemistry, film stock, and studio access for emerging artists.',
    code: 'LUMEN-FELLOW-26',
  },
];

export const DirectorsPage: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <div>
      <section className="subpage-hero">
        <div className="container subpage-hero_inner">
          <span className="eyebrow eyebrow--dark">CREATIVE LEADERSHIP</span>
          <h1 className="subpage-hero_title">DIRECTORS</h1>
          <p className="subpage-hero_sub">
            Meet the principal photographers and creative directors guiding Lumen’s visual voice,
            darkroom residencies, and international print editions.
          </p>
        </div>
      </section>

      <section className="surface-white">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          <div className="director-row">
            <div className="director-media">
              <img src="/images/directors-portrait.jpg" alt="David Alvarez" />
            </div>
            <div className="director-info">
              <span className="eyebrow eyebrow--yellow">PRINCIPAL PORTRAITIST</span>
              <h2 className="heading-h3">DAVID ALVAREZ</h2>
              <p className="editorial-card_text">
                David’s work explores the quiet tension between architectural space and human
                presence. Shooting primarily on 6×7 medium format and 4×5 view cameras, his
                portraits have anchored editorial covers and gallery exhibitions across North
                America and Europe.
              </p>
              <p className="editorial-card_text">
                At Lumen, David leads the Portrait Lighting Lab and oversees our quarterly print
                monographs with Solis Fine Art Press.
              </p>
              <Link to="/exhibitions" className="link-arrow">
                VIEW UPCOMING SHOWS <ArrowUpRight />
              </Link>
            </div>
          </div>

          <div className="director-row director-row--reverse">
            <div className="director-media">
              <img src="/images/bento-1.jpg" alt="Maya Alvarez architectural study" />
            </div>
            <div className="director-info">
              <span className="eyebrow eyebrow--yellow">ARCHITECTURAL DIRECTOR</span>
              <h2 className="heading-h3">MAYA ALVAREZ</h2>
              <p className="editorial-card_text">
                Trained in industrial architecture before turning to large-format documentary
                photography, Maya directs Lumen’s spatial storytelling, exhibition curation, and
                natural-light studies.
              </p>
              <p className="editorial-card_text">
                She mentors emerging visual artists through our seasonal Workshops and leads our
                darkroom fellowship residencies in Austin and London.
              </p>
              <Link to="/workshops" className="link-arrow">
                EXPLORE WORKSHOPS <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-white" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="eyebrow eyebrow--yellow">COLLECTOR EDITIONS &amp; PATRONAGE</span>
            <h2 className="heading-display" style={{ marginTop: '0.5rem' }}>
              SUPPORT THE CRAFT
            </h2>
          </div>

          <div className="cards-grid-3">
            {EDITION_TIERS.map((tier) => (
              <div key={tier.code} className="editorial-card">
                <div className="editorial-card_body">
                  <span className="eyebrow eyebrow--yellow">{tier.tag}</span>
                  <h3 className="editorial-card_title">{tier.title}</h3>
                  <p className="editorial-card_text">{tier.detail}</p>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => handleCopy(tier.code)}
                  >
                    {copiedCode === tier.code ? `COPIED: ${tier.code}` : `COPY REF: ${tier.code}`}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
