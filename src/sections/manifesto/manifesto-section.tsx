import React, { useEffect, useState } from 'react';
import { BELIEF_SLIDES } from '../../data/site-data';
import { ScribbleOval } from '../../assets/icons';
import './manifesto-section.css';

export const ManifestoSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BELIEF_SLIDES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const total = BELIEF_SLIDES.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const getSizeClass = (text: string) => {
    if (text.length >= 45) return 'is-xlong';
    if (text.length >= 25) return 'is-long';
    return '';
  };

  return (
    <section id="manifesto" className="belief-v2_wrap">
      <div className="container belief-v2_container">
        <div className="belief-v2_eyebrow_wrap">
          <span className="eyebrow eyebrow--dark">OUR MANIFESTO</span>
        </div>

        <div className="belief-v2_grid">
          <p className="belief-v2_side_text belief-v2_side_text--left">
            Shaping contemporary visual culture through analog craft, editorial storytelling, and
            fearless use of light.
          </p>

          <div
            className="belief-v2_stage"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            role="region"
            aria-label="Our core ethos"
          >
            {BELIEF_SLIDES.map((slide, idx) => {
              let posClass = 'is-hidden';
              if (idx === activeIndex) posClass = 'is-active';
              else if (idx === prevIndex) posClass = 'is-top';
              else if (idx === nextIndex) posClass = 'is-bottom';

              const fullText = `${slide.before}${slide.highlight}${slide.after}`;
              const sizeClass = getSizeClass(fullText);
              const isClickable = idx === prevIndex || idx === nextIndex;

              return (
                <div
                  key={slide.id}
                  className={`belief-v2_slide ${posClass} ${sizeClass}`}
                  onClick={isClickable ? () => setActiveIndex(idx) : undefined}
                  role={isClickable ? 'button' : undefined}
                  tabIndex={isClickable ? 0 : -1}
                  onKeyDown={
                    isClickable
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveIndex(idx);
                          }
                        }
                      : undefined
                  }
                >
                  <span className="belief-v2_text">
                    {slide.before}
                    <span className="scribble-word">
                      {slide.highlight}
                      <ScribbleOval
                        color="#FFFFFF"
                        active={idx === activeIndex}
                        className="belief-v2_scribble"
                      />
                    </span>
                    {slide.after}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="belief-v2_side_text belief-v2_side_text--right">
            Turning quiet observations into iconic frames across cities and galleries.
          </p>
        </div>
      </div>
    </section>
  );
};
