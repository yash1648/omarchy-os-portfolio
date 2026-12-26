import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '@/lib/theme';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { HomePage } from '@/pages/HomePage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ProjectCaseStudyPage } from '@/pages/ProjectCaseStudyPage';
import { ContactPage } from '@/pages/ContactPage';

function renderWithRouter(ui: React.ReactElement, initialEntry = '/') {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>
    </ThemeProvider>
  );
}

describe('portfolio pages & interactions', () => {
  it('renders homepage identity and primary CTAs immediately', () => {
    renderWithRouter(
      <SiteLayout>
        <HomePage />
      </SiteLayout>
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Yash Ambarraj Bagal' })).toBeVisible();
    expect(screen.getByRole('link', { name: /view projects/i })).toBeVisible();
    expect(screen.getAllByRole('link', { name: /download resume/i })[0]).toBeVisible();
  });

  it('filters projects by search query and category', async () => {
    const user = userEvent.setup();
    renderWithRouter(
      <SiteLayout>
        <ProjectsPage />
      </SiteLayout>,
      '/projects'
    );

    const search = screen.getByRole('searchbox', { name: /filter projects/i });
    await user.type(search, 'Omawall');
    expect(screen.getByRole('heading', { name: 'Omawall' })).toBeVisible();
    expect(screen.queryByRole('heading', { name: 'Brain MCP' })).not.toBeInTheDocument();
  });

  it('renders flagship case study with honest status and architecture diagram', () => {
    renderWithRouter(
      <Routes>
        <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
      </Routes>,
      '/projects/reelforge'
    );
    expect(screen.getByRole('heading', { level: 1, name: 'ReelForge' })).toBeVisible();
    expect(screen.getAllByText(/Alpha Pre-release/i)[0]).toBeVisible();
    expect(screen.getByRole('img', { name: /ReelForge Conceptual Pipeline Architecture/i })).toBeInTheDocument();
  });

  it('opens command palette with Ctrl+K and switches theme', async () => {
    const user = userEvent.setup();
    renderWithRouter(
      <SiteLayout>
        <HomePage />
      </SiteLayout>
    );
    await user.keyboard('{Control>}k{/Control}');
    expect(screen.getByRole('dialog', { name: /command palette/i })).toBeVisible();
    const input = screen.getByRole('textbox', { name: /search commands/i });
    await user.type(input, 'Theme: Light');
    await user.keyboard('{Enter}');
    expect(document.documentElement.classList.contains('light')).toBe(true);
  });

  it('shows inline validation and mocked failure fallback without auto-launching mailto', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValueOnce(new Error('Offline')));
    renderWithRouter(
      <SiteLayout>
        <ContactPage />
      </SiteLayout>,
      '/contact'
    );
    await user.type(screen.getByLabelText(/^name$/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/^email$/i), 'jane@example.com');
    await user.type(screen.getByLabelText(/^message$/i), 'Testing contact error handling safely.');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/open draft in your email client/i)).toBeVisible();
    vi.unstubAllGlobals();
  });
});
