"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { highlights, siteCopy } from "@/lib/site";

type Project = (typeof highlights)[number];
type FilterId = "all" | "ai-rag" | "mcp-cli" | "enterprise";

const filterTabs: readonly { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-rag", label: "AI & RAG" },
  { id: "mcp-cli", label: "MCP & CLI" },
  { id: "enterprise", label: "Enterprise & SaaS" },
];

export function HighlightsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const matchesFilter = (project: Project) =>
    activeFilter === "all" ||
    Boolean(project.categories?.includes(activeFilter));

  const visibleProjects = highlights.filter(matchesFilter);

  return (
    <section
      id="projects"
      className="scroll-mt-24 space-y-8"
      aria-labelledby="projects-title"
    >
      {/* Section Header + Category Filter */}
      <header className="flex flex-col justify-between gap-6 border-b border-border pb-6 md:flex-row md:items-end">
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-high px-3 py-1 font-mono text-xs font-medium text-primary">
            <span
              className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse"
              aria-hidden="true"
            />
            <span>Production Architectures &amp; Systems</span>
          </div>
          <h2
            id="projects-title"
            className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {siteCopy.projects.title}
          </h2>
          <p className="text-sm leading-6 text-muted-foreground sm:text-base lg:whitespace-nowrap">
            Production AI platforms, MCP tools, and distributed backend systems.
          </p>
        </div>

        <nav
          aria-label="Project category filter"
          className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-border bg-surface-lowest p-1 md:self-end"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                aria-pressed={isActive}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-surface-high text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Unified 3-Column Bento Grid: Row 1 = Rudix (2/3) + Fossil (1/3), Row 2 = 3 x 1/3 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {visibleProjects.map((project) =>
          project.featured ? (
            <HeroProjectCard key={project.endpoint} project={project} />
          ) : (
            <StandardProjectCard key={project.endpoint} project={project} />
          ),
        )}
      </div>

      {/* Section Footer Meta */}
      <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-5 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
          <span>Target Architecture: Production Ready / Highly Available</span>
        </div>
        <Link
          href="/projects/"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Explore full systems catalog →
        </Link>
      </div>
    </section>
  );
}

function HeroProjectCard({ project }: { project: Project }) {
  const caseStudyPath = "caseStudyPath" in project ? project.caseStudyPath : undefined;
  const watermark = "watermark" in project ? project.watermark : undefined;

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-lowest p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 sm:p-8 lg:col-span-2">
      {watermark ? (
        <svg
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute bottom-0 right-0 h-28 w-64 select-none font-mono text-primary opacity-[0.07] transition-opacity group-hover:opacity-[0.12] sm:h-32 sm:w-80"
          viewBox="0 0 260 90"
        >
          <text
            x="258"
            y="84"
            textAnchor="end"
            fill="currentColor"
            fontFamily="monospace"
            fontSize="96"
            fontWeight="900"
          >
            {watermark}
          </text>
        </svg>
      ) : null}

      <div className="relative z-10">
        {/* Top Row: Identity & Status */}
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {"icon" in project && project.icon ? (
              <div className="flex size-13 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface p-1 shadow-sm transition-colors group-hover:border-primary/50 sm:size-14">
                <Image
                  src={project.icon.src}
                  alt={project.icon.alt}
                  width={48}
                  height={48}
                  className="size-full rounded-lg object-cover"
                />
              </div>
            ) : null}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {project.title}
                </h3>
                {"badge" in project && project.badge ? (
                  <span className="inline-flex items-center rounded border border-primary/30 bg-surface-high px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                    {project.badge}
                  </span>
                ) : null}
              </div>
              {"subtitle" in project && project.subtitle ? (
                <p className="mt-0.5 font-mono text-xs text-muted-foreground sm:text-sm">
                  {project.subtitle}
                </p>
              ) : null}
            </div>
          </div>

          {"statusBadge" in project && project.statusBadge ? (
            <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-low px-3 py-1.5 font-mono text-xs text-muted-foreground">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>{project.statusBadge}</span>
            </div>
          ) : null}
        </div>

        {/* Narrative */}
        <p className="mb-6 max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base">
          {project.description}
        </p>

        {/* Stack Tags */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-md border border-border bg-surface-high px-2.5 py-1 font-mono text-xs font-medium text-foreground"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {caseStudyPath ? (
            <Link
              href={caseStudyPath}
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90 sm:text-sm"
              aria-label={`View ${project.title} case study`}
            >
              View case study
            </Link>
          ) : null}
          {"websiteUrl" in project && project.websiteUrl ? (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-surface-low px-4 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-surface-high sm:text-sm"
              aria-label={`Visit ${project.title} website`}
            >
              getrudix.com <span className="ml-1 text-primary" aria-hidden="true">↗</span>
            </a>
          ) : null}
          {"repositoryUrl" in project && project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-surface-lowest px-4 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-surface-high sm:text-sm"
              aria-label={`View ${project.title} repository`}
            >
              {siteCopy.projects.repositoryLabel}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function StandardProjectCard({ project }: { project: Project }) {
  const caseStudyPath = "caseStudyPath" in project ? project.caseStudyPath : undefined;
  const watermark = "watermark" in project ? project.watermark : undefined;

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-lowest p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 sm:p-8">
      {watermark ? (
        <svg
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute bottom-0 right-0 h-20 w-52 select-none font-mono text-primary opacity-[0.07] transition-opacity group-hover:opacity-[0.13] sm:h-24 sm:w-60"
          viewBox="0 0 260 90"
        >
          <text
            x="258"
            y="84"
            textAnchor="end"
            fill="currentColor"
            fontFamily="monospace"
            fontSize={watermark.length >= 6 ? 62 : watermark.length === 5 ? 72 : 84}
            fontWeight="900"
          >
            {watermark}
          </text>
        </svg>
      ) : null}

      <div className="relative z-10">
        {/* Header & Logo */}
        <div className="mb-4 flex items-center gap-3.5">
          {"icon" in project && project.icon ? (
            <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface p-1 shadow-sm">
              <Image
                src={project.icon.src}
                alt={project.icon.alt}
                width={36}
                height={36}
                className="size-full rounded-lg object-cover"
              />
            </div>
          ) : null}
          <div className="min-w-0">
            <h3 className="font-display text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
              {project.title}
            </h3>
            {"subtitle" in project && project.subtitle ? (
              <p className="truncate font-mono text-xs text-primary">
                {project.subtitle}
              </p>
            ) : null}
          </div>
        </div>

        {/* Description */}
        <p className="mb-6 text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>

        {/* Stack Badges */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-md border border-border bg-surface-high px-2.5 py-1 font-mono text-xs font-medium text-foreground"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* CTAs */}
      <div className="relative z-10 flex flex-wrap items-center gap-3 pt-1">
        {caseStudyPath ? (
          <Link
            href={caseStudyPath}
            className="inline-flex min-h-9 items-center justify-center rounded-lg bg-primary px-3.5 py-2 font-mono text-xs font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
            aria-label={`View ${project.title} case study`}
          >
            View case study
          </Link>
        ) : null}
        {"repositoryUrl" in project && project.repositoryUrl ? (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center justify-center rounded-lg border border-border bg-surface-low px-3.5 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-surface-high"
            aria-label={`View ${project.title} repository`}
          >
            {siteCopy.projects.repositoryLabel}
          </a>
        ) : null}
      </div>
    </article>
  );
}
