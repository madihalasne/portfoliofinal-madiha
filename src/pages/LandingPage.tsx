import React, { useEffect, useRef, useState } from 'react';
import { ConnectModal } from '../components/ConnectModal';
import { CvModal } from '../components/CvModal';
import { Navbar } from '../components/Navbar';
import { usePortfolio } from '../context/PortfolioContext';
import { IMAGES } from '../data/portfolioData';
import type { PageRoute } from '../types/portfolio';

interface LandingPageProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ currentRoute, onNavigate }) => {
  const { playTap } = usePortfolio();
  const revealRef = useRef<HTMLDivElement | null>(null);
  const [connectOpen, setConnectOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const reducedMotion = !!(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const SPOTLIGHT_R = 340;
    const SMOOTHING = reducedMotion ? 1 : 0.1;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const smooth = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let rafId = 0;

    const paint = (x: number, y: number) => {
      const el = revealRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = Math.round(x - r.left);
      const cy = Math.round(y - r.top);
      const mask =
        `radial-gradient(circle ${SPOTLIGHT_R}px at ${cx}px ${cy}px,` +
        ` rgba(255,255,255,1) 0%, rgba(255,255,255,1) 40%, rgba(255,255,255,0.75) 60%,` +
        ` rgba(255,255,255,0.4) 75%, rgba(255,255,255,0.12) 88%, rgba(255,255,255,0) 100%)`;
      el.style.webkitMaskImage = mask;
      el.style.maskImage = mask;
      el.style.webkitMaskSize = '100% 100%';
      el.style.maskSize = '100% 100%';
    };

    const frame = () => {
      smooth.x += (mouse.x - smooth.x) * SMOOTHING;
      smooth.y += (mouse.y - smooth.y) * SMOOTHING;
      paint(smooth.x, smooth.y);
      rafId = window.requestAnimationFrame(frame);
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handlePointerDown = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    paint(smooth.x, smooth.y);
    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="relative w-full min-h-dvh overflow-hidden bg-primary text-meadow-cream flex flex-col">
      {/* Base & Spotlight Reveal Layers */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('${IMAGES.landingBase}')`,
        }}
      />

      <div
        ref={revealRef}
        aria-hidden="true"
        className="absolute inset-0 z-20 pointer-events-none bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('${IMAGES.landingReveal}')`,
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[25] pointer-events-none bg-gradient-to-t from-primary/70 via-primary/15 to-primary/45"
      />

      {/* Top-Right Navigation */}
      <Navbar theme="landing" currentRoute={currentRoute} onNavigate={onNavigate} />

      {/* Bottom-Left Hero Copy & CTAs */}
      <main className="relative z-30 flex-1 flex flex-col justify-end px-gutter-lg md:px-[108px] pb-10 md:pb-[76px] pointer-events-none">
        <div className="max-w-[740px] flex flex-col gap-gutter-sm">
          <div className="hero-shadow hero-enter-up flex flex-col" style={{ animationDelay: '40ms' }}>
            <span className="font-headline text-display-lg-mobile md:text-[99px] leading-none text-meadow-cream">
              Halo!
            </span>
            <div className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-lg -mt-2 md:-mt-4">
              <span className="font-englebert text-display-lg-mobile md:text-display-lg text-meadow-cream">
                This is
              </span>
              <h1 className="font-display text-[64px] md:text-display-hero text-meadow-cream leading-[1.05]">
                Madiha
              </h1>
            </div>
          </div>

          <p
            className="hero-enter-up font-englebert text-[22px] md:text-[29px] leading-[1.35] text-meadow-cream max-w-[720px] nav-shadow mt-gutter-xs"
            style={{ animationDelay: '130ms' }}
          >
            An Individual,
            <br />
            Creative Designer and Data Science Student
            <br />
            Based in Mumbai
          </p>

          <div
            className="hero-enter-up flex flex-wrap items-center gap-gutter-md mt-gutter-lg pointer-events-auto"
            style={{ animationDelay: '220ms' }}
          >
            <button
              type="button"
              onClick={() => {
                playTap();
                setConnectOpen(true);
              }}
              className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-label text-label-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_14px_30px_rgba(10,34,22,0.42)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-meadow-cream cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Let’s Connect</span>
              <span
                className="material-symbols-outlined text-[16px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                arrow_outward
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playTap();
                setCvOpen(true);
              }}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-secondary text-on-secondary font-label text-label-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_14px_30px_rgba(10,34,22,0.28)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-meadow-cream cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Download CV</span>
            </button>
          </div>
        </div>
      </main>

      <ConnectModal isOpen={connectOpen} onClose={() => setConnectOpen(false)} />
      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
};
