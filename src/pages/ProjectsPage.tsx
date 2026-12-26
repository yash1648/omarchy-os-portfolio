import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github, Search, X } from 'lucide-react';
import { archiveProjects, content, flagshipProjects, projectCategories } from '@/data/content';
import { StatusBadge } from '@/components/common/StatusBadge';
import { InlineCodeText } from '@/components/common/InlineCodeText';
import { ArchitectureDiagram } from '@/components/diagrams/ArchitectureDiagram';
import { usePageMeta } from '@/lib/seo';
import { cn } from '@/lib/utils';

export const ProjectsPage: React.FC = () => {
  usePageMeta({
    title: 'Projects & Case Studies',
    description:
      'Flagship systems, AI infrastructure, backend services and open-source developer tools built by Yash Ambarraj Bagal.',
    canonicalPath: '/projects',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState<string>(searchParams.get('category') ?? 'All');

  const updateCategory = (next: string) => {
    setCategory(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'All') params.delete('category');
    else params.set('category', next);
    setSearchParams(params, { replace: true });
  };

  const updateQuery = (next: string) => {
    setQuery(next);
    const params = new URLSearchParams(searchParams);
    if (!next.trim()) params.delete('q');
    else params.set('q', next);
    setSearchParams(params, { replace: true });
  };

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (p: (typeof content.projects)[number]) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      );
    };
  }, [category, query]);

  const filteredFlagships = flagshipProjects.filter(matches);
  const filteredArchive = archiveProjects.filter(matches);
  const totalMatches = filteredFlagships.length + filteredArchive.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">Projects</p>
        <h1 className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-semibold tracking-[-0.025em] text-foreground">
          Systems, backends &amp; developer tools
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          {flagshipProjects.length} flagship engineering case studies backed by architecture docs
          and real benchmarks, alongside {archiveProjects.length} curated open-source repositories
          in the project archive.
        </p>
      </header>

      {/* Search & Filters */}
      <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="relative">
          <Search
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder="Filter by title, technology, language (e.g. Rust, Spring Boot, MCP)..."
            aria-label="Filter projects"
            className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={category === cat}
              onClick={() => updateCategory(cat)}
              className={cn(
                'h-9 rounded-md border px-3 font-mono text-xs transition-colors',
                category === cat
                  ? 'border-primary bg-accent-soft text-primary'
                  : 'border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground'
              )}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-muted-foreground tabular-nums">
            {totalMatches} shown
          </span>
        </div>
      </div>

      {totalMatches === 0 && (
        <div className="rounded-xl border border-border bg-card p-10 text-center space-y-3">
          <p className="text-sm text-muted-foreground">No projects match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              updateQuery('');
              updateCategory('All');
            }}
            className="inline-flex h-10 items-center rounded-md border border-border-strong px-4 font-mono text-xs text-foreground transition-colors hover:bg-muted"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Flagship Case Studies */}
      {filteredFlagships.length > 0 && (
        <section aria-labelledby="projects-flagship-heading" className="space-y-6">
          <h2 id="projects-flagship-heading" className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
            Flagship Case Studies ({filteredFlagships.length})
          </h2>
          <div className="space-y-6">
            {filteredFlagships.map((project, idx) => (
              <article
                key={project.slug}
                className="grid gap-6 rounded-2xl border border-border bg-card p-5 sm:p-6 lg:grid-cols-12 lg:items-center transition-colors hover:border-border-strong"
              >
                <div className={cn('lg:col-span-6 space-y-3.5', idx % 2 === 1 && 'lg:order-2')}>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={project.status} label={project.statusLabel} />
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {project.category} · {project.year}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                    <Link to={`/projects/${project.slug}`} className="hover:text-primary transition-colors">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <InlineCodeText text={project.description} />
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground/85"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                    >
                      <span>Read case study</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                  </div>
                </div>
                <div className={cn('lg:col-span-6', idx % 2 === 1 && 'lg:order-1')}>
                  {project.screenshots?.[0] ? (
                    <figure className="m-0 overflow-hidden rounded-xl border border-border bg-surface-elevated">
                      <img
                        src={project.screenshots[0].src}
                        alt={project.screenshots[0].alt}
                        className="aspect-[16/10] w-full object-cover"
                        loading="lazy"
                      />
                    </figure>
                  ) : (
                    project.diagramId && <ArchitectureDiagram id={project.diagramId} compact />
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Project Archive */}
      {filteredArchive.length > 0 && (
        <section aria-labelledby="projects-archive-heading" className="space-y-5">
          <h2 id="projects-archive-heading" className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
            Open-Source Project Archive ({filteredArchive.length})
          </h2>
          <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {filteredArchive.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between transition-colors hover:bg-muted/35"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-semibold text-foreground">{project.title}</h3>
                    <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {project.language}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {project.category} · {project.year}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <InlineCodeText text={project.description} />
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-foreground/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2 sm:pt-1">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-primary/35 bg-accent-soft px-3 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      <span>Demo</span>
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:text-primary"
                  >
                    <Github size={14} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
