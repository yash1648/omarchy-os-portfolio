import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Download, Github, Linkedin, Mail, Monitor } from 'lucide-react';
import { BrandMark } from '@/components/brand/BrandMark';
import { content } from '@/data/content';
import { toast } from 'sonner';

export const SiteFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
      setCopied(true);
      toast.success('Email address copied');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy automatically. Please use the email link.');
    }
  };

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <BrandMark size={30} withWordmark subtitle="Software Engineer" />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Backend services, systems programming and local-first AI developer tools. Built in
              Maharashtra, India.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-background px-3.5 font-mono text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                {copied ? <Check size={13} aria-hidden="true" className="text-primary" /> : <Copy size={13} aria-hidden="true" />}
                {copied ? 'Copied' : content.profile.email}
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Navigate
            </h2>
            <ul className="space-y-2 text-sm">
              <li><Link to="/projects" className="text-foreground/85 hover:text-primary transition-colors">Projects</Link></li>
              <li><Link to="/about" className="text-foreground/85 hover:text-primary transition-colors">About</Link></li>
              <li><Link to="/experience" className="text-foreground/85 hover:text-primary transition-colors">Experience &amp; Education</Link></li>
              <li><Link to="/writing" className="text-foreground/85 hover:text-primary transition-colors">Technical Writing</Link></li>
              <li><Link to="/contact" className="text-foreground/85 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Elsewhere &amp; Modes
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={content.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors"
                >
                  <Github size={15} aria-hidden="true" />
                  GitHub (@yash1648)
                </a>
              </li>
              <li>
                <a
                  href={content.profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  LinkedIn (in/yashbagal666)
                </a>
              </li>
              <li>
                <a
                  href={content.profile.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors"
                >
                  <span aria-hidden="true" className="w-[15px] text-center font-mono text-xs font-semibold">𝕏</span>
                  X (@GrimRustDev)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${content.profile.email}`}
                  className="inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors"
                >
                  <Mail size={15} aria-hidden="true" />
                  Send Email
                </a>
              </li>
              <li>
                <a
                  href={content.profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 text-foreground/85 hover:text-primary transition-colors"
                >
                  <Download size={15} aria-hidden="true" />
                  Download Resume (PDF)
                </a>
              </li>
              <li>
                <Link
                  to="/desktop"
                  className="inline-flex items-center gap-2 font-mono text-xs text-primary hover:underline"
                >
                  <Monitor size={14} aria-hidden="true" />
                  Launch Omarchy Workstation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {content.profile.name}. All rights reserved.</p>
          <p className="font-mono">React · TypeScript · Tailwind · Omarchy OS</p>
        </div>
      </div>
    </footer>
  );
};
