import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { content, writingTopics } from '@/data/content';
import { usePageMeta } from '@/lib/seo';
import { cn } from '@/lib/utils';

export const WritingPage: React.FC = () => {
  usePageMeta({
    title: 'Technical Writing',
    description:
      'Guides and engineering notes on Java, Spring Boot, microservices, Rust, local AI systems, Docker and developer tooling by Yash Ambarraj Bagal.',
    canonicalPath: '/writing',
  });

  const [topic, setTopic] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return content.writing.filter((post) => {
      if (topic !== 'All' && post.topic !== topic) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [topic, query]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-10">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">Writing</p>
        <h1 className="text-[clamp(1.875rem,3.5vw,2.75rem)] font-semibold tracking-[-0.025em] text-foreground">
          Technical notes &amp; engineering guides
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          {content.writing.length} practical guides and post-mortems covering backend architecture,
          local AI tooling, Linux/DevOps and interview preparation. All articles listed below are
          externally hosted on LinkedIn and open in a new tab.
        </p>
      </header>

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
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles by title, topic or tag..."
            aria-label="Search technical writing"
            className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by topic">
          {writingTopics.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={cn(
                'h-9 rounded-md border px-3 font-mono text-xs transition-colors',
                topic === t
                  ? 'border-primary bg-accent-soft text-primary'
                  : 'border-border bg-background text-muted-foreground hover:border-border-strong hover:text-foreground'
              )}
            >
              {t}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-muted-foreground tabular-nums">
            {filtered.length} articles
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
          No articles match your current search.
        </div>
      ) : (
        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {filtered.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between transition-colors hover:bg-muted/40"
            >
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                  <span className="text-primary">{post.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="rounded border border-border bg-background px-1.5 py-0.5 text-[10px]">
                    External · {post.source}
                  </span>
                </div>
                <h2 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-foreground/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-primary sm:pt-1">
                <span>Read</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
