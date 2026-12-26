import { describe, expect, it, vi } from 'vitest';
import { executeTerminalCommand, getTabCompletion } from '@/components/workstation/terminalCommands';

function createCtx() {
  return {
    openWindow: vi.fn(),
    navigate: vi.fn(),
    setTheme: vi.fn(),
  };
}

describe('Omarchy simulated terminal', () => {
  it('prints identity, education without stale 2026 claim, and certs', () => {
    const ctx = createCtx();
    expect(executeTerminalCommand('whoami', ctx).output).toContain('Yash Ambarraj Bagal');
    const edu = executeTerminalCommand('education', ctx).output;
    expect(edu).toContain('2025 – Present');
    expect(edu).not.toContain('Expected: 2026');
    expect(executeTerminalCommand('certs', ctx).output).toContain('IBM Java Developer Specialization');
  });

  it('supports opening apps, navigating to case studies, and switching themes', () => {
    const ctx = createCtx();
    executeTerminalCommand('open projects', ctx);
    expect(ctx.openWindow).toHaveBeenCalledWith('projects');

    executeTerminalCommand('case-study omawall', ctx);
    expect(ctx.navigate).toHaveBeenCalledWith('/projects/omawall');

    executeTerminalCommand('theme light', ctx);
    expect(ctx.setTheme).toHaveBeenCalledWith('light');
  });

  it('handles clear, unknown commands, and tab completion safely', () => {
    const ctx = createCtx();
    expect(executeTerminalCommand('clear', ctx).clear).toBe(true);
    expect(executeTerminalCommand('rm -rf /', ctx).output).toContain('command not found');
    expect(getTabCompletion('neo')).toBe('neofetch ');
    expect(getTabCompletion('case-study oma')).toBe('case-study omawall');
    expect(getTabCompletion('open term')).toBe('open terminal');
    expect(getTabCompletion('theme li')).toBe('theme light');
  });
});
