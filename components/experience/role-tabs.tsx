"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

export type RoleTab = { id: string; period: string; company: string };

/**
 * Era scrubber over the career timeline. The panels arrive server-rendered as `children`
 * (one per tab, same order) and inactive ones stay in the HTML as `hidden`, so every
 * role stays indexable; this island only switches which one is shown.
 */
export function RoleTabs({ tabs, label, children }: { tabs: readonly RoleTab[]; label: string; children: ReactNode[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  // Panels only cascade in after a real switch, not on first paint.
  const [switched, setSwitched] = useState(false);
  // Box of the selected tab inside the tablist; null until measured (the SSR'd tab keeps its own background).
  const [indicator, setIndicator] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  useEffect(() => {
    const measure = () => {
      const tab = tabRefs.current[activeIndex];
      if (tab) setIndicator({ x: tab.offsetLeft, y: tab.offsetTop, w: tab.offsetWidth, h: tab.offsetHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (listRef.current) observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [activeIndex]);

  const activate = (index: number) => {
    setActiveIndex(index);
    setSwitched(true);
  };

  const select = (index: number) => {
    const next = (index + tabs.length) % tabs.length;
    activate(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      select(keys[event.key]);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div ref={listRef} role="tablist" aria-label={label} className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {indicator ? (
          <span
            aria-hidden="true"
            className="role-indicator pointer-events-none absolute left-0 top-0 rounded-xl bg-surface-low"
            style={
              {
                width: indicator.w,
                height: indicator.h,
                transform: `translate(${indicator.x}px, ${indicator.y}px)`,
              } as CSSProperties
            }
          />
        ) : null}
        {tabs.map((tab, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => activate(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`relative flex flex-col gap-0.5 rounded-xl p-3 text-left transition-colors duration-150 ${
                active ? (indicator ? "" : "bg-surface-low") : "hover:bg-surface-low/60"
              }`}
            >
              <span
                className={`font-mono text-xs font-medium tabular-nums transition-colors duration-300 ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {tab.period}
              </span>
              <span className="font-display text-base font-semibold leading-6 text-foreground">{tab.company}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-surface-low p-5 sm:p-8">
        {tabs.map((tab, index) => {
          const active = index === activeIndex;
          return (
            <div
              key={tab.id}
              id={`${baseId}-panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${tab.id}`}
              hidden={!active}
              // Re-runs the line-by-line cascade each time this panel becomes active.
              className={active && switched ? "role-swap" : undefined}
            >
              {children[index]}
            </div>
          );
        })}
      </div>
    </div>
  );
}
