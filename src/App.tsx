/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { IMAGES } from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HobbiesPage } from './pages/HobbiesPage';
import { LandingPage } from './pages/LandingPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SkillsPage } from './pages/SkillsPage';
import type { PageRoute } from './types/portfolio';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/skills',
  '/skills/personal',
  '/skills/design',
  '/projects',
  '/experience',
  '/hobbies',
];

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': 'Madiha — Landing Page',
  '/about': 'Madiha — About',
  '/skills': 'Madiha — Skills (Technical)',
  '/skills/personal': 'Madiha — Skills (Personal)',
  '/skills/design': 'Madiha — Skills (Design)',
  '/projects': 'Madiha — Projects',
  '/experience': 'Madiha — Experience',
  '/hobbies': 'Madiha — Hobbies',
};

const ROUTE_BACKGROUNDS: Record<PageRoute, string> = {
  '/': '#194E34',
  '/about': '#E4F6C5',
  '/skills': '#06101E',
  '/skills/personal': '#06101E',
  '/skills/design': '#06101E',
  '/projects': '#FFFFFF',
  '/experience': '#0B1F3A',
  '/hobbies': '#0B2312',
};

function isSkillsRoute(r: PageRoute): boolean {
  return r === '/skills' || r === '/skills/personal' || r === '/skills/design';
}

function getRouteFromLocation(): PageRoute {
  const hashPath = window.location.hash.replace(/^#/, '');
  if (VALID_ROUTES.includes(hashPath as PageRoute)) {
    return hashPath as PageRoute;
  }
  const pathname = window.location.pathname;
  if (VALID_ROUTES.includes(pathname as PageRoute)) {
    return pathname as PageRoute;
  }
  return '/';
}

interface OutgoingSnapshot {
  route: PageRoute;
  key: number;
  scrollY: number;
}

function AppContent() {
  const [route, setRoute] = useState<PageRoute>(() => getRouteFromLocation());
  const [activeKey, setActiveKey] = useState<number>(0);
  const [shouldAnimateEnter, setShouldAnimateEnter] = useState<boolean>(false);
  const [outgoing, setOutgoing] = useState<OutgoingSnapshot | null>(null);

  const cleanupTimerRef = useRef<number | null>(null);
  const routeRef = useRef<PageRoute>(route);
  const activeKeyRef = useRef<number>(activeKey);
  routeRef.current = route;
  activeKeyRef.current = activeKey;

  const clearCleanupTimer = useCallback(() => {
    if (cleanupTimerRef.current !== null) {
      window.clearTimeout(cleanupTimerRef.current);
      cleanupTimerRef.current = null;
    }
  }, []);

  // Warm image cache & decode so header navigation renders destination scenes instantaneously
  useEffect(() => {
    const urls = Object.values(IMAGES);
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }, []);

  const performRouteTransition = useCallback(
    (nextRoute: PageRoute, updateHistory: boolean) => {
      if (nextRoute === routeRef.current) return;
      clearCleanupTimer();

      if (updateHistory) {
        const targetHash = nextRoute === '/' ? '' : `#${nextRoute}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(
            null,
            '',
            nextRoute === '/' ? window.location.pathname : targetHash,
          );
        }
      }

      const reducedMotion = !!(
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
      const stayInSkills = isSkillsRoute(routeRef.current) && isSkillsRoute(nextRoute);

      if (reducedMotion || stayInSkills) {
        setOutgoing(null);
        setShouldAnimateEnter(false);
        setRoute(nextRoute);
        if (!stayInSkills) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      const prevRoute = routeRef.current;
      const prevKey = activeKeyRef.current;
      const prevScrollY = window.scrollY;
      const nextKey = prevKey + 1;

      setOutgoing({ route: prevRoute, key: prevKey, scrollY: prevScrollY });
      setShouldAnimateEnter(true);
      setActiveKey(nextKey);
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });

      cleanupTimerRef.current = window.setTimeout(() => {
        setOutgoing(null);
        cleanupTimerRef.current = null;
      }, 340);
    },
    [clearCleanupTimer],
  );

  const navigate = useCallback(
    (nextRoute: PageRoute) => {
      performRouteTransition(nextRoute, true);
    },
    [performRouteTransition],
  );

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const handleRouteChange = () => {
      const target = getRouteFromLocation();
      if (target !== routeRef.current) {
        performRouteTransition(target, false);
      }
    };
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      clearCleanupTimer();
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, [clearCleanupTimer, performRouteTransition]);

  const renderPage = (targetRoute: PageRoute) => {
    switch (targetRoute) {
      case '/about':
        return <AboutPage currentRoute={targetRoute} onNavigate={navigate} />;
      case '/skills':
        return <SkillsPage category="technical" currentRoute={targetRoute} onNavigate={navigate} />;
      case '/skills/personal':
        return <SkillsPage category="personal" currentRoute={targetRoute} onNavigate={navigate} />;
      case '/skills/design':
        return <SkillsPage category="design" currentRoute={targetRoute} onNavigate={navigate} />;
      case '/projects':
        return <ProjectsPage currentRoute={targetRoute} onNavigate={navigate} />;
      case '/experience':
        return <ExperiencePage currentRoute={targetRoute} onNavigate={navigate} />;
      case '/hobbies':
        return <HobbiesPage currentRoute={targetRoute} onNavigate={navigate} />;
      case '/':
      default:
        return <LandingPage currentRoute={targetRoute} onNavigate={navigate} />;
    }
  };

  return (
    <div
      className="relative w-full min-h-full"
      style={{ backgroundColor: ROUTE_BACKGROUNDS[outgoing ? outgoing.route : route] }}
    >
      {outgoing && (
        <div
          key={`out-${outgoing.key}`}
          aria-hidden="true"
          ref={(el) => {
            if (el && outgoing.scrollY > 0) {
              el.scrollTop = outgoing.scrollY;
            }
          }}
          className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        >
          {renderPage(outgoing.route)}
        </div>
      )}

      <div
        key={`in-${activeKey}`}
        className={`relative z-10 w-full min-h-full ${shouldAnimateEnter ? 'page-enter-fade' : ''}`}
      >
        {renderPage(route)}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  );
}
