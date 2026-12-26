# DESIGN.md — Yash Ambarraj Bagal Portfolio 2.0

## 1. Product Direction

Two cohesive experiences over one typed, Zod-validated content architecture:

1. **Professional Portfolio (Default — `/`)** — Recruiter- and engineer-friendly editorial layout communicating identity, engineering focus, flagship systems, capabilities, experience/education/certifications, technical writing, resume, and contact immediately with zero blocking animations.
2. **Omarchy Workstation 2.0 (Signature — `/desktop`)** — Lazy-loaded, interactive, keyboard-accessible Linux-inspired desktop preserving all 7 applications (`about`, `projects`, `skills`, `experience`, `blog`, `terminal`, `contact`) and shell commands, responsive on mobile via full-screen accessible panels.

Quality references: Linear, Vercel, Raycast, and clean tiling/Wayland Linux desktops. Zero generic AI slop, zero fake metrics/skill percentages, zero gratuitous neon glow or particles blocking content.

## 2. Visual System & Tokens

### Dark Theme (Default)
- `--bg-canvas`: `#0B0F0E` (`165 16% 5%`)
- `--bg-surface`: `#111715` (`160 15% 8%`)
- `--bg-elevated`: `#17201D` (`160 16% 11%`)
- `--border`: `rgba(231, 237, 233, 0.10)` / strong `0.18`
- `--accent`: `#34D399` (`158 64% 52%`) — emerald accent (dark text `#07130E` on solid fill: contrast > 10:1)
- `--accent-muted`: `rgba(52, 211, 153, 0.12)`
- `--text-primary`: `#E7EDE9` (contrast vs canvas > 15:1)
- `--text-secondary`: `#9AA8A0` (contrast vs canvas > 7.4:1, vs surface > 6.7:1)
- `--text-tertiary`: `#73827A` (contrast vs canvas > 4.6:1)

### Light Theme
- `--bg-canvas`: `#F7F9F8` (`150 18% 97%`)
- `--bg-surface`: `#FFFFFF`
- `--bg-elevated`: `#EFF3F1`
- `--border`: `rgba(16, 26, 22, 0.11)` / strong `0.20`
- `--accent`: `#047857` (`161 94% 24%`) — deep emerald for AA+ contrast on light canvas (> 5.3:1)
- `--accent-muted`: `rgba(4, 120, 87, 0.09)`
- `--text-primary`: `#101A16` (contrast > 16:1)
- `--text-secondary`: `#43524B` (contrast > 7.8:1)
- `--text-tertiary`: `#5D6E66` (contrast > 5.0:1)

### Typography
- Primary / Display / Body: **Inter** (self-loaded via Google Fonts w/ `display=swap` and clean system fallbacks)
- Technical / Metadata / Code / Terminal: **JetBrains Mono** (`font-feature-settings: "tnum"` on numeric stats/dates)
- Responsive scale:
  - Hero display: `clamp(2.25rem, 4.8vw, 3.75rem)` / leading `1.06` / tracking `-0.03em`
  - Page H1: `clamp(1.875rem, 3.5vw, 2.75rem)` / leading `1.12` / tracking `-0.025em`
  - Section H2: `clamp(1.375rem, 2.2vw, 1.875rem)` / leading `1.2` / tracking `-0.02em`
  - Body: `0.975rem–1.05rem`, prose measure `max-w-[68ch]`
  - Mono eyebrow / labels: `0.75rem` uppercase tracking `0.08em`

### Brand Mark
- Original **YB** geometric monogram SVG (`public/brand/yb-mark.svg`, `public/favicon.svg`) inspired by terminal angle brackets and clean Swiss monograms — replaces remote DiceBear avatar entirely (removes third-party `img-src` CSP rule).

## 3. Architecture & Route Map

| Route | Component | Bundle |
|---|---|---|
| `/` | `HomePage` | Critical path |
| `/projects` | `ProjectsPage` | Lazy route |
| `/projects/:slug` | `ProjectCaseStudyPage` | Lazy route |
| `/about` | `AboutPage` | Lazy route |
| `/experience` | `ExperiencePage` | Lazy route |
| `/resume` | `ResumePage` | Lazy route |
| `/writing` | `WritingPage` | Lazy route |
| `/contact` | `ContactPage` | Lazy route |
| `/desktop` | `DesktopPage` (Omarchy Workstation 2.0) | Lazy route (isolated chunk) |
| `*` | `NotFoundPage` | Fallback |

Single canonical content source under `src/data/`:
- `schema.ts` — Zod schemas for profile, flagship case studies, archive projects, capabilities, experience, education, certifications, writing, socials.
- `content.ts` — Validated canonical data exported for both Professional Portfolio and Omarchy Workstation.

## 4. Motion & Accessibility Principles

- Zero blocking boot sequence on professional routes; immediate paint of H1/CTA (`opacity: 1` from frame 0).
- Respect `prefers-reduced-motion` globally via CSS media query + Framer Motion `<MotionConfig reducedMotion="user">`.
- Optional, immediately skippable boot sequence inside `/desktop` only (disabled when reduced motion or already seen in session).
- Focus-visible emerald outline (`2px solid var(--accent)`, `2px` offset) across all interactive controls.
- Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `footer`), accessible dialogs (`Cmd/Ctrl+K` command palette), live region announcements in Terminal and Contact form.
- Minimum touch target `>= 40–44px` on mobile controls.

## 5. Performance & SEO Budgets

- Critical homepage JS minimized by code-splitting `/desktop` and sub-routes.
- No remote DiceBear avatar or unverified CDN assets; local optimized screenshots (`public/projects/`).
- Raster `public/og-image.png` (1200×630) for Open Graph/Twitter cards.
- Route-specific `<title>`, `<meta name="description">`, canonical URL, Open Graph, and JSON-LD `Person` / `SoftwareSourceCode` metadata.
- Valid `public/sitemap.xml` and `public/robots.txt`.
