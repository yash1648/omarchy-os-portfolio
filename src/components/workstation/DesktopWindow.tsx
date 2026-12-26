import React, { useEffect, useRef } from 'react';
import { Maximize2, Minimize2, Minus, PanelLeft, PanelRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DOCK_RESERVE_HEIGHT,
  SYSTEM_BAR_HEIGHT,
  WINDOW_META,
  type SnapMode,
  type WindowState,
} from '@/lib/workstation/windowManager';

interface DesktopWindowProps {
  win: WindowState;
  isActive: boolean;
  isMobile: boolean;
  viewportW: number;
  viewportH: number;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onMove: (x: number, y: number) => void;
  onSnap: (snap: SnapMode) => void;
  children: React.ReactNode;
}

export const DesktopWindow: React.FC<DesktopWindowProps> = ({
  win,
  isActive,
  isMobile,
  viewportW,
  viewportH,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  onSnap,
  children,
}) => {
  const meta = WINDOW_META[win.id];
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (win.isOpen && !win.isMinimized && isActive) {
      const el = windowRef.current;
      if (el && !el.contains(document.activeElement)) {
        el.focus({ preventScroll: true });
      }
    }
  }, [win.isOpen, win.isMinimized, isActive]);

  if (!win.isOpen || win.isMinimized) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || win.isMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX: win.x, origY: win.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    onMove(dragRef.current.origX + dx, dragRef.current.origY + dy);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
    }
  };

  const effectiveWidth = Math.min(meta.defaultWidth, Math.max(300, viewportW - 24));
  const effectiveHeight = Math.min(
    meta.defaultHeight,
    Math.max(320, viewportH - SYSTEM_BAR_HEIGHT - DOCK_RESERVE_HEIGHT - 16)
  );

  const desktopStyle: React.CSSProperties = isMobile
    ? {
        zIndex: win.zIndex,
        top: SYSTEM_BAR_HEIGHT,
        bottom: DOCK_RESERVE_HEIGHT - 16,
        left: 0,
        right: 0,
      }
    : win.isMaximized
      ? {
          zIndex: win.zIndex,
          top: SYSTEM_BAR_HEIGHT + 8,
          bottom: DOCK_RESERVE_HEIGHT,
          left: 12,
          right: 12,
        }
      : win.snap === 'left'
        ? {
            zIndex: win.zIndex,
            top: SYSTEM_BAR_HEIGHT + 8,
            bottom: DOCK_RESERVE_HEIGHT,
            left: 12,
            width: 'calc(50% - 18px)',
          }
        : win.snap === 'right'
          ? {
              zIndex: win.zIndex,
              top: SYSTEM_BAR_HEIGHT + 8,
              bottom: DOCK_RESERVE_HEIGHT,
              right: 12,
              width: 'calc(50% - 18px)',
            }
          : {
              zIndex: win.zIndex,
              left: Math.max(12, Math.min(viewportW - effectiveWidth - 12, win.x)),
              top: Math.max(SYSTEM_BAR_HEIGHT + 8, Math.min(viewportH - DOCK_RESERVE_HEIGHT - 120, win.y)),
              width: effectiveWidth,
              height: effectiveHeight,
            };

  return (
    <div
      ref={windowRef}
      role="dialog"
      aria-label={`${meta.label} window`}
      tabIndex={-1}
      onMouseDown={onFocus}
      onKeyDown={handleKeyDown}
      style={desktopStyle}
      className={cn(
        'fixed flex flex-col overflow-hidden border bg-card/95 backdrop-blur-md shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        isMobile ? 'rounded-none border-x-0' : 'rounded-xl',
        isActive ? 'border-border-strong' : 'border-border opacity-95'
      )}
    >
      {/* Title bar drag handle */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={cn(
          'flex h-11 shrink-0 items-center justify-between gap-2 border-b border-border bg-surface-elevated/90 px-3 select-none',
          !isMobile && !win.isMaximized && 'cursor-grab active:cursor-grabbing'
        )}
      >
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${meta.label}`}
            title={`Close ${meta.label}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/15 hover:text-destructive transition-colors"
          >
            <X size={14} aria-hidden="true" />
          </button>
          <span className="truncate font-mono text-xs font-medium text-foreground">
            {meta.title}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {!isMobile && (
            <>
              <button
                type="button"
                onClick={() => onSnap('left')}
                aria-label={`Snap ${meta.label} left`}
                aria-pressed={win.snap === 'left'}
                title="Snap left"
                className={cn(
                  'inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors',
                  win.snap === 'left'
                    ? 'bg-accent-soft text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <PanelLeft size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSnap('right')}
                aria-label={`Snap ${meta.label} right`}
                aria-pressed={win.snap === 'right'}
                title="Snap right"
                className={cn(
                  'inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors',
                  win.snap === 'right'
                    ? 'bg-accent-soft text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <PanelRight size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onMinimize}
                aria-label={`Minimize ${meta.label}`}
                title="Minimize"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onToggleMaximize}
                aria-label={win.isMaximized ? `Restore ${meta.label}` : `Maximize ${meta.label}`}
                title={win.isMaximized ? 'Restore' : 'Maximize'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                {win.isMaximized ? <Minimize2 size={13} aria-hidden="true" /> : <Maximize2 size={13} aria-hidden="true" />}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5">{children}</div>
    </div>
  );
};
