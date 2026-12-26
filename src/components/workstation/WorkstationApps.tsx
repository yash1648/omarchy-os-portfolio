import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { content, flagshipProjects } from '@/data/content';
import { StatusBadge } from '@/components/common/StatusBadge';
import { BrandMark } from '@/components/brand/BrandMark';
import { buildMailtoHref, submitContactForm, validateContact } from '@/lib/contact';
import { toast } from 'sonner';

export const AboutApp: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center gap-3.5">
      <BrandMark size={44} />
      <div>
        <h2 className="text-lg font-semibold text-foreground">{content.profile.name}</h2>
        <p className="font-mono text-xs text-primary">{content.profile.positioning}</p>
      </div>
    </div>

    <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
      {content.profile.bio.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>

    <div className="space-y-2 border-t border-border pt-4">
      <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        Focus Areas
      </h3>
      <ul className="space-y-1.5 text-xs text-foreground/90">
        {content.profile.focusAreas.map((area) => (
          <li key={area} className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{area}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="flex flex-wrap gap-2.5 border-t border-border pt-4">
      <a
        href={content.profile.resumeUrl}
        download
        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-medium text-primary-foreground"
      >
        <Download size={13} aria-hidden="true" />
        Download Resume
      </a>
      <Link
        to="/about"
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 text-xs font-medium text-foreground hover:bg-muted"
      >
        Open Full Page <ArrowRight size={13} aria-hidden="true" />
      </Link>
    </div>
  </div>
);

export const ProjectsApp: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-mono text-sm font-semibold text-primary">~/projects</h2>
      <Link to="/projects" className="text-xs font-medium text-primary hover:underline">
        Full filterable index →
      </Link>
    </div>

    <div className="space-y-3">
      <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        Flagship Case Studies
      </h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {flagshipProjects.map((project) => (
          <article key={project.slug} className="rounded-xl border border-border bg-background/80 p-4 space-y-2.5">
            <StatusBadge status={project.status} label={project.statusLabel} />
            <h4 className="text-sm font-semibold text-foreground">{project.title}</h4>
            <p className="text-xs leading-relaxed text-muted-foreground">{project.tagline}</p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
              <Link to={`/projects/${project.slug}`} className="font-medium text-primary hover:underline">
                Case study →
              </Link>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
              >
                <Github size={12} aria-hidden="true" /> GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>

    <div className="space-y-2.5">
      <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        Archive ({content.projects.length - flagshipProjects.length})
      </h3>
      <div className="divide-y divide-border rounded-xl border border-border bg-background/60">
        {content.projects
          .filter((p) => !p.featured)
          .map((project) => (
            <div key={project.slug} className="flex items-start justify-between gap-3 p-3.5">
              <div className="min-w-0 space-y-0.5">
                <p className="text-sm font-medium text-foreground">{project.title}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">{project.tagline}</p>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="shrink-0 rounded-md border border-border px-2.5 py-1 font-mono text-[11px] text-foreground hover:text-primary"
              >
                Repo
              </a>
            </div>
          ))}
      </div>
    </div>
  </div>
);

export const SkillsApp: React.FC = () => (
  <div className="space-y-5">
    <div>
      <h2 className="font-mono text-sm font-semibold text-primary">~/capabilities</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Evidence-backed capability groups linked directly to real repositories.
      </p>
    </div>
    <div className="space-y-3">
      {content.capabilities.map((group) => (
        <section key={group.id} className="rounded-xl border border-border bg-background/80 p-4 space-y-2.5">
          <div>
            <h3 className="text-sm font-semibold text-foreground">{group.title}</h3>
            <p className="text-xs text-muted-foreground">{group.summary}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {group.skills.map((skill) => (
              <span key={skill} className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground/90">
                {skill}
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  </div>
);

export const ExperienceApp: React.FC = () => (
  <div className="space-y-6">
    <h2 className="font-mono text-sm font-semibold text-primary">~/experience</h2>

    <div className="space-y-3">
      {content.experience.map((exp) => (
        <article key={exp.id} className="rounded-xl border border-border bg-background/80 p-4 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground">{exp.role}</h3>
            <span className="font-mono text-[11px] text-muted-foreground">{exp.duration}</span>
          </div>
          <p className="font-mono text-xs text-primary">{exp.company} · {exp.mode}</p>
          <ul className="space-y-1 text-xs text-muted-foreground list-disc pl-4">
            {exp.achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>

    <div className="space-y-2.5">
      <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Education</h3>
      {content.education.map((ed) => (
        <div key={ed.id} className="rounded-lg border border-border bg-background/60 p-3.5 text-xs space-y-0.5">
          <p className="font-semibold text-foreground">{ed.degree} ({ed.duration})</p>
          <p className="text-muted-foreground">{ed.institution}, {ed.location}</p>
          {ed.details && <p className="text-foreground/85">{ed.details}</p>}
        </div>
      ))}
    </div>

    <div className="space-y-2.5">
      <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Certifications</h3>
      <ul className="space-y-1.5 text-xs">
        {content.certifications.map((c) => (
          <li key={c.id} className="rounded-lg border border-border bg-background/60 px-3.5 py-2 flex flex-wrap justify-between gap-2">
            <span className="font-medium text-foreground">{c.title}</span>
            <span className="font-mono text-[11px] text-muted-foreground">{c.issuer} · {c.issued}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export const BlogApp: React.FC = () => (
  <div className="space-y-4">
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-mono text-sm font-semibold text-primary">~/writing</h2>
      <Link to="/writing" className="text-xs font-medium text-primary hover:underline">
        Filter all {content.writing.length} →
      </Link>
    </div>
    <div className="divide-y divide-border rounded-xl border border-border bg-background/80">
      {content.writing.map((post) => (
        <a
          key={post.id}
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start justify-between gap-3 p-3.5 transition-colors hover:bg-muted/50"
        >
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
              {post.title}
            </p>
            <p className="text-[11px] text-muted-foreground line-clamp-2">{post.excerpt}</p>
            <span className="inline-block font-mono text-[10px] text-muted-foreground">
              {post.topic} · External ({post.source})
            </span>
          </div>
          <ArrowUpRight size={14} aria-hidden="true" className="shrink-0 mt-0.5 text-muted-foreground group-hover:text-primary" />
        </a>
      ))}
    </div>
  </div>
);

export const ContactApp: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateContact({ name, email, message });
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setStatus('error');
      setFeedback('Please check the fields above.');
      return;
    }
    setErrors({});
    setStatus('submitting');
    const result = await submitContactForm({ name, email, message });
    if (result.success) {
      setStatus('success');
      setFeedback('Message sent successfully.');
      setName('');
      setEmail('');
      setMessage('');
      toast.success('Message sent!');
    } else {
      setStatus('error');
      setFeedback(result.error ?? 'Failed to send. Use direct email below.');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
      setCopied(true);
      toast.success('Email copied');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Copy failed');
    }
  };

  return (
    <div className="space-y-5">
      <h2 className="font-mono text-sm font-semibold text-primary">~/contact</h2>
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div className="space-y-1">
          <label htmlFor="ws-contact-name" className="text-xs font-medium text-foreground">Name</label>
          <input
            id="ws-contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
          />
          {errors.name && <p className="text-[11px] text-destructive">{errors.name}</p>}
        </div>
        <div className="space-y-1">
          <label htmlFor="ws-contact-email" className="text-xs font-medium text-foreground">Email</label>
          <input
            id="ws-contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
          />
          {errors.email && <p className="text-[11px] text-destructive">{errors.email}</p>}
        </div>
        <div className="space-y-1">
          <label htmlFor="ws-contact-message" className="text-xs font-medium text-foreground">Message</label>
          <textarea
            id="ws-contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none resize-y"
          />
          {errors.message && <p className="text-[11px] text-destructive">{errors.message}</p>}
        </div>

        <div aria-live="polite">
          {status === 'success' && (
            <p className="inline-flex items-center gap-1.5 text-xs text-primary">
              <CheckCircle2 size={14} aria-hidden="true" /> {feedback}
            </p>
          )}
          {status === 'error' && feedback && (
            <div className="space-y-1.5 rounded-lg border border-destructive/40 bg-destructive/10 p-2.5 text-xs text-foreground">
              <p className="flex items-start gap-1.5">
                <AlertCircle size={13} aria-hidden="true" className="mt-0.5 shrink-0 text-destructive" />
                <span>{feedback}</span>
              </p>
              <a href={buildMailtoHref(name, email, message)} className="font-mono text-primary hover:underline">
                Open draft in mail client
              </a>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
        >
          {status === 'submitting' ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <Send size={14} aria-hidden="true" />}
          <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
        </button>
      </form>

      <div className="flex flex-wrap gap-2 border-t border-border pt-3.5">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 font-mono text-xs text-foreground hover:bg-muted"
        >
          {copied ? <Check size={12} className="text-primary" aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy email'}
        </button>
        <a
          href={`mailto:${content.profile.email}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 font-mono text-xs text-foreground hover:bg-muted"
        >
          <Mail size={12} aria-hidden="true" /> Mail link
        </a>
      </div>
    </div>
  );
};
