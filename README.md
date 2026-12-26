# Yash Ambarraj Bagal — Engineering Portfolio 2.0

A production-ready software engineering portfolio combining a fast, recruiter-friendly editorial website with an optional, keyboard-accessible **Omarchy Workstation 2.0** desktop experience — powered by a single typed, Zod-validated content architecture.

- **Owner:** Yash Ambarraj Bagal
- **Live Site:** https://yashbagalportfolio.vercel.app
- **Focus:** Backend Engineering, Systems Programming & Local-First AI Infrastructure

---

## Highlights

### 1. Professional Portfolio (Default — `/`)
- Immediate identity, positioning and CTAs (`View Projects`, `Download Resume`, `Launch Omarchy OS`) with zero blocking boot sequence.
- **4 Flagship Project Case Studies** with original theme-aware inline SVG architecture diagrams, verified benchmarks (with hardware/workload context), security & reliability notes, honest release status badges, and real screenshots where available:
  - [`Omawall`](/projects/omawall) — Native Rust live wallpaper engine (`v0.3.0`, pre-release)
  - [`Career Scout MCP`](/projects/career-scout-mcp) — Local-first MCP career intelligence server (`v1.0.0`, stable)
  - [`ReelForge`](/projects/reelforge) — Local-first long-video → vertical-clip engine & Studio (`v0.9.2-alpha.0`, alpha)
  - [`Brain MCP`](/projects/brain-mcp) — Local-first Rust Second Brain & cross-harness continuity engine (`v0.2.0-rc.1`, release candidate)
- **9 Preserved Open-Source Archive Projects** with search and category filtering (`/projects`).
- **Evidence-Backed Capabilities** replacing percentage-based skill bars — each group links to real repositories.
- **Verified Experience, Education & Certifications** aligned directly with `public/resume.pdf`.
- **Technical Writing Index** (`/writing`) preserving all 16 external LinkedIn guides with topic filtering and search.
- **Accessible Resume View** (`/resume`) with print stylesheet and direct PDF download.
- **Hardened Contact Form** (`/contact`) using Formspree with validation, 10s timeout handling, honeypot field, inline `aria-live` status and explicit email fallback (never auto-launches mail client on failure).

### 2. Omarchy Workstation 2.0 (Signature — `/desktop`)
- Lazy-loaded into an isolated route chunk (`~10.6 kB` gzip) so it never slows down the default portfolio.
- Preserves all 7 applications (`About`, `Projects`, `Capabilities`, `Experience`, `Writing`, `Terminal`, `Contact`) driven by the same canonical data source.
- Title-bar draggable windows, z-order focus management, minimize, maximize/restore, close, snap left/right, `Escape` closing, focus restoration, live ticking clock, safe `localStorage` persistence and layout reset.
- Responsive mobile fallback: full-height accessible application panels on viewports `< 768px`.
- Safe simulated terminal (`omarchy — zsh`) with command history (`↑`/`↓`), `Tab` completion, `Ctrl+L` clear, live-region screen-reader announcements, and commands (`help`, `about`, `ls`, `projects`, `case-study <slug>`, `open <app>`, `theme <dark|light|system>`, `education`, `certs`, `writing`, `resume`, `neofetch`, `portfolio`, `clear`).
- Optional, immediately skippable boot splash shown at most once per session and automatically bypassed under `prefers-reduced-motion`.

### 3. Interactions, Themes & Accessibility
- Accessible **Command Palette** (`Ctrl/Cmd+K`) searching pages, projects, articles and actions.
- **Dark, Light and System themes** persisted safely with CSP-compliant `public/theme-init.js` (no inline script required).
- Original **YB monogram** (`public/brand/yb-mark.svg`, `public/favicon.svg`) and raster `public/og-image.png` (1200×630).
- **WCAG 2.2 AA** verified via automated `axe-core` checks across dark and light themes on key routes.

---

## Architecture

```text
src/
  data/
    schema.ts          # Zod runtime & static schemas
    content.ts         # Single canonical content source (profile, projects, capabilities, etc.)
  lib/
    theme.tsx          # Dark / Light / System ThemeProvider
    seo.ts             # Route-specific meta, canonical URL, Open Graph & JSON-LD
    contact.ts         # Contact validation, Formspree submission w/ timeout, mailto helper
    preferences.ts     # Safe localStorage / sessionStorage helpers
    workstation/
      windowManager.ts # Pure reducer, clamping & safe hydration for Workstation windows
  components/
    brand/BrandMark.tsx
    common/            # ErrorBoundary, StatusBadge, InlineCodeText
    diagrams/          # Accessible theme-aware SVG architecture diagrams
    layout/            # SiteLayout, SiteHeader, SiteFooter, CommandPalette
    workstation/       # DesktopWindow, TerminalApp, WorkstationApps
  pages/               # HomePage, ProjectsPage, ProjectCaseStudyPage, AboutPage,
                       # ExperiencePage, ResumePage, WritingPage, ContactPage, DesktopPage, NotFound
  test/                # Vitest + Testing Library unit & component tests
tests/e2e/             # Playwright E2E + axe-core WCAG 2.2 AA suite
scripts/generate-og.mjs
```

---

## Getting Started

**Package manager:** `npm` (canonical lockfile: `package-lock.json`).

```bash
npm install
npm run dev
```

### Commands

| Script | Purpose |
|---|---|
| `npm run dev` | Start local Vite dev server |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit -p tsconfig.app.json`) |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run Vitest unit & component tests |
| `npm run build` | Build production bundle to `dist/` |
| `npm run preview` | Preview the built production app locally |
| `npm run test:e2e` | Run Playwright E2E & axe-core accessibility suite against `dist/` preview |

---

## Content Editing Guide

Edit **`src/data/content.ts`** to update profile details, projects, capabilities, experience, education, certifications or technical writing. All edits are validated at runtime and test time against **`src/data/schema.ts`** (Zod).

Both the professional website and the Omarchy Workstation read from `src/data/content.ts`, so updates stay automatically synchronized.

---

## Security & Privacy

- Hardened HTTP headers in `vercel.json`: strict `Content-Security-Policy` (`default-src 'self'`, `script-src 'self'`, `img-src 'self' data:`, `frame-ancestors 'none'`, `form-action 'self' https://formspree.io`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy`.
- Zero remote avatar dependencies, zero analytics/tracking scripts.
- Personal phone numbers present in `public/resume.pdf` are intentionally omitted from the rendered web UI.

---

## Deployment

Configured for **Vercel** via `vercel.json` (SPA rewrite + immutable asset caching + security headers). Run `npm run typecheck && npm run lint && npm test && npm run build` (also enforced in `.github/workflows/ci.yml`) before releasing.

---

## License

MIT — see [LICENSE](LICENSE).
