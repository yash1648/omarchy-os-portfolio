import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, FolderKanban, Monitor } from 'lucide-react';
import { usePageMeta } from '@/lib/seo';

const NotFound: React.FC = () => {
  const location = useLocation();

  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found.',
    canonicalPath: location.pathname,
  });

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center space-y-5">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">404</p>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="text-sm sm:text-base text-muted-foreground">
        Nothing lives at <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">{location.pathname}</code>.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Return Home
        </Link>
        <Link
          to="/projects"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-strong bg-card px-4 text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          <FolderKanban size={15} aria-hidden="true" />
          Projects
        </Link>
        <Link
          to="/desktop"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          <Monitor size={14} aria-hidden="true" />
          Workstation
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
