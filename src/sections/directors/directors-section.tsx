import React, { useRef, useState } from 'react';
import { ArrowUpRight } from '../../assets/icons';
import { useScrollReveal } from '../../hooks/use-scroll-reveal';
import './directors-section.css';

export const DirectorsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  useScrollReveal(sectionRef, '.pastors-reveal');

  return (
    <section id="directors" ref={sectionRef} className="home-ld-pastor_wrap">
      <div className="container">
        <h2 className="heading-display home-ld-pastor_heading pastors-reveal">
          MEET OUR
          <br />
          CREATIVE DIRECTORS
        </h2>
      </div>

      <div className="home-ld-pastor_split">
        <div className="home-ld-pastor_media pastors-reveal">
          <img
            src="/images/directors-portrait.jpg"
            alt="David and Maya Alvarez, Creative Directors"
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
              David and Maya Alvarez are the Creative Directors and Principal Photographers behind
              Lumen, known for their tactile analog portraiture and architectural studies of light.
            </p>
            <p>
              Over the past decade, their editorial campaigns and solo exhibitions have spanned
              Austin, Toronto, London, and Berlin—blending large-format film craft with modern
              documentary storytelling.
            </p>
            <p>
              Together, they lead Lumen’s darkroom residencies, print editions, and annual visual
              monographs.
            </p>
            {expanded && (
              <p className="home-ld-pastor_extra">
                Their work has been featured in international photography biennials and design
                publications, with a focus on mentoring emerging photographers and keeping tactile
                print culture alive.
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
