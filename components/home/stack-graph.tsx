"use client";

import Link from "next/link";
import { useMemo, useState, type KeyboardEvent } from "react";
import type { stackGraph } from "@/content/site.mdx";

type StackGraphData = typeof stackGraph;
type Kind = "domain" | "technology" | "system";

type GraphNode = {
  id: string;
  kind: Kind;
  label: string;
  sub?: string;
  description: string;
  color: string;
  href?: string;
  x: number;
  y: number;
};

type GraphEdge = { source: string; target: string; color: string };

// --- Layout (SVG user units). Columns are fixed; rows follow the data. ---
const WIDTH = 960;
const TOP = 64;
const ROW = 26;
const DOMAIN = { x: 93, w: 166, h: 36 };
const TECH = { x: 480, w: 200, h: 22 };
const SYSTEM = { x: 860, w: 184, h: 46 };
const SYSTEM_COLOR = "var(--primary)";

function buildGraph(data: StackGraphData) {
  const colorOf = new Map(data.domains.map((d) => [d.id, d.color]));
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  // Technologies are ordered by domain so each domain sits beside its group.
  const technologies = data.domains.flatMap((d) =>
    data.technologies.filter((t) => t.domain === d.id),
  );
  const techY = new Map(technologies.map((t, i) => [t.id, TOP + i * ROW]));
  const bottom = TOP + (technologies.length - 1) * ROW;

  for (const domain of data.domains) {
    const ys = technologies.filter((t) => t.domain === domain.id).map((t) => techY.get(t.id)!);
    const y = ys.length ? (Math.min(...ys) + Math.max(...ys)) / 2 : TOP;
    nodes.push({ ...domain, kind: "domain", x: DOMAIN.x, y });
  }

  for (const tech of technologies) {
    const color = colorOf.get(tech.domain) ?? SYSTEM_COLOR;
    nodes.push({ ...tech, kind: "technology", color, x: TECH.x, y: techY.get(tech.id)! });
    edges.push({ source: tech.domain, target: tech.id, color });
    for (const system of tech.powers) edges.push({ source: tech.id, target: system, color });
  }

  const step = data.systems.length > 1 ? (bottom - TOP - 40) / (data.systems.length - 1) : 0;
  data.systems.forEach((system, i) => {
    nodes.push({ ...system, kind: "system", color: SYSTEM_COLOR, x: SYSTEM.x, y: TOP + 20 + i * step });
  });

  return { nodes, edges, height: bottom + 36, technologyCount: technologies.length };
}

/** Everything reachable downstream and upstream of a node. */
function trace(startId: string, edges: GraphEdge[]) {
  const nodes = new Set([startId]);
  const edgeIdx = new Set<number>();
  for (const [from, to] of [["source", "target"], ["target", "source"]] as const) {
    let frontier = [startId];
    while (frontier.length) {
      const next: string[] = [];
      edges.forEach((edge, i) => {
        if (!frontier.includes(edge[from])) return;
        edgeIdx.add(i);
        if (!nodes.has(edge[to])) {
          nodes.add(edge[to]);
          next.push(edge[to]);
        }
      });
      frontier = next;
    }
  }
  return { nodes, edgeIdx };
}

function edgePath(s: GraphNode, t: GraphNode) {
  const sx = s.kind === "domain" ? s.x + DOMAIN.w / 2 : s.x + TECH.w / 2;
  const tx = t.kind === "technology" ? t.x - TECH.w / 2 : t.x - SYSTEM.w / 2;
  const mx = (sx + tx) / 2;
  return `M ${sx} ${s.y} C ${mx} ${s.y}, ${mx} ${t.y}, ${tx} ${t.y}`;
}

const pillBase =
  "shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-2 py-1.5 font-mono xl:px-2.5 text-xs transition-colors";
const pillActive = "border-primary bg-primary text-primary-foreground";
const pillIdle =
  "border-border bg-surface-lowest text-muted-foreground hover:border-primary/50 hover:text-foreground";

/**
 * Interactive knowledge graph: domains → core technologies → production systems.
 *
 * The full SVG (every node label and edge) is server-rendered, so it is visible
 * and crawlable without JavaScript. Hover/focus previews a node's connections;
 * click, Enter or Space pins it; Escape or "All Domains" clears the pin.
 */
export function StackGraph({ data }: { data: StackGraphData }) {
  const { copy } = data;
  const graph = useMemo(() => buildGraph(data), [data]);
  const byId = useMemo(() => new Map(graph.nodes.map((n) => [n.id, n])), [graph]);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const activeId = pinnedId ?? hoveredId;
  const traced = useMemo(() => (activeId ? trace(activeId, graph.edges) : null), [activeId, graph]);
  const active = activeId ? byId.get(activeId) : undefined;

  const togglePin = (id: string) => setPinnedId((current) => (current === id ? null : id));

  const onNodeKeyDown = (event: KeyboardEvent, id: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      togglePin(id);
    }
  };

  // Inspector text for the active node.
  const related = active && traced
    ? graph.nodes.filter((n) => traced.nodes.has(n.id) && n.id !== active.id &&
        (active.kind === "system" ? n.kind === "technology" : n.kind === "system"))
    : [];
  const description = active
    ? `${active.description}${related.length
        ? ` · ${active.kind === "system" ? copy.usesLabel : copy.powersLabel}: ${related.map((n) => n.label).join(", ")}`
        : ""}`
    : copy.defaultDescription
        .replace("{domains}", String(data.domains.length))
        .replace("{technologies}", String(graph.technologyCount))
        .replace("{systems}", String(data.systems.length));

  return (
    <div
      className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-low"
      onKeyDown={(event) => {
        if (event.key === "Escape") setPinnedId(null);
      }}
    >
      {/* Domain filters ("All Domains" clears a pinned node) */}
      <div className="border-b border-border px-4 py-3">
        <div className="flex flex-nowrap items-center justify-between gap-1 xl:justify-start xl:gap-1.5" role="group" aria-label={copy.filterLabel}>
          <button
            type="button"
            aria-pressed={pinnedId === null}
            onClick={() => setPinnedId(null)}
            className={`${pillBase} ${pinnedId === null ? pillActive : pillIdle}`}
          >
            {copy.allLabel}
          </button>
          {data.domains.map((domain) => {
            const pressed = pinnedId === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => togglePin(domain.id)}
                className={`${pillBase} inline-flex items-center gap-1.5 ${pressed ? pillActive : pillIdle}`}
              >
                <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: domain.color }} />
                {domain.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Graph */}
      <div className="px-3 py-2">
        <svg
          viewBox={`0 0 ${WIDTH} ${graph.height}`}
          className="block h-auto w-full select-none"
          role="group"
          aria-label={copy.graphLabel}
        >
          <defs>
            <pattern id="stack-graph-dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="12" cy="12" r="0.9" className="fill-border" />
            </pattern>
          </defs>
          <rect width={WIDTH} height={graph.height} fill="url(#stack-graph-dots)" pointerEvents="none" />

          <g aria-hidden="true" className="fill-muted-foreground font-mono uppercase" fontSize="10.5" letterSpacing="1.2">
            <text x={DOMAIN.x} y="24" textAnchor="middle">{copy.columns.domains}</text>
            <text x={TECH.x} y="24" textAnchor="middle">{copy.columns.technologies}</text>
            <text x={SYSTEM.x} y="24" textAnchor="middle">{copy.columns.systems}</text>
          </g>

          <g aria-hidden="true" fill="none">
            {graph.edges.map((edge, i) => {
              const s = byId.get(edge.source);
              const t = byId.get(edge.target);
              if (!s || !t) return null;
              const on = traced?.edgeIdx.has(i);
              return (
                <path
                  key={`${edge.source}-${edge.target}`}
                  d={edgePath(s, t)}
                  stroke={edge.color}
                  strokeWidth={on ? 2 : 1.4}
                  strokeOpacity={traced ? (on ? 0.9 : 0.1) : 0.3}
                  className="transition-[stroke-opacity,stroke-width] duration-200 motion-reduce:transition-none"
                />
              );
            })}
          </g>

          <g>
            {graph.nodes.map((node) => {
              const dimmed = traced ? !traced.nodes.has(node.id) : false;
              const pinned = pinnedId === node.id;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={pinned}
                  aria-label={node.sub ? `${node.label}, ${node.sub}` : node.label}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => togglePin(node.id)}
                  onKeyDown={(event) => onNodeKeyDown(event, node.id)}
                  opacity={dimmed ? 0.2 : 1}
                  className="cursor-pointer outline-none transition-opacity duration-200 focus-visible:[&>rect:first-child]:stroke-[2.5] motion-reduce:transition-none"
                >
                  <GraphNodeShape node={node} highlighted={pinned || activeId === node.id} />
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Inspector */}
      <div className="flex min-h-[76px] flex-col justify-center gap-1.5 border-t border-border px-5 py-3 md:flex-row md:items-center md:justify-between md:gap-6">
        {/* Keyed by the inspected node, so its text re-animates in on every change. */}
        <div aria-live="polite" className="min-w-0">
          <div key={active?.id ?? "default"} className="inspector-swap flex min-w-0 flex-col gap-1">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-mono text-xs uppercase tracking-wide text-primary">
                {active ? copy.badges[active.kind] : copy.defaultBadge}
              </span>
              <span aria-hidden="true" className="text-muted-foreground">·</span>
              <span className="font-display text-[15px] font-semibold text-foreground">
                {active ? active.label : copy.defaultTitle}
              </span>
            </p>
            <p className="text-pretty font-mono text-xs leading-5 text-muted-foreground">{description}</p>
          </div>
        </div>
        {active?.href ? (
          /^https?:\/\//.test(active.href) ? (
            <a
              key={active.id}
              href={active.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inspector-link shrink-0 font-mono text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              {copy.repositoryLabel}: {active.label} ↗
            </a>
          ) : (
            <Link
              key={active.id}
              href={active.href}
              className="inspector-link shrink-0 font-mono text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              {copy.caseStudyLabel}: {active.label} →
            </Link>
          )
        ) : null}
      </div>
    </div>
  );
}

function GraphNodeShape({ node, highlighted }: { node: GraphNode; highlighted: boolean }) {
  if (node.kind === "domain") {
    return (
      <>
        <rect
          x={node.x - DOMAIN.w / 2}
          y={node.y - DOMAIN.h / 2}
          width={DOMAIN.w}
          height={DOMAIN.h}
          rx="8"
          stroke={node.color}
          strokeWidth={highlighted ? 2.5 : 1.5}
          className="fill-surface-lowest"
        />
        <circle cx={node.x - DOMAIN.w / 2 + 18} cy={node.y} r="4" fill={node.color} />
        <text x={node.x - DOMAIN.w / 2 + 30} y={node.y + 4.5} fontSize="13" fontWeight="600" className="fill-foreground font-display">
          {node.label}
        </text>
      </>
    );
  }

  if (node.kind === "technology") {
    return (
      <>
        <rect
          x={node.x - TECH.w / 2}
          y={node.y - TECH.h / 2}
          width={TECH.w}
          height={TECH.h}
          rx="11"
          strokeWidth={highlighted ? 2 : 1}
          stroke={highlighted ? node.color : undefined}
          className={`fill-surface-lowest ${highlighted ? "" : "stroke-border"}`}
        />
        <circle cx={node.x - TECH.w / 2 + 13} cy={node.y} r="3" fill={node.color} />
        <text x={node.x - TECH.w / 2 + 23} y={node.y + 4} fontSize="11.5" className="fill-foreground font-mono">
          {node.label}
        </text>
      </>
    );
  }

  return (
    <>
      <rect
        x={node.x - SYSTEM.w / 2}
        y={node.y - SYSTEM.h / 2}
        width={SYSTEM.w}
        height={SYSTEM.h}
        rx="8"
        strokeWidth={highlighted ? 2.5 : 1.4}
        className={`fill-surface-high ${highlighted ? "stroke-primary" : "stroke-primary/60"}`}
      />
      <text x={node.x} y={node.y - 2} textAnchor="middle" fontSize="13.5" fontWeight="600" className="fill-foreground font-display">
        {node.label}
      </text>
      <text x={node.x} y={node.y + 14} textAnchor="middle" fontSize="10.5" className="fill-muted-foreground font-mono">
        {node.sub}
      </text>
    </>
  );
}
