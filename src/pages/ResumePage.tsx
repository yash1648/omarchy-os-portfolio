import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Github, Linkedin, Mail, Printer } from 'lucide-react';
import { content, flagshipProjects } from '@/data/content';
import { usePageMeta } from '@/lib/seo';

export const ResumePage: React.FC = () => {
  usePageMeta({
    title: 'Resume',
    description:
      'Accessible web resume overview and downloadable PDF for Yash Ambarraj Bagal — Software Engineer (Backend, Systems & AI Infrastructure).',
    canonicalPath: '/resume',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">Resume</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Curriculum Vitae
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={content.profile.resumeUrl}
            download
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Download size={15} aria-hidden="true" />
            <span>Download PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-strong bg-card px-4 text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            <Printer size={15} aria-hidden="true" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* Printable structured sheet */}
      <article className="rounded-2xl border border-border bg-card p-6 sm:p-10 space-y-8">
        <header className="border-b border-border pb-6 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            {content.profile.name}
          </h2>
          <p className="font-mono text-sm text-primary">{content.profile.positioning}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span>{content.profile.location}</span>
            <a href={`mailto:${content.profile.email}`} className="inline-flex items-center gap-1 hover:text-foreground">
              <Mail size={12} aria-hidden="true" /> {content.profile.email}
            </a>
            <a href={content.profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
              <Github size={12} aria-hidden="true" /> github.com/yash1648
            </a>
            <a href={content.profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
              <Linkedin size={12} aria-hidden="true" /> linkedin.com/in/yashbagal666
            </a>
            <a href={content.profile.x} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
              <span aria-hidden="true" className="font-mono font-semibold">𝕏</span> @GrimRustDev
            </a>
          </div>
        </header>

        <section className="space-y-2">
          <h3 className="font-mono text-xs uppercase tracking-wider text-primary">Summary</h3>
          <p className="text-sm leading-relaxed text-foreground/90">{content.profile.intro}</p>
        </section>

        <section className="space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-wider text-primary">Experience</h3>
          {content.experience.map((exp) => (
            <div key={exp.id} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-foreground">
                  {exp.role} — <span className="font-normal text-muted-foreground">{exp.company}{exp.location ? `, ${exp.location}` : ''} ({exp.mode})</span>
                </p>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">{exp.duration}</span>
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground list-disc pl-5">
                {exp.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-wider text-primary">Selected Systems</h3>
          <div className="space-y-3">
            {flagshipProjects.map((p) => (
              <div key={p.slug} className="space-y-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <Link to={`/projects/${p.slug}`} className="text-sm font-semibold text-foreground hover:text-primary">
                    {p.title}{' '}
                    <span className="font-mono text-[11px] font-normal text-muted-foreground">
                      ({p.statusLabel})
                    </span>
                  </Link>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {p.tech.slice(0, 4).join(' · ')}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">{p.tagline}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-primary">Technical Capabilities</h3>
          <dl className="space-y-2 text-xs">
            {content.capabilities.map((cap) => (
              <div key={cap.id} className="grid gap-1 sm:grid-cols-12">
                <dt className="sm:col-span-4 font-semibold text-foreground">{cap.title}</dt>
                <dd className="sm:col-span-8 text-muted-foreground font-mono">
                  {cap.skills.join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="grid gap-6 sm:grid-cols-2 border-t border-border pt-6">
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-primary">Education</h3>
            {content.education.map((ed) => (
              <div key={ed.id} className="text-xs space-y-0.5">
                <p className="font-semibold text-foreground">{ed.degree}</p>
                <p className="text-muted-foreground">{ed.institution}</p>
                <p className="font-mono text-[11px] text-muted-foreground tabular-nums">{ed.duration}</p>
                {ed.details && <p className="text-foreground/85">{ed.details}</p>}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-primary">Certifications</h3>
            {content.certifications.map((c) => (
              <div key={c.id} className="text-xs space-y-0.5">
                <p className="font-semibold text-foreground">{c.title}</p>
                <p className="text-muted-foreground">
                  {c.issuer} · Issued {c.issued}
                  {c.credentialId ? ` · ID: ${c.credentialId}` : ''}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
