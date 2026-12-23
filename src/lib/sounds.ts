import { loadProgress } from './storage';

function ctx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  return new Ctx();
}

function tone(freq: number, duration: number, volume: number) {
  if (loadProgress().quietSounds) return;
  const audio = ctx();
  if (!audio) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.value = volume;
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + duration);
}

export function playSuccessChime() {
  tone(523.25, 0.12, 0.06);
  window.setTimeout(() => tone(659.25, 0.15, 0.05), 80);
}

export function playNudgeChime() {
  tone(440, 0.1, 0.04);
}