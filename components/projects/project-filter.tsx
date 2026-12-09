"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "@/components/shared/icon";
import type { ProjectCategoryId } from "@/content/site.mdx";

export type FilterItem = {
  slug: string;
  categories: readonly ProjectCategoryId[];
  /** Lower-cased text the search box matches against. */
  keywords: string;
  /** Server-rendered row; only its visibility is controlled here. */
  row: ReactNode;
};

type ProjectFilterProps = {
  items: readonly FilterItem[];
  categories: readonly { id: ProjectCategoryId; label: string; count: number }[];
  copy: {
    filterLabel: string;
    allLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyText: string;
    /** "{shown}" and "{total}" are replaced; announced to screen readers when results change. */
    resultsLabel: string;
  };
};

type Filter = "all" | ProjectCategoryId;

/**
 * Category pills + search over a server-rendered project list. Every row stays in the HTML
 * (hidden rows use the `hidden` attribute), so crawlers and no-JS visitors see all projects.
 */
export function ProjectFilter({ items, categories, copy }: ProjectFilterProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  // Bumped on every filter/search change so the matching rows fade in again (0 = first paint, no fade).
  const [round, setRound] = useState(0);
  const changeFilter = (next: Filter) => {
    setFilter(next);
    setRound((r) => r + 1);
  };
  const changeQuery = (next: string) => {
    setQuery(next);
    setRound((r) => r + 1);
  };

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const visible = (item: FilterItem) =>
    (filter === "all" || item.categories.includes(filter)) && terms.every((term) => item.keywords.includes(term));
  const visibleSlugs = items.filter(visible).map((item) => item.slug);
  const shown = visibleSlugs.length;

  const pills: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: copy.allLabel, count: items.length },
    ...categories,
  ];

  return (
    <>
      <div style={{ "--i": 3 } as CSSProperties} className="page-rise flex flex-col justify-between gap-4 pt-4 md:flex-row md:items-center">
        <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap items-center gap-2">
          {pills.map((pill) => {
            const active = pill.id === filter;
            return (
              <button
                key={pill.id}
                type="button"
                aria-pressed={active}
                onClick={() => changeFilter(pill.id)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors duration-150 ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface-low text-muted-foreground hover:text-foreground"
                }`}
              >
                {pill.label} ({pill.count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Icon
            name="search"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchLabel}
            className="w-full rounded-lg border-0 bg-surface-low py-2 pl-9 pr-3 text-[13px] text-foreground outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <p className="sr-only" role="status">
        {copy.resultsLabel.replace("{shown}", String(shown)).replace("{total}", String(items.length))}
      </p>

      <div className="flex flex-col gap-16 pt-10">
        {items.map((item) => {
          // Position among the visible rows, for the fade-in stagger.
          const position = visibleSlugs.indexOf(item.slug);
          const show = position !== -1;
          return (
            <div
              key={item.slug}
              hidden={!show}
              style={{ "--i": Math.max(position, 0) } as CSSProperties}
              className={round > 0 && show ? (round % 2 ? "filter-in-a" : "filter-in-b") : undefined}
            >
              {item.row}
            </div>
          );
        })}
        {shown === 0 ? (
          <div className="flex flex-col items-center gap-2 py-12 text-center">
            <p className="font-display text-xl font-semibold text-foreground">{copy.emptyTitle}</p>
            <p className="text-[15px] leading-6 text-muted-foreground">{copy.emptyText}</p>
          </div>
        ) : null}
      </div>
    </>
  );
}
