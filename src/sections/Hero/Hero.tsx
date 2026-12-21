import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  pulse: number;
}

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.to('.home-herov2_media', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const embers: Ember[] = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(0.22 + Math.random() * 0.45),
      r: 1 + Math.random() * 2,
      alpha: 0.15 + Math.random() * 0.45,
      pulse: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (const e of embers) {
        e.x += e.vx;
        e.y += e.vy;
        e.pulse += 0.02;
        if (e.y < -10) {
          e.y = canvas.height + 10;
          e.x = Math.random() * canvas.width;
        }
        if (e.x < -10) e.x = canvas.width + 10;
        if (e.x > canvas.width + 10) e.x = -10;

        const currentAlpha = e.alpha * (0.65 + 0.35 * Math.sin(e.pulse));
        context.beginPath();
        context.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 198, 52, ${currentAlpha})`;
        context.fill();
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" ref={heroRef} className="home-herov2_wrap">
      <div className="home-herov2_media">
        <img
          ref={bgRef}
          src="/images/hero-bg.jpg"
          alt="Lumen gathering in warm golden light"
          className="home-herov2_bg"
        />
        <canvas ref={canvasRef} className="home-herov2_canvas" aria-hidden="true" />
        <div className="home-herov2_scrim" aria-hidden="true" />
      </div>

      <div className="home-herov2_actions_wrap">
        <div className="home-herov2_actions_row hero-stagger">
          <button
            type="button"
            className="btn btn--yellow"
            onClick={() => scrollTo('#manifesto')}
          >
            MANIFESTO
          </button>
          <button
            type="button"
            className="btn btn--outline-yellow"
            onClick={() => scrollTo('#directors')}
          >
            DIRECTORS
          </button>
        </div>

        <a
          href="#exhibitions"
          className="btn btn--yellow home-herov2_torch_btn hero-stagger"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#exhibitions');
          }}
        >
          BOOK A SESSION
        </a>
      </div>
    </section>
  );
};
