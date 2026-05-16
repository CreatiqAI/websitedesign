'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMusic } from '@/lib/music-context';
import { getDictionary, type Locale } from '@/lib/i18n';
import type { Dictionary } from '@/content/dictionary';
import { EASE_BREATHE, DURATION } from '@/lib/motion';
import { cn } from '@/lib/cn';

const PROMPT_KEY = 'lumina.audio.promptDismissed';

export function MusicPlayer({ locale }: { locale: Locale }) {
  const music = useMusic();
  const [trayOpen, setTrayOpen] = useState(false);
  const [promptVisible, setPromptVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.localStorage.getItem(PROMPT_KEY);
  });
  const [dict, setDict] = useState<Dictionary | null>(null);

  useEffect(() => {
    let mounted = true;
    getDictionary(locale).then((d) => {
      if (mounted) setDict(d);
    });
    return () => {
      mounted = false;
    };
  }, [locale]);

  useEffect(() => {
    if (!promptVisible) return;
    const t = setTimeout(() => {
      setPromptVisible(false);
      try {
        window.localStorage.setItem(PROMPT_KEY, '1');
      } catch {}
    }, 6000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!trayOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTrayOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      if (!target.closest('[data-music-tray]') && !target.closest('[data-music-tray-trigger]')) {
        setTrayOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [trayOpen]);

  if (!dict) return null;

  return (
    <div
      className="fixed right-4 z-30 flex flex-col items-end gap-3 md:right-6"
      style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1rem)' }}
    >
      <AnimatePresence>
        {promptVisible && music.muted && (
          <motion.button
            onClick={() => {
              music.play();
              setPromptVisible(false);
              try {
                window.localStorage.setItem(PROMPT_KEY, '1');
              } catch {}
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: DURATION.medium, ease: EASE_BREATHE }}
            className="rounded-full border border-[color:var(--mist)] bg-[color:var(--ink-deep)]/80 px-4 py-2 text-xs tracking-wide backdrop-blur-xl"
          >
            {dict.music.enablePrompt}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {trayOpen && (
          <motion.div
            data-music-tray
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: DURATION.medium, ease: EASE_BREATHE }}
            className="w-64 rounded-2xl border border-[color:var(--mist)] bg-[color:var(--ink-deep)]/85 p-4 backdrop-blur-2xl"
          >
            <div className="mb-3 font-[family-name:var(--font-serif)] text-sm tracking-wide">
              {dict.music.trayHeading}
            </div>
            <ul className="mb-4 space-y-1">
              {music.tracks.map((t, i) => (
                <li key={t.id}>
                  <button
                    onClick={() => music.setTrack(i)}
                    className={cn(
                      'w-full rounded-md px-2 py-1.5 text-left text-sm transition-colors',
                      i === music.trackIndex
                        ? 'bg-[color:var(--mist)] text-[color:var(--pearl)]'
                        : 'text-[color:var(--pearl)]/70 hover:bg-[color:var(--mist)]/60',
                    )}
                  >
                    {locale === 'zh' ? t.titleZh : t.title}
                  </button>
                </li>
              ))}
            </ul>
            <label className="text-xs text-[color:var(--pearl)]/70">
              {dict.music.volume}
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={music.volume}
                onChange={(e) => music.setVolume(parseFloat(e.target.value))}
                className="mt-1 w-full accent-[color:var(--gold-champagne)]"
              />
            </label>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setTrayOpen((o) => !o)}
          data-music-tray-trigger
          aria-label={dict.music.trayHeading}
          aria-expanded={trayOpen}
          className="grid h-6 w-6 place-items-center rounded-full border border-[color:var(--mist)] bg-[color:var(--ink-deep)]/60 text-[10px] backdrop-blur-md"
        >
          ▴
        </button>
        <button
          onClick={music.toggle}
          aria-pressed={!music.muted}
          aria-label={music.muted ? dict.music.toggleAriaPlay : dict.music.toggleAriaPause}
          className={cn(
            'relative grid h-14 w-14 place-items-center rounded-full border bg-[color:var(--ink-deep)]/70 text-[color:var(--pearl)] backdrop-blur-2xl transition-all duration-700',
            music.muted
              ? 'border-[color:var(--mist)] shadow-none'
              : 'border-[color:var(--gold-champagne)]/60 shadow-[0_0_30px_rgba(212,178,125,0.35)]',
          )}
        >
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute inset-0 rounded-full',
              music.muted
                ? 'animate-[pulse_3s_ease-in-out_infinite] border border-[color:var(--pearl)]/15'
                : '',
            )}
          />
          {music.muted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 9h4l5-4v14l-5-4H5z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 5v14M10 5v14M16 5v14M20 5v14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
