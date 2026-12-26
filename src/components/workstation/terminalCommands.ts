import { content, flagshipProjects } from '@/data/content';
import type { ThemePreference } from '@/lib/themeContext';
import { WINDOW_IDS, type WindowId } from '@/lib/workstation/windowManager';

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
  'oss',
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
  oss                  Show verified GitHub open-source activity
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
    case 'oss':
      return {
        output: [
          `GitHub Snapshot (as of ${content.openSource.asOf}):`,
          `  Public repos:        ${content.openSource.publicRepos} (${content.openSource.nonForkRepos} non-forks, ${content.openSource.forkRepos} forks)`,
          `  External merged PRs: ${content.openSource.externalMergedPrs} across ${content.openSource.externalReposCount} repositories`,
          `  Top languages:       ${content.openSource.topLanguages.map((l) => `${l.name} (${l.count})`).join(', ')}`,
          '',
          ...content.openSource.contributions.map(
            (c) => `  ▸ ${c.repo} (${c.prCount} merged PRs)\n    ${c.summary}`
          ),
        ].join('\n'),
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
      return { output: 'Usage: theme <dark|light|system>' };
    }
    case 'neofetch':
      return {
        output: [
          'yash@omarchy',
          '────────────────────────────────',
          `Name:      ${content.profile.name}`,
          `Role:      ${content.profile.positioning}`,
          `Location:  ${content.profile.location}`,
          'OS:        Omarchy Workstation 2.0 (simulated)',
          'Stack:     React 18 · TypeScript · Tailwind',
          `Flagship:  ${flagshipProjects.length} case studies`,
          `Archive:   ${content.projects.length - flagshipProjects.length} curated repositories`,
          `GitHub:    ${content.openSource.publicRepos} public (${content.openSource.externalMergedPrs} ext. PRs)`,
          `Writing:   ${content.writing.length} LinkedIn guides`,
          "Type 'help' for all commands.",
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
