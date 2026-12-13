import React, { useEffect, useMemo, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES, PROJECTS_LIST } from '../data/portfolioData';
import type { PageRoute, ProjectItem } from '../types/portfolio';

interface ProjectsPageProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

type ProjectFilter = 'all' | 'web' | 'design';

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ currentRoute, onNavigate }) => {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(
    () => (filter === 'all' ? PROJECTS_LIST : PROJECTS_LIST.filter((p) => p.category === filter)),
    [filter],
  );

  const marqueeItems = useMemo(() => {
    const baseSet =
      filteredProjects.length >= 3
        ? filteredProjects
        : [...filteredProjects, ...filteredProjects];
    return [...baseSet, ...baseSet];
  }, [filteredProjects]);

  const stepSelectedProject = (delta: number) => {
    if (!selectedProject || filteredProjects.length === 0) return;
    const currentIdx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    const baseIdx = currentIdx >= 0 ? currentIdx : 0;
    const nextIdx = (baseIdx + delta + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIdx]);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepSelectedProject(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSelectedProject(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, filteredProjects]);

  return (
    <div className="bg-white text-[#0F3566] min-h-dvh flex flex-col relative overflow-x-hidden">
      {/* Boatman Illustration Spanning Bottom-Leftmost to Top-Rightmost + Swinging Oars + Water Ripples */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden">
        <div className="absolute -bottom-[150px] -left-[40px] w-[1380px] h-[1380px] -rotate-[4deg] origin-bottom-left">
          <img
            src={IMAGES.projectsBoatman}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain mix-blend-multiply"
          />
          <svg viewBox="0 0 360 360" className="absolute inset-0 w-full h-full">
            <g className="water-mix-spot">
              <ellipse
                cx="202"
                cy="126"
                rx="18"
                ry="10"
                fill="none"
                stroke="#E0F4FF"
                strokeWidth="2.4"
                strokeDasharray="10 6"
              />
              <circle cx="202" cy="126" r="7" fill="#7DD3FC" fillOpacity="0.48" />
            </g>
            <g className="water-mix-spot-delayed">
              <ellipse
                cx="288"
                cy="227"
                rx="18"
                ry="10"
                fill="none"
                stroke="#E0F4FF"
                strokeWidth="2.4"
                strokeDasharray="10 6"
              />
              <circle cx="288" cy="227" r="7" fill="#7DD3FC" fillOpacity="0.48" />
            </g>

            {/* Swinging Left Oar Handle & Blade */}
            <g className="oar-left-anim">
              <line
                x1="255"
                y1="144"
                x2="205"
                y2="127"
                stroke="#F6C945"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <ellipse
                cx="200"
                cy="125"
                rx="12"
                ry="6.5"
                transform="rotate(18 200 125)"
                fill="#F9D65C"
              />
            </g>

            {/* Swinging Right Oar Handle & Blade */}
            <g className="oar-right-anim">
              <line
                x1="277"
                y1="162"
                x2="287"
                y2="220"
                stroke="#F6C945"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <ellipse
                cx="288"
                cy="226"
                rx="6.5"
                ry="12"
                transform="rotate(-10 288 226)"
                fill="#F9D65C"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Top-Left Header Navigation */}
      <Navbar theme="projects" currentRoute={currentRoute} onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="relative z-10 w-full flex-1 flex flex-col items-center justify-center pt-6 pb-6 gap-7">
        {/* Centered Heading & Light Description */}
        <section className="max-w-[680px] mx-4 sm:mx-auto px-8 py-4 rounded-3xl bg-white/80 backdrop-blur-sm text-center flex flex-col items-center gap-3 shadow-sm">
          <h1 className="font-headline text-[42px] md:text-[52px] leading-tight text-[#0F3566]">
            What I Do &amp; What I Make
          </h1>
          <p className="font-body text-[16px] text-[#355A8A] max-w-[540px] leading-relaxed">
            Interactive web experiences, data-driven stories, and playful visual designs crafted
            with code and illustration.
          </p>
        </section>

        {/* Moving Project Cards Conveyor */}
        <section aria-label="Projects showcase" className="w-full max-w-[1076px] mx-auto px-2 sm:px-0">
          <div className="marquee-viewport w-full overflow-hidden py-4">
            <div key={filter} className="marquee-track gap-7">
              {marqueeItems.map((project, idx) => {
                const isMiddleFeatured = idx % 3 === 1;
                return (
                  <article
                    key={`${project.id}-${idx}`}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open details for ${project.title}`}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className="group project-card relative rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(15,53,102,0.16)] border border-[#133C73]/15 hover:border-[#133C73]/35 cursor-pointer bg-[#0C264A] text-white h-[270px] flex flex-col justify-between focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#133C73]"
                  >
                    <ResilientImage
                      src={project.image}
                      alt={project.title}
                      className={`absolute inset-0 w-full h-full transition-transform duration-500 ease-out group-hover:scale-105 ${
                        project.image === IMAGES.projectsBoatman
                          ? 'object-cover bg-white'
                          : 'object-cover'
                      }`}
                      fallbackTitle={project.title}
                      fallbackClassName="bg-gradient-to-br from-[#133C73] to-[#081C3A] text-white"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081C3A]/90 via-[#0C264A]/45 to-[#081C3A]/30 transition-opacity duration-300 group-hover:opacity-90" />

                    {/* Top Category Metadata + Plus Icon */}
                    <div className="relative z-10 flex items-center justify-between px-4 pt-4">
                      <span className="px-3 py-1 rounded-full bg-white/95 text-[#0F3566] font-cal-sans text-[12px] shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
                        {project.categoryLabel} • {project.year}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-full bg-white/95 text-[#0F3566] flex items-center justify-center text-lg font-bold shadow-sm transition-all duration-300 group-hover:rotate-90 group-hover:bg-[#133C73] group-hover:text-white group-hover:scale-110"
                      >
                        +
                      </span>
                    </div>

                    {/* Center/Bottom Title + Accent Caption Band */}
                    <div className="relative z-10 px-4 pb-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                      <div
                        className="rounded-xl px-4 py-3 text-center shadow-md transition-shadow duration-300 group-hover:shadow-lg"
                        style={{
                          backgroundColor: isMiddleFeatured
                            ? project.accent
                            : 'rgba(12, 38, 74, 0.82)',
                        }}
                      >
                        <h2 className="font-headline text-[22px] leading-tight text-white">
                          {project.title}
                        </h2>
                        <p className="font-body text-[12.5px] text-white/90 mt-1 line-clamp-2">
                          {project.shortDesc}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3 Filter Buttons WITHOUT Background */}
        <nav
          aria-label="Filter projects"
          className="flex items-center justify-center gap-8 md:gap-12 pt-1 pb-4"
        >
          {(
            [
              { id: 'all', label: 'All Projects' },
              { id: 'web', label: 'Web' },
              { id: 'design', label: 'Design' },
            ] as { id: ProjectFilter; label: string }[]
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className={`filter-tab font-cal-sans text-[20px] [text-shadow:0_1px_6px_rgba(255,255,255,0.95)] cursor-pointer px-1 py-1 whitespace-nowrap shrink-0 ${
                  active ? 'text-[#092142]' : 'text-[#092142]/85 hover:text-[#092142]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </main>

      {/* Project Details Popup Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#091E3A]/45 backdrop-blur-sm px-4 py-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-card-enter relative w-full max-w-[500px] rounded-2xl bg-white border-2 border-[#133C73]/20 shadow-2xl p-6 sm:p-7 text-[#0F3566] flex flex-col gap-4">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 text-[#133C73]/75 hover:text-[#133C73] hover:bg-[#EBF4FF] hover:rotate-90 active:scale-90 transition-all duration-200 flex items-center justify-center text-xl font-bold leading-none cursor-pointer"
            >
              ×
            </button>
            <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#133C73]/15 bg-[#F3F8FF]">
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.title}
                className={`w-full h-full ${
                  selectedProject.image === IMAGES.projectsBoatman
                    ? 'object-contain bg-white'
                    : 'object-cover'
                }`}
                fallbackTitle={selectedProject.title}
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#E6F2FF] text-[#133C73] font-cal-sans text-[13px]">
                {selectedProject.categoryLabel}
              </span>
              <span className="font-body text-[13px] text-[#4A6B96]">{selectedProject.year}</span>
            </div>
            <h2 id="modal-title" className="font-headline text-[30px] leading-snug text-[#0F3566]">
              {selectedProject.title}
            </h2>
            <p className="font-body text-[15px] leading-relaxed text-[#2C4E7A]">
              {selectedProject.fullDesc}
            </p>
            <p className="font-body text-[13px] font-medium text-[#1D5CA8]">
              Built with: {selectedProject.tools}
            </p>
            <div className="pt-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepSelectedProject(-1)}
                  aria-label="Previous project"
                  className="w-9 h-9 rounded-full border border-[#133C73]/25 text-[#133C73] hover:bg-[#EBF4FF] active:scale-95 transition-all duration-200 flex items-center justify-center font-bold cursor-pointer"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => stepSelectedProject(1)}
                  aria-label="Next project"
                  className="w-9 h-9 rounded-full border border-[#133C73]/25 text-[#133C73] hover:bg-[#EBF4FF] active:scale-95 transition-all duration-200 flex items-center justify-center font-bold cursor-pointer"
                >
                  ›
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = selectedProject.route;
                  setSelectedProject(null);
                  onNavigate(target);
                }}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#133C73] text-white font-cal-sans text-[15px] hover:bg-[#0D2B54] hover:scale-[1.03] hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.97] transition-all duration-200 cursor-pointer"
              >
                <span>Open Project</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
