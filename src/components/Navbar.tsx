import React from 'react';
import { Home } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { PageRoute } from '../types/portfolio';

export type NavTheme = 'landing' | 'about' | 'skills' | 'projects' | 'experience' | 'hobbies';

interface NavbarProps {
  theme: NavTheme;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; matchPrefix?: string }[] = [
  { label: 'About', route: '/about' },
  { label: 'Skills', route: '/skills', matchPrefix: '/skills' },
  { label: 'Projects', route: '/projects' },
  { label: 'Experience', route: '/experience' },
  { label: 'Hobbies', route: '/hobbies' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, currentRoute, onNavigate }) => {
  const { playTap } = usePortfolio();

  const isActive = (item: { route: PageRoute; matchPrefix?: string }) => {
    if (item.matchPrefix) {
      return currentRoute.startsWith(item.matchPrefix);
    }
    return currentRoute === item.route;
  };

  const headerClass =
    'relative z-40 shrink-0 w-full max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-md flex items-center';

  const getLinkClass = (active: boolean) => {
    const base =
      'font-nav text-nav-link whitespace-nowrap shrink-0 px-gutter-md py-gutter-xs rounded-full transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';

    switch (theme) {
      case 'landing':
        return `${base} text-meadow-cream nav-shadow opacity-90 hover:opacity-100 hover:bg-meadow-cream/15 hover:scale-[1.03] focus-visible:outline-meadow-cream`;
      case 'about':
        return active
          ? `${base} text-meadow-cream bg-forest-green shadow-sm focus-visible:outline-forest-green`
          : `${base} text-forest-green/80 hover:text-forest-green hover:bg-forest-green/10 focus-visible:outline-forest-green`;
      case 'skills':
        return active
          ? `${base} text-[#0D2137] bg-meadow-cream shadow-md focus-visible:outline-meadow-cream`
          : `${base} text-meadow-cream/85 hover:text-meadow-cream hover:bg-meadow-cream/12 nav-night-shadow focus-visible:outline-meadow-cream`;
      case 'projects':
        return active
          ? `${base} text-white bg-[#133C73] shadow-sm focus-visible:outline-[#133C73]`
          : `${base} text-[#133C73]/85 hover:text-[#133C73] hover:bg-[#133C73]/10 focus-visible:outline-[#133C73]`;
      case 'experience':
        return active
          ? `${base} text-[#0F2942] bg-[#BAE6FD] shadow-sm focus-visible:outline-[#BAE6FD]`
          : `${base} text-[#FAFDF4]/90 hover:text-[#BAE6FD] hover:bg-[#BAE6FD]/12 focus-visible:outline-[#BAE6FD]`;
      case 'hobbies':
        return active
          ? `${base} text-forest-green bg-meadow-cream shadow-sm focus-visible:outline-meadow-cream`
          : `${base} text-meadow-cream/90 hover:text-meadow-cream hover:bg-meadow-cream/12 focus-visible:outline-meadow-cream`;
    }
  };

  const getHomeButtonClass = () => {
    switch (theme) {
      case 'about':
        return 'bg-forest-green/90 text-meadow-cream border-meadow-cream/30 hover:bg-forest-green';
      case 'projects':
        return 'bg-[#133C73]/90 text-white border-white/30 hover:bg-[#133C73]';
      case 'experience':
        return 'bg-[#0F2942]/80 text-[#BAE6FD] border-[#BAE6FD]/35 hover:bg-[#0F2942]';
      case 'hobbies':
      case 'skills':
      default:
        return 'bg-[#0B1728]/75 text-meadow-cream border-meadow-cream/35 hover:bg-[#0B1728]/90';
    }
  };

  return (
    <>
      <header className={headerClass}>
        <nav
          aria-label="Primary"
          className={`w-full flex flex-wrap items-center ${
            theme === 'projects' ? 'justify-center sm:justify-start' : 'justify-center sm:justify-end'
          } gap-1.5 sm:gap-2.5 md:gap-3`}
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  playTap();
                  onNavigate(item.route);
                }}
                className={getLinkClass(active)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </header>

      {theme !== 'landing' && (
        <button
          type="button"
          onClick={() => {
            playTap();
            onNavigate('/');
          }}
          aria-label="Return to Landing Page"
          title="Back to Home"
          className={`group fixed bottom-5 left-5 z-40 h-10 px-3 rounded-full border backdrop-blur-md shadow-lg flex items-center justify-center gap-0 hover:gap-2 focus-visible:gap-2 transition-all duration-200 ease-out hover:scale-105 hover:-translate-y-0.5 hover:shadow-xl active:scale-95 cursor-pointer ${getHomeButtonClass()}`}
        >
          <Home className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap font-label text-xs tracking-wide opacity-0 group-hover:max-w-[52px] group-hover:opacity-100 group-focus-visible:max-w-[52px] group-focus-visible:opacity-100 transition-all duration-200">
            Home
          </span>
        </button>
      )}
    </>
  );
};
