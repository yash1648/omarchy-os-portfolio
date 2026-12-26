import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  Terminal,
} from 'lucide-react';
import { content, flagshipProjects, getProjectTitleBySlug } from '@/data/content';
import { StatusBadge } from '@/components/common/StatusBadge';
import { ArchitectureDiagram } from '@/components/diagrams/ArchitectureDiagram';
import { usePageMeta } from '@/lib/seo';

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: content.profile.name,
  jobTitle: content.profile.positioning,
  url: content.profile.portfolioUrl,
  email: `mailto:${content.profile.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhule',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  sameAs: [content.profile.github, content.profile.linkedin, content.profile.x],
};

export const HomePage: React.FC = () => {
  usePageMeta({
    title: `${content.profile.name} — Software Engineer (Backend, Systems & AI Infrastructure)`,
    description: content.profile.intro,
    canonicalPath: '/',
    jsonLd: homeJsonLd,
  });

  const [leadProject, ...secondaryFlagships] = flagshipProjects;

  return (
    <div className="divide-y divide-border">
      {/* 1. Hero — immediate paint, zero blocking animation */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_75%_20%,hsl(var(--primary)/0.08),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
                <MapPin size={12} aria-hidden="true" className="text-primary shrink-0" />
                <span>{content.profile.location}</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground">
                  {content.profile.name}
                </h1>
                <p className="font-mono text-sm sm:text-base text-primary font-medium">
                  {content.profile.positioning}
                </p>
              </div>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground">
                {content.profile.intro}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
                <Link
                  to="/projects"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-4 sm:px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <span>View Projects</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={content.profile.resumeUrl}
                  download
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-card px-4 sm:px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <Link
                  to="/desktop"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-border px-4 font-mono text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Terminal size={14} aria-hidden="true" />
                  <span>Launch Omarchy OS</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-3 text-sm text-muted-foreground">
                <a
                  href={content.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={content.profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={content.profile.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <span aria-hidden="true" className="font-mono text-xs font-semibold">𝕏</span>
                  <span>@GrimRustDev</span>
                </a>
                <a
                  href={`mailto:${content.profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{content.profile.email}</span>
                </a>
              </div>
            </div>

            {/* Right editorial spec panel — grounded, zero fake metrics */}
            <div className="lg:col-span-4">
              <div className="rounded-xl border border-border bg-card p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Engineering Profile
                  </span>
                  <span className="font-mono text-[11px] text-primary">spec.json</span>
                </div>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Core Stack</dt>
                    <dd className="text-right font-mono text-xs text-foreground">Java · Rust · Python</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Flagship Systems</dt>
                    <dd className="text-right font-mono text-xs text-foreground tabular-nums">
                      {flagshipProjects.length} case studies
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Public GitHub</dt>
                    <dd className="text-right font-mono text-xs text-foreground tabular-nums">
                      {content.openSource.publicRepos} repos ({content.openSource.nonForkRepos} src)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Ext. Merged PRs</dt>
                    <dd className="text-right font-mono text-xs text-foreground tabular-nums">
                      {content.openSource.externalMergedPrs} across {content.openSource.externalReposCount} repos
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Technical Writing</dt>
                    <dd className="text-right font-mono text-xs text-foreground tabular-nums">
                      {content.writing.length} published notes
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Education</dt>
                    <dd className="text-right font-mono text-xs text-foreground">
                      B.Tech CE (2025–Present)
                    </dd>
                  </div>
                </dl>
                <div className="border-t border-border pt-3">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Local-first focus: deterministic pipelines, measured benchmarks and honest
                    release status across every project.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Flagship Projects — deliberate asymmetrical composition */}
      <section aria-labelledby="flagship-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
                Selected Work
              </p>
              <h2
                id="flagship-heading"
                className="text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold tracking-[-0.02em] text-foreground"
              >
                Flagship Engineering Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <span>Browse all {content.projects.length} projects</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Lead feature — full-width asymmetrical card */}
          {leadProject && (
            <article className="group grid min-w-0 gap-6 overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-7 lg:grid-cols-12 lg:items-center transition-colors hover:border-border-strong">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={leadProject.status} label={leadProject.statusLabel} />
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {leadProject.category} · {leadProject.language}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                  <Link
                    to={`/projects/${leadProject.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {leadProject.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {leadProject.description}
                </p>
                {leadProject.highlights && (
                  <ul className="space-y-1.5 border-t border-border pt-3 text-xs text-foreground/85">
                    {leadProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to={`/projects/${leadProject.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    <span>Read case study</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <a
                    href={leadProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>Source</span>
                  </a>
                </div>
              </div>
              <div className="lg:col-span-7">
                {leadProject.screenshots?.[0] ? (
                  <figure className="m-0 overflow-hidden rounded-xl border border-border bg-surface-elevated">
                    <img
                      src={leadProject.screenshots[0].src}
                      alt={leadProject.screenshots[0].alt}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                      loading="eager"
                    />
                    <figcaption className="border-t border-border px-3 py-2 font-mono text-[11px] text-muted-foreground">
                      {leadProject.screenshots[0].caption}
                    </figcaption>
                  </figure>
                ) : (
                  leadProject.diagramId && <ArchitectureDiagram id={leadProject.diagramId} compact />
                )}
              </div>
            </article>
          )}

          {/* Remaining 3 flagship projects */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {secondaryFlagships.map((project) => (
              <article
                key={project.slug}
                className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-border-strong"
              >
                <div className="mb-4 overflow-hidden rounded-lg border border-border bg-surface-elevated">
                  {project.screenshots?.[0] ? (
                    <img
                      src={project.screenshots[0].src}
                      alt={project.screenshots[0].alt}
                      className="aspect-[16/10] w-full object-cover"
                      loading="eager"
                    />
                  ) : (
                    project.diagramId && (
                      <div className="aspect-[16/10] p-1">
                        <ArchitectureDiagram id={project.diagramId} compact />
                      </div>
                    )
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <StatusBadge status={project.status} label={project.statusLabel} />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-foreground/85"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5 text-sm">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                  >
                    <span>Case study</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Repo: ${project.title} on GitHub`}
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github size={14} aria-hidden="true" />
                    <span className="text-xs">Repo</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Evidence-Backed Engineering Capabilities (no fake percentages) */}
      <section aria-labelledby="capabilities-heading" className="py-16 sm:py-20 bg-card/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
              Capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold tracking-[-0.02em] text-foreground"
            >
              Skills backed by working systems
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Instead of arbitrary skill bars, each engineering domain maps directly to shipped
              repositories and measurable implementations.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {content.capabilities.map((group) => (
              <div
                key={group.id}
                className="flex flex-col rounded-xl border border-border bg-card p-5 space-y-4"
              >
                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{group.summary}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 flex-1 content-start">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="border-t border-border pt-3">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">
                    Evidence
                  </span>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                    {group.evidenceSlugs.slice(0, 3).map((slug) => {
                      const isFlagship = flagshipProjects.some((p) => p.slug === slug);
                      return isFlagship ? (
                        <Link
                          key={slug}
                          to={`/projects/${slug}`}
                          className="font-mono text-primary hover:underline"
                        >
                          {getProjectTitleBySlug(slug)}
                        </Link>
                      ) : (
                        <Link
                          key={slug}
                          to={`/projects?q=${encodeURIComponent(getProjectTitleBySlug(slug))}`}
                          className="font-mono text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {getProjectTitleBySlug(slug)}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Experience & Education Highlights */}
      <section aria-labelledby="experience-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-end justify-between gap-4">
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
                    Experience
                  </p>
                  <h2
                    id="experience-heading"
                    className="text-2xl font-semibold tracking-[-0.02em] text-foreground"
                  >
                    Recent roles
                  </h2>
                </div>
                <Link
                  to="/experience"
                  className="text-sm font-medium text-primary hover:underline shrink-0"
                >
                  Full timeline →
                </Link>
              </div>
              <div className="space-y-4">
                {content.experience.map((role) => (
                  <div key={role.id} className="rounded-xl border border-border bg-card p-5 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-foreground">{role.role}</h3>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {role.duration}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-primary">
                      {role.company} · {role.mode}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {role.achievements[0]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
                  Education &amp; Credentials
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
                  Academic background
                </h2>
              </div>
              <div className="space-y-3">
                {content.education.map((ed) => (
                  <div key={ed.id} className="rounded-xl border border-border bg-card p-4 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-foreground inline-flex items-center gap-1.5">
                        <GraduationCap size={15} aria-hidden="true" className="text-primary shrink-0" />
                        <span>{ed.degree}</span>
                      </h3>
                      <span className="font-mono text-[11px] text-muted-foreground shrink-0 tabular-nums">
                        {ed.duration}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {ed.institution}, {ed.location}
                    </p>
                    {ed.details && <p className="text-xs text-foreground/85 pt-0.5">{ed.details}</p>}
                  </div>
                ))}
                <div className="rounded-xl border border-border bg-card p-4">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-2.5">
                    Verified Certifications
                  </h3>
                  <ul className="space-y-2 text-xs">
                    {content.certifications.map((cert) => (
                      <li key={cert.id} className="flex items-baseline justify-between gap-2">
                        <span className="text-foreground font-medium">{cert.title}</span>
                        <span className="font-mono text-[11px] text-muted-foreground shrink-0 tabular-nums">
                          {cert.issuer} · {cert.issued}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Selected Technical Writing */}
      <section aria-labelledby="writing-heading" className="py-16 sm:py-20 bg-card/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
                Writing
              </p>
              <h2
                id="writing-heading"
                className="text-2xl font-semibold tracking-[-0.02em] text-foreground"
              >
                Selected technical notes
              </h2>
            </div>
            <Link to="/writing" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              <BookOpen size={15} aria-hidden="true" />
              <span>All {content.writing.length} articles</span>
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {content.writing.slice(0, 4).map((post) => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-border-strong"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                    <span>{post.topic}</span>
                    <span>External · {post.source}</span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary">
                  <span>Read on LinkedIn</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Omarchy Workstation Invitation */}
      <section aria-labelledby="workstation-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-2xl border border-primary/25 bg-card p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
                Signature Experience
              </p>
              <h2
                id="workstation-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-foreground"
              >
                Explore the Omarchy Workstation
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground max-w-xl">
                Prefer exploring through a keyboard-driven Linux desktop? Launch the interactive
                workstation powered by the exact same portfolio content — complete with draggable
                windows, a live clock, command history, tab completion and mobile-friendly app
                panels.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/desktop"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Monitor size={16} aria-hidden="true" />
                  <span>Open Workstation</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div
                aria-hidden="true"
                className="rounded-xl border border-border-strong bg-background p-4 font-mono text-xs leading-relaxed text-muted-foreground shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-border pb-2.5 mb-3">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[11px]">omarchy — zsh</span>
                </div>
                <p><span className="text-primary">❯</span> whoami</p>
                <p className="text-foreground mb-2">{content.profile.name}</p>
                <p><span className="text-primary">❯</span> ls ~/flagship</p>
                <p className="text-foreground/90 mb-2">
                  omawall/  career-scout-mcp/  reelforge/  brain-mcp/
                </p>
                <p><span className="text-primary">❯</span> open --mode workstation</p>
                <p className="text-primary">ready at /desktop</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
