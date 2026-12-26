import { describe, expect, it } from 'vitest';
import {
  clampWindowPosition,
  createInitialState,
  getActiveWindowId,
  hydrateWindowState,
  windowReducer,
} from '@/lib/workstation/windowManager';

describe('window manager reducer', () => {
  it('opens windows and increments z-index focus order', () => {
    let state = createInitialState();
    state = windowReducer(state, { type: 'OPEN', id: 'about' });
    expect(getActiveWindowId(state)).toBe('about');

    state = windowReducer(state, { type: 'OPEN', id: 'terminal' });
    expect(getActiveWindowId(state)).toBe('terminal');

    state = windowReducer(state, { type: 'FOCUS', id: 'about' });
    expect(getActiveWindowId(state)).toBe('about');
  });

  it('minimizes, restores, maximizes and closes windows cleanly', () => {
    let state = windowReducer(createInitialState(), { type: 'OPEN', id: 'projects' });
    state = windowReducer(state, { type: 'MINIMIZE', id: 'projects' });
    expect(getActiveWindowId(state)).toBeNull();

    state = windowReducer(state, { type: 'OPEN', id: 'projects' });
    expect(getActiveWindowId(state)).toBe('projects');

    state = windowReducer(state, { type: 'TOGGLE_MAXIMIZE', id: 'projects' });
    expect(state.windows.find((w) => w.id === 'projects')?.isMaximized).toBe(true);

    state = windowReducer(state, { type: 'CLOSE', id: 'projects' });
    const closed = state.windows.find((w) => w.id === 'projects')!;
    expect(closed.isOpen).toBe(false);
    expect(closed.isMaximized).toBe(false);
    expect(closed.snap).toBe('none');
  });

  it('toggles snap left/right and clamps move coordinates inside viewport', () => {
    let state = windowReducer(createInitialState(), { type: 'OPEN', id: 'about' });
    state = windowReducer(state, { type: 'SNAP', id: 'about', snap: 'left' });
    expect(state.windows.find((w) => w.id === 'about')?.snap).toBe('left');

    state = windowReducer(state, { type: 'SNAP', id: 'about', snap: 'left' });
    expect(state.windows.find((w) => w.id === 'about')?.snap).toBe('none');

    state = windowReducer(state, { type: 'MOVE', id: 'about', x: -500, y: -500, viewportW: 1280, viewportH: 800 });
    const moved = state.windows.find((w) => w.id === 'about')!;
    expect(moved.x).toBeGreaterThanOrEqual(12);
    expect(moved.y).toBeGreaterThanOrEqual(52);

    const clamped = clampWindowPosition(5000, 5000, 660, 1280, 800);
    expect(clamped.x).toBeLessThanOrEqual(1280 - 660);
    expect(clamped.y).toBeLessThanOrEqual(800 - 88);
  });

  it('safely hydrates corrupted persisted window state', () => {
    const recovered = hydrateWindowState({ bad: true, windows: [{ id: 'nope' }, { id: 'about', isOpen: true, zIndex: 'nan' }] });
    expect(recovered.windows).toHaveLength(7);
    expect(recovered.windows.find((w) => w.id === 'about')?.isOpen).toBe(true);
    expect(recovered.windows.find((w) => w.id === 'about')?.zIndex).toBe(1);
  });
});
