import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Copy,
  Download,
  FolderKanban,
  Laptop,
  Monitor,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { content } from '@/data/content';
import { useTheme } from '@/lib/themeContext';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface PaletteItem {
  id: string;
  group: 'Pages' | 'Projects' | 'Writing' | 'Actions';
  label: string;
  subtitle?: string;
  keywords: string;
  icon: React.ElementType;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { setTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const go = (path: string) => {
      navigate(path);
      onClose();
    };

    const base: PaletteItem[] = [
      { id: 'page-home', group: 'Pages', label: 'Home', subtitle: 'Professional overview', keywords: 'home index start', icon: ArrowRight, run: () => go('/') },
      { id: 'page-projects', group: 'Pages', label: 'Projects', subtitle: 'Flagship case studies & archive', keywords: 'projects work portfolio', icon: FolderKanban, run: () => go('/projects') },
      { id: 'page-about', group: 'Pages', label: 'About', subtitle: 'Background & engineering approach', keywords: 'about bio philosophy', icon: User, run: () => go('/about') },
      { id: 'page-exp', group: 'Pages', label: 'Experience & Education', subtitle: 'Roles, degrees & certifications', keywords: 'experience education certifications work', icon: User, run: () => go('/experience') },
      { id: 'page-resume', group: 'Pages', label: 'Resume', subtitle: 'Overview & PDF download', keywords: 'resume cv pdf', icon: Download, run: () => go('/resume') },
      { id: 'page-writing', group: 'Pages', label: 'Writing', subtitle: 'Technical articles & guides', keywords: 'writing blog articles linkedin', icon: BookOpen, run: () => go('/writing') },
      { id: 'page-contact', group: 'Pages', label: 'Contact', subtitle: 'Form & email fallback', keywords: 'contact email message hire', icon: ArrowRight, run: () => go('/contact') },
      { id: 'page-desktop', group: 'Pages', label: 'Omarchy Workstation', subtitle: 'Interactive desktop mode', keywords: 'desktop os omarchy terminal workstation', icon: Monitor, run: () => go('/desktop') },
    ];

    const projectItems: PaletteItem[] = content.projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Projects',
      label: p.title,
      subtitle: p.featured ? `Case study · ${p.statusLabel}` : `${p.category} · ${p.language}`,
      keywords: `${p.title} ${p.tagline} ${p.tech.join(' ')} ${p.category}`,
      icon: FolderKanban,
      run: () => {
        if (p.featured) {
          go(`/projects/${p.slug}`);
        } else {
          go(`/projects?q=${encodeURIComponent(p.title)}`);
        }
      },
    }));

    const writingItems: PaletteItem[] = content.writing.slice(0, 8).map((w) => ({
      id: `write-${w.id}`,
      group: 'Writing',
      label: w.title,
      subtitle: `${w.topic} · External (LinkedIn)`,
      keywords: `${w.title} ${w.tags.join(' ')} ${w.topic}`,
      icon: BookOpen,
      run: () => {
        window.open(w.url, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    const actions: PaletteItem[] = [
      { id: 'act-dark', group: 'Actions', label: 'Theme: Dark', subtitle: 'Use dark emerald palette', keywords: 'theme dark mode', icon: Moon, run: () => { setTheme('dark'); onClose(); } },
      { id: 'act-light', group: 'Actions', label: 'Theme: Light', subtitle: 'Use light crisp palette', keywords: 'theme light mode', icon: Sun, run: () => { setTheme('light'); onClose(); } },
      { id: 'act-system', group: 'Actions', label: 'Theme: System', subtitle: 'Follow OS preference', keywords: 'theme system auto', icon: Laptop, run: () => { setTheme('system'); onClose(); } },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        subtitle: content.profile.email,
        keywords: 'copy email mail',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(content.profile.email).then(
            () => toast.success('Email copied to clipboard'),
            () => toast.error('Copy failed — please copy from Contact page')
          );
          onClose();
        },
      },
    ];

    return [...base, ...projectItems, ...writingItems, ...actions];
  }, [navigate, onClose, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    } else if (prevFocusRef.current) {
      prevFocusRef.current.focus();
      prevFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      const dialog = e.currentTarget;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={handleKeyDown}
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border-strong bg-card shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search size={16} aria-hidden="true" className="text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project, article, or theme..."
            aria-label="Search commands, projects, and pages"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground hover:text-foreground"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[48vh] overflow-y-auto p-2 pb-3 space-y-0.5" role="listbox" aria-label="Command results">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              No matches for “{query}”.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                    isSelected
                      ? 'bg-accent-soft text-foreground'
                      : 'text-foreground/85 hover:bg-muted/70'
                  )}
                >
                  <Icon
                    size={16}
                    aria-hidden="true"
                    className={cn('shrink-0', isSelected ? 'text-primary' : 'text-muted-foreground')}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{item.label}</div>
                    {item.subtitle && (
                      <div className="truncate text-xs text-muted-foreground">{item.subtitle}</div>
                    )}
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-muted/40 px-4 py-2 font-mono text-[11px] text-muted-foreground">
          <span>↑↓ navigate · ↵ select · esc close</span>
          <span>{filtered.length} results</span>
        </div>
      </div>
    </div>
  );
};
