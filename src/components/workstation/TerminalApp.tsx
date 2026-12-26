import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { content, flagshipProjects } from '@/data/content';
import { useTheme, type ThemePreference } from '@/lib/theme';
import { WINDOW_IDS, type WindowId } from '@/lib/workstation/windowManager';

interface TerminalLine {
  id: number;
  type: 'input' | 'output';
  content: string;
}

export interface TerminalCommandContext {
  openWindow: (id: WindowId) => void;
  navigate: (path: string) => void;
  setTheme: (theme: ThemePreference) => void;
}

export const TERMINAL_COMMANDS = [
  'help',
  'about',
  'whoami',
  'ls',
  'projects',
  'capabilities',
  'skills',
  'experience',
  'education',
  'certs',
  'writing',
  'contact',
  'social',
  'resume',
  'neofetch',
  'open',
  'case-study',
  'theme',
  'portfolio',
  'clear',
];

export function executeTerminalCommand(
  rawInput: string,
  ctx: TerminalCommandContext
): { output: string; clear?: boolean } {
  const trimmed = rawInput.trim();
  if (!trimmed) return { output: '' };

  const [cmdRaw, ...args] = trimmed.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = args.join(' ').toLowerCase();

  switch (cmd) {
    case 'help':
      return {
        output: `Omarchy Shell (simulated, safe read-only environment)

Commands:
  help                 Show this command reference
  about                Developer bio & focus areas
  whoami               Print identity
  ls                   List available sections & flagship projects
  projects             List flagship & archive projects
  case-study <slug>    Open a flagship case study (omawall, career-scout-mcp, reelforge, brain-mcp)
  skills|capabilities  Show evidence-backed capability groups
  experience           Show verified work history
  education            Show academic record
  certs                Show verified certifications
  writing              Show recent technical articles
  contact|social       Show email and profile links
  resume               Navigate to the printable resume page
  open <app>           Open workstation app (${WINDOW_IDS.join(', ')})
  theme <mode>         Switch theme (dark, light, system)
  portfolio            Return to the professional portfolio (/)
  neofetch             System summary
  clear                Clear terminal output (or Ctrl+L)`,
      };
    case 'whoami':
      return { output: `${content.profile.name} — ${content.profile.positioning}` };
    case 'about':
      return { output: `${content.profile.name}\n${content.profile.location}\n\n${content.profile.bio.join('\n\n')}` };
    case 'ls':
      return {
        output: `apps/      ${WINDOW_IDS.join('  ')}\nflagship/  ${flagshipProjects.map((p) => p.slug).join('  ')}\nfiles/     resume.pdf  contact.txt`,
      };
    case 'projects':
      return {
        output: [
          '== Flagship Case Studies ==',
          ...flagshipProjects.map((p) => `  ▸ ${p.title} [${p.statusLabel}] — ${p.slug}\n    ${p.github}`),
          '',
          '== Archive Repositories ==',
          ...content.projects
            .filter((p) => !p.featured)
            .map((p) => `  · ${p.title} (${p.language}) — ${p.github}`),
        ].join('\n'),
      };
    case 'case-study': {
      if (!arg) {
        return {
          output: `Usage: case-study <slug>\nAvailable: ${flagshipProjects.map((p) => p.slug).join(', ')}`,
        };
      }
      const match = flagshipProjects.find((p) => p.slug === arg);
      if (!match) {
        return {
          output: `Unknown case study: ${arg}\nAvailable: ${flagshipProjects.map((p) => p.slug).join(', ')}`,
        };
      }
      ctx.navigate(`/projects/${match.slug}`);
      return { output: `Opening /projects/${match.slug}...` };
    }
    case 'skills':
    case 'capabilities':
      return {
        output: content.capabilities
          .map((g) => `[${g.title}]\n  ${g.skills.join(', ')}\n  Evidence: ${g.evidenceSlugs.join(', ')}`)
          .join('\n\n'),
      };
    case 'experience':
      return {
        output: content.experience
          .map((e) => `▸ ${e.role} @ ${e.company} (${e.duration} · ${e.mode})\n${e.achievements.map((a) => `  - ${a}`).join('\n')}`)
          .join('\n\n'),
      };
    case 'education':
      return {
        output: content.education
          .map((ed) => `▸ ${ed.degree}\n  ${ed.institution}, ${ed.location}\n  ${ed.duration}${ed.details ? `\n  ${ed.details}` : ''}`)
          .join('\n\n'),
      };
    case 'certs':
      return {
        output: content.certifications
          .map((c) => `▸ ${c.title} — ${c.issuer} (Issued ${c.issued}${c.credentialId ? ` · ID: ${c.credentialId}` : ''})`)
          .join('\n'),
      };
    case 'writing':
      return {
        output: content.writing
          .slice(0, 8)
          .map((w) => `▸ ${w.title} [${w.topic} · ${w.source}]\n  ${w.url}`)
          .join('\n\n'),
      };
    case 'contact':
    case 'social':
      return {
        output: content.socials.map((s) => `${s.name.padEnd(10)} ${s.url}`).join('\n'),
      };
    case 'resume':
      ctx.navigate('/resume');
      return { output: 'Navigating to /resume...' };
    case 'portfolio':
      ctx.navigate('/');
      return { output: 'Returning to professional portfolio (/)...' };
    case 'open': {
      if (!arg || !WINDOW_IDS.includes(arg as WindowId)) {
        return { output: `Usage: open <app>\nAvailable apps: ${WINDOW_IDS.join(', ')}` };
      }
      ctx.openWindow(arg as WindowId);
      return { output: `Opened window: ${arg}` };
    }
    case 'theme': {
      if (arg === 'dark' || arg === 'light' || arg === 'system') {
        ctx.setTheme(arg);
        return { output: `Theme set to '${arg}'.` };
      }
      return { output: "Usage: theme <dark|light|system>" };
    }
    case 'neofetch':
      return {
        output: [
          `yash@omarchy`,
          `────────────────────────────────`,
          `Name:      ${content.profile.name}`,
          `Role:      ${content.profile.positioning}`,
          `Location:  ${content.profile.location}`,
          `OS:        Omarchy Workstation 2.0 (simulated)`,
          `Stack:     React 18 · TypeScript · Tailwind`,
          `Flagship:  ${flagshipProjects.length} case studies`,
          `Archive:   ${content.projects.length - flagshipProjects.length} repositories`,
          `Writing:   ${content.writing.length} LinkedIn guides`,
          `Type 'help' for all commands.`,
        ].join('\n'),
      };
    case 'clear':
      return { output: '', clear: true };
    default:
      return {
        output: `command not found: ${cmdRaw}\nType 'help' to see available commands.`,
      };
  }
}

export function getTabCompletion(input: string): string | null {
  const parts = input.trimStart().split(/\s+/);
  if (parts.length === 1) {
    const matches = TERMINAL_COMMANDS.filter((c) => c.startsWith(parts[0].toLowerCase()));
    return matches.length === 1 ? `${matches[0]} ` : null;
  }
  const cmd = parts[0].toLowerCase();
  const prefix = parts[1].toLowerCase();
  if (cmd === 'open') {
    const matches = WINDOW_IDS.filter((id) => id.startsWith(prefix));
    return matches.length === 1 ? `open ${matches[0]}` : null;
  }
  if (cmd === 'case-study') {
    const matches = flagshipProjects.map((p) => p.slug).filter((s) => s.startsWith(prefix));
    return matches.length === 1 ? `case-study ${matches[0]}` : null;
  }
  if (cmd === 'theme') {
    const matches = (['dark', 'light', 'system'] as const).filter((m) => m.startsWith(prefix));
    return matches.length === 1 ? `theme ${matches[0]}` : null;
  }
  return null;
}

export const TerminalApp: React.FC<{ onOpenWindow: (id: WindowId) => void }> = ({ onOpenWindow }) => {
  const navigate = useNavigate();
  const { setTheme } = useTheme();
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'output',
      content: "Omarchy Terminal v2.0 (simulated safe shell)\nType 'help' for commands, Tab to autocomplete, ↑↓ for history.",
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [announcement, setAnnouncement] = useState('');
  const nextId = useRef(2);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [lines]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submitted = input;
    const result = executeTerminalCommand(submitted, { openWindow: onOpenWindow, navigate, setTheme });

    if (submitted.trim()) {
      setHistory((prev) => [...prev.slice(-49), submitted.trim()]);
    }
    setHistoryIdx(-1);

    if (result.clear) {
      setLines([]);
      setAnnouncement('Terminal cleared');
    } else {
      const additions: TerminalLine[] = [
        { id: nextId.current++, type: 'input', content: submitted },
      ];
      if (result.output) {
        additions.push({ id: nextId.current++, type: 'output', content: result.output });
        setAnnouncement(result.output.slice(0, 220));
      }
      setLines((prev) => [...prev, ...additions]);
    }
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const completed = getTabCompletion(input);
      if (completed) setInput(completed);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx === -1) return;
      const next = historyIdx + 1;
      if (next >= history.length) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setLines([]);
      setAnnouncement('Terminal cleared');
    }
  };

  return (
    <div
      className="flex h-full flex-col rounded-lg border border-border bg-background/90 font-mono text-xs sm:text-[13px]"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2" role="log" aria-label="Terminal output">
        {lines.map((line) => (
          <div
            key={line.id}
            className={
              line.type === 'input'
                ? 'text-primary'
                : 'text-foreground/90'
            }
          >
            {line.type === 'input' && <span className="mr-2 select-none text-muted-foreground">❯</span>}
            <span className="whitespace-pre-wrap break-words">{line.content}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border px-4 py-3"
      >
        <label htmlFor="omarchy-terminal-input" className="select-none text-primary font-semibold">
          ❯
        </label>
        <input
          id="omarchy-terminal-input"
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          aria-label="Terminal command input"
          placeholder="Type 'help' and press Enter"
          className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
        />
      </form>
    </div>
  );
};
