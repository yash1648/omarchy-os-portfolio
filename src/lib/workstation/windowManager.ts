export type WindowId =
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'blog'
  | 'terminal'
  | 'contact';

export type SnapMode = 'none' | 'left' | 'right';

export interface WindowMeta {
  id: WindowId;
  label: string;
  title: string;
  defaultWidth: number;
  defaultHeight: number;
  defaultX: number;
  defaultY: number;
}

export interface WindowState {
  id: WindowId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  snap: SnapMode;
  zIndex: number;
  x: number;
  y: number;
}

export interface WindowManagerState {
  windows: WindowState[];
  topZ: number;
}

export const WINDOW_META: Record<WindowId, WindowMeta> = {
  about: { id: 'about', label: 'About', title: '~/about.md', defaultWidth: 660, defaultHeight: 520, defaultX: 80, defaultY: 64 },
  projects: { id: 'projects', label: 'Projects', title: '~/projects', defaultWidth: 840, defaultHeight: 580, defaultX: 120, defaultY: 56 },
  skills: { id: 'skills', label: 'Capabilities', title: '~/capabilities.json', defaultWidth: 680, defaultHeight: 540, defaultX: 160, defaultY: 72 },
  experience: { id: 'experience', label: 'Experience', title: '~/experience', defaultWidth: 680, defaultHeight: 560, defaultX: 110, defaultY: 68 },
  blog: { id: 'blog', label: 'Writing', title: '~/writing', defaultWidth: 640, defaultHeight: 520, defaultX: 190, defaultY: 80 },
  terminal: { id: 'terminal', label: 'Terminal', title: 'omarchy — zsh', defaultWidth: 740, defaultHeight: 470, defaultX: 150, defaultY: 90 },
  contact: { id: 'contact', label: 'Contact', title: '~/contact', defaultWidth: 560, defaultHeight: 560, defaultX: 210, defaultY: 64 },
};

export const WINDOW_IDS: WindowId[] = [
  'about',
  'projects',
  'skills',
  'experience',
  'blog',
  'terminal',
  'contact',
];

export const SYSTEM_BAR_HEIGHT = 44;
export const DOCK_RESERVE_HEIGHT = 88;
export const STORAGE_KEY = 'yb-workstation-state-v2';

export function createInitialState(): WindowManagerState {
  return {
    topZ: 10,
    windows: WINDOW_IDS.map((id) => ({
      id,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      snap: 'none',
      zIndex: 1,
      x: WINDOW_META[id].defaultX,
      y: WINDOW_META[id].defaultY,
    })),
  };
}

export function clampWindowPosition(
  x: number,
  y: number,
  width: number,
  viewportW: number,
  viewportH: number
): { x: number; y: number } {
  const safeW = Math.max(320, viewportW);
  const safeH = Math.max(480, viewportH);
  const effectiveWidth = Math.min(width, safeW - 24);
  const maxX = Math.max(12, safeW - effectiveWidth - 12);
  const maxY = Math.max(SYSTEM_BAR_HEIGHT + 8, safeH - DOCK_RESERVE_HEIGHT - 120);
  return {
    x: Math.round(Math.max(12, Math.min(maxX, x))),
    y: Math.round(Math.max(SYSTEM_BAR_HEIGHT + 8, Math.min(maxY, y))),
  };
}

export function getActiveWindowId(state: WindowManagerState): WindowId | null {
  const visible = state.windows
    .filter((w) => w.isOpen && !w.isMinimized)
    .sort((a, b) => b.zIndex - a.zIndex);
  return visible[0]?.id ?? null;
}

export type WindowAction =
  | { type: 'OPEN'; id: WindowId }
  | { type: 'CLOSE'; id: WindowId }
  | { type: 'MINIMIZE'; id: WindowId }
  | { type: 'TOGGLE_MAXIMIZE'; id: WindowId }
  | { type: 'FOCUS'; id: WindowId }
  | { type: 'MOVE'; id: WindowId; x: number; y: number; viewportW: number; viewportH: number }
  | { type: 'SNAP'; id: WindowId; snap: SnapMode }
  | { type: 'RESET' };

export function windowReducer(state: WindowManagerState, action: WindowAction): WindowManagerState {
  switch (action.type) {
    case 'OPEN': {
      const nextZ = state.topZ + 1;
      return {
        topZ: nextZ,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, isOpen: true, isMinimized: false, zIndex: nextZ } : w
        ),
      };
    }
    case 'CLOSE':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id
            ? { ...w, isOpen: false, isMinimized: false, isMaximized: false, snap: 'none' }
            : w
        ),
      };
    case 'MINIMIZE':
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, isMinimized: true } : w
        ),
      };
    case 'TOGGLE_MAXIMIZE': {
      const nextZ = state.topZ + 1;
      return {
        topZ: nextZ,
        windows: state.windows.map((w) =>
          w.id === action.id
            ? { ...w, isMaximized: !w.isMaximized, snap: 'none', zIndex: nextZ }
            : w
        ),
      };
    }
    case 'FOCUS': {
      const target = state.windows.find((w) => w.id === action.id);
      if (!target || (target.zIndex === state.topZ && !target.isMinimized)) {
        return state;
      }
      const nextZ = state.topZ + 1;
      return {
        topZ: nextZ,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, isMinimized: false, zIndex: nextZ } : w
        ),
      };
    }
    case 'MOVE': {
      const meta = WINDOW_META[action.id];
      const clamped = clampWindowPosition(
        action.x,
        action.y,
        meta.defaultWidth,
        action.viewportW,
        action.viewportH
      );
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, x: clamped.x, y: clamped.y, snap: 'none', isMaximized: false } : w
        ),
      };
    }
    case 'SNAP': {
      const nextZ = state.topZ + 1;
      return {
        topZ: nextZ,
        windows: state.windows.map((w) =>
          w.id === action.id
            ? { ...w, snap: w.snap === action.snap ? 'none' : action.snap, isMaximized: false, zIndex: nextZ }
            : w
        ),
      };
    }
    case 'RESET':
      return createInitialState();
    default:
      return state;
  }
}

export function hydrateWindowState(raw: unknown): WindowManagerState {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object') return base;
  const candidate = raw as { windows?: unknown; topZ?: unknown };
  if (!Array.isArray(candidate.windows)) return base;

  const byId = new Map<WindowId, WindowState>();
  for (const item of candidate.windows) {
    if (!item || typeof item !== 'object') continue;
    const w = item as Partial<WindowState>;
    if (!w.id || !(w.id in WINDOW_META)) continue;
    const meta = WINDOW_META[w.id];
    byId.set(w.id, {
      id: w.id,
      isOpen: Boolean(w.isOpen),
      isMinimized: Boolean(w.isMinimized),
      isMaximized: Boolean(w.isMaximized),
      snap: w.snap === 'left' || w.snap === 'right' ? w.snap : 'none',
      zIndex: typeof w.zIndex === 'number' && Number.isFinite(w.zIndex) ? w.zIndex : 1,
      x: typeof w.x === 'number' && Number.isFinite(w.x) ? w.x : meta.defaultX,
      y: typeof w.y === 'number' && Number.isFinite(w.y) ? w.y : meta.defaultY,
    });
  }

  const windows = WINDOW_IDS.map((id) => byId.get(id) ?? base.windows.find((w) => w.id === id)!);
  const maxZ = windows.reduce((acc, w) => Math.max(acc, w.zIndex), 10);
  return {
    windows,
    topZ: typeof candidate.topZ === 'number' && candidate.topZ >= maxZ ? candidate.topZ : maxZ,
  };
}
