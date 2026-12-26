import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { flagshipProjects, getProjectBySlug } from '@/data/content';
import { StatusBadge } from '@/components/common/StatusBadge';
import { InlineCodeText } from '@/components/common/InlineCodeText';
import { ArchitectureDiagram } from '@/components/diagrams/ArchitectureDiagram';
import { usePageMeta } from '@/lib/seo';

export const ProjectCaseStudyPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  usePageMeta({
    title: project ? `${project.title} — Case Study` : 'Project Not Found',
    description: project?.tagline ?? 'The requested project case study could not be found.',
    canonicalPath: project ? `/projects/${project.slug}` : '/projects',
    type: 'article',
    jsonLd: project
      ? {
          '@context': 'https://schema.org',
          '@type': 'SoftwareSourceCode',
          name: project.title,
          description: project.description,
          codeRepository: project.github,
          programmingLanguage: project.language,
          author: { '@type': 'Person', name: 'Yash Ambarraj Bagal' },
        }
      : undefined,
  });

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-5">
        <h1 className="text-3xl font-semibold text-foreground">Project not found</h1>
        <p className="text-sm text-muted-foreground">
          No project matches <code className="font-mono text-primary">{slug}</code>.
        </p>
        <Link
          to="/projects"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const flagshipIndex = flagshipProjects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    flagshipIndex >= 0
      ? flagshipProjects[(flagshipIndex - 1 + flagshipProjects.length) % flagshipProjects.length]
      : null;
  const nextProject =
    flagshipIndex >= 0 ? flagshipProjects[(flagshipIndex + 1) % flagshipProjects.length] : null;

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 space-y-12">
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          All projects
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-6 border-b border-border pb-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <StatusBadge status={project.status} label={project.statusLabel} />
          <span className="font-mono text-xs text-muted-foreground">{project.category}</span>
          <span aria-hidden="true" className="text-muted-foreground">·</span>
          <span className="font-mono text-xs text-muted-foreground">{project.language}</span>
          {project.license && (
            <>
              <span aria-hidden="true" className="text-muted-foreground">·</span>
              <span className="font-mono text-xs text-muted-foreground">{project.license}</span>
            </>
          )}
        </div>

        <div className="space-y-3">
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Github size={15} aria-hidden="true" />
            <span>View on GitHub</span>
          </a>
          {project.releaseUrl && project.releaseTag && (
            <a
              href={project.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-strong bg-card px-4 font-mono text-xs font-medium text-foreground hover:bg-muted transition-colors"
            >
              <Tag size={14} aria-hidden="true" />
              <span>Release {project.releaseTag}</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Metadata bar */}
        <dl className="grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-4 sm:grid-cols-4 text-xs">
          <div>
            <dt className="font-mono uppercase tracking-wider text-muted-foreground">Role</dt>
            <dd className="mt-1 font-medium text-foreground">{project.role ?? 'Author'}</dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wider text-muted-foreground">Year</dt>
            <dd className="mt-1 font-mono text-foreground tabular-nums">{project.year}</dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wider text-muted-foreground">Status</dt>
            <dd className="mt-1 font-medium text-foreground">{project.statusLabel}</dd>
          </div>
          <div>
            <dt className="font-mono uppercase tracking-wider text-muted-foreground">Primary Stack</dt>
            <dd className="mt-1 font-mono text-foreground">{project.language}</dd>
          </div>
        </dl>
      </header>

      {/* Primary Visual (Real screenshot or diagram) */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section aria-label="Project screenshots" className="space-y-4">
          <figure className="m-0 overflow-hidden rounded-2xl border border-border bg-card">
            <img
              src={project.screenshots[0].src}
              alt={project.screenshots[0].alt}
              className="w-full h-auto object-cover"
            />
            <figcaption className="border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
              {project.screenshots[0].caption}
            </figcaption>
          </figure>

          {project.screenshots.length > 1 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.screenshots.slice(1).map((shot) => (
                <figure key={shot.src} className="m-0 overflow-hidden rounded-xl border border-border bg-card">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                  />
                  <figcaption className="border-t border-border px-3 py-2 font-mono text-[11px] text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Overview & Problem */}
      {(project.overview || project.problem) && (
        <section className="grid gap-8 md:grid-cols-2">
          {project.overview && (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-foreground">Overview</h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                <InlineCodeText text={project.overview} />
              </p>
            </div>
          )}
          {project.problem && (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-foreground">Problem &amp; Motivation</h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                <InlineCodeText text={project.problem} />
              </p>
            </div>
          )}
        </section>
      )}

      {/* Architecture */}
      {(project.diagramId || project.architectureSummary || project.architectureSteps) && (
        <section aria-labelledby="arch-heading" className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">Architecture</p>
            <h2 id="arch-heading" className="text-2xl font-semibold tracking-tight text-foreground">
              System design &amp; data flow
            </h2>
            {project.architectureSummary && (
              <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                <InlineCodeText text={project.architectureSummary} />
              </p>
            )}
          </div>

          {project.diagramId && <ArchitectureDiagram id={project.diagramId} />}

          {project.architectureSteps && (
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {project.architectureSteps.map((step, i) => (
                <li key={step.title} className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                  <span className="font-mono text-[11px] text-primary">0{i + 1}</span>
                  <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{step.detail}</p>
                </li>
              ))}
            </ol>
          )}
        </section>
      )}

      {/* Technology Stack */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground">Technology stack</h2>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-card px-3 py-1 font-mono text-xs text-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Challenges & Key Decisions */}
      {(project.challenges || project.decisions) && (
        <section className="grid gap-8 lg:grid-cols-12">
          {project.challenges && (
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Engineering challenges</h2>
              <div className="space-y-3">
                {project.challenges.map((c) => (
                  <div key={c.title} className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                    <h3 className="text-sm font-semibold text-foreground">{c.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      <InlineCodeText text={c.resolution} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {project.decisions && (
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Key design decisions</h2>
              <ul className="space-y-3 rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
                {project.decisions.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
                    <InlineCodeText text={d} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Benchmarks */}
      {project.benchmarks && project.benchmarks.length > 0 && (
        <section aria-labelledby="bench-heading" className="space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
              Measured Performance
            </p>
            <h2 id="bench-heading" className="text-xl font-semibold text-foreground">
              Benchmark results
            </h2>
            {project.benchmarkContext && (
              <p className="text-xs leading-relaxed text-muted-foreground max-w-3xl">
                <InlineCodeText text={project.benchmarkContext} />
              </p>
            )}
          </div>
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-border bg-muted/50 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Workload</th>
                  <th className="px-4 py-3 font-medium">Measured Result</th>
                  <th className="px-4 py-3 font-medium">Measurement Context</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {project.benchmarks.map((row) => (
                  <tr key={row.workload}>
                    <td className="px-4 py-3 text-foreground">{row.workload}</td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-primary tabular-nums whitespace-nowrap">
                      {row.result}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.context}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Security, Testing & Honest Limitations */}
      <section className="grid gap-6 md:grid-cols-2">
        {project.securityNotes && (
          <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <h2 className="inline-flex items-center gap-2 text-base font-semibold text-foreground">
              <ShieldCheck size={17} aria-hidden="true" className="text-primary" />
              Security &amp; reliability
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              {project.securityNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  <InlineCodeText text={note} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.limitations && (
          <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <h2 className="inline-flex items-center gap-2 text-base font-semibold text-foreground">
              <AlertCircle size={17} aria-hidden="true" className="text-amber-500" />
              Known limitations &amp; release status
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              {project.limitations.map((lim) => (
                <li key={lim} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                  <InlineCodeText text={lim} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {project.testingNotes && (
        <section className="rounded-xl border border-border bg-card p-5 space-y-3">
          <h2 className="text-base font-semibold text-foreground">Testing &amp; validation</h2>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            {project.testingNotes.map((t) => (
              <li key={t} className="flex items-start gap-2">
                <CheckCircle2 size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                <InlineCodeText text={t} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.lessons && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Lessons learned</h2>
          <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground max-w-3xl">
            {project.lessons.map((l) => (
              <li key={l} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <InlineCodeText text={l} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Prev / Next Navigation */}
      {prevProject && nextProject && (
        <nav
          aria-label="Flagship case studies navigation"
          className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group rounded-xl border border-border bg-card p-4 transition-colors hover:border-border-strong"
          >
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
              <ArrowLeft size={12} aria-hidden="true" /> Previous
            </span>
            <span className="mt-1 block text-base font-semibold text-foreground group-hover:text-primary transition-colors">
              {prevProject.title}
            </span>
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-border-strong"
          >
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
              Next <ArrowRight size={12} aria-hidden="true" />
            </span>
            <span className="mt-1 block text-base font-semibold text-foreground group-hover:text-primary transition-colors">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      )}
    </article>
  );
};
