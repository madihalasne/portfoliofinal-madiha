import React from 'react';
import { Navbar } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { usePortfolio } from '../context/PortfolioContext';
import { EDUCATION_LIST, IMAGES, LANGUAGES_LIST, ORBIT_SKILLS } from '../data/portfolioData';
import type { PageRoute, SkillsCategory } from '../types/portfolio';

interface AboutPageProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ currentRoute, onNavigate }) => {
  const { playTap } = usePortfolio();

  const handleSkillClick = (target: SkillsCategory) => {
    playTap();
    if (target === 'design') onNavigate('/skills/design');
    else if (target === 'personal') onNavigate('/skills/personal');
    else onNavigate('/skills');
  };

  return (
    <div className="bg-meadow-cream text-forest-green min-h-dvh flex flex-col overflow-x-hidden">
      <Navbar theme="about" currentRoute={currentRoute} onNavigate={onNavigate} />

      <main className="w-full flex-1 max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin pt-gutter-md pb-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Expanded Portrait + Tight Circular Skill Pills (No ellipse) */}
        <section
          aria-label="Madiha portrait and skills"
          className="lg:col-span-6 flex items-start justify-center lg:justify-start lg:mt-16"
        >
          {/* Desktop Tight Circular Orbit */}
          <div className="relative w-full max-w-[470px] min-h-[540px] hidden md:flex items-center justify-center">
            <div
              className="w-48 h-72 aspect-[2/3] flex items-center justify-center transition-transform duration-300 ease-out hover:scale-[1.04]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black 76%, rgba(0,0,0,0.55) 89%, transparent 100%)',
                maskImage:
                  'linear-gradient(to bottom, black 0%, black 76%, rgba(0,0,0,0.55) 89%, transparent 100%)',
              }}
            >
              <ResilientImage
                src={IMAGES.aboutPortrait}
                alt="Pixel-art illustration of Madiha"
                className="w-full h-full object-contain"
                fallbackTitle="Madiha"
              />
            </div>

            {ORBIT_SKILLS.map((skill) => (
              <button
                key={skill.label}
                type="button"
                title={`View ${skill.targetSkillsTab} skills`}
                onClick={() => handleSkillClick(skill.targetSkillsTab)}
                className={`absolute ${skill.desktopPosClass} z-20 px-4 py-1.5 rounded-full font-body text-label-lg transition-all duration-200 ease-out hover:scale-105 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(25,78,52,0.22)] active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                  skill.variant === 'green'
                    ? 'bg-forest-green text-meadow-cream'
                    : 'bg-[#F4E67C] text-forest-green border border-forest-green/20'
                }`}
              >
                {skill.label}
              </button>
            ))}
          </div>

          {/* Mobile Layout: Center Visual + Wrapped Skill Buttons */}
          <div className="w-full flex flex-col items-center gap-gutter-lg md:hidden">
            <div
              className="w-40 h-60 aspect-[2/3] flex items-center justify-center transition-transform duration-300 ease-out hover:scale-[1.04]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black 76%, rgba(0,0,0,0.55) 89%, transparent 100%)',
                maskImage:
                  'linear-gradient(to bottom, black 0%, black 76%, rgba(0,0,0,0.55) 89%, transparent 100%)',
              }}
            >
              <ResilientImage
                src={IMAGES.aboutPortrait}
                alt="Pixel-art illustration of Madiha"
                className="w-full h-full object-contain"
                fallbackTitle="Madiha"
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
              {ORBIT_SKILLS.map((skill) => (
                <button
                  key={skill.label}
                  type="button"
                  onClick={() => handleSkillClick(skill.targetSkillsTab)}
                  className={`px-gutter-md py-gutter-sm rounded-full font-body text-label-lg transition-all duration-200 ease-out hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                    skill.variant === 'green'
                      ? 'bg-forest-green text-meadow-cream'
                      : 'bg-[#F4E67C] text-forest-green border border-forest-green/20'
                  }`}
                >
                  {skill.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Right Column: About Me Bio, Education (3 Files), and Languages (3 Buttons) */}
        <section
          aria-label="About Me, Education, and Languages"
          className="relative z-10 lg:col-span-6 flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-forest-green leading-tight">
              About Me
            </h1>
            <p className="font-englebert text-[19px] md:text-[21px] leading-relaxed text-forest-green max-w-prose">
              Hi, I’m Madiha — a creative designer and data science student based in Mumbai. I love
              pairing soft, illustrated worlds with clear data storytelling, crafting interfaces and
              visual systems that feel both thoughtful and expressive.
            </p>
          </div>

          {/* Education: 3 Folder Files */}
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-forest-green">Education</h2>
            <div className="flex flex-col gap-gutter-md">
              {EDUCATION_LIST.map((edu) => (
                <article
                  key={edu.title}
                  className="group flex items-center gap-gutter-md rounded-2xl px-2 py-1 -mx-2 transition-all duration-200 ease-out hover:translate-x-1.5 hover:bg-forest-green/[0.04]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 40"
                    className="w-12 h-10 shrink-0 transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3"
                  >
                    <path
                      d="M4 6C4 3.79 5.79 2 8 2H18.5L22.5 7H40C42.21 7 44 8.79 44 11V34C44 36.21 42.21 38 40 38H8C5.79 38 4 36.21 4 34V6Z"
                      fill="#E5D55B"
                    />
                    <path
                      d="M4 13H44V34C44 36.21 42.21 38 40 38H8C5.79 38 4 36.21 4 34V13Z"
                      fill="#194E34"
                    />
                  </svg>
                  <div className="flex flex-col">
                    <h3 className="font-body text-[15px] font-semibold text-forest-green transition-colors duration-200 group-hover:text-[#0F3824]">
                      {edu.title}
                    </h3>
                    <p className="font-body text-label-sm italic text-forest-green/80">
                      {edu.meta}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Languages: 3 Pill Buttons/Boxes */}
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-forest-green">Languages</h2>
            <div className="flex flex-wrap items-center gap-gutter-md">
              {LANGUAGES_LIST.map((lang) => (
                <span
                  key={lang}
                  className="px-gutter-lg py-gutter-sm rounded-full bg-forest-green text-meadow-cream font-body text-label-lg whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 hover:-translate-y-0.5 hover:shadow-md cursor-default"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Animated Clouds + Meadow Footer */}
      <footer className="relative z-0 w-full mt-gutter-lg lg:-mt-56 pt-36 sm:pt-44 lg:pt-[370px] overflow-hidden select-none">
        {/* Back Layer: Seamless Slow-Flowing Pink Clouds Across Entire Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-12 sm:bottom-16 lg:bottom-20 w-full overflow-hidden"
        >
          <div className="cloud-track-slow flex w-[200%] items-end opacity-75">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex w-1/2 items-end justify-around gap-0">
                <img
                  src={IMAGES.aboutFooterClouds}
                  alt=""
                  className="h-[190px] sm:h-[250px] lg:h-[340px] w-1/2 object-contain shrink-0 -mr-12"
                  style={{ filter: 'hue-rotate(-14deg) saturate(1.25)' }}
                />
                <img
                  src={IMAGES.aboutFooterClouds}
                  alt=""
                  className="h-[210px] sm:h-[270px] lg:h-[370px] w-1/2 object-contain shrink-0 scale-x-[-1] -ml-12"
                  style={{ filter: 'hue-rotate(-10deg) saturate(1.2)' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Front Layer: Seamless Flowing Pastel Pink Clouds Across Entire Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-8 sm:bottom-12 lg:bottom-14 w-full overflow-hidden"
        >
          <div className="cloud-track flex w-[200%] items-end opacity-90">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex w-1/2 items-end justify-between">
                <img
                  src={IMAGES.aboutFooterClouds}
                  alt=""
                  className="h-[160px] sm:h-[210px] lg:h-[290px] w-[42%] object-contain shrink-0"
                  style={{ filter: 'hue-rotate(-18deg) saturate(1.3)' }}
                />
                <img
                  src={IMAGES.aboutFooterClouds}
                  alt=""
                  className="h-[185px] sm:h-[240px] lg:h-[330px] w-[44%] object-contain shrink-0 scale-x-[-1]"
                  style={{ filter: 'hue-rotate(-12deg) saturate(1.25)' }}
                />
                <img
                  src={IMAGES.aboutFooterClouds}
                  alt=""
                  className="h-[150px] sm:h-[195px] lg:h-[260px] w-[36%] object-contain shrink-0 -ml-16"
                  style={{ filter: 'hue-rotate(-16deg) saturate(1.28)' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Full-width Painterly Meadow Horizon extending the illustration's grass edge-to-edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="relative z-10 w-full h-24 sm:h-28 md:h-36 block"
        >
          <path
            d="M0,96 C240,68 480,104 760,72 C1040,40 1240,24 1440,36 L1440,160 L0,160 Z"
            fill="#E8DF56"
          />
          <path
            d="M0,118 C280,92 540,122 860,94 C1120,72 1300,64 1440,72 L1440,160 L0,160 Z"
            fill="#9FD148"
          />
        </svg>

        {/* Sky-removed clouds, cat, and meadow cutout anchored on the right */}
        <img
          src={IMAGES.aboutFooterMeadow}
          alt="Pastel clouds and green meadow illustration"
          className="pointer-events-none relative z-20 -mt-[230px] sm:-mt-[290px] lg:-mt-[510px] ml-auto mr-0 md:mr-[2%] h-[230px] sm:h-[290px] lg:h-[510px] w-auto max-w-none object-contain block"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 14%, black 94%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 14%, black 94%, transparent 100%)',
          }}
        />
      </footer>
    </div>
  );
};
