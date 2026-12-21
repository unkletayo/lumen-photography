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
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (location.pathname === displayLocation.pathname) {
      return;
    }

    const curtain = curtainRef.current;
    const content = contentRef.current;
    if (!curtain || !content) {
      setDisplayLocation(location);
      return;
    }

    const tl = gsap.timeline();

    tl.set(curtain, { yPercent: 100, visibility: 'visible' })
      .to(curtain, {
        yPercent: 0,
        duration: 0.38,
        ease: 'power3.inOut',
      })
      .add(() => {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        setDisplayLocation(location);
      })
      .fromTo(
        content,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
        '+=0.05'
      )
      .to(
        curtain,
        {
          yPercent: -100,
          duration: 0.45,
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(curtain, { visibility: 'hidden' });
          },
        },
        '-=0.48'
      );

    return () => {
      tl.kill();
    };
  }, [location, displayLocation]);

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
