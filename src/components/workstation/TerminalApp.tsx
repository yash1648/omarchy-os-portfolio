import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/lib/themeContext';
import type { WindowId } from '@/lib/workstation/windowManager';
import { executeTerminalCommand, getTabCompletion } from './terminalCommands';

interface TerminalLine {
  id: number;
  type: 'input' | 'output';
  content: string;
}

export const TerminalApp: React.FC<{ onOpenWindow: (id: WindowId) => void }> = ({ onOpenWindow }) => {
  const navigate = useNavigate();
  const { setTheme } = useTheme();
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'output',
      content: "Omarchy Terminal v2.0 (simulated safe shell)\nType 'help' for commands, Tab to autocomplete, ↑↓ for history.",
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [announcement, setAnnouncement] = useState('');
  const nextId = useRef(2);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [lines]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submitted = input;
    const result = executeTerminalCommand(submitted, { openWindow: onOpenWindow, navigate, setTheme });

    if (submitted.trim()) {
      setHistory((prev) => [...prev.slice(-49), submitted.trim()]);
    }
    setHistoryIdx(-1);

    if (result.clear) {
      setLines([]);
      setAnnouncement('Terminal cleared');
    } else {
      const additions: TerminalLine[] = [
        { id: nextId.current++, type: 'input', content: submitted },
      ];
      if (result.output) {
        additions.push({ id: nextId.current++, type: 'output', content: result.output });
        setAnnouncement(result.output.slice(0, 220));
      }
      setLines((prev) => [...prev, ...additions]);
    }
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const completed = getTabCompletion(input);
      if (completed) setInput(completed);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx === -1) return;
      const next = historyIdx + 1;
      if (next >= history.length) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setLines([]);
      setAnnouncement('Terminal cleared');
    }
  };

  return (
    <div
      className="flex h-full flex-col rounded-lg border border-border bg-background/90 font-mono text-xs sm:text-[13px]"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2" role="log" aria-label="Terminal output">
        {lines.map((line) => (
          <div
            key={line.id}
            className={line.type === 'input' ? 'text-primary' : 'text-foreground/90'}
          >
            {line.type === 'input' && <span className="mr-2 select-none text-muted-foreground">❯</span>}
            <span className="whitespace-pre-wrap break-words">{line.content}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border px-4 py-3"
      >
        <label htmlFor="omarchy-terminal-input" className="select-none text-primary font-semibold">
          ❯
        </label>
        <input
          id="omarchy-terminal-input"
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          aria-label="Terminal command input"
          placeholder="Type 'help' and press Enter"
          className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
        />
      </form>
    </div>
  );
};
