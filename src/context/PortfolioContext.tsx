import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { EXPERIENCES_LIST, HOBBIES_LIST } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface ExplorerProgress {
  houses: number[];
  hobbies: string[];
}

const PROGRESS_STORAGE_KEY = 'madiha_portfolio_explorer_v1';

const DEFAULT_PROGRESS: ExplorerProgress = {
  houses: [],
  hobbies: [],
};

function readInitialProgress(): ExplorerProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ExplorerProgress>;
    return {
      houses: Array.isArray(parsed.houses) ? parsed.houses : [],
      hobbies: Array.isArray(parsed.hobbies) ? parsed.hobbies : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

interface PortfolioContextValue {
  playTap: () => void;
  playChime: (step?: number) => void;
  playPutt: () => void;
  exploredHouses: number[];
  exploredHobbies: string[];
  markHouseExplored: (id: number) => void;
  markHobbyExplored: (name: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ExplorerProgress>(readInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const playTap = useCallback(() => {
    soundEngine.playTap();
  }, []);

  const playChime = useCallback((step = 0) => {
    soundEngine.playChime(step);
  }, []);

  const playPutt = useCallback(() => {
    soundEngine.playPutt();
  }, []);

  const markHouseExplored = useCallback((id: number) => {
    setProgress((prev) => {
      if (prev.houses.includes(id)) return prev;
      const nextHouses = [...prev.houses, id];
      if (nextHouses.length === EXPERIENCES_LIST.length) {
        soundEngine.playCelebrate();
      }
      return { ...prev, houses: nextHouses };
    });
  }, []);

  const markHobbyExplored = useCallback((name: string) => {
    setProgress((prev) => {
      if (prev.hobbies.includes(name)) return prev;
      const nextHobbies = [...prev.hobbies, name];
      if (nextHobbies.length === HOBBIES_LIST.length) {
        soundEngine.playCelebrate();
      }
      return { ...prev, hobbies: nextHobbies };
    });
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        playTap,
        playChime,
        playPutt,
        exploredHouses: progress.houses,
        exploredHobbies: progress.hobbies,
        markHouseExplored,
        markHobbyExplored,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return ctx;
}
