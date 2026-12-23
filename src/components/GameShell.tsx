import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ComfortSettings } from './ComfortSettings';

interface Props {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function GameShell({ title, subtitle, children, footer }: Props) {
  return (
    <div className="game-shell">
      <header className="game-head">
        <div className="game-head-row">
          <Link to="/" className="back-link" aria-label="Back to home">
            ← Home
          </Link>
          <ComfortSettings compact />
        </div>
        <div>
          <h1>{title}</h1>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
      </header>
      <main className="game-main">{children}</main>
      {footer && <footer className="game-foot">{footer}</footer>}
    </div>
  );
}