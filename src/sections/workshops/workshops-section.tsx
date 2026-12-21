import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ScribbleOval } from '../../assets/icons';
import { useScrollReveal } from '../../hooks/use-scroll-reveal';
import './workshops-section.css';

export const WorkshopsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scribbleDrawn = useScrollReveal(sectionRef, '.disciple-reveal');

  return (
    <section id="workshops" ref={sectionRef} className="home-disciple_wrap">
      <div className="container home-disciple_layoutv2">
        <div className="home-disciple_content disciple-reveal">
          <span className="eyebrow eyebrow--yellow">EDUCATION</span>
          <h2 className="heading-display home-disciple_heading">
            <span className="scribble-word">
              WORKSHOPS
              <ScribbleOval color="#FFC634" active={scribbleDrawn} />
            </span>
          </h2>
          <p className="home-disciple_copy">
            Great photography isn’t learned in isolation. Through hands-on darkroom intensives,
            portfolio reviews, and 1-on-1 mentorship, we help visual storytellers refine their eye
            and build enduring bodies of work.
          </p>
          <Link to="/workshops" className="link-arrow home-disciple_link">
            EXPLORE LABS <ArrowUpRight />
          </Link>
        </div>

        <div className="home-disciple_media disciple-reveal">
          <img
            src="/images/workshops.jpg"
            alt="Medium-format film camera, contact sheets, and loupe on sunlit travertine table"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
