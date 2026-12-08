"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { ProjectShowcase } from "@/content/site.mdx";

type Explorer = ProjectShowcase["explorer"];

/** Colors terminal lines: "$ " commands, "# " comments, "→ " pipeline steps. */
function TerminalLine({ line }: { line: string }) {
  if (line.startsWith("$ ")) {
    return (
      <span className="block">
        <span className="select-none text-primary">$ </span>
        {line.slice(2)}
      </span>
    );
  }
  if (line.startsWith("# ")) {
    return <span className="block text-muted-foreground">{line}</span>;
  }
  if (line.startsWith("→ ")) {
    return (
      <span className="block">
        <span className="select-none text-primary">→ </span>
        {line.slice(2)}
      </span>
    );
  }
  return <span className="block">{line}</span>;
}

/**
 * Scenario tabs (left) driving a terminal-style console (right). All panels are server-rendered
 * into the HTML (inactive ones `hidden`), so every command and fact stays indexable.
 */
export function ScenarioExplorer({ explorer }: { explorer: Explorer }) {
  const [activeId, setActiveId] = useState(explorer.presets[0]?.id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const focusTab = (index: number) => {
    const count = explorer.presets.length;
    const next = (index + count) % count;
    setActiveId(explorer.presets[next].id);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: explorer.presets.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      focusTab(keys[event.key]);
    }
  };

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
      <div role="tablist" aria-label={explorer.tablistLabel} aria-orientation="vertical" className="flex flex-col gap-2 lg:col-span-5">
        {explorer.presets.map((preset, index) => {
          const active = preset.id === activeId;
          return (
            <button
              key={preset.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`${baseId}-tab-${preset.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${baseId}-panel-${preset.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveId(preset.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`flex items-center justify-between gap-3 rounded-xl px-4 py-4 text-left transition-colors duration-150 ${
                active ? "bg-surface-low" : "hover:bg-surface-low/60"
              }`}
            >
              <span className="flex min-w-0 flex-col gap-0.5">
                <span
                  className={`font-display text-base font-semibold ${active ? "text-primary" : "text-foreground"}`}
                >
                  {preset.title}
                </span>
                <span className="text-sm leading-6 text-muted-foreground">{preset.description}</span>
              </span>
              <span
                className={`shrink-0 font-mono text-xs font-medium ${active ? "text-primary" : "text-muted-foreground"}`}
              >
                {preset.tag}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-6 rounded-xl bg-surface-low p-5 sm:p-6 lg:col-span-7">
        {explorer.presets.map((preset) => {
          const active = preset.id === activeId;
          return (
            <div
              key={preset.id}
              id={`${baseId}-panel-${preset.id}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${preset.id}`}
              hidden={!active}
              // Re-runs the soft fade-in each time this panel becomes active.
              className={active ? "inspector-swap flex flex-col gap-4" : undefined}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-xs font-medium">
                <span className="uppercase text-primary">{preset.panelLabel}</span>
                <span className="tabular-nums text-success">{preset.result}</span>
              </div>
              <pre className="overflow-x-auto py-2 font-mono text-[12px] leading-6 text-foreground sm:text-[13px]">
                <code>
                  {preset.code.split("\n").map((line, index) => (
                    <TerminalLine key={index} line={line} />
                  ))}
                </code>
              </pre>
              <dl className="grid grid-cols-1 gap-4 pt-1 font-mono text-[12px] sm:grid-cols-2">
                {preset.facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-0.5">
                    <dt className="text-muted-foreground">{fact.label}</dt>
                    <dd className="text-foreground">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-muted-foreground">{explorer.footer.text}</span>
          <span className="text-primary">{explorer.footer.tag}</span>
        </div>
      </div>
    </div>
  );
}
