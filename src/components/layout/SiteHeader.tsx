import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Monitor, Moon, Search, Sun, Laptop, X } from 'lucide-react';
import { BrandMark } from '@/components/brand/BrandMark';
import { useTheme } from '@/lib/themeContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/writing', label: 'Writing' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

interface SiteHeaderProps {
  onOpenPalette: () => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ onOpenPalette }) => {
  const { theme, cycleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Laptop;
  const themeLabel = `Switch theme (current: ${theme})`;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background shrink-0"
        >
          <BrandMark size={28} withWordmark subtitle="Backend · Systems · AI" />
          <span className="sr-only"> — Home</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-accent-soft text-primary'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-auto items-center justify-center gap-2 rounded-lg border border-border bg-card px-0 sm:px-3 text-xs font-mono text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <Search size={14} aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <span className="sr-only">commands and projects (Ctrl+K)</span>
            <kbd aria-hidden="true" className="hidden sm:inline-block rounded border border-border bg-muted px-1.5 py-0.5 text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={cycleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <ThemeIcon size={16} aria-hidden="true" />
          </button>

          <Link
            to="/desktop"
            className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-lg border border-primary/35 bg-accent-soft px-3 text-xs font-mono font-medium text-primary transition-colors hover:bg-primary/20"
          >
            <Monitor size={14} aria-hidden="true" />
            <span>Omarchy OS</span>
          </Link>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 lg:hidden items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-border bg-card px-4 py-4 space-y-1"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-accent-soft text-primary'
                    : 'text-foreground/85 hover:bg-muted'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/desktop"
            className="mt-2 flex min-h-[44px] items-center gap-2 rounded-lg border border-primary/35 bg-accent-soft px-3 text-sm font-mono font-medium text-primary"
          >
            <Monitor size={16} aria-hidden="true" />
            Launch Omarchy Workstation
          </Link>
        </nav>
      )}
    </header>
  );
};
