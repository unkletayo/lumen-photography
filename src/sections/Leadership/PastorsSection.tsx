import React, { useRef, useState } from 'react';
import { ArrowUpRight } from '../../assets/Icons';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './PastorsSection.css';

export const PastorsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  useScrollReveal(sectionRef, '.pastors-reveal');

  return (
    <section id="pastors" ref={sectionRef} className="home-ld-pastor_wrap">
      <div className="container">
        <h2 className="heading-display home-ld-pastor_heading pastors-reveal">
          MEET OUR
          <br />
          FOUNDING LEADERS
        </h2>
      </div>

      <div className="home-ld-pastor_split">
        <div className="home-ld-pastor_media pastors-reveal">
          <img
            src="/images/pastors-portrait.jpg"
            alt="David and Maya Alvarez"
            loading="lazy"
          />
        </div>

        <div className="home-ld-pastor_content pastors-reveal">
          <span className="eyebrow eyebrow--yellow">LEADERSHIP</span>
          <h3 className="heading-h3 home-ld-pastor_name">
            DAVID &amp; MAYA ALVAREZ
          </h3>

          <div className="home-ld-pastor_bio">
            <p>
              David and Maya Alvarez serve as the Founding Leaders of Lumen, carrying a vision to
              build a movement shaped by hope, generosity, and creative purpose.
            </p>
            <p>
              With backgrounds in architectural design, community organizing, and spiritual
              formation, they lead a vibrant multi-city collective across Austin, Toronto, London,
              and Berlin.
            </p>
            <p>
              Together, they champion thoughtful craft, warm hospitality, and an inviting table
              that brings lasting joy to neighborhoods and campuses.
            </p>
            {expanded && (
              <p className="home-ld-pastor_extra">
                Their work centers on mentoring emerging leaders, cultivating neighborhood circles,
                and partnering with local creators to serve the cultural and spiritual renewal of
                every city they call home.
              </p>
            )}
          </div>

          <button
            type="button"
            className="link-arrow home-ld-pastor_btn"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'SHOW LESS' : 'READ MORE'} <ArrowUpRight />
          </button>
        </div>
      </div>
    </section>
  );
};
