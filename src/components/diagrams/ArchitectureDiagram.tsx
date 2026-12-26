import React from 'react';
import type { Project } from '@/data/schema';

interface ArchitectureDiagramProps {
  id: NonNullable<Project['diagramId']>;
  compact?: boolean;
}

const nodeFill = 'fill-[hsl(var(--surface-elevated))] stroke-[hsl(var(--border-strong))]';
const accentNodeFill = 'fill-[hsl(var(--accent-soft))] stroke-[hsl(var(--primary))]';
const titleText = 'fill-[hsl(var(--foreground))] font-mono text-[11px] font-semibold';
const subText = 'fill-[hsl(var(--muted-foreground))] font-sans text-[9.5px]';
const labelText = 'fill-[hsl(var(--primary))] font-mono text-[9px] font-medium uppercase tracking-wider';
const wire = 'stroke-[hsl(var(--border-strong))] fill-none';
const accentWire = 'stroke-[hsl(var(--primary))] fill-none';

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ id, compact = false }) => {
  const heightClass = compact ? 'h-full w-full' : 'w-full h-auto';

  if (id === 'omawall') {
    return (
      <figure className="m-0 rounded-xl border border-border bg-card p-3 sm:p-4">
        <svg
          viewBox="0 0 760 260"
          role="img"
          aria-labelledby="diag-omawall-title diag-omawall-desc"
          className={heightClass}
        >
          <title id="diag-omawall-title">Omawall Conceptual System Architecture</title>
          <desc id="diag-omawall-desc">
            Local media, CLI IPC, and compositor power events feed one ppoll event loop which coordinates VA-API hardware decode, a shared retained frame, and native per-output GLES/WGL/AppKit surfaces.
          </desc>
          <defs>
            <marker id="arr-oma" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 7 4 L 0 7 z" className="fill-[hsl(var(--primary))]" />
            </marker>
            <marker id="arr-oma-m" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 7 4 L 0 7 z" className="fill-[hsl(var(--muted-foreground))]" />
            </marker>
          </defs>

          <rect x="20" y="28" width="150" height="54" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="95" y="51" textAnchor="middle" className={titleText}>Local Media</text>
          <text x="95" y="67" textAnchor="middle" className={subText}>MP4 · WebM · GIF · PNG</text>

          <rect x="20" y="104" width="150" height="54" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="95" y="127" textAnchor="middle" className={titleText}>CLI &amp; Native GUI</text>
          <text x="95" y="143" textAnchor="middle" className={subText}>Unix Socket / Named Pipe</text>

          <rect x="20" y="180" width="150" height="54" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="95" y="203" textAnchor="middle" className={titleText}>System Events</text>
          <text x="95" y="219" textAnchor="middle" className={subText}>Fullscreen · DPMS · Suspend</text>

          <rect x="220" y="28" width="158" height="72" rx="8" className={accentNodeFill} strokeWidth="1.4" />
          <text x="299" y="50" textAnchor="middle" className={labelText}>Decode</text>
          <text x="299" y="67" textAnchor="middle" className={titleText}>VA-API → DMA-BUF</text>
          <text x="299" y="83" textAnchor="middle" className={subText}>NVDEC opt-in · SW fallback</text>

          <rect x="220" y="138" width="158" height="96" rx="8" className={accentNodeFill} strokeWidth="1.4" />
          <text x="299" y="161" textAnchor="middle" className={labelText}>Engine Core</text>
          <text x="299" y="180" textAnchor="middle" className={titleText}>Single Event Loop</text>
          <text x="299" y="197" textAnchor="middle" className={subText}>ppoll / MsgWaitForMultiple</text>
          <text x="299" y="213" textAnchor="middle" className={subText}>PTS clock + frame callbacks</text>

          <rect x="424" y="28" width="136" height="72" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="492" y="54" textAnchor="middle" className={titleText}>Retained Frame</text>
          <text x="492" y="71" textAnchor="middle" className={subText}>1 decoded frame per</text>
          <text x="492" y="84" textAnchor="middle" className={subText}>generation (shared)</text>

          <rect x="424" y="138" width="136" height="96" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="492" y="166" textAnchor="middle" className={titleText}>Output Policy</text>
          <text x="492" y="184" textAnchor="middle" className={subText}>Pause &amp; idle release</text>
          <text x="492" y="199" textAnchor="middle" className={subText}>No refresh-rate waste</text>
          <text x="492" y="215" textAnchor="middle" className={subText}>0.00% CPU when still</text>

          <rect x="602" y="34" width="138" height="84" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="671" y="58" textAnchor="middle" className={labelText}>Output 1</text>
          <text x="671" y="76" textAnchor="middle" className={titleText}>Wayland / X11</text>
          <text x="671" y="92" textAnchor="middle" className={subText}>wlr-layer-shell · EGL/GLES</text>
          <text x="671" y="106" textAnchor="middle" className={subText}>wp_presentation</text>

          <rect x="602" y="144" width="138" height="84" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="671" y="168" textAnchor="middle" className={labelText}>Output N / OS</text>
          <text x="671" y="186" textAnchor="middle" className={titleText}>Win32 · AppKit</text>
          <text x="671" y="202" textAnchor="middle" className={subText}>WorkerW WGL Core</text>
          <text x="671" y="216" textAnchor="middle" className={subText}>NSWindow OpenGL</text>

          <path d="M 170 55 H 217" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-oma)" />
          <path d="M 170 131 H 196 V 168 H 217" className={wire} strokeWidth="1.3" markerEnd="url(#arr-oma-m)" />
          <path d="M 170 207 H 217" className={wire} strokeWidth="1.3" markerEnd="url(#arr-oma-m)" />
          <path d="M 299 138 V 103" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-oma)" />
          <path d="M 378 64 H 421" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-oma)" />
          <path d="M 378 186 H 421" className={wire} strokeWidth="1.3" markerEnd="url(#arr-oma-m)" />
          <path d="M 560 64 H 599" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-oma)" />
          <path d="M 560 64 H 582 V 176 H 599" className={accentWire} strokeWidth="1.4" markerEnd="url(#arr-oma)" />
          <path d="M 560 186 H 582 V 92 H 599" className={wire} strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arr-oma-m)" />
          <path d="M 560 186 H 599" className={wire} strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#arr-oma-m)" />
        </svg>
        {!compact && (
          <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">
            Conceptual architecture diagram derived from Omawall ARCHITECTURE.md (v0.3.0).
          </figcaption>
        )}
      </figure>
    );
  }

  if (id === 'career-scout-mcp') {
    return (
      <figure className="m-0 rounded-xl border border-border bg-card p-3 sm:p-4">
        <svg
          viewBox="0 0 760 260"
          role="img"
          aria-labelledby="diag-cs-title diag-cs-desc"
          className={heightClass}
        >
          <title id="diag-cs-title">Career Scout MCP Conceptual System Architecture</title>
          <desc id="diag-cs-desc">
            MCP clients and CLI call 33 tools backed by a private SQLite v10 WAL and FTS5 database, fed through SSRF-pinned ingestion and paired with deterministic eligibility rules, optional local ONNX semantic search, and an explicit foreground monitoring worker.
          </desc>
          <defs>
            <marker id="arr-cs" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 7 4 L 0 7 z" className="fill-[hsl(var(--primary))]" />
            </marker>
            <marker id="arr-cs-m" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 7 4 L 0 7 z" className="fill-[hsl(var(--muted-foreground))]" />
            </marker>
          </defs>

          <rect x="20" y="34" width="150" height="66" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="95" y="60" textAnchor="middle" className={titleText}>MCP Client / CLI</text>
          <text x="95" y="77" textAnchor="middle" className={subText}>33 stdio tools · no auto-loops</text>

          <rect x="20" y="148" width="150" height="72" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="95" y="172" textAnchor="middle" className={labelText}>Safe Ingestion</text>
          <text x="95" y="189" textAnchor="middle" className={titleText}>9 ATS + RSS Feeds</text>
          <text x="95" y="205" textAnchor="middle" className={subText}>IP pinning · trust_env=False</text>

          <rect x="218" y="34" width="166" height="80" rx="8" className={accentNodeFill} strokeWidth="1.4" />
          <text x="301" y="56" textAnchor="middle" className={labelText}>Storage (0o600)</text>
          <text x="301" y="74" textAnchor="middle" className={titleText}>SQLite v10 WAL</text>
          <text x="301" y="90" textAnchor="middle" className={subText}>FTS5 · Lifecycle · Backups</text>
          <text x="301" y="104" textAnchor="middle" className={subText}>No candidate vecs persisted</text>

          <rect x="218" y="148" width="166" height="72" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="301" y="172" textAnchor="middle" className={labelText}>Hard Gate</text>
          <text x="301" y="189" textAnchor="middle" className={titleText}>Eligibility Filter</text>
          <text x="301" y="205" textAnchor="middle" className={subText}>recommended / review / excluded</text>

          <rect x="430" y="34" width="150" height="80" rx="8" className={accentNodeFill} strokeWidth="1.4" />
          <text x="505" y="56" textAnchor="middle" className={labelText}>AppIntel</text>
          <text x="505" y="74" textAnchor="middle" className={titleText}>Grounded Prep</text>
          <text x="505" y="90" textAnchor="middle" className={subText}>PII-redacted evidence</text>
          <text x="505" y="104" textAnchor="middle" className={subText}>CSV / MD / ZIP bundles</text>

          <rect x="430" y="148" width="150" height="72" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="505" y="172" textAnchor="middle" className={labelText}>Opt-in Extra</text>
          <text x="505" y="189" textAnchor="middle" className={titleText}>CPU ONNX</text>
          <text x="505" y="205" textAnchor="middle" className={subText}>bge-small-en-v1.5 hybrid</text>

          <rect x="612" y="88" width="128" height="84" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="676" y="112" textAnchor="middle" className={labelText}>CLI Worker</text>
          <text x="676" y="130" textAnchor="middle" className={titleText}>Monitoring</text>
          <text x="676" y="146" textAnchor="middle" className={subText}>Atomic leases</text>
          <text x="676" y="160" textAnchor="middle" className={subText}>Deduped outbox</text>

          <path d="M 170 67 H 215" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-cs)" />
          <path d="M 170 184 H 215" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-cs)" />
          <path d="M 301 148 V 117" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-cs)" />
          <path d="M 384 74 H 427" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-cs)" />
          <path d="M 384 184 H 427" className={wire} strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arr-cs-m)" />
          <path d="M 580 74 H 596 V 120 H 609" className={wire} strokeWidth="1.3" markerEnd="url(#arr-cs-m)" />
          <path d="M 580 184 H 596 V 144 H 609" className={wire} strokeWidth="1.3" markerEnd="url(#arr-cs-m)" />
        </svg>
        {!compact && (
          <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">
            Conceptual architecture diagram derived from Career Scout MCP v1.0.0 documentation.
          </figcaption>
        )}
      </figure>
    );
  }

  if (id === 'reelforge') {
    return (
      <figure className="m-0 rounded-xl border border-border bg-card p-3 sm:p-4">
        <svg
          viewBox="0 0 760 250"
          role="img"
          aria-labelledby="diag-rf-title diag-rf-desc"
          className={heightClass}
        >
          <title id="diag-rf-title">ReelForge Conceptual Pipeline Architecture</title>
          <desc id="diag-rf-desc">
            Immutable media flows through FFprobe validation, Faster-Whisper ASR, explainable ranking with optional validated LLM reorder, a Creative Timeline editor, NVENC or libx264 FFmpeg render, six-category QA with bounded repair, and loopback React 19 Studio.
          </desc>
          <defs>
            <marker id="arr-rf" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 7 4 L 0 7 z" className="fill-[hsl(var(--primary))]" />
            </marker>
            <marker id="arr-rf-m" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 7 4 L 0 7 z" className="fill-[hsl(var(--muted-foreground))]" />
            </marker>
          </defs>

          <rect x="18" y="30" width="128" height="68" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="82" y="55" textAnchor="middle" className={labelText}>Ingest</text>
          <text x="82" y="72" textAnchor="middle" className={titleText}>FFprobe</text>
          <text x="82" y="87" textAnchor="middle" className={subText}>Local / opt-in URL</text>

          <rect x="168" y="30" width="136" height="68" rx="8" className={accentNodeFill} strokeWidth="1.4" />
          <text x="236" y="55" textAnchor="middle" className={labelText}>ASR + VAD</text>
          <text x="236" y="72" textAnchor="middle" className={titleText}>Faster-Whisper</text>
          <text x="236" y="87" textAnchor="middle" className={subText}>CUDA int8_fp16 / CPU</text>

          <rect x="326" y="30" width="136" height="68" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="394" y="55" textAnchor="middle" className={labelText}>Ranking</text>
          <text x="394" y="72" textAnchor="middle" className={titleText}>Multi-signal</text>
          <text x="394" y="87" textAnchor="middle" className={subText}>LLM ID reorder only</text>

          <rect x="484" y="30" width="128" height="68" rx="8" className={accentNodeFill} strokeWidth="1.4" />
          <text x="548" y="55" textAnchor="middle" className={labelText}>Timeline</text>
          <text x="548" y="72" textAnchor="middle" className={titleText}>9:16 Reframe</text>
          <text x="548" y="87" textAnchor="middle" className={subText}>7 layouts · captions</text>

          <rect x="634" y="30" width="108" height="68" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="688" y="55" textAnchor="middle" className={labelText}>Output</text>
          <text x="688" y="72" textAnchor="middle" className={titleText}>FFmpeg</text>
          <text x="688" y="87" textAnchor="middle" className={subText}>NVENC / x264</text>

          <rect x="484" y="146" width="258" height="72" rx="8" className={nodeFill} strokeWidth="1.2" />
          <text x="613" y="169" textAnchor="middle" className={labelText}>Inspectable Gate</text>
          <text x="613" y="187" textAnchor="middle" className={titleText}>6-Category QA + Bounded Repair</text>
          <text x="613" y="204" textAnchor="middle" className={subText}>Export bundle records auto_published: false</text>

          <rect x="18" y="146" width="424" height="72" rx="8" className={accentNodeFill} strokeWidth="1.4" />
          <text x="230" y="169" textAnchor="middle" className={labelText}>Primary Interface (Loopback Only)</text>
          <text x="230" y="187" textAnchor="middle" className={titleText}>React 19 Studio  ⇄  FastAPI /api/v1</text>
          <text x="230" y="204" textAnchor="middle" className={subText}>Per-session bearer token · Host/Origin checks · optional experimental Tauri v2 shell</text>

          <path d="M 146 64 H 165" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-rf)" />
          <path d="M 304 64 H 323" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-rf)" />
          <path d="M 462 64 H 481" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-rf)" />
          <path d="M 612 64 H 631" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-rf)" />
          <path d="M 688 98 V 143" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-rf)" />
          <path d="M 484 182 H 445" className={wire} strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arr-rf-m)" />
          <path d="M 236 146 V 101" className={wire} strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arr-rf-m)" />
        </svg>
        {!compact && (
          <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">
            Conceptual architecture diagram derived from ReelForge v0.9.2-alpha.0 README.
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="m-0 rounded-xl border border-border bg-card p-3 sm:p-4">
      <svg
        viewBox="0 0 760 250"
        role="img"
        aria-labelledby="diag-bm-title diag-bm-desc"
        className={heightClass}
      >
        <title id="diag-bm-title">Brain MCP Conceptual System Architecture</title>
        <desc id="diag-bm-desc">
          Six AI coding harnesses connect read-only by default to the Brain MCP Rust server, which indexes canonical plain Markdown vaults into derived SQLite FTS5 state with fs4 task leases, monotonic fencing tokens, BLAKE3 session tokens, and verified backups.
        </desc>
        <defs>
          <marker id="arr-bm" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 z" className="fill-[hsl(var(--primary))]" />
          </marker>
          <marker id="arr-bm-m" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 7 4 L 0 7 z" className="fill-[hsl(var(--muted-foreground))]" />
          </marker>
        </defs>

        <rect x="18" y="30" width="166" height="190" rx="8" className={nodeFill} strokeWidth="1.2" />
        <text x="101" y="54" textAnchor="middle" className={labelText}>6 AI Harnesses</text>
        <text x="101" y="76" textAnchor="middle" className={titleText}>AGY · Claude Code</text>
        <text x="101" y="96" textAnchor="middle" className={titleText}>Codex · OpenCode</text>
        <text x="101" y="116" textAnchor="middle" className={titleText}>Hermes · Pi</text>
        <line x1="40" y1="138" x2="162" y2="138" className="stroke-[hsl(var(--border))]" strokeWidth="1" />
        <text x="101" y="160" textAnchor="middle" className={subText}>Default: --read-only</text>
        <text x="101" y="177" textAnchor="middle" className={subText}>Lean profile: 9 tools</text>
        <text x="101" y="194" textAnchor="middle" className={subText}>Full profile: 31 tools</text>

        <rect x="226" y="30" width="176" height="86" rx="8" className={accentNodeFill} strokeWidth="1.4" />
        <text x="314" y="53" textAnchor="middle" className={labelText}>Canonical Source</text>
        <text x="314" y="72" textAnchor="middle" className={titleText}>Markdown Vault</text>
        <text x="314" y="88" textAnchor="middle" className={subText}>Plain files · Obsidian optional</text>
        <text x="314" y="102" textAnchor="middle" className={subText}>[[wikilink]] graph edges</text>

        <rect x="226" y="134" width="176" height="86" rx="8" className={accentNodeFill} strokeWidth="1.4" />
        <text x="314" y="157" textAnchor="middle" className={labelText}>Derived State (XDG)</text>
        <text x="314" y="176" textAnchor="middle" className={titleText}>SQLite FTS5 (bm25)</text>
        <text x="314" y="192" textAnchor="middle" className={subText}>2.47 ms p50 search</text>
        <text x="314" y="206" textAnchor="middle" className={subText}>Opt-in INT8 ONNX vectors</text>

        <rect x="444" y="30" width="144" height="86" rx="8" className={nodeFill} strokeWidth="1.2" />
        <text x="516" y="53" textAnchor="middle" className={labelText}>Continuity</text>
        <text x="516" y="72" textAnchor="middle" className={titleText}>Task Leases</text>
        <text x="516" y="88" textAnchor="middle" className={subText}>fs4 lock + fencing gen</text>
        <text x="516" y="102" textAnchor="middle" className={subText}>BLAKE3 sbt_ / hot_</text>

        <rect x="444" y="134" width="144" height="86" rx="8" className={nodeFill} strokeWidth="1.2" />
        <text x="516" y="157" textAnchor="middle" className={labelText}>Guardrails</text>
        <text x="516" y="176" textAnchor="middle" className={titleText}>Candidate Queue</text>
        <text x="516" y="192" textAnchor="middle" className={subText}>Evidence-gated learning</text>
        <text x="516" y="206" textAnchor="middle" className={subText}>Secret pattern blocking</text>

        <rect x="618" y="80" width="124" height="90" rx="8" className={nodeFill} strokeWidth="1.2" />
        <text x="680" y="105" textAnchor="middle" className={labelText}>Durability</text>
        <text x="680" y="124" textAnchor="middle" className={titleText}>BLAKE3 Backup</text>
        <text x="680" y="140" textAnchor="middle" className={subText}>Dry-run restore</text>
        <text x="680" y="156" textAnchor="middle" className={subText}>3.53 ms CLI cold</text>

        <path d="M 184 73 H 223" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-bm)" />
        <path d="M 184 177 H 223" className={accentWire} strokeWidth="1.5" markerEnd="url(#arr-bm)" />
        <path d="M 314 116 V 131" className={accentWire} strokeWidth="1.4" markerEnd="url(#arr-bm)" />
        <path d="M 402 73 H 441" className={wire} strokeWidth="1.3" markerEnd="url(#arr-bm-m)" />
        <path d="M 402 177 H 441" className={wire} strokeWidth="1.3" markerEnd="url(#arr-bm-m)" />
        <path d="M 588 73 H 603 V 115 H 615" className={wire} strokeWidth="1.3" markerEnd="url(#arr-bm-m)" />
        <path d="M 588 177 H 603 V 138 H 615" className={wire} strokeWidth="1.3" markerEnd="url(#arr-bm-m)" />
      </svg>
      {!compact && (
        <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">
          Conceptual architecture diagram derived from Brain MCP v0.2.0-rc.1 README.
        </figcaption>
      )}
    </figure>
  );
};
