import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { usePortfolio } from '../context/PortfolioContext';
import { IMAGES } from '../data/portfolioData';
import type { PageRoute, SkillsCategory } from '../types/portfolio';

interface SkillsPageProps {
  category: SkillsCategory;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

interface FlowerConfig {
  x: number;
  y: number;
  s: number;
  dur: number;
  delay: number;
  type: 'blossom' | 'petal';
}

const FLOWERS: FlowerConfig[] = [
  { x: 5, y: 72, s: 26, dur: 13000, delay: -2000, type: 'blossom' },
  { x: 10, y: 78, s: 22, dur: 15000, delay: -5000, type: 'petal' },
  { x: 16, y: 70, s: 28, dur: 14000, delay: -7000, type: 'blossom' },
  { x: 22, y: 82, s: 20, dur: 12500, delay: -1000, type: 'petal' },
  { x: 29, y: 75, s: 24, dur: 16000, delay: -9000, type: 'blossom' },
  { x: 37, y: 80, s: 18, dur: 13500, delay: -4000, type: 'petal' },
  { x: 46, y: 84, s: 22, dur: 14500, delay: -6000, type: 'blossom' },
  { x: 56, y: 82, s: 20, dur: 15500, delay: -3000, type: 'petal' },
  { x: 65, y: 85, s: 24, dur: 13000, delay: -8000, type: 'blossom' },
  { x: 74, y: 83, s: 19, dur: 16500, delay: -2500, type: 'petal' },
  { x: 83, y: 87, s: 24, dur: 14000, delay: -5500, type: 'blossom' },
  { x: 92, y: 85, s: 22, dur: 15000, delay: -1500, type: 'petal' },
  { x: 13, y: 58, s: 16, dur: 17000, delay: -4500, type: 'petal' },
  { x: 88, y: 64, s: 18, dur: 16000, delay: -7500, type: 'petal' },
];

const SKILL_TILE_CLASS =
  'skill-tile-enter group flex flex-col items-center gap-3 text-center cursor-default rounded-2xl p-2 transition-colors duration-200 hover:bg-white/[0.04]';
const SKILL_SVG_CLASS =
  'w-20 h-20 drop-shadow-md transition-all duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:drop-shadow-[0_10px_18px_rgba(228,246,197,0.28)]';
const SKILL_LABEL_CLASS =
  'font-cal-sans text-[21px] tracking-wide text-meadow-cream transition-colors duration-200 group-hover:text-white';

const TechnicalSkillsGrid: React.FC = () => (
  <div className="px-6 sm:px-8 pt-5 pb-11 grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-7">
    {/* Python */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '20ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <path
          d="M23.8 6C16.2 6 17 9.2 17 9.2V13h7v1.5H13.2C8.8 14.5 6 17.4 6 22.8s2.6 8.2 7.2 8.2H16v-3.8c0-3.1 2.5-5.7 5.7-5.7h8.6c2.5 0 4.2-1.9 4.2-4.3v-6.4C34.5 8 32 6 23.8 6zm-3.5 2.8a1.5 1.5 0 110 3 1.5 1.5 0 010-3z"
          fill="#4B8BBE"
        />
        <path
          d="M24.2 42c7.6 0 6.8-3.2 6.8-3.2V35h-7v-1.5h10.8c4.4 0 7.2-2.9 7.2-8.3s-2.6-8.2-7.2-8.2H32v3.8c0 3.1-2.5 5.7-5.7 5.7h-8.6c-2.5 0-4.2 1.9-4.2 4.3v6.4C13.5 40 16 42 24.2 42zm3.5-2.8a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"
          fill="#FFD43B"
        />
      </svg>
      <span className={SKILL_LABEL_CLASS}>Python</span>
    </div>

    {/* Pandas & NumPy */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '50ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <rect x="10" y="10" width="6" height="28" rx="3" fill="#63B3ED" />
        <rect x="21" y="16" width="6" height="22" rx="3" fill="#FFCA00" />
        <rect x="32" y="8" width="6" height="30" rx="3" fill="#F687B3" />
        <circle cx="13" cy="20" r="2.2" fill="#FFF" />
        <circle cx="35" cy="18" r="2.2" fill="#FFF" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>
        Pandas &amp; NumPy
      </span>
    </div>

    {/* SQL */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '80ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <ellipse cx="24" cy="12" rx="14" ry="5.5" fill="#48BB78" />
        <path d="M10 12v10c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5V12" fill="#38A169" />
        <path d="M10 22v10c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5V22" fill="#2F855A" />
        <ellipse cx="24" cy="12" rx="14" ry="5.5" fill="#9AE6B4" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>SQL</span>
    </div>

    {/* Scikit-learn */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '110ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <ellipse cx="28" cy="24" rx="14" ry="11" fill="#F89939" />
        <circle cx="17" cy="29" r="9" fill="#3499CD" />
        <path d="M11 33l23-18" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="22" r="2.2" fill="#FFF" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>
        Scikit-learn
      </span>
    </div>

    {/* HTML / CSS */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '140ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <path d="M9 8h30l-2.8 27L24 40l-12.2-5L9 8z" fill="#E34F26" />
        <path d="M24 10v27.5l9.8-3.8L36 10H24z" fill="#EF652A" />
        <path
          d="M16 17h16l-.5 4H20l.4 4h10.7l-.9 9-6.2 2-6.2-2-.4-4h4l.2 2 2.4.7 2.4-.7.3-3H16.6L16 17z"
          fill="#FFF"
        />
      </svg>
      <span className={SKILL_LABEL_CLASS}>HTML / CSS</span>
    </div>

    {/* JavaScript */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '170ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <path d="M10 9h28l-2.5 26L24 39l-11.5-4L10 9z" fill="#F7DF1E" />
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#1A202C"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
      <span className={SKILL_LABEL_CLASS}>JavaScript</span>
    </div>

    {/* GitHub */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '200ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <circle cx="24" cy="24" r="18" fill="#E4F6C5" />
        <path
          d="M24 12c-6.6 0-12 5.4-12 12 0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.6 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.8-1.6 8.2-6.1 8.2-11.4 0-6.6-5.4-12-12-12z"
          fill="#0B1728"
        />
      </svg>
      <span className={SKILL_LABEL_CLASS}>GitHub</span>
    </div>

    {/* VS Code */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '230ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <path
          d="M34 7l8 4v26l-8 4-19-14.5L9 31l-3-2.5 9-9-9-9L9 8l6 4.5L34 7z"
          fill="#007ACC"
        />
        <path d="M34 7v34l8-4V11l-8-4z" fill="#4299E1" />
        <path d="M15 24l19-17v10L22 24l12 7v10L15 24z" fill="#005A9E" fillOpacity="0.45" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>VS Code</span>
    </div>
  </div>
);

const PersonalSkillsGrid: React.FC = () => (
  <div className="px-8 sm:px-14 pt-5 pb-11 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-7">
    {/* Storytelling */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '20ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <path
          d="M8 10h24a4 4 0 014 4v14a4 4 0 01-4 4H18l-8 6v-6H8a4 4 0 01-4-4V14a4 4 0 014-4z"
          fill="#F6AD55"
        />
        <circle cx="14" cy="21" r="2.2" fill="#FFF" />
        <circle cx="20" cy="21" r="2.2" fill="#FFF" />
        <circle cx="26" cy="21" r="2.2" fill="#FFF" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>Storytelling</span>
    </div>

    {/* Problem Solving */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '50ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <path d="M24 6a12 12 0 00-7 21.7V34h14v-6.3A12 12 0 0024 6z" fill="#ECC94B" />
        <rect x="18" y="36" width="12" height="5" rx="2" fill="#CBD5E0" />
        <path d="M24 14v8m-4-4h8" stroke="#1A202C" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>
        Problem Solving
      </span>
    </div>

    {/* Collaboration */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '80ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <circle cx="17" cy="17" r="5.5" fill="#63B3ED" />
        <circle cx="31" cy="17" r="5.5" fill="#68D391" />
        <path d="M8 36c0-5 4-9 9-9s9 4 9 9" fill="#90CDF4" />
        <path d="M22 36c0-5 4-9 9-9s9 4 9 9" fill="#9AE6B4" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>
        Collaboration
      </span>
    </div>

    {/* Visual Thinking */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '110ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <path d="M5 24s7.5-11 19-11 19 11 19 11-7.5 11-19 11S5 24 5 24z" fill="#9F7AEA" />
        <circle cx="24" cy="24" r="6" fill="#FAF5FF" />
        <circle cx="24" cy="24" r="3" fill="#44337A" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>
        Visual Thinking
      </span>
    </div>

    {/* Adaptability */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '140ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <circle cx="24" cy="24" r="15" fill="#38B2AC" />
        <path
          d="M16 20a9 9 0 0114.5-4M32 28a9 9 0 01-14.5 4"
          fill="none"
          stroke="#FFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M31 11v6h-6M17 37v-6h6"
          fill="none"
          stroke="#F6E05E"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={SKILL_LABEL_CLASS}>Adaptability</span>
    </div>

    {/* Communication */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '170ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <rect x="7" y="10" width="24" height="18" rx="5" fill="#F687B3" />
        <rect x="19" y="20" width="22" height="16" rx="5" fill="#FED7E2" />
        <path d="M24 27h12M24 31h8" stroke="#702459" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>
        Communication
      </span>
    </div>

    {/* Time Mastery */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '200ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill="#4299E1" />
        <circle cx="24" cy="24" r="12" fill="#EBF8FF" />
        <path
          d="M24 16v8l5 4"
          fill="none"
          stroke="#2B6CB0"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className={SKILL_LABEL_CLASS}>Time Mastery</span>
    </div>

    {/* Curiosity */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '230ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <path
          d="M24 6l4.5 13.5L42 24l-13.5 4.5L24 42l-4.5-13.5L6 24l13.5-4.5L24 6z"
          fill="#ECC94B"
        />
        <path
          d="M24 12l2.8 8.2L35 24l-8.2 2.8L24 35l-2.8-8.2L13 24l8.2-2.8L24 12z"
          fill="#FFFFF0"
        />
      </svg>
      <span className={SKILL_LABEL_CLASS}>Curiosity</span>
    </div>
  </div>
);

const DesignSkillsGrid: React.FC = () => (
  <div className="px-8 sm:px-14 pt-5 pb-11 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-7">
    {/* Figma */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '20ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <circle cx="19" cy="12" r="6" fill="#F24E1E" />
        <circle cx="30" cy="12" r="6" fill="#FF7262" />
        <circle cx="19" cy="24" r="6" fill="#A259FF" />
        <circle cx="30" cy="24" r="6" fill="#1ABCFE" />
        <circle cx="19" cy="36" r="6" fill="#0ACF83" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>Figma</span>
    </div>

    {/* UI / UX Design */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '50ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <rect x="6" y="10" width="36" height="28" rx="4" fill="#4299E1" />
        <rect x="11" y="15" width="10" height="18" rx="2" fill="#1A365D" />
        <rect x="24" y="15" width="13" height="8" rx="2" fill="#F6E05E" />
        <rect x="24" y="25" width="13" height="8" rx="2" fill="#9AE6B4" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>
        UI / UX Design
      </span>
    </div>

    {/* Illustration */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '80ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <path d="M9 39l4.5-12L31 9.5 38.5 17 21 34.5 9 39z" fill="#ED64A6" />
        <path d="M27.5 13l7.5 7.5" stroke="#FFF" strokeWidth="2.5" />
        <path d="M9 39l6-2-4-4-2 6z" fill="#F6E05E" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>Illustration</span>
    </div>

    {/* Typography */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '110ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <circle cx="24" cy="24" r="17" fill="#E4F6C5" />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fontSize="22"
          fontWeight="bold"
          fill="#0B1728"
          fontFamily="serif"
        >
          Aa
        </text>
      </svg>
      <span className={SKILL_LABEL_CLASS}>Typography</span>
    </div>

    {/* Prototyping */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '140ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <rect x="8" y="10" width="14" height="22" rx="3" fill="#9F7AEA" />
        <rect x="26" y="16" width="14" height="22" rx="3" fill="#ECC94B" />
        <path d="M22 21h4" stroke="#E4F6C5" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>Prototyping</span>
    </div>

    {/* Color Systems */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '170ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill="#FBD38D" />
        <circle cx="18" cy="18" r="3.5" fill="#E53E3E" />
        <circle cx="30" cy="18" r="3.5" fill="#3182CE" />
        <circle cx="24" cy="30" r="3.5" fill="#38A169" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>
        Color Systems
      </span>
    </div>

    {/* Wireframing */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '200ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <rect x="8" y="10" width="32" height="28" rx="3" fill="#E6FFFA" stroke="#4FD1C5" strokeWidth="3" />
        <path d="M8 18h32M19 18v20" stroke="#319795" strokeWidth="3" />
      </svg>
      <span className={SKILL_LABEL_CLASS}>Wireframing</span>
    </div>

    {/* Canva */}
    <div className={SKILL_TILE_CLASS} style={{ animationDelay: '230ms' }}>
      <svg viewBox="0 0 48 48" className={SKILL_SVG_CLASS} aria-hidden="true">
        <circle cx="24" cy="24" r="17" fill="#00C4CC" />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fontSize="20"
          fontWeight="bold"
          fill="#FFF"
          fontFamily="sans-serif"
        >
          C
        </text>
      </svg>
      <span className={SKILL_LABEL_CLASS}>Canva</span>
    </div>
  </div>
);

export const SkillsPage: React.FC<SkillsPageProps> = ({ category, currentRoute, onNavigate }) => {
  const { playTap, playChime } = usePortfolio();
  const flowerLayerRef = useRef<HTMLDivElement | null>(null);
  const animationsRef = useRef<Animation[]>([]);
  const [terminalVisible, setTerminalVisible] = useState(true);

  useEffect(() => {
    setTerminalVisible(true);
  }, [category]);

  useEffect(() => {
    const layer = flowerLayerRef.current;
    if (!layer) return;

    const reducedMotion = !!(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    layer.innerHTML = '';
    const animations: Animation[] = [];

    FLOWERS.forEach((f, idx) => {
      const el = document.createElement('div');
      el.className = 'meadow-flower absolute';
      el.style.left = `${f.x}%`;
      el.style.top = `${f.y}%`;
      el.style.width = `${f.s}px`;
      el.style.height = `${f.s}px`;

      if (f.type === 'blossom') {
        el.innerHTML = `<svg viewBox="0 0 32 32" class="w-full h-full"><g fill="#F5FCE6" fill-opacity="0.92"><ellipse cx="16" cy="8" rx="4.2" ry="6"/><ellipse cx="16" cy="24" rx="4.2" ry="6"/><ellipse cx="8" cy="16" rx="6" ry="4.2"/><ellipse cx="24" cy="16" rx="6" ry="4.2"/></g><circle cx="16" cy="16" r="3.6" fill="#E4F6C5"/></svg>`;
      } else {
        el.innerHTML = `<svg viewBox="0 0 24 24" class="w-full h-full"><path d="M12 3c4 4 6 9 3 14-3 4-9 2-9-3 0-5 3-8 6-11z" fill="#F5FCE6" fill-opacity="0.88"/></svg>`;
      }

      layer.appendChild(el);

      if (!reducedMotion && typeof el.animate === 'function') {
        const dx = idx % 2 === 0 ? 48 : 64;
        const dy = idx % 3 === 0 ? -24 : -16;
        const anim = el.animate(
          [
            { transform: 'translate3d(0px, 0px, 0) rotate(0deg)', opacity: 0.78 },
            {
              transform: `translate3d(${dx * 0.5}px, ${dy}px, 0) rotate(${idx % 2 === 0 ? 18 : -18}deg)`,
              opacity: 1,
            },
            {
              transform: `translate3d(${dx}px, 4px, 0) rotate(${idx % 2 === 0 ? 34 : -34}deg)`,
              opacity: 0.72,
            },
            {
              transform: `translate3d(${dx * 0.4}px, ${dy * 0.6}px, 0) rotate(${idx % 2 === 0 ? 12 : -12}deg)`,
              opacity: 0.95,
            },
            { transform: 'translate3d(0px, 0px, 0) rotate(0deg)', opacity: 0.78 },
          ],
          {
            duration: f.dur,
            delay: f.delay,
            iterations: Infinity,
            easing: 'ease-in-out',
          },
        );
        animations.push(anim);
      }
    });

    animationsRef.current = animations;

    return () => {
      animations.forEach((a) => a.cancel());
      animationsRef.current = [];
    };
  }, []);

  const setFlowSpeed = (rate: number) => {
    animationsRef.current.forEach((anim) => {
      anim.playbackRate = rate;
    });
  };

  const titleMap: Record<SkillsCategory, { path: string; heading: string; label: string }> = {
    technical: {
      path: 'C:\\MADIHA\\skills\\technical',
      heading: 'Technical Skills',
      label: 'Technical Skills terminal window',
    },
    personal: {
      path: 'C:\\MADIHA\\skills\\personal',
      heading: 'Personal Skills',
      label: 'Personal Skills terminal window',
    },
    design: {
      path: 'C:\\MADIHA\\skills\\design',
      heading: 'Design Skills',
      label: 'Design Skills terminal window',
    },
  };

  const meta = titleMap[category];

  const handleDockSelect = (targetRoute: PageRoute) => {
    playTap();
    setTerminalVisible(true);
    onNavigate(targetRoute);
  };

  const handleDockKeyDown = (e: React.KeyboardEvent) => {
    const order: PageRoute[] = ['/skills', '/skills/personal', '/skills/design'];
    const idx = order.indexOf(currentRoute === '/skills/personal' || currentRoute === '/skills/design' ? currentRoute : '/skills');
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleDockSelect(order[(idx + 1) % order.length]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleDockSelect(order[(idx - 1 + order.length) % order.length]);
    }
  };

  return (
    <div
      className="text-meadow-cream min-h-dvh flex flex-col relative overflow-x-hidden bg-[#06101E] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${IMAGES.skillsNightMeadow}')` }}
    >
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[#06101E]/20 z-0" />

      {/* Interactive Meadow White Flowers & Petals Layer */}
      <div
        ref={flowerLayerRef}
        aria-hidden="true"
        onMouseEnter={() => setFlowSpeed(4.5)}
        onMouseLeave={() => setFlowSpeed(1)}
        className="fixed inset-x-0 bottom-0 h-[450px] z-[5] pointer-events-auto overflow-hidden"
      />

      {/* Header Navigation */}
      <Navbar theme="skills" currentRoute={currentRoute} onNavigate={onNavigate} />

      {/* Center Dark Translucent Terminal + Bottom 3-Page Icon Dock */}
      <main className="relative z-10 w-full flex-1 max-w-[1200px] mx-auto px-gutter-lg md:px-page-margin py-gutter-md flex flex-col items-center justify-center gap-gutter-lg pointer-events-none">
        {terminalVisible ? (
          <section
            aria-label={meta.label}
            className="modal-card-enter pointer-events-auto w-full max-w-[880px] rounded-2xl overflow-hidden border-2 border-meadow-cream/25 bg-[#0B1728]/75 backdrop-blur-md shadow-[0_28px_70px_rgba(2,8,18,0.65)] text-meadow-cream"
          >
            {/* Dark Terminal Title Bar */}
            <div className="flex items-center justify-between px-5 py-3 bg-[#14253D]/85 border-b-2 border-meadow-cream/20">
              <span className="font-terminal text-[24px] tracking-wide text-meadow-cream">
                {meta.path}
              </span>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setTerminalVisible(false);
                }}
                aria-label="Minimize terminal window"
                className="w-7 h-7 rounded bg-[#E36B6B] border border-white/25 flex items-center justify-center text-white text-sm font-bold leading-none hover:brightness-110 hover:rotate-90 active:scale-90 transition-all duration-200 cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Heading & Skill Grid */}
            <div key={category} className="skills-content-enter">
              <div className="px-8 pt-7 pb-3 text-center">
                <h1 className="font-headline text-[44px] text-meadow-cream tracking-wide">
                  {meta.heading}
                </h1>
              </div>

              {category === 'technical' && <TechnicalSkillsGrid />}
              {category === 'personal' && <PersonalSkillsGrid />}
              {category === 'design' && <DesignSkillsGrid />}
            </div>
          </section>
        ) : (
          <div className="card-pop-enter pointer-events-auto my-20">
            <button
              type="button"
              onClick={() => {
                playChime(1);
                setTerminalVisible(true);
              }}
              className="px-6 py-3 rounded-2xl bg-[#0B1728]/80 backdrop-blur-md border border-meadow-cream/30 font-terminal text-[24px] text-meadow-cream shadow-xl hover:scale-105 hover:-translate-y-0.5 hover:border-meadow-cream/55 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Reopen {meta.path}
            </button>
          </div>
        )}

        {/* Bottom 3-Page Icon Dock Outside Terminal */}
        <nav
          aria-label="Skills categories"
          onKeyDown={handleDockKeyDown}
          className="pointer-events-auto flex items-center justify-center gap-7 px-7 py-3.5 rounded-2xl bg-[#0B1728]/75 backdrop-blur-md border border-meadow-cream/20 shadow-xl"
        >
          <button
            type="button"
            onClick={() => handleDockSelect('/skills')}
            aria-current={category === 'technical' ? 'page' : undefined}
            className="dock-icon-btn flex flex-col items-center gap-1.5 group focus-visible:ring-2 focus-visible:ring-meadow-cream rounded-xl cursor-pointer"
          >
            <span className="w-14 h-14 rounded-xl bg-[#2B6CB0] border-2 border-white/30 flex items-center justify-center shadow-md">
              <svg viewBox="0 0 28 28" className="w-7 h-7" aria-hidden="true">
                <path
                  d="M10 9L5 14l5 5M18 9l5 5-5 5"
                  fill="none"
                  stroke="#E4F6C5"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span
              className={`font-cal-sans text-[13px] tracking-wide ${
                category === 'technical'
                  ? 'text-meadow-cream'
                  : 'text-meadow-cream/80 group-hover:text-meadow-cream'
              }`}
            >
              Technical
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleDockSelect('/skills/personal')}
            aria-current={category === 'personal' ? 'page' : undefined}
            className="dock-icon-btn flex flex-col items-center gap-1.5 group focus-visible:ring-2 focus-visible:ring-meadow-cream rounded-xl cursor-pointer"
          >
            <span className="w-14 h-14 rounded-xl bg-[#38A169] border-2 border-white/30 flex items-center justify-center shadow-md">
              <svg viewBox="0 0 28 28" className="w-7 h-7" aria-hidden="true">
                <circle cx="14" cy="10" r="4" fill="#E4F6C5" />
                <path
                  d="M7 22c0-3.5 3.1-6 7-6s7 2.5 7 6"
                  fill="none"
                  stroke="#E4F6C5"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span
              className={`font-cal-sans text-[13px] tracking-wide ${
                category === 'personal'
                  ? 'text-meadow-cream'
                  : 'text-meadow-cream/80 group-hover:text-meadow-cream'
              }`}
            >
              Personal
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleDockSelect('/skills/design')}
            aria-current={category === 'design' ? 'page' : undefined}
            className="dock-icon-btn flex flex-col items-center gap-1.5 group focus-visible:ring-2 focus-visible:ring-meadow-cream rounded-xl cursor-pointer"
          >
            <span className="w-14 h-14 rounded-xl bg-[#D69E2E] border-2 border-white/30 flex items-center justify-center shadow-md">
              <svg viewBox="0 0 28 28" className="w-7 h-7" aria-hidden="true">
                <path d="M6 22l2.5-6.5L18 6l4 4-9.5 9.5L6 22z" fill="#FFFFF0" />
              </svg>
            </span>
            <span
              className={`font-cal-sans text-[13px] tracking-wide ${
                category === 'design'
                  ? 'text-meadow-cream'
                  : 'text-meadow-cream/80 group-hover:text-meadow-cream'
              }`}
            >
              Design
            </span>
          </button>
        </nav>
      </main>
    </div>
  );
};
