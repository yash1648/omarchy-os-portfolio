import React from 'react';
import { cn } from '@/lib/utils';
import type { ProjectStatus } from '@/data/schema';

const styles: Record<ProjectStatus, string> = {
  stable: 'border-primary/40 bg-primary/10 text-primary',
  'release-candidate': 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  'pre-release': 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300',
  alpha: 'border-orange-500/40 bg-orange-500/10 text-orange-800 dark:text-orange-300',
  archive: 'border-border bg-muted/60 text-muted-foreground',
};

interface StatusBadgeProps {
  status: ProjectStatus;
  label: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, className }) => (
  <span
    className={cn(
      'inline-flex max-w-full items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium leading-tight',
      styles[status],
      className
    )}
  >
    <span
      aria-hidden="true"
      className={cn(
        'h-1.5 w-1.5 rounded-full',
        status === 'stable'
          ? 'bg-primary'
          : status === 'release-candidate'
            ? 'bg-sky-500'
            : status === 'pre-release'
              ? 'bg-amber-500'
              : status === 'alpha'
                ? 'bg-orange-500'
                : 'bg-muted-foreground'
      )}
    />
    {label}
  </span>
);
