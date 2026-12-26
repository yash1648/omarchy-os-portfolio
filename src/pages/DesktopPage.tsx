import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Cpu,
  FolderKanban,
  Laptop,
  Mail,
  Moon,
  RotateCcw,
  SquareTerminal,
  Sun,
  User,
} from 'lucide-react';
import { BrandMark } from '@/components/brand/BrandMark';
import { DesktopWindow } from '@/components/workstation/DesktopWindow';
import { TerminalApp } from '@/components/workstation/TerminalApp';
import {
  AboutApp,
  BlogApp,
  ContactApp,
  ExperienceApp,
  ProjectsApp,
  SkillsApp,
} from '@/components/workstation/WorkstationApps';
import { content } from '@/data/content';
import { readSessionFlag, readStorage, writeSessionFlag, writeStorage } from '@/lib/preferences';
import { usePageMeta } from '@/lib/seo';
import { useTheme } from '@/lib/themeContext';
import { cn } from '@/lib/utils';
import {
  createInitialState,
  getActiveWindowId,
  hydrateWindowState,
  STORAGE_KEY,
  WINDOW_META,
  windowReducer,
  type WindowId,
} from '@/lib/workstation/windowManager';

const BOOT_SESSION_KEY = 'yb-omarchy-boot-seen';

const dockEntries: { id: WindowId; label: string; icon: React.ElementType; summary: string }[] = [
  { id: 'about', label: 'About', icon: User, summary: 'Bio & focus areas' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, summary: 'Flagship & archive' },
  { id: 'skills', label: 'Capabilities', icon: Cpu, summary: 'Evidence-backed skills' },
  { id: 'experience', label: 'Experience', icon: Briefcase, summary: 'Roles & education' },
  { id: 'blog', label: 'Writing', icon: BookOpen, summary: '16 technical guides' },
  { id: 'terminal', label: 'Terminal', icon: SquareTerminal, summary: 'Simulated shell' },
  { id: 'contact', label: 'Contact', icon: Mail, summary: 'Message & links' },
];

function useViewport() {
  const [size, setSize] = useState(() => ({
    w: typeof window === 'undefined' ? 1280 : window.innerWidth,
    h: typeof window === 'undefined' ? 800 : window.innerHeight,
  }));
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}

function useLiveClock(): string {
  const format = (d: Date) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  const [time, setTime] = useState(() => format(new Date()));
  useEffect(() => {
    const id = window.setInterval(() => setTime(format(new Date())), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export const DesktopPage: React.FC = () => {
  usePageMeta({
    title: 'Omarchy Workstation',
    description:
      'Interactive Omarchy-inspired Linux desktop portfolio with draggable windows, keyboard navigation and a simulated terminal.',
    canonicalPath: '/desktop',
  });

  const { theme, cycleTheme } = useTheme();
  const { w: viewportW, h: viewportH } = useViewport();
  const isMobile = viewportW < 768;
  const clock = useLiveClock();

  const [state, dispatch] = useReducer(windowReducer, undefined, () => {
    const stored = readStorage<unknown>(STORAGE_KEY, null);
    return stored ? hydrateWindowState(stored) : createInitialState();
  });

  const [showBoot, setShowBoot] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return false;
    return !readSessionFlag(BOOT_SESSION_KEY);
  });

  const triggerRefs = useRef<Partial<Record<WindowId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    writeStorage(STORAGE_KEY, state);
  }, [state]);

  useEffect(() => {
    if (!showBoot) return undefined;
    const id = window.setTimeout(() => {
      setShowBoot(false);
      writeSessionFlag(BOOT_SESSION_KEY);
    }, 900);
    return () => window.clearTimeout(id);
  }, [showBoot]);

  const dismissBoot = () => {
    setShowBoot(false);
    writeSessionFlag(BOOT_SESSION_KEY);
  };

  const openWindow = useCallback((id: WindowId) => {
    dispatch({ type: 'OPEN', id });
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    dispatch({ type: 'CLOSE', id });
    window.setTimeout(() => triggerRefs.current[id]?.focus(), 0);
  }, []);

  const activeWindowId = getActiveWindowId(state);
  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Laptop;

  const renderApp = (id: WindowId) => {
    switch (id) {
      case 'about': return <AboutApp />;
      case 'projects': return <ProjectsApp />;
      case 'skills': return <SkillsApp />;
      case 'experience': return <ExperienceApp />;
      case 'blog': return <BlogApp />;
      case 'terminal': return <TerminalApp onOpenWindow={openWindow} />;
      case 'contact': return <ContactApp />;
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* Subtle architectural wallpaper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_30%,hsl(var(--primary)/0.09),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:48px_48px]"
      />

      {/* System Bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-11 items-center justify-between gap-2 border-b border-border bg-card/90 px-3 sm:px-4 backdrop-blur-md">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 font-mono text-xs text-foreground hover:border-primary/40 hover:text-primary transition-colors shrink-0"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span className="hidden sm:inline">Portfolio</span>
          </Link>
          <BrandMark size={22} className="hidden sm:inline-flex" />
          <span className="truncate font-mono text-xs font-medium text-muted-foreground">
            {activeWindowId ? WINDOW_META[activeWindowId].title : 'omarchy-os'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => dispatch({ type: 'RESET' })}
            aria-label="Reset window layout"
            title="Reset window layout"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <RotateCcw size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Switch theme (current: ${theme})`}
            title={`Switch theme (current: ${theme})`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <ThemeIcon size={14} aria-hidden="true" />
          </button>
          <time
            aria-label="Current local time"
            className="rounded-md border border-border bg-background px-2 py-1 font-mono text-xs text-foreground tabular-nums"
          >
            {clock}
          </time>
        </div>
      </header>

      {/* Desktop Canvas Launcher (always immediately usable) */}
      <main
        aria-label="Omarchy Workstation desktop"
        className="absolute inset-x-0 top-11 bottom-20 overflow-y-auto px-4 py-8 sm:px-8 sm:py-12"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center space-y-6">
          <BrandMark size={52} />
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {content.profile.name}
            </h1>
            <p className="font-mono text-xs sm:text-sm text-primary">
              Omarchy Workstation 2.0 · Interactive Mode
            </p>
            <p className="mx-auto max-w-lg text-xs sm:text-sm text-muted-foreground">
              Choose an application below or use the dock. On small screens, apps open as
              full-height accessible panels. Press Escape to close the active window.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 pt-2">
            {dockEntries.map((entry) => {
              const Icon = entry.icon;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => openWindow(entry.id)}
                  className={cn(
                    'flex flex-col items-start gap-2 rounded-xl border border-border bg-card/85 p-4 text-left transition-colors hover:border-primary/40 hover:bg-card',
                    entry.id === 'terminal' && 'lg:col-span-2'
                  )}
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-primary">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{entry.label}</div>
                    <div className="text-[11px] text-muted-foreground">{entry.summary}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Open Windows */}
      {state.windows.map((win) => (
        <DesktopWindow
          key={win.id}
          win={win}
          isActive={win.id === activeWindowId}
          isMobile={isMobile}
          viewportW={viewportW}
          viewportH={viewportH}
          onFocus={() => dispatch({ type: 'FOCUS', id: win.id })}
          onClose={() => closeWindow(win.id)}
          onMinimize={() => dispatch({ type: 'MINIMIZE', id: win.id })}
          onToggleMaximize={() => dispatch({ type: 'TOGGLE_MAXIMIZE', id: win.id })}
          onMove={(x, y) => dispatch({ type: 'MOVE', id: win.id, x, y, viewportW, viewportH })}
          onSnap={(snap) => dispatch({ type: 'SNAP', id: win.id, snap })}
        >
          {renderApp(win.id)}
        </DesktopWindow>
      ))}

      {/* Accessible Labeled Dock */}
      <nav
        aria-label="Workstation application dock"
        className="fixed bottom-3 left-1/2 z-50 -translate-x-1/2 max-w-[calc(100vw-1rem)]"
      >
        <div className="flex items-center gap-1 overflow-x-auto rounded-2xl border border-border-strong bg-card/90 p-1.5 backdrop-blur-md shadow-xl">
          {dockEntries.map((entry) => {
            const Icon = entry.icon;
            const wState = state.windows.find((w) => w.id === entry.id)!;
            const isOpen = wState.isOpen;
            const isActive = entry.id === activeWindowId;
            return (
              <button
                key={entry.id}
                ref={(el) => {
                  triggerRefs.current[entry.id] = el;
                }}
                type="button"
                onClick={() => {
                  if (isActive) dispatch({ type: 'MINIMIZE', id: entry.id });
                  else openWindow(entry.id);
                }}
                aria-label={
                  isOpen
                    ? `${entry.label} (${wState.isMinimized ? 'minimized' : isActive ? 'active' : 'open'})`
                    : `Open ${entry.label}`
                }
                aria-pressed={isActive}
                className={cn(
                  'relative flex h-12 min-w-[44px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl px-2.5 text-[10px] font-mono transition-colors',
                  isActive
                    ? 'bg-accent-soft text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <Icon size={18} aria-hidden="true" />
                <span className="hidden sm:inline leading-none">{entry.label}</span>
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute bottom-1 h-1 w-1 rounded-full',
                      isActive ? 'bg-primary' : 'bg-muted-foreground'
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Optional, non-blocking, immediately skippable boot splash (max 0.9s once per session) */}
      {showBoot && (
        <div
          role="status"
          aria-label="Starting Omarchy Workstation"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95 p-6 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-xl border border-border-strong bg-card p-6 font-mono text-xs space-y-3">
            <p className="text-primary">[  OK  ] Loading Omarchy Workstation 2.0</p>
            <p className="text-muted-foreground">[  OK  ] Syncing canonical portfolio content</p>
            <p className="text-muted-foreground">[  OK  ] Starting window manager</p>
            <button
              type="button"
              onClick={dismissBoot}
              className="mt-3 inline-flex h-9 items-center rounded-md border border-primary/40 bg-accent-soft px-3 text-xs text-primary hover:bg-primary/20"
            >
              Skip intro
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DesktopPage;
