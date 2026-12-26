# Changelog

All notable changes to Yash Ambarraj Bagal's Engineering Portfolio are documented here.

## [2.0.0] — Unreleased (`feat/portfolio-v2`)

### Added
- **Multi-route Professional Portfolio** as default experience: `/`, `/projects`, `/projects/:slug`, `/about`, `/experience`, `/resume`, `/writing`, `/contact`, and styled 404.
- **Single Zod-validated content source** (`src/data/schema.ts`, `src/data/content.ts`) powering both the website and Omarchy Workstation.
- **4 Flagship Project Case Studies** verified against authoritative repos: `Omawall` (`v0.3.0`), `Career Scout MCP` (`v1.0.0`), `ReelForge` (`v0.9.2-alpha.0`) and `Brain MCP` (`v0.2.0-rc.1`).
- **Original accessible SVG architecture diagrams** (`src/components/diagrams/ArchitectureDiagram.tsx`) supporting dark and light themes.
- **Real project screenshots** copied into `public/projects/` for Omawall and ReelForge (zero fabricated mockups).
- **Evidence-backed capability groups** replacing percentage-based skill bars.
- **Education & Certifications** reconciled from `public/resume.pdf` (B.Tech CE `2025 – Present`, Diploma Rank 1 `89%`, IBM Java Developer, Duke Rust Fundamentals, Google/Kaggle AI Agents Intensive).
- **Original YB monogram brand mark** (`public/brand/yb-mark.svg`, `public/favicon.svg`) and raster Open Graph preview (`public/og-image.png`, 1200×630).
- **Command Palette (`Ctrl/Cmd+K`)**, **Dark / Light / System themes** with CSP-safe `public/theme-init.js`, and **copy-email interactions**.
- **SEO & CI**: route-specific meta/canonical/JSON-LD, `public/sitemap.xml`, updated `public/robots.txt`, and GitHub Actions workflow (`.github/workflows/ci.yml`).
- **Automated testing**: 21 Vitest unit/component tests + 5 Playwright E2E tests including `axe-core` WCAG 2.2 AA audits in dark and light themes.
- `DESIGN.md` and `PROGRESS.md` engineering checkpoints.

### Changed
- **Omarchy Workstation 2.0 (`/desktop`)**: lazy-loaded isolated chunk, title-bar drag handle, snap left/right, minimize/maximize/restore/close, Escape handling, focus restoration, live ticking clock, safe `localStorage` persistence, mobile full-height panels, optional immediately skippable boot splash, and enhanced safe simulated terminal (history, tab completion, `Ctrl+L`, `case-study`, `open`, `theme`, `certs`, `aria-live`).
- **Contact form**: validation, 10s request timeout, honeypot field, `aria-live` feedback, and explicit `mailto:` fallback (removed automatic mail client launch on failure).
- **Archive project fixes**: corrected `Daily-Diary-AI` → `Daily-Dairy-AI`, `Library-Management-System` → `LibraryManagementSystem-Hibernate`, and `pr-review-bot` primary language `Python` → `Java`.
- **Reconciled claims**: removed unverified `2+ years` experience, `1.1K+` followers, `150K+` impressions, `450` commits and stale `Expected: 2026` graduation claims.
- **Dependency modernization & hygiene**: consolidated to `npm` (`package-lock.json`), enabled strict TypeScript & ESLint unused-vars checks, upgraded `vite` (`6.4.6`), `react-router-dom` (`7.18.8`), `zod` (`4.6.7`), `vitest` (`5.1.2`), `jsdom` (`31.3.0`), and removed unused runtime packages (`@radix-ui/react-toast`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `class-variance-authority`, `framer-motion`).
- **Security headers**: hardened `vercel.json` CSP (removed `api.dicebear.com`), added `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and immutable caching for `/assets/*`.

### Removed
- Blocking 8-second hero boot animation on default route.
- Remote DiceBear avatar dependency (`seed=alex`).
- Duplicate lockfiles (`bun.lock`, `bun.lockb`), stray `public/resume.pdf:Zone.Identifier`, duplicate toast systems, legacy desktop/window/resume files and placeholder test.
