export interface MusicState {
  muted: boolean;
  volume: number;
  trackIndex: number;
}

export const initialMusicState: MusicState = {
  muted: true,
  volume: 0.35,
  trackIndex: 0,
};

export type MusicAction =
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'TOGGLE' }
  | { type: 'SET_VOLUME'; value: number }
  | { type: 'SET_TRACK'; index: number; total: number };

export function musicReducer(state: MusicState, action: MusicAction): MusicState {
  switch (action.type) {
    case 'PLAY':
      return { ...state, muted: false };
    case 'PAUSE':
      return { ...state, muted: true };
    case 'TOGGLE':
      return { ...state, muted: !state.muted };
    case 'SET_VOLUME':
      return { ...state, volume: Math.max(0, Math.min(1, action.value)) };
    case 'SET_TRACK': {
      const n = ((action.index % action.total) + action.total) % action.total;
      return { ...state, trackIndex: n };
    }
  }
}
