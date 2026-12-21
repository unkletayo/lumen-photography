import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import './page-transition.css';

interface PageTransitionProps {
  children: (displayLocation: ReturnType<typeof useLocation>) => React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const curtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    if (location.pathname === prevPathRef.current) {
      return;
    }
    prevPathRef.current = location.pathname;

    const curtain = curtainRef.current;
    const content = contentRef.current;
    if (!curtain || !content) {
      setDisplayLocation(location);
      return;
    }

    gsap.killTweensOf([curtain, content]);

    const tl = gsap.timeline();

    tl.set(curtain, { yPercent: 100, visibility: 'visible' })
      .to(curtain, {
        yPercent: 0,
        duration: 0.34,
        ease: 'power3.inOut',
      })
      .add(() => {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        setDisplayLocation(location);
      })
      .to(
        curtain,
        {
          yPercent: -100,
          duration: 0.44,
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(curtain, { visibility: 'hidden' });
          },
        },
        '+=0.06'
      )
      .fromTo(
        content,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.48, ease: 'power3.out', clearProps: 'transform,opacity' },
        '-=0.38'
      );
  }, [location]);

  return (
    <>
      <div ref={contentRef} className="page-transition_content">
        {children(displayLocation)}
      </div>
      <div ref={curtainRef} className="page-transition_curtain" aria-hidden="true">
        <div className="page-transition_edge" />
        <span className="page-transition_mark">LUMEN</span>
      </div>
    </>
  );
};
