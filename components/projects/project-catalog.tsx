"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/shared/icon";
import type { ProjectCategoryId } from "@/content/site.mdx";

export type CatalogItem = {
  slug: string;
  categories: readonly ProjectCategoryId[];
  /** Lower-cased text the search box matches against. */
  keywords: string;
  /** Server-rendered card; only its visibility is controlled here. */
  card: ReactNode;
};

export type CatalogGroup = {
  id: string;
  title: string;
  meta: string;
  layout: "flagship" | "grid";
  items: readonly CatalogItem[];
};

type ProjectCatalogProps = {
  groups: readonly CatalogGroup[];
  categories: readonly { id: ProjectCategoryId; label: string; count: number }[];
  copy: {
    filterLabel: string;
    allLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    resultsLabel: string;
    emptyLabel: string;
    resetLabel: string;
  };
};

type Filter = "all" | ProjectCategoryId;

const gridClass = {
  flagship: "grid grid-cols-1 gap-6 lg:grid-cols-2",
  grid: "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
} as const;

export function ProjectCatalog({ groups, categories, copy }: ProjectCatalogProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  // Ctrl/⌘ + K focuses the search box.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (item: CatalogItem) =>
    (filter === "all" || item.categories.includes(filter)) &&
    terms.every((term) => item.keywords.includes(term));

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const visibleByGroup = groups.map((group) => group.items.filter(matches).length);
  const shown = visibleByGroup.reduce((sum, count) => sum + count, 0);

  const reset = () => {
    setFilter("all");
    setQuery("");
  };

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: copy.allLabel, count: total },
    ...categories,
  ];

  return (
    <div className="flex flex-col gap-12 md:gap-14">
      <div className="flex flex-col gap-4 border-t border-border pt-5 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label={copy.filterLabel}
          className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          <div className="flex shrink-0 gap-1 rounded-lg border border-border bg-surface-low p-1">
            {filters.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.id)}
                  className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md px-3 text-[13px] font-semibold transition-colors duration-150 ease-out ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-surface-high hover:text-foreground"
                  }`}
                >
                  {option.label}
                  <span
                    className={`font-mono text-[11px] font-medium ${
                      active ? "text-primary-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    ({option.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="project-search" className="sr-only">
            {copy.searchLabel}
          </label>
          <Icon
            name="search"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            ref={searchRef}
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
            className="min-h-11 w-full rounded-lg border border-border bg-surface-low py-2 pr-4 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          />
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {copy.resultsLabel.replace("{shown}", String(shown)).replace("{total}", String(total))}
      </p>

      {shown === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border px-6 py-12 text-center">
          <p className="text-[15px] text-muted-foreground">{copy.emptyLabel}</p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center rounded-lg border border-border bg-surface-lowest px-5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-surface-high"
          >
            {copy.resetLabel}
          </button>
        </div>
      ) : null}

      {groups.map((group, index) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-heading`}
          hidden={visibleByGroup[index] === 0}
          className={`flex flex-col gap-5 ${index > 0 ? "border-t border-border pt-12 md:pt-14" : ""}`}
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id={`${group.id}-heading`}
              className="font-display text-2xl leading-8 font-semibold tracking-tight text-foreground"
            >
              {group.title}
            </h2>
            <p className="shrink-0 font-mono text-[11px] text-muted-foreground">{group.meta}</p>
          </div>
          <ul className={gridClass[group.layout]}>
            {group.items.map((item) => (
              <li key={item.slug} hidden={!matches(item)} className="flex">
                {item.card}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
