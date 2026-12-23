import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { RequireProfile } from './components/RequireProfile';
import { CoinCorner } from './pages/CoinCorner';
import { Home } from './pages/Home';
import { LogicLadder } from './pages/LogicLadder';
import { MazeDetective } from './pages/MazeDetective';
import { NewsNest } from './pages/NewsNest';
import { PlanetPatrol } from './pages/PlanetPatrol';
import { RepairCrew } from './pages/RepairCrew';
import { StorySwap } from './pages/StorySwap';
import { TwoTrueOneTrick } from './pages/TwoTrueOneTrick';
import { Welcome } from './pages/Welcome';
import { useProgress } from './hooks/useProgress';
import './index.css';

function AppRoutes() {
  const { progress } = useProgress();

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', progress.reduceMotion);
  }, [progress.reduceMotion]);

  const rootClass = [
    'app-root',
    progress.reduceMotion ? 'reduce-motion' : '',
    progress.quietSounds ? 'quiet-sounds' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const wrap = (el: ReactNode) => <RequireProfile>{el}</RequireProfile>;

  return (
    <div
      className={rootClass}
      style={{ '--accent': progress.accentColor } as CSSProperties}
    >
      <Routes>
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/" element={wrap(<Home />)} />
        <Route path="/logic-ladder" element={wrap(<LogicLadder />)} />
        <Route path="/two-true-one-trick" element={wrap(<TwoTrueOneTrick />)} />
        <Route path="/maze-detective" element={wrap(<MazeDetective />)} />
        <Route path="/planet-patrol" element={wrap(<PlanetPatrol />)} />
        <Route path="/story-swap" element={wrap(<StorySwap />)} />
        <Route path="/news-nest" element={wrap(<NewsNest />)} />
        <Route path="/repair-crew" element={wrap(<RepairCrew />)} />
        <Route path="/coin-corner" element={wrap(<CoinCorner />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;