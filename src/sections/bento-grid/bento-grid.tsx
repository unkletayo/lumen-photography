import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './bento-grid.css';

gsap.registerPlugin(ScrollTrigger);

const BENTO_IMAGES = [
  { src: '/images/bento-1.jpg', alt: 'Architectural light shaft in gathering hall', cls: 'bento_cell--1' },
  { src: '/images/bento-2.jpg', alt: 'Joyful community portraits in warm light', cls: 'bento_cell--2' },
  { src: '/images/bento-3.jpg', alt: 'Acoustic performance under golden spotlight', cls: 'bento_cell--3' },
  { src: '/images/bento-4.jpg', alt: 'Crowd celebration in golden stage beams', cls: 'bento_cell--4' },
  { src: '/images/bento-5.jpg', alt: 'Fellowship and conversation in creative loft', cls: 'bento_cell--5' },
];

export const BentoGrid: React.FC = () => {
  const gridRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.media-fade_cell-v2 img', {
        scale: 1.09,
        ease: 'none',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={gridRef} className="media-fade_wrap" aria-label="Community photography grid">
      <div className="media-fade_grid">
        {BENTO_IMAGES.map((img) => (
          <div key={img.cls} className={`media-fade_cell-v2 ${img.cls}`}>
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
};
