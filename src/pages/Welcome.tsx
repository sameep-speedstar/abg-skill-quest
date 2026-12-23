import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { bandLabel } from '../lib/ageBand';
import {
  createProfile,
  deleteProfile,
  getActiveProfile,
  listProfiles,
  setActiveProfile,
} from '../lib/storage';
import type { KidProfile } from '../types';

export function Welcome() {
  const navigate = useNavigate();
  const location = useLocation();
  const switching = Boolean((location.state as { switch?: boolean })?.switch);
  const active = getActiveProfile();
  const [profiles, setProfiles] = useState(() => listProfiles());
  const [name, setName] = useState('');
  const [age, setAge] = useState('8');
  const [error, setError] = useState('');
  const [grownUp, setGrownUp] = useState(false);
  const refresh = () => setProfiles(listProfiles());

  if (active && profiles.length > 0 && !grownUp && !switching) {
    return <Navigate to="/" replace />;
  }

  const onCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const ageNum = Number(age);
    const result = createProfile(name, ageNum);
    if ('error' in result) {
      setError(result.error);
      return;
    }
    refresh();
    navigate('/');
  };

  const onPick = (id: string) => {
    setActiveProfile(id);
    navigate('/');
  };

  const onLongPressDelete = (p: KidProfile) => {
    if (!grownUp) return;
    if (window.confirm(`Remove ${p.name}'s profile from this device?`)) {
      deleteProfile(p.id);
      refresh();
    }
  };

  return (
    <div className="page welcome">
      <header className="hero">
        <h1>Who is playing?</h1>
        <p className="lead">Pick a profile or add a tester. Progress stays on this device.</p>
      </header>

      {profiles.length > 0 && (
        <section className="profile-list" aria-label="Kid profiles">
          {profiles.map((p) => (
            <div key={p.id} className="profile-row">
              <button type="button" className="profile-card" onClick={() => onPick(p.id)}>
                <span className="profile-name">{p.name}</span>
                <span className="profile-meta">
                  Age {p.age} · {bandLabel(p.band)}
                </span>
              </button>
              {grownUp && (
                <button
                  type="button"
                  className="btn btn-soft btn-mini"
                  onClick={() => onLongPressDelete(p)}
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </section>
      )}

      <form className="profile-form" onSubmit={onCreate}>
        <h2>Add a kid</h2>
        {error && <p className="form-error">{error}</p>}
        <label className="field">
          <span>First name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Sam"
            maxLength={24}
            autoComplete="nickname"
          />
        </label>
        <label className="field">
          <span>Age (5–12)</span>
          <input
            type="number"
            min={5}
            max={12}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            inputMode="numeric"
          />
        </label>
        <button type="submit" className="btn btn-primary">
          Start quest
        </button>
      </form>

      <button type="button" className="grown-up-link" onClick={() => setGrownUp((g) => !g)}>
        {grownUp ? 'Hide grown-up tools' : 'Grown-ups: manage profiles'}
      </button>

    </div>
  );
}