import React, { useEffect, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { EDUCATION_LIST, EXPERIENCES_LIST, LANGUAGES_LIST } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CV_TEXT_CONTENT = `MADIHA
Creative Designer & Data Science Student | Mumbai, India
Email: madiha.design.ds@gmail.com

PROFILE
Creative designer and B.Sc. Data Science & Applications student based in Mumbai.
Pairs soft, illustrated worlds with clear data storytelling, crafting interfaces
and visual systems that feel both thoughtful and expressive.

EDUCATION
- B.Sc. in Data Science & Applications | Mumbai | 2023 — 2026
- Visual Design & Figma Practice | Independent Study | 2022 — Present
- Higher Secondary — Science & Math | Mumbai | 2021 — 2023

EXPERIENCE
${EXPERIENCES_LIST.map((exp) => `- ${exp.role} — ${exp.org} (${exp.timeline})\n  ${exp.info}`).join('\n')}

SKILLS
- Technical: Python, Pandas & NumPy, SQL, Scikit-learn, HTML / CSS, JavaScript, GitHub, VS Code
- Design: Figma, UI / UX Design, Illustration, Typography, Prototyping, Color Systems, Wireframing, Canva
- Personal: Storytelling, Problem Solving, Collaboration, Visual Thinking, Adaptability, Communication, Time Mastery, Curiosity

LANGUAGES
${LANGUAGES_LIST.join(' | ')}
`;

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const { playTap } = usePortfolio();
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadFile = () => {
    playTap();
    const blob = new Blob([CV_TEXT_CONTENT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Madiha_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  const handlePrint = () => {
    playTap();
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#0A2216]/60 backdrop-blur-sm px-4 py-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card-enter relative w-full max-w-[640px] max-h-[88vh] overflow-y-auto rounded-[24px] bg-meadow-cream text-forest-green border-2 border-forest-green/20 shadow-2xl p-7 flex flex-col gap-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close CV preview"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-forest-green/75 hover:text-forest-green hover:bg-forest-green/10 hover:rotate-90 active:scale-90 transition-all duration-200 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col gap-1 pr-10 border-b border-forest-green/15 pb-4">
          <h2 id="cv-modal-title" className="font-headline text-[34px] leading-tight text-forest-green">
            Madiha — Curriculum Vitae
          </h2>
          <p className="font-body text-sm text-forest-green/80">
            Creative Designer &amp; Data Science Student · Mumbai, India
          </p>
        </div>

        <div className="flex flex-col gap-4 font-body text-sm text-forest-green/90">
          <div>
            <h3 className="font-headline text-xl text-forest-green mb-1.5">Education</h3>
            <ul className="space-y-1.5">
              {EDUCATION_LIST.map((edu) => (
                <li key={edu.title} className="flex flex-wrap justify-between gap-2">
                  <span className="font-semibold">{edu.title}</span>
                  <span className="text-xs italic text-forest-green/75">{edu.meta}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-xl text-forest-green mb-1.5">Recent Experience</h3>
            <ul className="space-y-2.5">
              {EXPERIENCES_LIST.slice(0, 4).map((exp) => (
                <li key={exp.id} className="border-b border-forest-green/10 pb-2 last:border-b-0">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-semibold">
                      {exp.role} · {exp.org}
                    </span>
                    <span className="text-xs text-forest-green/70">{exp.timeline}</span>
                  </div>
                  <p className="text-xs text-forest-green/80 mt-0.5">{exp.info}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-xl text-forest-green mb-1.5">Core Skills &amp; Languages</h3>
            <p className="text-xs text-forest-green/85 leading-relaxed">
              Figma, UI/UX Design, Illustration, Typography, Prototyping, Python, Pandas &amp; NumPy, SQL,
              Scikit-learn, HTML/CSS/JS
            </p>
            <p className="text-xs text-forest-green/75 mt-1">{LANGUAGES_LIST.join(' · ')}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-forest-green/15">
          <button
            type="button"
            onClick={handlePrint}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-forest-green/30 text-forest-green font-label text-label-lg hover:bg-forest-green/10 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 cursor-pointer"
          >
            <Printer className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadFile}
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest-green text-meadow-cream font-label text-label-lg hover:scale-[1.04] hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.97] transition-all duration-200 cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Downloaded</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download CV</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
