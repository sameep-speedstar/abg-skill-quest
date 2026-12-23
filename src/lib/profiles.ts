import { ageToBand } from './ageBand';
import {
  DEFAULT_PROGRESS,
  MAX_PROFILES,
  type AppStorageV2,
  type KidProfile,
  type ProgressState,
} from '../types';

const LEGACY_KEY = 'kids-skill-quest-v1';
const STORE_KEY = 'kids-skill-quest-v2';

function emptyStore(): AppStorageV2 {
  return {
    version: 2,
    activeProfileId: null,
    profiles: [],
    progressByProfileId: {},
  };
}

function migrateLegacy(): AppStorageV2 | null {
  try {
    const raw = localStorage.getItem(LEGACY_KEY);
    if (!raw) return null;
    const legacy = { ...DEFAULT_PROGRESS, ...JSON.parse(raw) } as ProgressState;
    const id = crypto.randomUUID();
    const profile: KidProfile = {
      id,
      name: 'Explorer',
      age: 8,
      band: '8-10',
      createdAt: Date.now(),
    };
    localStorage.removeItem(LEGACY_KEY);
    return {
      version: 2,
      activeProfileId: id,
      profiles: [profile],
      progressByProfileId: { [id]: legacy },
    };
  } catch {
    return null;
  }
}

export function loadStore(): AppStorageV2 {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppStorageV2;
      return { ...emptyStore(), ...parsed, version: 2 };
    }
  } catch {
    /* fall through */
  }
  const migrated = migrateLegacy();
  if (migrated) {
    saveStore(migrated);
    return migrated;
  }
  return emptyStore();
}

export function saveStore(store: AppStorageV2): void {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

export function getActiveProfile(): KidProfile | null {
  const store = loadStore();
  if (!store.activeProfileId) return null;
  return store.profiles.find((p) => p.id === store.activeProfileId) ?? null;
}

export function loadProgress(): ProgressState {
  const store = loadStore();
  const id = store.activeProfileId;
  if (!id) return { ...DEFAULT_PROGRESS };
  return { ...DEFAULT_PROGRESS, ...store.progressByProfileId[id] };
}

export function saveProgress(state: ProgressState): void {
  const store = loadStore();
  const id = store.activeProfileId;
  if (!id) return;
  store.progressByProfileId[id] = state;
  saveStore(store);
}

export function patchProgress(patch: Partial<ProgressState>): ProgressState {
  const next = { ...loadProgress(), ...patch };
  saveProgress(next);
  return next;
}

export function recordMiss(tag: import('../types').MissTag): ProgressState {
  const p = loadProgress();
  const missTags = [...p.missTags, tag].slice(-40);
  const next = { ...p, missTags };
  saveProgress(next);
  return next;
}

export function topMissTag(): import('../types').MissTag | null {
  const counts = new Map<import('../types').MissTag, number>();
  for (const t of loadProgress().missTags) {
    counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  let best: import('../types').MissTag | null = null;
  let bestN = 0;
  for (const [tag, n] of counts) {
    if (n > bestN) {
      best = tag;
      bestN = n;
    }
  }
  return best;
}

export function listProfiles(): KidProfile[] {
  return loadStore().profiles;
}

export function setActiveProfile(id: string): void {
  const store = loadStore();
  if (!store.profiles.some((p) => p.id === id)) return;
  store.activeProfileId = id;
  if (!store.progressByProfileId[id]) {
    store.progressByProfileId[id] = { ...DEFAULT_PROGRESS };
  }
  saveStore(store);
}

export function createProfile(name: string, age: number): KidProfile | { error: string } {
  const trimmed = name.trim();
  if (trimmed.length < 1 || trimmed.length > 24) {
    return { error: 'Please enter a name (1–24 letters).' };
  }
  const band = ageToBand(age);
  if (!band) return { error: 'Age must be between 5 and 12.' };

  const store = loadStore();
  if (store.profiles.length >= MAX_PROFILES) {
    return { error: `This device holds up to ${MAX_PROFILES} profiles.` };
  }

  const profile: KidProfile = {
    id: crypto.randomUUID(),
    name: trimmed,
    age,
    band,
    createdAt: Date.now(),
  };
  store.profiles.push(profile);
  store.progressByProfileId[profile.id] = { ...DEFAULT_PROGRESS };
  store.activeProfileId = profile.id;
  saveStore(store);
  return profile;
}

export function updateProfile(
  id: string,
  patch: { name?: string; age?: number },
): { error?: string } {
  const store = loadStore();
  const idx = store.profiles.findIndex((p) => p.id === id);
  if (idx < 0) return { error: 'Profile not found.' };
  const p = { ...store.profiles[idx] };
  if (patch.name !== undefined) {
    const trimmed = patch.name.trim();
    if (trimmed.length < 1 || trimmed.length > 24) return { error: 'Invalid name.' };
    p.name = trimmed;
  }
  if (patch.age !== undefined) {
    const band = ageToBand(patch.age);
    if (!band) return { error: 'Age must be 5–12.' };
    p.age = patch.age;
    p.band = band;
  }
  store.profiles[idx] = p;
  saveStore(store);
  return {};
}

export function deleteProfile(id: string): void {
  const store = loadStore();
  store.profiles = store.profiles.filter((p) => p.id !== id);
  delete store.progressByProfileId[id];
  if (store.activeProfileId === id) {
    store.activeProfileId = store.profiles[0]?.id ?? null;
  }
  saveStore(store);
}