import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { ThemeProvider } from '@/lib/theme';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { HomePage } from '@/pages/HomePage';
import { ProjectCaseStudyPage } from '@/pages/ProjectCaseStudyPage';
import { DesktopPage } from '@/pages/DesktopPage';
import { submitContactForm } from '@/lib/contact';
import { readStorage } from '@/lib/preferences';
import { STORAGE_KEY } from '@/lib/workstation/windowManager';

describe('release-audit edge cases', () => {
  afterEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('recovers gracefully from corrupted theme and window localStorage entries', () => {
    window.localStorage.setItem('yb-theme', 'corrupted-value');
    window.localStorage.setItem(STORAGE_KEY, '{not-valid-json');

    expect(readStorage(STORAGE_KEY, { ok: true })).toEqual({ ok: true });

    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/desktop']}>
          <DesktopPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(screen.getByRole('heading', { level: 1, name: 'Yash Ambarraj Bagal' })).toBeVisible();
  });

  it('traps Tab focus inside CommandPalette and restores trigger focus on Escape', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/']}>
          <SiteLayout>
            <HomePage />
          </SiteLayout>
        </MemoryRouter>
      </ThemeProvider>
    );

    const searchBtn = screen.getByRole('button', { name: /search/i });
    await user.click(searchBtn);
    const dialog = screen.getByRole('dialog', { name: /command palette/i });
    expect(dialog).toBeVisible();

    const searchInput = screen.getByRole('textbox', { name: /search commands/i });
    expect(searchInput).toHaveFocus();

    await user.keyboard('{Shift>}{Tab}{/Shift}');
    expect(dialog.contains(document.activeElement)).toBe(true);

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: /command palette/i })).not.toBeInTheDocument();
    expect(searchBtn).toHaveFocus();
  });

  it('handles AbortError contact timeout cleanly with explicit user message', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (_url: string, init?: RequestInit) => {
        return new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new DOMException('The operation was aborted.', 'AbortError'));
          });
        });
      })
    );

    vi.useFakeTimers();
    const promise = submitContactForm({
      name: 'Timeout Tester',
      email: 'tester@example.com',
      message: 'Verifying timeout handling works safely.',
    });
    await vi.advanceTimersByTimeAsync(10_500);
    const result = await promise;
    expect(result.success).toBe(false);
    expect(result.timedOut).toBe(true);
    expect(result.error).toMatch(/timed out/i);
  });

  it('skips Omarchy boot splash immediately when prefers-reduced-motion matches', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));

    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/desktop']}>
          <DesktopPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.queryByRole('status', { name: /starting omarchy workstation/i })).not.toBeInTheDocument();
  });

  it('supports direct case study URLs and browser back/forward history', async () => {
    const user = userEvent.setup();
    const NavControls = () => {
      const navigate = useNavigate();
      return (
        <div>
          <button type="button" onClick={() => navigate(-1)}>Go Back</button>
          <button type="button" onClick={() => navigate(1)}>Go Forward</button>
        </div>
      );
    };

    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/', '/projects/brain-mcp']} initialIndex={1}>
          <NavControls />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Brain MCP' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Go Back' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Yash Ambarraj Bagal' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Go Forward' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Brain MCP' })).toBeVisible();
  });
});
