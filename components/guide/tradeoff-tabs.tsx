"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { GuideBase } from "@/content/site.mdx";

type Tradeoffs = GuideBase["tradeoffs"];

/**
 * ARIA tabs for the tradeoff scenarios. Every panel is server-rendered (inactive
 * ones are `hidden`), so all scenarios are in the HTML for search engines; the
 * client only switches which one is visible. Arrow keys, Home and End move focus.
 */
export function TradeoffTabs({ tradeoffs }: { tradeoffs: Tradeoffs }) {
  const baseId = useId();
  const [active, setActive] = useState(tradeoffs.scenarios[0]?.id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = tradeoffs.scenarios.length;

  const select = (index: number) => {
    const next = tradeoffs.scenarios[(index + count) % count];
    setActive(next.id);
    tabRefs.current[(index + count) % count]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: count - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key]);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        role="tablist"
        aria-label={tradeoffs.tabsLabel}
        className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 sm:mx-0 sm:w-fit sm:flex-wrap sm:rounded-xl sm:border sm:border-border sm:bg-surface-low sm:p-1"
      >
        {tradeoffs.scenarios.map((scenario, index) => {
          const selected = scenario.id === active;
          return (
            <button
              key={scenario.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${scenario.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${scenario.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(scenario.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-[13px] font-semibold transition-colors sm:border-transparent ${
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {scenario.tab}
            </button>
          );
        })}
      </div>

      {tradeoffs.scenarios.map((scenario) => (
        <div
          key={scenario.id}
          role="tabpanel"
          id={`${baseId}-panel-${scenario.id}`}
          aria-labelledby={`${baseId}-tab-${scenario.id}`}
          hidden={scenario.id !== active}
          className="flex flex-col gap-4 rounded-2xl border border-border bg-surface-low p-5"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="flex flex-col gap-1.5 rounded-xl border border-border bg-surface-lowest p-4">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wide text-success">
                {scenario.whenLabel}
              </h3>
              <p className="text-pretty text-[15px] leading-6 text-foreground">{scenario.when}</p>
            </div>
            <div className="flex flex-col gap-1.5 rounded-xl border border-border bg-surface-lowest p-4">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {scenario.avoidLabel}
              </h3>
              <p className="text-pretty text-[15px] leading-6 text-foreground">{scenario.avoid}</p>
            </div>
          </div>
          <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border pt-3 font-mono text-xs leading-5">
            <span className="text-muted-foreground">
              {tradeoffs.proofLabel}: <span className="text-foreground">{scenario.proof}</span>
            </span>
            <span className="text-primary">{scenario.tag}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
