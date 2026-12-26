import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { content } from '@/data/content';
import { buildMailtoHref, submitContactForm, validateContact } from '@/lib/contact';
import { usePageMeta } from '@/lib/seo';
import { toast } from 'sonner';

export const ContactPage: React.FC = () => {
  usePageMeta({
    title: 'Contact',
    description:
      'Get in touch with Yash Ambarraj Bagal regarding software engineering roles, open-source collaboration or technical inquiries.',
    canonicalPath: '/contact',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
      setCopied(true);
      toast.success('Email address copied');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Copy failed — please use the direct mail link.');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fieldErrors = validateContact({ name, email, message, company });
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setStatus('error');
      setFeedback('Please fix the highlighted fields and try again.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedback('Sending your message...');

    const result = await submitContactForm({ name, email, message, company });
    if (result.success) {
      setStatus('success');
      setFeedback('Message sent successfully. Thank you for reaching out.');
      toast.success('Message sent!');
      setName('');
      setEmail('');
      setMessage('');
      setCompany('');
    } else {
      setStatus('error');
      setFeedback(
        result.error ??
          'Unable to send via the form service right now. You can retry or send a direct email below.'
      );
      toast.error('Message could not be sent');
    }
  };

  const mailtoFallback = buildMailtoHref(name, email, message);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-10">
      <header className="max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">Contact</p>
        <h1 className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-semibold tracking-[-0.025em] text-foreground">
          Get in touch
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Reach out about backend or systems engineering roles, open-source projects or technical
          collaboration. Form submissions are delivered through Formspree — or copy my email
          directly if you prefer your own mail client.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-5"
        >
          {/* Honeypot anti-spam field hidden from assistive tech & sighted users */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Jane Doe"
                className="h-11 w-full rounded-lg border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
              {errors.name && (
                <p id="contact-name-error" className="text-xs text-destructive">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="jane@company.com"
                className="h-11 w-full rounded-lg border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
              {errors.email && (
                <p id="contact-email-error" className="text-xs text-destructive">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-sm font-medium text-foreground">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder="Tell me about the role, project or question..."
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 resize-y"
            />
            {errors.message && (
              <p id="contact-message-error" className="text-xs text-destructive">
                {errors.message}
              </p>
            )}
          </div>

          <div aria-live="polite" className="min-h-[1.25rem]">
            {status === 'success' && (
              <p className="inline-flex items-center gap-2 text-sm text-primary">
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{feedback}</span>
              </p>
            )}
            {status === 'error' && feedback && (
              <div className="space-y-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-xs text-foreground">
                <p className="flex items-start gap-2">
                  <AlertCircle size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-destructive" />
                  <span>{feedback}</span>
                </p>
                <a
                  href={mailtoFallback}
                  className="inline-flex items-center gap-1.5 font-mono text-primary hover:underline"
                >
                  <Mail size={13} aria-hidden="true" />
                  Open draft in your email client
                </a>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status === 'submitting' ? (
                <Loader2 size={15} aria-hidden="true" className="animate-spin" />
              ) : (
                <Send size={15} aria-hidden="true" />
              )}
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>

            <a
              href={`mailto:${content.profile.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-background px-4 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              <Mail size={15} aria-hidden="true" />
              <span>Email directly</span>
            </a>
          </div>
        </form>

        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Direct Email
            </h2>
            <p className="font-mono text-sm text-foreground break-all">{content.profile.email}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 font-mono text-xs text-foreground hover:border-border-strong"
              >
                {copied ? <Check size={13} aria-hidden="true" className="text-primary" /> : <Copy size={13} aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <a
                href={`mailto:${content.profile.email}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 font-mono text-xs text-foreground hover:border-border-strong"
              >
                <Mail size={13} aria-hidden="true" />
                Mail app
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Profiles
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={content.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub — @yash1648</span>
                </a>
              </li>
              <li>
                <a
                  href={content.profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn — in/yashbagal666</span>
                </a>
              </li>
              <li>
                <a
                  href={content.profile.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <span aria-hidden="true" className="w-4 text-center font-mono text-xs font-semibold">𝕏</span>
                  <span>X — @GrimRustDev</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card/60 p-5 text-xs leading-relaxed text-muted-foreground">
            Privacy note: this site uses no third-party analytics or tracking scripts. Messages are
            sent directly to Formspree only when you click Send Message.
          </div>
        </aside>
      </div>
    </div>
  );
};
