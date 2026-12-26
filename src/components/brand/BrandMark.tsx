import React from 'react';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  className?: string;
  size?: number;
  withWordmark?: boolean;
  subtitle?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className,
  size = 32,
  withWordmark = false,
  subtitle,
}) => (
  <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        className="fill-surface-elevated stroke-primary/40"
        strokeWidth="2.5"
      />
      <path
        d="M16 19L24.5 33V45M33 19L24.5 33"
        className="stroke-foreground"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35.5 19H43.5C47.366 19 50 21.3 50 24.8C50 27.4 48.5 29.4 46.2 30.3C49.2 31.1 51 33.4 51 36.7C51 41.2 47.7 44 43 44H35.5V19Z"
        className="stroke-primary"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M35.5 31H43.5"
        className="stroke-primary"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    </svg>
    {withWordmark && (
      <span className="flex flex-col leading-none">
        <span className="font-sans font-semibold tracking-tight text-sm text-foreground">
          Yash Bagal
        </span>
        {subtitle && (
          <span className="hidden sm:inline font-mono text-[10px] text-muted-foreground mt-0.5">{subtitle}</span>
        )}
      </span>
    )}
  </span>
);
