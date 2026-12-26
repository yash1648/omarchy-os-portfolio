import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Briefcase, Download, GitMerge, GraduationCap } from 'lucide-react';
import { content } from '@/data/content';
import { usePageMeta } from '@/lib/seo';

export const ExperiencePage: React.FC = () => {
  usePageMeta({
    title: 'Experience, Education & Certifications',
    description:
      'Verified software engineering internships, Computer Engineering education and technical certifications for Yash Ambarraj Bagal.',
    canonicalPath: '/experience',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-14">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
            Background
          </p>
          <h1 className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-semibold tracking-[-0.025em] text-foreground">
            Experience &amp; Education
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            Verified trainee and internship roles, academic record and technical credentials aligned
            directly with my current resume.
          </p>
        </div>
        <a
          href={content.profile.resumeUrl}
          download
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-border-strong bg-card px-4 text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          <Download size={15} aria-hidden="true" />
          <span>Resume PDF</span>
        </a>
      </header>

      {/* Work Experience */}
      <section aria-labelledby="work-heading" className="space-y-6">
        <h2 id="work-heading" className="inline-flex items-center gap-2 text-xl font-semibold text-foreground">
          <Briefcase size={18} aria-hidden="true" className="text-primary" />
          Work Experience
        </h2>
        <div className="relative space-y-6 border-l border-border pl-6">
          {content.experience.map((exp) => (
            <article key={exp.id} className="relative rounded-xl border border-border bg-card p-5 sm:p-6 space-y-3">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {exp.duration}
                </span>
              </div>
              <p className="font-mono text-xs text-primary">
                {exp.company}{exp.location ? ` · ${exp.location}` : ''} · {exp.mode}
              </p>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground pt-1">
                {exp.achievements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.stack.map((tech) => (
                  <span key={tech} className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground/85">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section aria-labelledby="edu-heading" className="space-y-6">
        <h2 id="edu-heading" className="inline-flex items-center gap-2 text-xl font-semibold text-foreground">
          <GraduationCap size={19} aria-hidden="true" className="text-primary" />
          Education
        </h2>
        <div className="space-y-4">
          {content.education.map((ed) => (
            <article key={ed.id} className="rounded-xl border border-border bg-card p-5 space-y-1.5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-base font-semibold text-foreground">{ed.degree}</h3>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {ed.duration}
                </span>
              </div>
              <p className="text-sm text-primary font-medium">{ed.institution}</p>
              <p className="font-mono text-xs text-muted-foreground">{ed.location}</p>
              {ed.details && <p className="text-sm text-foreground/85 pt-1">{ed.details}</p>}
            </article>
          ))}
        </div>
      </section>

      {/* Open-Source Activity (Verified GitHub API Snapshot) */}
      <section aria-labelledby="oss-heading" className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="oss-heading" className="inline-flex items-center gap-2 text-xl font-semibold text-foreground">
            <GitMerge size={19} aria-hidden="true" className="text-primary" />
            Open-Source Activity
          </h2>
          <span className="font-mono text-[11px] text-muted-foreground">
            Verified GitHub snapshot · {content.openSource.asOf}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="flex flex-col justify-center gap-1 rounded-xl border border-border bg-card p-4">
            <div className="font-mono text-2xl font-semibold text-foreground tabular-nums">
              {content.openSource.publicRepos}
            </div>
            <div className="text-xs leading-relaxed text-muted-foreground">
              Public repositories ({content.openSource.nonForkRepos} non-forks, {content.openSource.forkRepos} forks)
            </div>
          </div>
          <div className="flex flex-col justify-center gap-1 rounded-xl border border-border bg-card p-4">
            <div className="font-mono text-2xl font-semibold text-primary tabular-nums">
              {content.openSource.externalMergedPrs}
            </div>
            <div className="text-xs leading-relaxed text-muted-foreground">
              Merged external PRs across {content.openSource.externalReposCount} repos
            </div>
          </div>
          <div className="flex flex-col justify-center gap-2 rounded-xl border border-border bg-card p-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Top Languages (Non-fork)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {content.openSource.topLanguages.map((lang) => (
                <span key={lang.name} className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground tabular-nums">
                  {lang.name} {lang.count}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {content.openSource.contributions.map((contrib) => (
            <div key={contrib.repo} className="flex flex-col gap-2.5 p-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1 max-w-2xl">
                <a
                  href={contrib.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm font-semibold text-foreground hover:text-primary transition-colors break-words"
                >
                  {contrib.repo}
                </a>
                <p className="text-xs leading-relaxed text-muted-foreground">{contrib.summary}</p>
              </div>
              <span className="self-start shrink-0 whitespace-nowrap rounded-md border border-primary/30 bg-accent-soft px-2.5 py-1 font-mono text-[11px] text-primary tabular-nums">
                {contrib.prCount} merged {contrib.prCount === 1 ? 'PR' : 'PRs'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section aria-labelledby="cert-heading" className="space-y-6">
        <div className="space-y-1.5">
          <h2 id="cert-heading" className="inline-flex items-center gap-2 text-xl font-semibold text-foreground">
            <Award size={19} aria-hidden="true" className="text-primary" />
            Verified Certifications
          </h2>
          <p className="text-xs text-muted-foreground">
            Showing credentials verified from my current resume. Additional certificates hosted on
            LinkedIn can be viewed directly on{' '}
            <a
              href={content.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:opacity-85"
            >
              my LinkedIn profile
            </a>
            .
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 space-y-4"
            >
              <div className="space-y-2">
                <span className="inline-block rounded-md border border-primary/30 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-primary">
                  {cert.category}
                </span>
                <h3 className="text-sm font-semibold leading-snug text-foreground">{cert.title}</h3>
                <p className="text-xs text-muted-foreground">{cert.issuer}</p>
              </div>
              <div className="border-t border-border pt-3 flex flex-col gap-0.5 font-mono text-[11px] text-muted-foreground tabular-nums">
                <span>Issued {cert.issued}</span>
                {cert.credentialId && (
                  <span className="text-primary break-all">ID: {cert.credentialId}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-border bg-card/60 p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Want to review the formatted single-page overview or grab the PDF?
        </p>
        <Link
          to="/resume"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Open Resume View
        </Link>
      </div>
    </div>
  );
};
