# PROGRESS.md — Portfolio 2.0 Redesign Checkpoints

Branch: `feat/portfolio-v2` (from `ec856de`)

## Completed Stages (1–9)
- **Stage 1 — Repository Audit, Baselines & Content Verification (Done):** Verified repo defects, baseline `npm audit` (30 total: 4 critical, 18 high, 7 moderate, 1 low), reconciled `public/resume.pdf`, verified all 4 flagship projects and 9 archive projects on GitHub/local repos, fixed 2 broken URLs and `pr-review-bot` language, copied real Omawall & ReelForge screenshots.
- **Stage 2 — Design Spec, Architecture & Dependency Modernization (Done):** Wrote `DESIGN.md`, consolidated to `npm` + `package-lock.json`, removed stray files and unused runtime deps (`framer-motion`, Radix, CVA, `tailwindcss-animate`), enabled strict TypeScript + ESLint, reduced vulnerabilities from 30 (4 critical, 18 high) to **0 prod / 6 moderate dev-only** (`typescript-eslint` transitive `minimatch`).
- **Stage 3 — Design System & Professional Website Pages (Done):** Dark/light/system tokens, original YB monogram SVG, `HomePage`, `ProjectsPage`, `AboutPage`, `ExperiencePage`, `ResumePage`, `WritingPage`, `ContactPage`, `NotFound`.
- **Stage 4 — Flagship Project Case Studies (Done):** Shareable `/projects/:slug` pages for `omawall`, `career-scout-mcp`, `reelforge`, `brain-mcp` with accessible theme-aware inline SVG architecture diagrams, benchmarks w/ context, security notes, honest limitations and `InlineCodeText` rendering.
- **Stage 5 — Omarchy Workstation 2.0 (Done):** Lazy-loaded `/desktop` chunk (`10.63 kB` gzip), pure tested window manager reducer, title-bar drag, snap left/right, min/max/restore/close, Escape & focus restore, live clock, mobile full-height panels, balanced 4×2 launcher grid, optional skippable boot splash, enhanced safe simulated terminal.
- **Stage 6 — Interactions, Mobile & Accessibility (Done):** `Ctrl/Cmd+K` Command Palette, dark/light/system toggle, copy-email, skip link, semantic landmarks, live regions, `prefers-reduced-motion`. Fixed `label-content-name-mismatch` and `320px`/`768px` grid overflow (`min-w-0` + wrap-safe `StatusBadge`).
- **Stage 7 — Performance, SEO & Security Hardening (Done):** Code-split routes, raster `public/og-image.png`, `public/sitemap.xml`, updated `public/robots.txt`, route meta/canonical/JSON-LD, hardened `vercel.json` CSP (`script-src 'self'`, `img-src 'self' data:`, no DiceBear), CSP-safe `public/theme-init.js`, `.github/workflows/ci.yml`.
- **Stage 8 — Automated Tests, Visual Review & Polish (Done):**
  - `npm run typecheck`: 0 errors.
  - `npm run lint`: 0 errors (4 `react-refresh` warnings).
  - `npm test`: 21/21 passed across 5 test files.
  - `npm run build`: clean production build (`dist/` total 1.9M including screenshots & PDF).
  - `npx playwright test`: 5/5 passed (all 13 routes, 0 console errors, 0 axe-core WCAG 2.2 AA violations dark & light, command palette + desktop window + terminal + Escape, mocked Formspree success/failure, mobile 390px & 320px).
  - 42 screenshots captured across `1920×1080`, `1440×900`, `1280×800`, `768×1024`, `390×844`, `320×568` (dark & light): 0 overflows, 0 broken images, 1 `<h1>` per route. Two visual polish passes completed and re-verified.
  - Local unthrottled Chromium lab metrics on `/`: `FCP 480 ms`, `LCP 480 ms`, `CLS 0`, `DCL 255 ms`, `Load 259 ms`.
- **Stage 9 — Documentation & Release Readiness (Done):** Updated `README.md`, added `CHANGELOG.md`, clean commits on `feat/portfolio-v2`. Not pushed or deployed pending owner approval.

## Open Items for Owner Review
- Personal phone number is embedded in `public/resume.pdf` (omitted from web UI); consider whether to publish a redacted PDF copy.
- Graduation year for B.Tech Computer Engineering (`2025 – Present` in resume; stale `Expected: 2026` removed).
- Location phrasing: using `Dhule, Maharashtra, India` (per resume PDF); college RCPIT is listed under `Shirpur, Maharashtra, India`.
- Verify live production Lighthouse scores after deployment (only unthrottled local Chromium lab metrics measured here).
- No live Formspree test email was sent (mocked in tests only to avoid spamming inbox).
