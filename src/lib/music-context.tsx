'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';
import tracks from '@/content/music.json';
import { initialMusicState, musicReducer, type MusicState } from './music-state';

const STORAGE_KEY = 'lumina.audio';
const CROSSFADE_MS = 2000;

interface Track {
  id: string;
  title: string;
  titleZh: string;
  src: string;
}

interface MusicContextValue extends MusicState {
  tracks: Track[];
  play: () => void;
  pause: () => void;
  toggle: () => void;
  setVolume: (v: number) => void;
  setTrack: (i: number) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

function loadPersisted(): Partial<MusicState> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<MusicState>;
  } catch {
    return {};
  }
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(musicReducer, initialMusicState, (init) => ({
    ...init,
    ...loadPersisted(),
  }));

  const audioARef = useRef<HTMLAudioElement | null>(null);
  const audioBRef = useRef<HTMLAudioElement | null>(null);
  const activeRef = useRef<'A' | 'B'>('A');
  const trackList = tracks as Track[];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage unavailable; ignore
    }
  }, [state]);

  useEffect(() => {
    const a = audioARef.current;
    const b = audioBRef.current;
    if (!a || !b) return;
    a.volume = activeRef.current === 'A' && !state.muted ? state.volume : 0;
    b.volume = activeRef.current === 'B' && !state.muted ? state.volume : 0;
  }, [state.volume, state.muted]);

  useEffect(() => {
    const a = audioARef.current;
    const b = audioBRef.current;
    if (!a || !b) return;
    const incoming = activeRef.current === 'A' ? b : a;
    const outgoing = activeRef.current === 'A' ? a : b;
    incoming.src = trackList[state.trackIndex].src;
    incoming.currentTime = 0;
    incoming.loop = true;

    if (!state.muted) {
      incoming.volume = 0;
      void incoming.play().catch(() => {
        /* autoplay blocked — user not yet interacted */
      });
      const start = performance.now();
      const startVol = outgoing.volume;
      const targetVol = state.volume;
      const animate = (now: number) => {
        const t = Math.min(1, (now - start) / CROSSFADE_MS);
        incoming.volume = targetVol * t;
        outgoing.volume = startVol * (1 - t);
        if (t < 1) requestAnimationFrame(animate);
        else outgoing.pause();
      };
      requestAnimationFrame(animate);
      activeRef.current = activeRef.current === 'A' ? 'B' : 'A';
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.trackIndex]);

  useEffect(() => {
    const a = audioARef.current;
    const b = audioBRef.current;
    if (!a || !b) return;
    const active = activeRef.current === 'A' ? a : b;
    if (state.muted) {
      active.pause();
    } else {
      if (!active.src) {
        active.src = trackList[state.trackIndex].src;
        active.loop = true;
      }
      active.volume = state.volume;
      void active.play().catch(() => {
        /* autoplay blocked */
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.muted]);

  const play = useCallback(() => dispatch({ type: 'PLAY' }), []);
  const pause = useCallback(() => dispatch({ type: 'PAUSE' }), []);
  const toggle = useCallback(() => dispatch({ type: 'TOGGLE' }), []);
  const setVolume = useCallback((v: number) => dispatch({ type: 'SET_VOLUME', value: v }), []);
  const setTrack = useCallback(
    (i: number) => dispatch({ type: 'SET_TRACK', index: i, total: trackList.length }),
    [trackList.length],
  );

  return (
    <MusicContext.Provider
      value={{ ...state, tracks: trackList, play, pause, toggle, setVolume, setTrack }}
    >
      <audio ref={audioARef} preload="none" />
      <audio ref={audioBRef} preload="none" />
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used within MusicProvider');
  return ctx;
}
