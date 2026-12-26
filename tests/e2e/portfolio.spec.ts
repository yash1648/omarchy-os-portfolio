import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = [
  { path: '/', heading: 'Yash Ambarraj Bagal' },
  { path: '/projects', heading: /Systems, backends/i },
  { path: '/projects/omawall', heading: 'Omawall' },
  { path: '/projects/career-scout-mcp', heading: 'Career Scout MCP' },
  { path: '/projects/reelforge', heading: 'ReelForge' },
  { path: '/projects/brain-mcp', heading: 'Brain MCP' },
  { path: '/about', heading: /Engineering reliable systems/i },
  { path: '/experience', heading: /Experience & Education/i },
  { path: '/resume', heading: /Curriculum Vitae/i },
  { path: '/writing', heading: /Technical notes/i },
  { path: '/contact', heading: /Get in touch/i },
  { path: '/desktop', heading: 'Yash Ambarraj Bagal' },
  { path: '/does-not-exist', heading: /Page not found/i },
];

test.describe('Portfolio 2.0 E2E & Accessibility', () => {
  test('renders every route with zero console errors and no horizontal overflow', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    for (const route of routes) {
      await page.goto(route.path, { waitUntil: 'networkidle' });
      await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `Horizontal overflow on ${route.path}`).toBe(false);
    }

    expect(consoleErrors).toEqual([]);
  });

  test('passes axe-core WCAG 2.2 AA audit on key routes in dark and light themes', async ({ page }) => {
    for (const theme of ['dark', 'light'] as const) {
      await page.addInitScript((t) => localStorage.setItem('yb-theme', t), theme);
      for (const path of ['/', '/projects', '/projects/omawall', '/experience', '/contact', '/desktop']) {
        await page.goto(path, { waitUntil: 'networkidle' });
        if (path === '/desktop') {
          const skip = page.getByRole('button', { name: /skip intro/i });
          if (await skip.isVisible().catch(() => false)) await skip.click();
        }
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(results.violations, `axe violations on ${path} (${theme}): ${JSON.stringify(results.violations.map((v) => ({ id: v.id, nodes: v.nodes.length })))}`).toEqual([]);
      }
    }
  });

  test('supports command palette, theme switching and desktop workstation window + terminal flows', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: /command palette/i });
    await expect(dialog).toBeVisible();
    await page.getByRole('textbox', { name: /search commands/i }).fill('Theme: Light');
    await page.keyboard.press('Enter');
    await expect(page.locator('html')).toHaveClass(/light/);

    await page.goto('/desktop', { waitUntil: 'networkidle' });
    const skip = page.getByRole('button', { name: /skip intro/i });
    if (await skip.isVisible().catch(() => false)) await skip.click();

    await page.getByRole('button', { name: 'Open Terminal', exact: true }).click();
    const termInput = page.getByLabel('Terminal command input');
    await expect(termInput).toBeVisible();
    await termInput.fill('certs');
    await termInput.press('Enter');
    await expect(page.getByRole('log', { name: /terminal output/i })).toContainText('IBM Java Developer');

    await termInput.fill('open projects');
    await termInput.press('Enter');
    await expect(page.getByRole('dialog', { name: 'Projects window' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Projects window' })).toBeHidden();
  });

  test('handles mocked contact submission success and failure without auto-mailto', async ({ page }) => {
    await page.route('https://formspree.io/**', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) });
    });
    await page.goto('/contact', { waitUntil: 'networkidle' });
    await page.getByLabel(/^name$/i).fill('Test Recruiter');
    await page.getByLabel(/^email$/i).fill('recruiter@example.com');
    await page.getByLabel(/^message$/i).fill('Hello Yash, testing mocked Formspree submission.');
    await page.getByRole('button', { name: /send message/i }).click();
    await expect(page.getByText(/message sent successfully/i)).toBeVisible();

    await page.unroute('https://formspree.io/**');
    await page.route('https://formspree.io/**', async (route) => {
      await route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ error: 'Mock 500' }) });
    });
    await page.getByLabel(/^name$/i).fill('Test Recruiter');
    await page.getByLabel(/^email$/i).fill('recruiter@example.com');
    await page.getByLabel(/^message$/i).fill('Testing failure path cleanly without auto mailto.');
    await page.getByRole('button', { name: /send message/i }).click();
    await expect(page.getByText(/open draft in your email client/i)).toBeVisible();
  });

  test('works cleanly on mobile 390x844 and 320x568 without overflow', async ({ page }) => {
    for (const vp of [{ width: 390, height: 844 }, { width: 320, height: 568 }]) {
      await page.setViewportSize(vp);
      for (const path of ['/', '/projects', '/projects/omawall', '/desktop']) {
        await page.goto(path, { waitUntil: 'networkidle' });
        const info = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const sw = document.documentElement.scrollWidth;
          const off = Array.from(document.querySelectorAll('*'))
            .filter((el) => el.getBoundingClientRect().right > vw + 0.5)
            .map((el) => ({ tag: el.tagName, cls: String(el.className || '').slice(0, 60), r: Math.round(el.getBoundingClientRect().right) }))
            .slice(0, 6);
          return { vw, sw, off };
        });
        expect(info.sw > info.vw, `Mobile overflow on ${path} at ${vp.width}x${vp.height}: ${JSON.stringify(info)}`).toBe(false);
      }
    }
  });
});
