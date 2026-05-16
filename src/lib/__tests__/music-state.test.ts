import { describe, it, expect } from 'vitest';
import { musicReducer, initialMusicState } from '../music-state';

describe('musicReducer', () => {
  it('PLAY sets muted=false', () => {
    const next = musicReducer({ ...initialMusicState, muted: true }, { type: 'PLAY' });
    expect(next.muted).toBe(false);
  });

  it('PAUSE sets muted=true', () => {
    const next = musicReducer({ ...initialMusicState, muted: false }, { type: 'PAUSE' });
    expect(next.muted).toBe(true);
  });

  it('TOGGLE flips muted', () => {
    expect(musicReducer({ ...initialMusicState, muted: false }, { type: 'TOGGLE' }).muted).toBe(
      true,
    );
    expect(musicReducer({ ...initialMusicState, muted: true }, { type: 'TOGGLE' }).muted).toBe(
      false,
    );
  });

  it('SET_VOLUME clamps to [0, 1]', () => {
    expect(musicReducer(initialMusicState, { type: 'SET_VOLUME', value: 1.5 }).volume).toBe(1);
    expect(musicReducer(initialMusicState, { type: 'SET_VOLUME', value: -0.5 }).volume).toBe(0);
    expect(musicReducer(initialMusicState, { type: 'SET_VOLUME', value: 0.6 }).volume).toBeCloseTo(
      0.6,
    );
  });

  it('SET_TRACK updates trackIndex modulo total', () => {
    expect(
      musicReducer(initialMusicState, { type: 'SET_TRACK', index: 0, total: 3 }).trackIndex,
    ).toBe(0);
    expect(
      musicReducer(initialMusicState, { type: 'SET_TRACK', index: 4, total: 3 }).trackIndex,
    ).toBe(1);
    expect(
      musicReducer(initialMusicState, { type: 'SET_TRACK', index: -1, total: 3 }).trackIndex,
    ).toBe(2);
  });
});
