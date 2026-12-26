# PROGRESS.md — Portfolio 2.0 Redesign & Independent Release Audit

Branch: `feat/portfolio-v2` (from `ec856de`)

## Completed Stages (1–9 + Independent Release Audit)
- **Stages 1–9 (Initial Portfolio 2.0 Build):** Reconciled `public/resume.pdf` (kept unchanged), verified 4 flagship case studies + 9 archive repos + 16 LinkedIn posts, implemented multi-route professional portfolio and lazy-loaded Omarchy Workstation 2.0.
- **Independent Release Audit & Final Polish (Done):**
  - **Brand assets:** Replaced legacy lime-green maze `public/favicon.png` (39.1 KB) with crisp YB monogram `public/favicon.png` (2.4 KB) + `public/apple-touch-icon.png` (7.4 KB).
  - **Zero warnings & zero vulnerabilities:** Split `src/lib/themeContext.ts` and `src/components/workstation/terminalCommands.ts` → **ESLint 0 errors, 0 warnings**. Upgraded `typescript-eslint` (`^8.77.0`) + `npm audit fix` → **0 vulnerabilities across dev + prod** (`297` packages, clean `npm ci`).
  - **Bundle optimization:** Extracted static TS types (`src/data/types.ts`) so Zod validates in tests only → main chunk `index.js` dropped from `444.88 kB` (`134.95 kB` gzip) to **`358.01 kB` (`110.09 kB` gzip)** (`-24.9 kB` gzip, 0 Rollup warnings).
  - **Static pre-rendering & SEO:** Added `src/entry-prerender.tsx` + `scripts/prerender.mjs` (wired into `npm run build`). All 13 HTML files (`dist/index.html`, `/projects`, 4 flagship case studies, `/about`, `/experience`, `/resume`, `/writing`, `/contact`, `/desktop`, and `dist/404.html`) contain route-specific `<title>`, meta description, canonical URL, Open Graph, Twitter cards, JSON-LD and semantic HTML crawlable without JavaScript. Updated `vercel.json` to `cleanUrls: true` / `trailingSlash: false` without catch-all rewrite so invalid routes return genuine HTTP `404`.
  - **Hardening & UX polish:** Added `Tab`/`Shift+Tab` focus trap in `CommandPalette.tsx`, route-change `resetKey` auto-recovery in `ErrorBoundary.tsx`, right-aligned stacked evidence links on `AboutPage.tsx`, and CSP-safe non-blocking Google Fonts preload activation via `public/theme-init.js` (with `<noscript>` fallback).
  - **Tests:** `npm ci` ✅, `typecheck` (0 errors) ✅, `lint` (0 errors, 0 warnings) ✅, `vitest` (**26/26 passed** across 6 files including new `edgeCases.test.tsx`) ✅, `playwright + axe-core` (**5/5 passed**, 0 console errors, 0 WCAG 2.2 AA violations dark & light) ✅.
  - **Lighthouse (3-run median against local `vite preview`):**
    - **Desktop:** Performance **`100`** (`[100, 100, 100]`), Accessibility **`100`**, Best Practices **`100`**, SEO **`100`**, LCP **`465 ms`**, FCP **`266 ms`**, TBT **`0 ms`**, CLS **`0`**.
    - **Mobile:** Performance **`97`** (`[98, 97, 91]`), Accessibility **`100`**, Best Practices **`100`**, SEO **`100`**, LCP **`2,498 ms`**, FCP **`998 ms`**, TBT **`114 ms`**, CLS **`0`**.
    - Note: lab measurements only; field INP/CrUX requires real production traffic.
  - **Final screenshots & archive:** 27 screenshots (`1920×1080`, `1440×900`, `768×1024`, `390×844`, `320×568`, dark & light, workstation & terminal) — 0 overflows, 0 broken images, 1 `<h1>` per route. Archived to `portfolio-v2-release-audit-screenshots.tar.gz` (6.0 MB) outside tracked repo files.

## Open Owner Decisions
1. `public/resume.pdf` (preserved unchanged) includes personal phone number `+91 8793741648` (omitted from web UI). Decide whether to replace with a phone-redacted PDF before publishing.
2. Confirm B.Tech graduation year (`2025 – Present` shown; stale `Expected: 2026` removed).
3. Confirm location phrasing (`Dhule, Maharashtra, India` per resume PDF; college RCPIT is listed under `Shirpur, Maharashtra, India`).
4. Approve pushing `feat/portfolio-v2` to open a Vercel preview PR and run a live Formspree end-to-end check on the preview URL.
