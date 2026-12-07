"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import type { SeoPage } from "@/lib/seo-pages";
import { siteConfig } from "@/lib/site";

type CategoryId = "all" | "ai-rag" | "mcp-cli" | "enterprise";

type FlagshipProject = {
  id: string;
  categories: readonly Exclude<CategoryId, "all">[];
  statusLabel: string;
  title: string;
  subtitle: string;
  icon?: { src: string; alt: string };
  description: string;
  pillars: readonly { label: string; value: string; tone?: "positive" | "primary" | "default" }[];
  stack: readonly string[];
  caseStudyPath: string;
  caseStudyLabel: string;
  repositoryUrl: string;
  websiteUrl?: string;
};

type SecondaryProject = {
  id: string;
  categories: readonly Exclude<CategoryId, "all">[];
  statusLabel: string;
  title: string;
  subtitle: string;
  icon?: { src: string; alt: string };
  description: string;
  metricLabel: string;
  metricValue: string;
  stack: readonly string[];
  caseStudyPath: string;
  repositoryUrl: string;
  repositoryLabel: string;
};

const flagshipProjects: readonly FlagshipProject[] = [
  {
    id: "rudix",
    categories: ["ai-rag", "mcp-cli", "enterprise"],
    statusLabel: "Self-Hosted & Air-Gapped",
    title: "Rudix",
    subtitle: "Enterprise Knowledge Search & Agent Orchestration",
    icon: {
      src: "/projects/rudix/rudix-icon-96.webp",
      alt: "Rudix self-hosted RAG platform logo",
    },
    description:
      "Self-hosted RAG platform for AI document Q&A and enterprise knowledge search. Connect Google Drive, Notion, and Confluence or upload PDFs, Word files, and text to get cited answers with confidence scores. Runs with OpenAI or fully offline local LLMs, with access control, Langfuse observability, an MCP server, and Slack and Teams bots.",
    pillars: [
      { label: "VECTOR DB", value: "Qdrant", tone: "default" },
      { label: "WORKERS", value: "Celery Async", tone: "default" },
      { label: "MODELS", value: "Cloud / Local", tone: "positive" },
      { label: "PROTOCOL", value: "MCP Native", tone: "primary" },
    ],
    stack: ["RAG", "FastAPI", "Next.js", "Qdrant", "Celery", "MCP", "Langfuse"],
    caseStudyPath: "/projects/rudix/",
    caseStudyLabel: "View Case Study",
    repositoryUrl: "https://github.com/meghrazchi/rudix",
    websiteUrl: "https://getrudix.com",
  },
  {
    id: "wandel",
    categories: ["mcp-cli"],
    statusLabel: "100% Offline",
    title: "Wandel",
    subtitle: "Hardware-Accelerated Media Converter",
    icon: {
      src: "/projects/wandel/wandel-icon-96.webp",
      alt: "Wandel parallel media converter icon",
    },
    description:
      "Fully offline media converter for images, video, audio, and PDFs on macOS, Windows, and Linux. Convert and compress photos to WebP or AVIF, encode video with GPU acceleration, and clean or number PDFs without cloud uploads. Built in Rust with SIMD and Rayon parallelism, plus watch folders, a headless CLI, and a sandboxed MCP server.",
    pillars: [
      { label: "PRIVACY", value: "100% Offline", tone: "positive" },
      { label: "PARALLELISM", value: "SIMD + Rayon", tone: "default" },
      { label: "ACCELERATION", value: "CPU + GPU", tone: "default" },
      { label: "ASSISTANT", value: "MCP Server", tone: "primary" },
    ],
    stack: ["Rust", "TypeScript", "Tauri", "FFmpeg", "MCP", "CLI"],
    caseStudyPath: "/projects/wandel/",
    caseStudyLabel: "View Case Study",
    repositoryUrl: "https://github.com/meghrazchi/wandel",
  },
];

const secondaryProjects: readonly SecondaryProject[] = [
  {
    id: "fossil",
    categories: ["mcp-cli"],
    statusLabel: "macOS, Windows & Linux",
    title: "Fossil",
    subtitle: "Disk Space Analyzer & Storage Cleaner",
    icon: {
      src: "/projects/fossil/fossil-icon-96.webp",
      alt: "Fossil disk space analyzer icon",
    },
    description:
      "Fast, lightweight disk space analyzer and visual storage cleaner for macOS, Windows, and Linux. Powered by a pure-Rust engine with a flat FileNode arena allocator, all-core Rayon parallel scanning, compact Tauri + Svelte desktop UI, standalone CLI, and native Model Context Protocol (MCP) server.",
    metricLabel: "INSTALLER",
    metricValue: "~6-12 MB + MCP",
    stack: ["Rust", "Tauri", "Svelte", "MCP Server", "CLI", "Rayon"],
    caseStudyPath: "/projects/fossil/",
    repositoryUrl: "https://github.com/meghrazchi/fossil",
    repositoryLabel: "GitHub",
  },
  {
    id: "word-ladder",
    categories: ["ai-rag"],
    statusLabel: "Offline PWA",
    title: "Word Ladder",
    subtitle: "AI Vocabulary & Spaced Repetition",
    icon: {
      src: "/projects/word-ladder/word-ladder-icon-96.webp",
      alt: "Word Ladder vocabulary learning platform logo",
    },
    description:
      "Offline-ready AI vocabulary learning platform with spaced repetition flashcards, pgvector semantic search, AI conversation practice, and progress tracking. Engineered with NestJS, Fastify, React, Prisma, PostgreSQL, and automated Docker and GitLab CI/CD pipelines.",
    metricLabel: "SEARCH LAYER",
    metricValue: "pgvector Semantic",
    stack: ["NestJS", "React", "Prisma", "pgvector", "OpenAI"],
    caseStudyPath: "/projects/word-ladder/",
    repositoryUrl: "https://gitlab.com/benza-group/word-ladder",
    repositoryLabel: "GitLab",
  },
  {
    id: "bill-pilot",
    categories: ["enterprise"],
    statusLabel: "Multi-Tenant",
    title: "BillPilot",
    subtitle: "Multi-Tenant Financial Operations",
    icon: {
      src: "/projects/billpilot/billpilot-icon-96.webp",
      alt: "BillPilot financial operations platform logo",
    },
    description:
      "Multi-tenant financial operations platform for teams to manage accounts, transactions, monthly budgets, recurring invoices, and cashflow reporting in one workspace. Built with Spring Boot, Kotlin, Angular, PostgreSQL, Auth0 RBAC, and AI-powered receipt extraction.",
    metricLabel: "ARCHITECTURE",
    metricValue: "Spring Boot + Kotlin",
    stack: ["Spring Boot", "Kotlin", "Angular", "PostgreSQL", "OpenAI"],
    caseStudyPath: "/projects/bill-pilot/",
    repositoryUrl: "https://gitlab.com/benza-group/bill-pilot",
    repositoryLabel: "GitLab",
  },
];

const filterOptions: readonly { id: CategoryId; label: string; count: number }[] = [
  { id: "all", label: "All", count: flagshipProjects.length + secondaryProjects.length },
  { id: "ai-rag", label: "AI & RAG", count: 2 },
  { id: "mcp-cli", label: "MCP & CLI", count: 3 },
  { id: "enterprise", label: "Enterprise & SaaS", count: 2 },
];

const engineeringStandards = [
  {
    title: "Observable by Design",
    description:
      "Structured logs, distributed traces, and operational metrics via OpenTelemetry, Prometheus, Grafana, and Langfuse across backend and AI paths.",
  },
  {
    title: "Performance & Scale",
    description:
      "Arena memory layouts, parallel execution, caching tiers (Redis), and query tuning engineered for predictable low-latency workloads.",
  },
  {
    title: "Strict Type-Safe Contracts",
    description:
      "Explicit domain boundaries enforced with typed schemas, OpenAPI contracts, and backward-compatible API evolution.",
  },
  {
    title: "Deterministic Agent Guardrails",
    description:
      "Scoped Model Context Protocol (MCP) tools with explicit permissions, workspace isolation, and auditable operations for LLM workflows.",
  },
] as const;

type ProjectsCatalogViewProps = {
  page: SeoPage;
};

export function ProjectsCatalogView({ page }: ProjectsCatalogViewProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryId>("all");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const matchesSearch = (text: string) =>
    !normalizedQuery || text.toLowerCase().includes(normalizedQuery);

  const visibleFlagship = useMemo(
    () =>
      flagshipProjects.filter((project) => {
        const categoryOk = activeFilter === "all" || project.categories.includes(activeFilter);
        const searchable = `${project.title} ${project.subtitle} ${project.description} ${project.stack.join(" ")}`;
        return categoryOk && matchesSearch(searchable);
      }),
    [activeFilter, normalizedQuery],
  );

  const visibleSecondary = useMemo(
    () =>
      secondaryProjects.filter((project) => {
        const categoryOk = activeFilter === "all" || project.categories.includes(activeFilter);
        const searchable = `${project.title} ${project.subtitle} ${project.description} ${project.stack.join(" ")}`;
        return categoryOk && matchesSearch(searchable);
      }),
    [activeFilter, normalizedQuery],
  );

  const pageUrl = `${siteConfig.url}/projects/`;
  const totalVisible = visibleFlagship.length + visibleSecondary.length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: page.heading,
        description: page.metaDescription,
        url: pageUrl,
        author: {
          "@type": "Person",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            ...flagshipProjects.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: project.title,
              url: `${siteConfig.url}${project.caseStudyPath}`,
            })),
            ...secondaryProjects.map((project, index) => ({
              "@type": "ListItem",
              position: flagshipProjects.length + index + 1,
              name: project.title,
              url: `${siteConfig.url}${project.caseStudyPath}`,
            })),
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteConfig.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main id="top">
        <Container className="space-y-10 py-8 md:py-12">
          {/* Compact Header + Breadcrumb + Filter & Search */}
          <section className="space-y-6">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li className="flex items-center gap-1.5">
                  <Link href="/" className="transition-colors hover:text-primary">
                    Home
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
                <li aria-current="page" className="font-semibold text-foreground">
                  Projects
                </li>
              </ol>
            </nav>

            <div className="space-y-3">
              <h1 className="font-display text-3xl font-semibold leading-tight text-foreground md:whitespace-nowrap md:text-4xl lg:text-5xl lg:leading-[1.15]">
                Engineering Projects &amp;{" "}
                <span className="text-primary">Case Studies</span>
              </h1>
              <p className="max-w-3xl text-base leading-7 text-muted-foreground md:text-lg">
                Production AI platforms, MCP-enabled desktop and CLI tools, and multi-tenant backend systems with full architecture breakdowns.
              </p>
            </div>

            {/* Interactive Filter Tabs & Search Input */}
            <div className="flex flex-col items-stretch justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-center">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter projects by category"
              >
                {filterOptions.map((option) => {
                  const isActive = activeFilter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setActiveFilter(option.id)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "border border-border bg-surface-lowest text-muted-foreground hover:border-primary hover:text-foreground"
                      }`}
                    >
                      <span>{option.label}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          isActive
                            ? "bg-primary-foreground/15 text-primary-foreground"
                            : "bg-surface-high text-foreground"
                        }`}
                      >
                        {option.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-80">
                <label htmlFor="project-search" className="sr-only">
                  Search projects by keyword or technology
                </label>
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <input
                  ref={searchRef}
                  id="project-search"
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search projects or stack..."
                  className="w-full rounded-lg border border-border bg-surface-lowest py-2 pl-9 pr-16 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
                <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center">
                  <kbd className="rounded border border-border bg-surface-high px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    Ctrl+K
                  </kbd>
                </span>
              </div>
            </div>
          </section>

          {totalVisible === 0 ? (
            <div className="rounded-xl border border-border bg-surface-lowest p-8 text-center">
              <p className="text-sm text-muted-foreground">
                No projects matched <strong className="text-foreground">&quot;{query}&quot;</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("all");
                  setQuery("");
                }}
                className="mt-4 inline-flex rounded-lg border border-border bg-surface-high px-4 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Reset filters
              </button>
            </div>
          ) : null}

          {/* Flagship Projects (2-Column) */}
          {visibleFlagship.length > 0 ? (
            <section className="space-y-5" aria-labelledby="flagship-heading">
              <h2
                id="flagship-heading"
                className="font-display text-2xl font-semibold text-foreground"
              >
                Flagship Platforms
              </h2>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {visibleFlagship.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface-lowest p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 sm:p-7"
                  >
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          {project.icon ? (
                            <Image
                              src={project.icon.src}
                              alt={project.icon.alt}
                              width={44}
                              height={44}
                              className="size-11 shrink-0 rounded-xl border border-border object-cover shadow-sm"
                            />
                          ) : null}
                          <div>
                            <h3 className="font-display text-2xl font-bold text-foreground transition-colors group-hover:text-primary">
                              {project.title}
                            </h3>
                            <p className="font-mono text-xs text-primary">
                              {project.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-low px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                          <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                          {project.statusLabel}
                        </span>
                      </div>

                      <p className="text-sm leading-7 text-muted-foreground">
                        {project.description}
                      </p>

                      {/* Key Architecture Specs */}
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {project.pillars.map((pillar) => (
                          <div
                            key={pillar.label}
                            className="rounded-lg border border-border bg-surface-low p-2.5 text-center"
                          >
                            <p className="font-mono text-[10px] uppercase text-muted-foreground">
                              {pillar.label}
                            </p>
                            <p
                              className={`mt-0.5 font-mono text-xs font-bold ${
                                pillar.tone === "primary"
                                  ? "text-primary"
                                  : pillar.tone === "positive"
                                  ? "text-metric-positive"
                                  : "text-foreground"
                              }`}
                            >
                              {pillar.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-surface-high px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={project.caseStudyPath}
                        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 font-mono text-xs font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                      >
                        <span>{project.caseStudyLabel}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                      {project.websiteUrl ? (
                        <a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-border bg-surface-low px-4 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-surface-high"
                        >
                          <span>getrudix.com</span>
                          <span className="text-primary" aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-lowest px-4 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-surface-high"
                      >
                        <span>GitHub</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {/* Additional Projects (3-Column) */}
          {visibleSecondary.length > 0 ? (
            <section className="space-y-5" aria-labelledby="secondary-heading">
              <h2
                id="secondary-heading"
                className="font-display text-2xl font-semibold text-foreground"
              >
                More Production Systems
              </h2>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleSecondary.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col justify-between gap-5 rounded-2xl border border-border bg-surface-lowest p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          {project.icon ? (
                            <Image
                              src={project.icon.src}
                              alt={project.icon.alt}
                              width={40}
                              height={40}
                              className="size-10 shrink-0 rounded-xl border border-border object-cover shadow-sm"
                            />
                          ) : null}
                          <div className="min-w-0">
                            <h3 className="font-display text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                              {project.title}
                            </h3>
                            <p className="truncate font-mono text-xs text-primary">
                              {project.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm leading-6 text-muted-foreground">
                        {project.description}
                      </p>

                      <div className="flex items-center justify-between rounded-lg border border-border bg-surface-low px-3 py-2 font-mono text-[11px]">
                        <span className="text-muted-foreground">{project.metricLabel}</span>
                        <span className="font-semibold text-foreground">{project.metricValue}</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-surface-high px-2 py-0.5 font-mono text-[11px] font-medium text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Link
                        href={project.caseStudyPath}
                        className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 font-mono text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                      >
                        <span>Case Study</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-low px-3 py-2 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-surface-high hover:text-primary"
                      >
                        <span>{project.repositoryLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {/* Engineering Standards */}
          <section
            aria-labelledby="standards-heading"
            className="space-y-6 rounded-2xl border border-border bg-surface-low p-6 lg:p-8"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                Engineering Standards
              </p>
              <h2
                id="standards-heading"
                className="font-display text-2xl font-semibold text-foreground"
              >
                How I Build Production Software
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {engineeringStandards.map((item) => (
                <div
                  key={item.title}
                  className="border-l-2 border-primary/35 pl-4 transition-colors hover:border-primary"
                >
                  <h3 className="font-mono text-xs font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
