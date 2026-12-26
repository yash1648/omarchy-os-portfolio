# CONTENT_SOURCES.md — Verified Source Ledger (Portfolio 2.1)

Audit date: **2026-12-26**  
Branch: `feat/portfolio-v2`  
Policy: Every claim rendered on the portfolio must trace to an authoritative verified source. Inaccessible or conflicting items are documented explicitly rather than inferred or fabricated.

## 1. Accessible & Verified Sources

| Source | URL / Path | Verified Data Extracted | Date |
|---|---|---|---|
| GitHub Profile & API | https://github.com/yash1648 | Name (`Yash Ambarraj Bagal`), live bio, `twitter_username: GrimRustDev`, `public_repos: 63` (`57` non-forks, `6` forks), non-fork primary languages (`Java: 18, Python: 9, JavaScript: 8, Rust: 7, TypeScript: 6, Shell: 4, Unclassified: 3, HTML: 1, CSS: 1`). | 2026-12-26 |
| GitHub Profile README | https://github.com/yash1648/yash1648 | Positioning, Omawall benchmark summary, Career Scout MCP speedup (`838 ms → 448 ms` on 10K synthetic jobs), AeroShare CI note (failed run on audited default branch), PR Review Bot Java/Spring Boot confirmation, Dec 2026 open-source activity snapshot. | 2026-12-26 |
| External Merged PR Search | https://github.com/search?q=author%3Ayash1648+is%3Apr+is%3Amerged+is%3Apublic+-user%3Ayash1648 | **6 merged external PRs across 3 repositories**: `Kadhare-Raj-Chandrakant/Livingworld-` (#1, #2), `Kadhare-Raj-Chandrakant/Raphael` (#2), `jaykumarpatil314-ux/Password-Manager` (#1, #2, #4). | 2026-12-26 |
| Omawall Repo & Releases | https://github.com/yash1648/omawall | `v0.3.0` (`2026-12-19`, tested pre-release) and `v0.2.0-alpha.0` (`2026-12-23`, pre-release tag); `BENCHMARKS.md`, `ARCHITECTURE.md`, real Omarchy screenshot (`desktop.jpg`). | 2026-12-26 |
| Career Scout MCP (local + GH) | https://github.com/yash1648/career-scout-mcp | `v1.0.0` (`2026-12-20`, stable), 33 MCP tools, SQLite v10 (`WAL + FTS5`), 50K ingestion `11.18 s`, skill-demand `838 ms → 448 ms`, 60m soak, 450 offline + 19 semantic tests. | 2026-12-26 |
| ReelForge (local + GH) | https://github.com/yash1648/reelforge | `v0.9.2-alpha.0` (`2026-12-22`, alpha pre-release), 60.17m soak (367 jobs), 0.92 MB windowed WAV, 4 genuine Chromium Studio screenshots. | 2026-12-26 |
| Brain MCP (local + GH) | https://github.com/yash1648/brain-mcp | `v0.2.0-rc.1` (`2026-12-26`, release candidate), 3.53 ms p50 cold CLI, 2.47 ms p50 FTS5, 6 concurrent servers in 20.24 MB PSS, 100K batched index 7.49 s. | 2026-12-26 |
| Additional Public Repos | GitHub API (`yash1648/*`) | Verified READMEs & metadata for `MicroDocsAI`, `certichain`, `ollama-rust`, `nexus`, `linux-hardening`, `repo-lens-ai`, `study-hub`, `pr-review-bot`, `AeroShare`, `rust-assistant`, `Daily-Dairy-AI`, `FinTrack-AI`, `LibraryManagementSystem-Hibernate`, `obsidian-panel`, `contract-summarization-tool`, `mc-server`. | 2026-12-26 |
| Updated Local Resume PDF | `public/resume.pdf` (73.7 KB, mtime `2026-12-26 20:35:41 +0530`) | Location `Dhule, Maharashtra, India`, Slytherin EduTech (`Ranchi, Jharkhand`, Remote, Aug 2024 – Jan 2025), Arcelor (`Dhule, Maharashtra`, Remote, Jun 2023 – Jul 2023), B.Tech CE (`R. C. Patel Institute of Technology, Shirpur`, `2025 – Present`), Diploma CE (`Nikam Institute of Technology, Dhule`, `2021 – 2024`, 89% Distinction Rank 1), 3 certifications (IBM Java Developer Mar 2026 `M14P3UKWFGNO`, Duke Rust Fundamentals Jun 2026 `RAAB9CDJZDKI`, Kaggle 5-Day AI Agents Dec 2025). | 2026-12-26 |
| Existing Verified Writing Config | `src/data/content.ts` (originally `src/config/blog.json`) | 16 external LinkedIn post URLs preserved verbatim (`https://www.linkedin.com/posts/yashbagal666_...`). | 2026-12-26 |
| X Profile Link | https://x.com/GrimRustDev | Verified handle via GitHub profile `twitter_username: "GrimRustDev"`. | 2026-12-26 |

## 2. Inaccessible / Restricted Sources

| Source | Status | Reason | Action Needed |
|---|---|---|---|
| LinkedIn (`linkedin.com/in/yashbagal666/`) | **Inaccessible (HTTP `999`)** | Authwall / anti-scraping restriction. Not bypassed. | Provide official LinkedIn data export (Profile, Certifications, Positions, Posts) to verify additional roles/certifications/dates. |
| X timeline (`x.com/GrimRustDev`) | **Partially inaccessible** | Handle verified via GitHub, but unauthenticated HTTP returns JS shell (`<title>X</title>`); posts cannot be audited without login. | Provide any specific X post URLs or highlights to feature. |
| Brain MCP (`brain search`) | **No matching personal/cert notes** | Queried `Yash Bagal certifications education` and `MicroDocsAI Edu-Solver` — zero vault matches. | None. |

## 3. Discrepancies & Unverified Items (Not Published as Facts)

1. **B.Tech graduation period:** Prompt notes `2025–2028` may appear on LinkedIn; latest local `public/resume.pdf` (`2026-12-26`) states **`2025 – Present`**. Keeping `2025 – Present` until confirmed via owner approval or LinkedIn export.
2. **Additional certifications mentioned in prompt:** `The Linux Foundation`, `CodeChef`, `Fortinet`, `HackerRank`, `Udemy`, `Meta Brains`, and `Institute of Management, Technology and Finance` are **not** listed in `public/resume.pdf` and are not publicly verifiable due to LinkedIn HTTP `999`. **No titles, dates, or credential IDs were fabricated.** Add exact titles/dates/URLs (or LinkedIn export) to publish them.
3. **`Edu-Solver AI`:** Not found among `yash1648`'s public or private GitHub repositories or local `/home/grim/Projects/`. Omitted until repository URL or verified details are supplied.
4. **Excluded unrelated search hits:** Web search surfaced an unrelated Scribd/MITAOE Pune student sharing a similar name — **explicitly excluded** and never associated with Yash Ambarraj Bagal (RCPIT Shirpur).
5. **Resume PDF privacy note:** `public/resume.pdf` (integrated unchanged as requested) contains a personal phone number and postal code (omitted here and intentionally excluded from the rendered web UI).
6. **`pr-review-bot` language discrepancy:** `public/resume.pdf` lists `Python · GitHub API · Ollama`, while GitHub's actual repository (`yash1648/pr-review-bot`) is **Java (Spring Boot)** with Shell/Makefile/Dockerfile. Web UI reflects the actual GitHub repository stack (`Java / Spring Boot`); owner may want to update the resume PDF line later.
7. **`Omawall` release tag order:** GitHub releases show `v0.3.0` (`2026-12-19`, marked non-prerelease on GitHub though README labels it tested pre-release) and `v0.2.0-alpha.0` (`2026-12-23`, marked prerelease). Portfolio accurately links `v0.3.0` as `Pre-release · v0.3.0`.
8. **`CertiChain` live URL:** Repository README links `https://certichain-alpha.vercel.app` (included in archive card metadata as an alpha demo link).
9. **JPMC Forage Simulation:** Public fork `yash1648/forage-midas` (`2024-08-15`) exists; treated as coursework/program simulation rather than employment.
