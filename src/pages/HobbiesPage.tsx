import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { usePortfolio } from '../context/PortfolioContext';
import { HOBBIES_LIST, IMAGES } from '../data/portfolioData';
import type { PageRoute } from '../types/portfolio';

interface HobbiesPageProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const START_POS = { x: '72%', y: '42%' };

export const HobbiesPage: React.FC<HobbiesPageProps> = ({ currentRoute, onNavigate }) => {
  const { exploredHobbies, markHobbyExplored, playPutt } = usePortfolio();
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [ballScaled, setBallScaled] = useState<boolean>(false);

  const activeHobby = currentIndex >= 0 ? HOBBIES_LIST[currentIndex] : null;
  const ballPos = activeHobby ? { x: activeHobby.x, y: activeHobby.y } : START_POS;
  const allHobbiesExplored = exploredHobbies.length >= HOBBIES_LIST.length;

  useEffect(() => {
    if (activeHobby) {
      markHobbyExplored(activeHobby.name);
    }
  }, [activeHobby, markHobbyExplored]);

  useEffect(() => {
    if (!ballScaled) return;
    const timer = window.setTimeout(() => setBallScaled(false), 260);
    return () => window.clearTimeout(timer);
  }, [ballScaled]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex < 0) return;
      if (e.key === 'Escape') {
        setBallScaled(true);
        setCurrentIndex(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setBallScaled(true);
        setCurrentIndex((prev) => (prev < HOBBIES_LIST.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setBallScaled(true);
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : HOBBIES_LIST.length - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  const handleActionClick = () => {
    playPutt();
    setBallScaled(true);
    if (currentIndex < HOBBIES_LIST.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(-1);
    }
  };

  const handlePrevClick = () => {
    playPutt();
    setBallScaled(true);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : -1));
  };

  const buttonLabel =
    currentIndex < 0 ? 'OPEN' : currentIndex === HOBBIES_LIST.length - 1 ? 'CLOSE' : 'NEXT';

  return (
    <div className="min-h-dvh w-full text-meadow-cream relative overflow-hidden flex flex-col bg-[#0B2312]">
      {/* Synchronized Full-Viewport Golf Course Stage so ball coordinates stay locked to hole & greens */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${IMAGES.hobbiesGolfCourse}')` }}
      />

      {/* Subtle dark vignette */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[#0B2312]/25 z-0" />

      {/* Header */}
      <Navbar theme="hobbies" currentRoute={currentRoute} onNavigate={onNavigate} />

      {/* Centered "Hobbies" Heading + Interactive Golf Course Stage */}
      <main className="relative z-10 flex-1 w-full flex flex-col items-center justify-center gap-3">
        <h1
          className={`font-headline text-[54px] md:text-[72px] leading-none text-meadow-cream tracking-wide select-none transition-all duration-300 ease-out ${
            activeHobby ? 'opacity-25 scale-95' : 'opacity-100 scale-100'
          }`}
          style={{
            textShadow: '0 4px 24px rgba(8, 26, 14, 0.72), 0 1px 4px rgba(0, 0, 0, 0.55)',
          }}
        >
          Hobbies
        </h1>
        <div
          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-label tracking-wide border backdrop-blur-md transition-all duration-300 ${
            activeHobby ? 'opacity-0 pointer-events-none' : 'opacity-100'
          } ${
            allHobbiesExplored
              ? 'bg-meadow-cream/25 border-meadow-cream/60 text-meadow-cream'
              : 'bg-black/25 border-white/25 text-white/85'
          }`}
        >
          <Sparkles className="w-3 h-3" />
          <span>
            {allHobbiesExplored
              ? 'All 5 hobbies uncovered'
              : `${exploredHobbies.length} / ${HOBBIES_LIST.length} greens explored`}
          </span>
        </div>

        {/* Golf Ball */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-20 w-5 h-5 rounded-full"
          style={{
            left: ballPos.x,
            top: ballPos.y,
            transform: `translate(-50%, -50%) scale(${ballScaled ? 1.55 : 1})`,
            background:
              'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #F1F5F0 55%, #C7D1C5 100%)',
            boxShadow: ballScaled
              ? '0 14px 22px rgba(8, 24, 12, 0.42), inset -2px -2px 4px rgba(0, 0, 0, 0.14)'
              : '0 6px 12px rgba(8, 24, 12, 0.55), inset -2px -2px 4px rgba(0, 0, 0, 0.14)',
            transition:
              'left 780ms cubic-bezier(0.25, 0.46, 0.45, 0.94), top 780ms cubic-bezier(0.12, 0.88, 0.32, 1), transform 320ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 320ms ease',
          }}
        />

        {/* Glass-Finish Hobby Card */}
        {activeHobby && (
          <div
            className="fixed inset-0 z-20 flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setBallScaled(true);
                setCurrentIndex(-1);
              }
            }}
          >
            <article
              key={activeHobby.name}
              className="card-pop-enter pointer-events-auto w-[320px] sm:w-[360px] rounded-[28px] p-6 flex flex-col items-center gap-4 text-center transition-transform duration-300 hover:scale-[1.02]"
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                border: '1px solid rgba(255, 255, 255, 0.45)',
                boxShadow:
                  '0 24px 60px rgba(8, 24, 12, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
              }}
            >
              <div
                className={`w-full aspect-[4/3] rounded-[20px] overflow-hidden border border-white/35 flex items-center justify-center ${
                  activeHobby.img === IMAGES.aboutPortrait ? 'bg-white p-2' : 'bg-white/15'
                }`}
              >
                <ResilientImage
                  src={activeHobby.img}
                  alt={activeHobby.name}
                  className={`w-full h-full ${
                    activeHobby.img === IMAGES.aboutPortrait ? 'object-contain' : 'object-cover'
                  }`}
                  fallbackTitle={activeHobby.name}
                  fallbackClassName="bg-[#194E34]/40 text-white"
                />
              </div>
              <h2 className="font-headline text-[32px] md:text-[36px] leading-tight text-white drop-shadow-[0_2px_10px_rgba(8,26,14,0.65)]">
                {activeHobby.name}
              </h2>
              <div className="flex items-center justify-center gap-2 pt-0.5" role="group" aria-label="Select hobby">
                {HOBBIES_LIST.map((hobby, idx) => (
                  <button
                    key={hobby.name}
                    type="button"
                    aria-label={hobby.name}
                    aria-current={idx === currentIndex ? 'step' : undefined}
                    onClick={() => {
                      playPutt();
                      setBallScaled(true);
                      setCurrentIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === currentIndex
                        ? 'w-6 bg-white shadow-sm'
                        : 'w-2 bg-white/45 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </article>
          </div>
        )}
      </main>

      {/* Bottom-Right PREV + OPEN / NEXT / CLOSE Controls */}
      <div className="fixed bottom-8 right-8 z-30 flex items-center gap-3">
        {currentIndex >= 0 && (
          <button
            type="button"
            onClick={handlePrevClick}
            className="font-nav text-[14px] tracking-widest uppercase px-5 py-3 rounded-full text-white/95 cursor-pointer transition-all duration-200 ease-out hover:scale-105 hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-meadow-cream"
            style={{
              background: 'rgba(255, 255, 255, 0.16)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              boxShadow: '0 10px 28px rgba(8, 24, 12, 0.3)',
            }}
          >
            {currentIndex === 0 ? 'HIDE' : 'PREV'}
          </button>
        )}
        <button
          type="button"
          onClick={handleActionClick}
          className="font-nav text-[15px] tracking-widest uppercase px-8 py-3 rounded-full text-white cursor-pointer transition-all duration-200 ease-out hover:scale-105 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(8,24,12,0.45)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-meadow-cream"
          style={{
            background: 'rgba(255, 255, 255, 0.22)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            boxShadow: '0 12px 32px rgba(8, 24, 12, 0.35)',
          }}
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
};
