import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Monitor } from 'lucide-react';
import { BrandMark } from '@/components/brand/BrandMark';
import { content, flagshipProjects, getProjectTitleBySlug } from '@/data/content';
import { usePageMeta } from '@/lib/seo';

const principles = [
  {
    title: 'Local-first & inspectable',
    detail:
      'Software should respect user hardware and privacy: plain Markdown vaults, private SQLite stores, explicit opt-in downloads and deterministic baselines before LLM layers.',
  },
  {
    title: 'Bounded by construction',
    detail:
      'Whether sizing IPC queues, streaming 60-minute audio in 0.92 MB windows or fencing concurrent agent task leases, explicit bounds prevent silent runaway failures.',
  },
  {
    title: 'Measured, not marketed',
    detail:
      'Every performance number carries hardware, workload and release context — and missed targets or alpha limitations are documented as plainly as passing benchmarks.',
  },
  {
    title: 'Honest release discipline',
    detail:
      'Alpha, pre-release, release candidate and stable software stay clearly separated so users and reviewers know exactly what has been verified.',
  },
];

export const AboutPage: React.FC = () => {
  usePageMeta({
    title: 'About',
    description:
      'Background, engineering philosophy and focus areas of Yash Ambarraj Bagal — backend services, systems programming and local-first AI infrastructure.',
    canonicalPath: '/about',
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-16">
      <header className="grid gap-8 md:grid-cols-12 md:items-start">
        <div className="md:col-span-8 space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">About</p>
          <h1 className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-foreground">
            Engineering reliable systems from backend APIs to native Linux tools.
          </h1>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground max-w-[68ch]">
            {content.profile.bio.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs">
              <MapPin size={14} aria-hidden="true" className="text-primary" />
              {content.profile.location}
            </span>
          </div>
        </div>

        <aside className="md:col-span-4 rounded-2xl border border-border bg-card p-6 space-y-5">
          <div className="flex items-center gap-3">
            <BrandMark size={48} />
            <div>
              <div className="font-semibold text-foreground">{content.profile.shortName}</div>
              <div className="font-mono text-xs text-primary">Computer Engineering</div>
            </div>
          </div>
          <div className="border-t border-border pt-4 space-y-2.5">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Focus Areas
            </h2>
            <ul className="space-y-2 text-xs leading-relaxed text-foreground/90">
              {content.profile.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-border pt-4 flex flex-col gap-2">
            <Link
              to="/experience"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <span>Experience &amp; Education</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/desktop"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-4 font-mono text-xs text-foreground hover:bg-muted transition-colors"
            >
              <Monitor size={14} aria-hidden="true" />
              <span>Omarchy Workstation</span>
            </Link>
          </div>
        </aside>
      </header>

      <section aria-labelledby="philosophy-heading" className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
            How I Build
          </p>
          <h2 id="philosophy-heading" className="text-2xl font-semibold tracking-tight text-foreground">
            Engineering principles
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map((item) => (
            <div key={item.title} className="rounded-xl border border-border bg-card p-5 space-y-2">
              <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-cap-heading" className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
            Technical Scope
          </p>
          <h2 id="about-cap-heading" className="text-2xl font-semibold tracking-tight text-foreground">
            Capabilities &amp; evidence
          </h2>
        </div>
        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {content.capabilities.map((group) => (
            <div key={group.id} className="grid gap-4 p-5 md:grid-cols-12 md:items-start">
              <div className="md:col-span-4 space-y-1">
                <h3 className="text-sm font-semibold text-foreground">{group.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{group.summary}</p>
              </div>
              <div className="md:col-span-5 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground/90">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="md:col-span-3 flex flex-wrap gap-x-2.5 gap-y-1 text-xs md:justify-end">
                {group.evidenceSlugs.map((slug) => {
                  const isFlagship = flagshipProjects.some((p) => p.slug === slug);
                  return isFlagship ? (
                    <Link key={slug} to={`/projects/${slug}`} className="font-mono text-primary hover:underline">
                      {getProjectTitleBySlug(slug)}
                    </Link>
                  ) : (
                    <Link
                      key={slug}
                      to={`/projects?q=${encodeURIComponent(getProjectTitleBySlug(slug))}`}
                      className="font-mono text-muted-foreground hover:text-foreground"
                    >
                      {getProjectTitleBySlug(slug)}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
