import React, { useRef } from 'react';
import { ArrowUpRight, ScribbleOval } from '../../assets/Icons';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './DiscipleshipSection.css';

export const DiscipleshipSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scribbleDrawn = useScrollReveal(sectionRef, '.disciple-reveal');

  return (
    <section id="discipleship" ref={sectionRef} className="home-disciple_wrap">
      <div className="container home-disciple_layoutv2">
        <div className="home-disciple_content disciple-reveal">
          <span className="eyebrow eyebrow--yellow">FORMATION</span>
          <h2 className="heading-display home-disciple_heading">
            <span className="scribble-word">
              MENTORSHIP
              <ScribbleOval color="#FFC634" active={scribbleDrawn} />
            </span>
          </h2>
          <p className="home-disciple_copy">
            Growth was never meant to happen in isolation. Through guided cohorts, shared tables,
            and intentional mentorship, we help you build a resilient inner life and step boldly
            into your calling.
          </p>
          <a href="#events" className="link-arrow home-disciple_link">
            READ MORE <ArrowUpRight />
          </a>
        </div>

        <div className="home-disciple_media disciple-reveal">
          <img
            src="/images/discipleship.jpg"
            alt="Open journal and study book on sunlit table"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
