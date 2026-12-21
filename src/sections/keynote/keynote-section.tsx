import React, { useRef } from 'react';
import { ArrowUpRight, ScribbleOval } from '../../assets/icons';
import { useScrollReveal } from '../../hooks/use-scroll-reveal';
import './keynote-section.css';

export const KeynoteSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scribbleDrawn = useScrollReveal(sectionRef, '.sermon-reveal');

  return (
    <section id="keynote" ref={sectionRef} className="home-sermon_wrap">
      <div className="container home-sermon_container">
        <div className="home-sermon_header sermon-reveal">
          <span className="eyebrow eyebrow--yellow">MASTERCLASS</span>
          <h2 className="heading-display home-sermon_title">
            <span className="home-sermon_line1">WATCH LATEST</span>
            <span className="home-sermon_line2">
              <span className="scribble-word">
                KEYNOTE
                <ScribbleOval color="#FFC634" active={scribbleDrawn} />
              </span>
            </span>
          </h2>
        </div>

        <div className="home-sermon_grid">
          <div className="home-sermon_meta sermon-reveal">
            <p className="home-sermon_copy">
              Behind the lens with working directors of photography—unfiltered breakdowns on
              lighting, pacing, and visual voice.
            </p>
            <div className="home-sermon_links">
              <a
                href="https://open.spotify.com"
                target="_blank"
                rel="noreferrer"
                className="link-arrow"
              >
                SPOTIFY <ArrowUpRight />
              </a>
              <a
                href="https://podcasts.apple.com"
                target="_blank"
                rel="noreferrer"
                className="link-arrow"
              >
                APPLE PODCAST <ArrowUpRight />
              </a>
            </div>
          </div>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            className="home-sermon_thumb_wrap sermon-reveal"
            aria-label="Watch latest keynote on YouTube"
          >
            <img
              src="/images/keynote-thumb.jpg"
              alt="Latest photography keynote thumbnail"
              className="home-sermon_thumb"
              loading="lazy"
            />
            <span className="home-sermon_play_btn" aria-hidden="true">
              <span className="home-sermon_play_pulse" />
              <svg width="68" height="48" viewBox="0 0 68 48" fill="none">
                <path
                  d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                  fill="#FF0000"
                />
                <path d="M45 24L27 14v20l18-10z" fill="#FFFFFF" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
