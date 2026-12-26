import React from 'react';

/**
 * Renders prose containing optional `inline code` spans wrapped in backticks
 * as semantic <code> elements without exposing raw markdown syntax.
 */
export const InlineCodeText: React.FC<{ text: string; className?: string }> = ({
  text,
  className,
}) => {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="rounded border border-border bg-muted/70 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground break-words"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
