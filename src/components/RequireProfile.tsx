import { Navigate, useLocation } from 'react-router-dom';
import { getActiveProfile } from '../lib/storage';
import type { ReactNode } from 'react';

export function RequireProfile({ children }: { children: ReactNode }) {
  const location = useLocation();
  const profile = getActiveProfile();
  if (!profile) {
    return <Navigate to="/welcome" replace state={{ from: location }} />;
  }
  return children;
}