import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { COMMUNITY_ITEMS } from '../../data/site-data';
import { ArrowUpRight, ScribbleOval } from '../../assets/icons';
import { useScrollReveal } from '../../hooks/use-scroll-reveal';
import './collective-section.css';

export const CollectiveSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scribbleDrawn = useScrollReveal(sectionRef, '.community-reveal');
  const [activeId, setActiveId] = useState<string | null>('print-clubs');

  return (
    <section id="collective" ref={sectionRef} className="community_wrap">
      <div className="community_bg_wrap" aria-hidden="true">
        <img src="/images/community-bg.jpg" alt="" className="community_bg_img" loading="lazy" />
        <div className="community_bg_scrim" />
      </div>

      <div className="container community_grid">
        <div className="community_left community-reveal">
          <span className="eyebrow eyebrow--yellow">COLLECTIVE</span>
          <h2 className="heading-display community_heading">
            COLLABORATION IS A{' '}
            <span className="scribble-word">
              CORE
              <ScribbleOval color="#FFC634" active={scribbleDrawn} />
            </span>{' '}
            PART OF LIFE AT LUMEN
          </h2>
        </div>

        <div className="community_right community-reveal">
          <div className="community_list">
            {COMMUNITY_ITEMS.map((item) => {
              const isOpen = activeId === item.id;
              return (
                <div
                  key={item.id}
                  className={`community_item ${isOpen ? 'is-active' : ''}`}
                >
                  <button
                    type="button"
                    className="community_item_btn"
                    onClick={() => setActiveId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.title}</span>
                    <span className="community_item_indicator" aria-hidden="true">
                      {isOpen ? '—' : '+'}
                    </span>
                  </button>
                  <div className="community_item_desc_wrap">
                    <p className="community_item_desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link to="/collective" className="link-arrow community_learn_more">
            LEARN MORE <ArrowUpRight />
          </Link>
        </div>
      </div>

      <div className="community_img_right_wrap" aria-hidden="true">
        <img
          src="/images/community-accent.jpg"
          alt="Friends in community"
          className="community_img"
          loading="lazy"
        />
      </div>
    </section>
  );
};
