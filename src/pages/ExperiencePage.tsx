import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { EXPERIENCES_LIST, IMAGES } from '../data/portfolioData';
import type { ExperienceItem, PageRoute } from '../types/portfolio';

interface ExperiencePageProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const PINPOINT_STARS = [
  { cx: 38, cy: 27, r: 0.8, opacity: 0.7 },
  { cx: 64, cy: 93, r: 0.6, opacity: 0.55 },
  { cx: 91, cy: 49, r: 1.0, opacity: 0.85 },
  { cx: 117, cy: 142, r: 0.7, opacity: 0.6 },
  { cx: 144, cy: 21, r: 0.9, opacity: 0.75 },
  { cx: 159, cy: 187, r: 0.6, opacity: 0.5 },
  { cx: 212, cy: 118, r: 1.0, opacity: 0.8 },
  { cx: 247, cy: 39, r: 0.7, opacity: 0.65 },
  { cx: 276, cy: 163, r: 0.8, opacity: 0.7 },
  { cx: 308, cy: 84, r: 0.6, opacity: 0.55 },
  { cx: 334, cy: 219, r: 0.9, opacity: 0.75 },
  { cx: 359, cy: 31, r: 0.7, opacity: 0.65 },
  { cx: 392, cy: 147, r: 1.1, opacity: 0.9 },
  { cx: 418, cy: 96, r: 0.6, opacity: 0.55 },
  { cx: 443, cy: 54, r: 0.8, opacity: 0.7 },
  { cx: 469, cy: 198, r: 0.7, opacity: 0.6 },
  { cx: 517, cy: 41, r: 0.9, opacity: 0.8 },
  { cx: 539, cy: 166, r: 0.6, opacity: 0.5 },
  { cx: 574, cy: 89, r: 1.0, opacity: 0.85 },
  { cx: 598, cy: 214, r: 0.7, opacity: 0.6 },
  { cx: 629, cy: 133, r: 0.8, opacity: 0.75 },
  { cx: 653, cy: 24, r: 0.6, opacity: 0.55 },
  { cx: 711, cy: 107, r: 0.9, opacity: 0.8 },
  { cx: 738, cy: 184, r: 0.7, opacity: 0.65 },
  { cx: 769, cy: 76, r: 0.6, opacity: 0.55 },
  { cx: 803, cy: 151, r: 1.0, opacity: 0.85 },
  { cx: 841, cy: 94, r: 0.7, opacity: 0.6 },
  { cx: 868, cy: 206, r: 0.8, opacity: 0.7 },
  { cx: 904, cy: 122, r: 0.6, opacity: 0.55 },
  { cx: 932, cy: 189, r: 0.9, opacity: 0.75 },
  { cx: 989, cy: 109, r: 0.7, opacity: 0.6 },
  { cx: 1024, cy: 148, r: 1.0, opacity: 0.85 },
  { cx: 1057, cy: 216, r: 0.6, opacity: 0.5 },
  { cx: 1088, cy: 134, r: 0.8, opacity: 0.7 },
  { cx: 1126, cy: 193, r: 0.7, opacity: 0.65 },
  { cx: 1159, cy: 117, r: 0.9, opacity: 0.8 },
  { cx: 1194, cy: 168, r: 0.6, opacity: 0.55 },
  { cx: 1227, cy: 141, r: 1.0, opacity: 0.85 },
  { cx: 1251, cy: 209, r: 0.7, opacity: 0.6 },
];

export const ExperiencePage: React.FC<ExperiencePageProps> = ({ currentRoute, onNavigate }) => {
  const [hoveredExp, setHoveredExp] = useState<ExperienceItem | null>(null);
  const [pinnedExp, setPinnedExp] = useState<ExperienceItem | null>(null);

  const activeExp = pinnedExp ?? hoveredExp;

  const stepPinnedExp = (delta: number) => {
    if (!pinnedExp) return;
    const idx = EXPERIENCES_LIST.findIndex((item) => item.id === pinnedExp.id);
    const nextIdx = (idx + delta + EXPERIENCES_LIST.length) % EXPERIENCES_LIST.length;
    setPinnedExp(EXPERIENCES_LIST[nextIdx]);
  };

  useEffect(() => {
    const prevOverflow = pinnedExp ? document.body.style.overflow : null;
    if (pinnedExp) {
      document.body.style.overflow = 'hidden';
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinnedExp(null);
        setHoveredExp(null);
      } else if (pinnedExp && e.key === 'ArrowRight') {
        e.preventDefault();
        stepPinnedExp(1);
      } else if (pinnedExp && e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPinnedExp(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      if (prevOverflow !== null) {
        document.body.style.overflow = prevOverflow;
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [pinnedExp]);

  return (
    <div className="min-h-dvh w-full bg-[#0B1F3A] text-[#FAFDF4] relative overflow-x-hidden flex flex-col">
      {/* Static Shiny Stars in the Night Sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[44%] z-0 overflow-hidden"
      >
        <svg viewBox="0 0 1280 420" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <filter id="star-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="1.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g fill="#FFFDF4" filter="url(#star-glow)">
            <path
              d="M183 71 L184 74.5 L187.5 75.5 L184 76.5 L183 80 L182 76.5 L178.5 75.5 L182 74.5 Z"
              opacity="0.88"
            />
            <path
              d="M491 128 L491.8 130.7 L494.5 131.5 L491.8 132.3 L491 135 L490.2 132.3 L487.5 131.5 L490.2 130.7 Z"
              opacity="0.82"
            />
            <path
              d="M967 169 L967.9 172 L971 172.9 L967.9 173.8 L967 177 L966.1 173.8 L963 172.9 L966.1 172 Z"
              opacity="0.85"
            />
            <path
              d="M684 53 L684.8 55.5 L687.5 56.3 L684.8 57.1 L684 59.8 L683.2 57.1 L680.5 56.3 L683.2 55.5 Z"
              opacity="0.8"
            />
          </g>
          <g fill="#FAFDF4" filter="url(#star-glow)">
            {PINPOINT_STARS.map((s, idx) => (
              <circle key={idx} cx={s.cx} cy={s.cy} r={s.r} opacity={s.opacity} />
            ))}
          </g>
        </svg>
      </div>

      {/* Header */}
      <Navbar theme="experience" currentRoute={currentRoute} onNavigate={onNavigate} />

      {/* Uncropped Horizontal Village Stage aligned to the bottom edge */}
      <main className="relative z-10 mt-auto w-full flex flex-col items-center">
        <div
          className="relative w-full aspect-[1308/736] select-none"
          onClick={(e) => {
            if (e.target === e.currentTarget && pinnedExp) {
              setPinnedExp(null);
            }
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 10%, black 24%, black 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 10%, black 24%, black 100%)',
            }}
          >
            <img
              src={IMAGES.experienceVillage}
              alt="Night village of glowing houses nestled among green hills under a crescent moon"
              className="w-full h-full object-cover block"
            />
          </div>

          {/* Centered Page Heading */}
          <div className="absolute inset-x-0 top-[29%] flex flex-col items-center justify-center text-center pointer-events-none z-20 px-4">
            <h1
              className="font-headline text-[44px] md:text-[62px] leading-none text-[#E4F6C5] tracking-wide"
              style={{
                textShadow: '0 4px 24px rgba(8, 22, 34, 0.85), 0 1px 4px rgba(0, 0, 0, 0.7)',
              }}
            >
              Experiences
            </h1>
            <p
              className="mt-2 font-body text-[13px] md:text-[15px] text-[#FAFDF4]/85 tracking-wide"
              style={{ textShadow: '0 2px 12px rgba(8, 22, 34, 0.9)' }}
            >
              Hover or tap a glowing house to explore each role
            </p>
          </div>

          {/* 7 Glowing House Hotspots */}
          <div className="absolute inset-0 z-20">
            {EXPERIENCES_LIST.map((exp, idx) => {
              const isActive = activeExp?.id === exp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  data-active={isActive ? 'true' : undefined}
                  aria-label={exp.ariaLabel}
                  onMouseEnter={() => setHoveredExp(exp)}
                  onMouseLeave={() => setHoveredExp((prev) => (prev?.id === exp.id ? null : prev))}
                  onFocus={() => setHoveredExp(exp)}
                  onBlur={() => setHoveredExp((prev) => (prev?.id === exp.id ? null : prev))}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPinnedExp((prev) => (prev?.id === exp.id ? null : exp));
                  }}
                  className="house-hotspot group absolute -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 focus:outline-none"
                  style={{
                    left: exp.left,
                    top: exp.top,
                    width: exp.width,
                    height: exp.height,
                  }}
                >
                  <span
                    className="house-glow block w-full h-full rounded-full"
                    style={{ animationDelay: `${idx * 380}ms` }}
                  />
                </button>
              );
            })}
          </div>

          {/* Hover / Pinned Experience Card Overlay */}
          {activeExp && (
            <div
              aria-live="polite"
              onClick={() => {
                if (pinnedExp) setPinnedExp(null);
              }}
              className={`fixed inset-0 z-40 flex items-center justify-center p-4 transition-colors duration-200 ${
                pinnedExp ? 'pointer-events-auto bg-black/25 backdrop-blur-[2px]' : 'pointer-events-none'
              }`}
            >
              <article
                key={activeExp.id}
                onClick={(e) => e.stopPropagation()}
                className="card-pop-enter w-[330px] sm:w-[350px] h-[460px] bg-[#E4F6C5] text-[#11421F] rounded-[26px] shadow-[0_24px_60px_rgba(0,0,0,0.55)] overflow-hidden flex flex-col justify-between border border-[#11421F]/15 relative"
              >
                {pinnedExp && (
                  <div className="absolute top-3.5 inset-x-4 z-20 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => stepPinnedExp(-1)}
                        aria-label="Previous experience"
                        className="w-7 h-7 rounded-full bg-[#11421F]/10 hover:bg-[#11421F]/20 active:scale-90 text-[#11421F] flex items-center justify-center text-sm font-bold transition-all duration-200 cursor-pointer"
                      >
                        ‹
                      </button>
                      <span className="font-label text-[11px] text-[#11421F]/70 px-1">
                        {EXPERIENCES_LIST.findIndex((item) => item.id === pinnedExp.id) + 1} /{' '}
                        {EXPERIENCES_LIST.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepPinnedExp(1)}
                        aria-label="Next experience"
                        className="w-7 h-7 rounded-full bg-[#11421F]/10 hover:bg-[#11421F]/20 active:scale-90 text-[#11421F] flex items-center justify-center text-sm font-bold transition-all duration-200 cursor-pointer"
                      >
                        ›
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPinnedExp(null)}
                      aria-label="Close experience card"
                      className="w-7 h-7 rounded-full bg-[#11421F]/10 hover:bg-[#11421F]/20 hover:rotate-90 active:scale-90 text-[#11421F] flex items-center justify-center text-base font-bold transition-all duration-200 cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                )}

                {/* Top Lime Editorial Content Area */}
                <div className="px-6 pt-10 pb-3 flex-1 flex flex-col justify-end">
                  <div className="flex items-start justify-between gap-4">
                    {/* Left Column: Post FIRST, then info */}
                    <div className="w-[60%] flex flex-col">
                      <h2 className="font-headline text-[22px] leading-[1.15] text-[#11421F] font-semibold">
                        {activeExp.role}
                      </h2>
                      <p className="mt-2.5 font-body text-[11px] leading-[1.48] text-[#11421F]/85">
                        {activeExp.info}
                      </p>
                      <span className="mt-2.5 inline-block w-3 h-[1.5px] bg-[#11421F]/60" />
                    </div>

                    {/* Right Column: Two subtle dashes + Organization & Timeline */}
                    <div className="w-[38%] flex flex-col items-end text-right pt-0.5">
                      <div className="flex items-center gap-1 mb-3">
                        <span className="w-2.5 h-[2px] bg-[#11421F]/70 inline-block" />
                        <span className="w-2.5 h-[2px] bg-[#11421F]/70 inline-block" />
                      </div>
                      <p className="font-body text-[10px] font-semibold leading-[1.35] text-[#11421F]/85">
                        {activeExp.org}
                      </p>
                      <p className="mt-1 font-label text-[10px] leading-[1.3] text-[#11421F]/65">
                        {activeExp.timeline}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Photo with Organic Torn-Paper Edge in #E4F6C5 */}
                <div className="relative w-full h-[195px] shrink-0 overflow-hidden bg-[#11421F]/10">
                  <svg
                    viewBox="0 0 360 28"
                    preserveAspectRatio="none"
                    className="absolute top-0 left-0 w-full h-7 z-10 pointer-events-none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0,0 L360,0 L360,12 Q335,22 308,14 Q282,6 254,17 Q226,26 196,13 Q166,2 136,15 Q106,25 76,12 Q46,3 18,16 L0,11 Z"
                      fill="#E4F6C5"
                    />
                  </svg>
                  <ResilientImage
                    src={activeExp.photo}
                    alt={`${activeExp.role} at ${activeExp.org}`}
                    className={`w-full h-full ${
                      activeExp.photo === IMAGES.projectsBoatman
                        ? 'object-cover object-[65%_42%] bg-white'
                        : 'object-cover'
                    }`}
                    fallbackTitle={activeExp.org}
                    fallbackClassName="bg-gradient-to-br from-[#194E34]/30 to-[#0B1F3A]/40 text-[#11421F]"
                  />
                </div>
              </article>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
