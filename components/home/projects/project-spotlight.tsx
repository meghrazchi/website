"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import type { highlights, ProjectCategoryId, siteCopy } from "@/content/site.mdx";
import { ButtonLink } from "@/components/shared/button-link";
import { Icon } from "@/components/shared/icon";
import { thumbnailSrcSet, thumbnailVariant } from "./thumbnail";

/** Rendered preview width per breakpoint (measured): full width minus padding below lg, ~510px max beside the details. */
const PREVIEW_SIZES =
  "(min-width: 1280px) 510px, (min-width: 1024px) 40vw, (min-width: 768px) calc(100vw - 162px), calc(100vw - 74px)";

/** How long each project stays in the spotlight before auto-advancing. */
const ROTATION_MS = 8000;

export type ShowcaseProject = (typeof highlights)[number] & {
  categoryLabels: readonly string[];
  preview: { src: string; srcSet: string; alt: string; width: number; height: number } | null;
};

type FilterId = "all" | ProjectCategoryId;

type ProjectSpotlightProps = {
  projects: readonly ShowcaseProject[];
  categories: readonly { id: ProjectCategoryId; label: string }[];
  copy: (typeof siteCopy)["home"]["projects"];
};

// --- Browser state as external stores (SSR-safe, no setState-in-effect) ---

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function subscribePageVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getPageVisible = () => document.visibilityState === "visible";
const serverFalse = () => false;
const serverTrue = () => true;

/**
 * Interactive project spotlight (ARIA tabs pattern).
 *
 * Every project's panel is rendered into the HTML, so all content and links are
 * crawlable without JavaScript. Panels are stacked in one grid cell and inactive
 * ones are made invisible (not removed), so the box always has the height of the
 * tallest panel and switching projects never shifts the page.
 *
 * Auto-rotation runs only while the section is on screen and the tab is visible,
 * and pauses while the user hovers or focuses the spotlight box, presses pause,
 * or prefers reduced motion. The progress bar's CSS animation is the timer itself.
 */
export function ProjectSpotlight({ projects, categories, copy }: ProjectSpotlightProps) {
  const baseId = useId();
  const [filter, setFilter] = useState<FilterId>("all");
  const [selectedSlug, setSelectedSlug] = useState(projects[0]?.slug);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [inView, setInView] = useState(false);

  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, serverFalse);
  const pageVisible = useSyncExternalStore(subscribePageVisibility, getPageVisible, serverTrue);

  const rootRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());

  const visibleProjects =
    filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));
  // Derived: if the filter hides the selected project, fall back to the first visible one.
  const active = visibleProjects.find((p) => p.slug === selectedSlug) ?? visibleProjects[0];

  // Full-size previews load once a project is shown or is next in line, so the
  // upcoming image is already downloaded when the spotlight switches to it.
  // Updating state during render is React's pattern for deriving from previous renders.
  const [shownSlugs, setShownSlugs] = useState<ReadonlySet<string>>(
    () => new Set(projects[0] ? [projects[0].slug] : []),
  );
  const activeIndex = active ? visibleProjects.indexOf(active) : -1;
  const upcoming = activeIndex >= 0 ? visibleProjects[(activeIndex + 1) % visibleProjects.length] : undefined;
  if ((active && !shownSlugs.has(active.slug)) || (upcoming && !shownSlugs.has(upcoming.slug))) {
    const next = new Set(shownSlugs);
    if (active) next.add(active.slug);
    if (upcoming) next.add(upcoming.slug);
    setShownSlugs(next);
  }

  // Switch animation: remember which panel is leaving, so it can fade its text out
  // while its preview stays underneath the incoming one.
  const [transition, setTransition] = useState<{ current: string; leaving?: string }>(() => ({
    current: projects[0]?.slug ?? "",
  }));
  if (active && active.slug !== transition.current) {
    setTransition({ current: active.slug, leaving: transition.current });
  }

  const canRotate = !reducedMotion && visibleProjects.length > 1;
  const running = canRotate && !userPaused && !hovered && !focusWithin && inView && pageVisible;

  // Only rotate while the section is actually on screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Keep the active card visible in the horizontally scrolling strip (small screens).
  useEffect(() => {
    const strip = stripRef.current;
    const tab = active ? tabRefs.current.get(active.slug) : undefined;
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({ left: tab.offsetLeft - 16, behavior: reducedMotion ? "auto" : "smooth" });
  }, [active, reducedMotion]);

  if (!active) return null;

  function advance() {
    const index = visibleProjects.findIndex((p) => p.slug === active.slug);
    setSelectedSlug(visibleProjects[(index + 1) % visibleProjects.length].slug);
  }

  function selectByUser(slug: string) {
    setSelectedSlug(slug);
    // On small screens the spotlight sits above the cards: bring it into view.
    const spotlight = spotlightRef.current;
    if (spotlight && spotlight.getBoundingClientRect().top < 0) {
      spotlight.scrollIntoView({ block: "start", behavior: reducedMotion ? "auto" : "smooth" });
    }
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = visibleProjects.findIndex((p) => p.slug === active.slug);
    const last = visibleProjects.length - 1;
    const nextIndex = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    const slug = visibleProjects[nextIndex].slug;
    setSelectedSlug(slug);
    tabRefs.current.get(slug)?.focus();
  }

  const tabId = (slug: string) => `${baseId}-tab-${slug}`;
  const panelId = (slug: string) => `${baseId}-panel-${slug}`;
  const filters: { id: FilterId; label: string; count: number }[] = [
    { id: "all", label: copy.allLabel, count: projects.length },
    ...categories
      .map((c) => ({
        id: c.id,
        label: c.label,
        count: projects.filter((p) => p.categories.includes(c.id)).length,
      }))
      .filter((f) => f.count > 0),
  ];

  return (
    <div ref={rootRef} className="flex flex-col gap-5">
      {/* Toolbar: category filter + rotation control (kept outside the spotlight box,
          so using it does not count as "focusing the box"). Hidden when only one project is shown. */}
      {projects.length > 1 ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="no-scrollbar -mx-1 flex max-w-full items-center gap-1 overflow-x-auto px-1"
          >
            {filters.map((f) => {
              const pressed = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setFilter(f.id)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    pressed
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-surface-low text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label} <span className="tabular-nums opacity-80">({f.count})</span>
                </button>
              );
            })}
          </div>

          {canRotate ? (
            <button
              type="button"
              onClick={() => setUserPaused((paused) => !paused)}
              aria-label={userPaused ? copy.playLabel : copy.pauseLabel}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-low px-3 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon name={userPaused ? "play" : "pause"} className="size-3.5" />
              <span aria-hidden="true">{running ? "Auto-rotating" : "Paused"}</span>
            </button>
          ) : null}
        </div>
      ) : null}

      {/* The spotlight box: hovering or focusing it pauses rotation. */}
      <div
        ref={spotlightRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocusWithin(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
        }}
        className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-surface-low"
      >
        {canRotate ? (
          <div className="absolute inset-x-0 top-0 h-0.5 bg-border/40" aria-hidden="true">
            <div
              key={`${active.slug}-${filter}`}
              className="spotlight-progress h-full bg-primary"
              style={
                {
                  "--spotlight-duration": `${ROTATION_MS}ms`,
                  animationPlayState: running ? "running" : "paused",
                } as CSSProperties
              }
              onAnimationEnd={advance}
            />
          </div>
        ) : null}

        {/* Announce changes only when the user drives them, not on every auto-rotation. */}
        <div aria-live={running ? "off" : "polite"} className="grid">
          {projects.map((project) => (
            <ProjectPanel
              key={project.slug}
              project={project}
              copy={copy}
              id={panelId(project.slug)}
              labelledBy={projects.length > 1 ? tabId(project.slug) : undefined}
              active={project.slug === active.slug}
              phase={
                project.slug === active.slug && transition.leaving
                  ? "enter"
                  : project.slug === transition.leaving
                    ? "leave"
                    : undefined
              }
              loadPreview={shownSlugs.has(project.slug)}
            />
          ))}
        </div>
      </div>

      {/* Project selector cards (tabs). Hidden when there is only one active project. */}
      {projects.length > 1 ? (
        <div
          ref={stripRef}
          role="tablist"
          aria-label={copy.title}
          aria-orientation="horizontal"
          onKeyDown={onTabKeyDown}
          className="no-scrollbar relative -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 md:-mx-12 md:px-12 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {projects.map((project) => {
            const isActive = project.slug === active.slug;
            const isVisible = visibleProjects.includes(project);
            return (
              <button
                key={project.slug}
                ref={(node) => {
                  if (node) tabRefs.current.set(project.slug, node);
                  else tabRefs.current.delete(project.slug);
                }}
                id={tabId(project.slug)}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={panelId(project.slug)}
                tabIndex={isActive ? 0 : -1}
                hidden={!isVisible}
                onClick={() => selectByUser(project.slug)}
                className={`group flex w-60 shrink-0 snap-start flex-col overflow-hidden rounded-xl border bg-surface-low text-left transition-colors duration-150 hover:bg-surface-high lg:w-auto ${
                  isActive ? "border-primary ring-1 ring-primary" : "border-border"
                }`}
              >
                {/* Plain <img>: with `images.unoptimized` next/image cannot emit a srcset. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.thumbnail}
                  srcSet={thumbnailSrcSet(project.thumbnail)}
                  // Five tabs share the row from lg up (~225px at the 1280px container cap).
                  sizes="(min-width: 1280px) 230px, (min-width: 1024px) 18vw, 240px"
                  alt=""
                  width={448}
                  height={280}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full border-b border-border object-cover object-top"
                />
                <span className="flex flex-1 flex-col p-3.5">
                  <span className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <Image
                        src={project.icon.src}
                        alt=""
                        width={24}
                        height={24}
                        className="size-6 rounded-md"
                      />
                      <span className="font-display text-base font-semibold text-foreground">
                        {project.title}
                      </span>
                    </span>
                    <span className={`font-mono text-[10px] uppercase ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                      {project.categoryLabels[0]}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

type ProjectPanelProps = {
  project: ShowcaseProject;
  copy: ProjectSpotlightProps["copy"];
  id: string;
  labelledBy?: string;
  active: boolean;
  /** Set while switching: this panel is coming in or going out. */
  phase?: "enter" | "leave";
  loadPreview: boolean;
};

/** Order in which a block appears when its project comes in (see .spotlight-enter in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

function ProjectPanel({ project, copy, id, labelledBy, active, phase, loadPreview }: ProjectPanelProps) {
  return (
    <div
      id={id}
      role={labelledBy ? "tabpanel" : undefined}
      aria-labelledby={labelledBy}
      // visibility:hidden + inert removes inactive panels from view, focus and the
      // accessibility tree while they keep their space in the shared grid cell.
      inert={!active}
      // The leaving panel stays visible underneath: its text fades out at once, its
      // preview remains until the incoming preview has transformed in over it.
      className={`col-start-1 row-start-1 grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12 ${
        active ? "visible z-10" : phase === "leave" ? "visible z-0" : "invisible z-0"
      } ${phase === "enter" ? "spotlight-enter" : phase === "leave" ? "spotlight-leave" : ""}`}
    >
      <div className="spotlight-text flex flex-col gap-6 lg:col-span-6">
        {/* Same structure for every project: icon + title (+ badge) + one-line subtitle,
            so switching projects never reflows the header. */}
        <header data-reveal style={step(0)}>
          <div className="flex min-w-0 items-center gap-4">
            <Image
              src={project.icon.src}
              alt={project.icon.alt}
              // Logo height = title (32px) + gap (2px) + subtitle (20px).
              width={54}
              height={54}
              className="size-[54px] rounded-xl"
            />
            <div className="flex min-w-0 flex-col gap-0.5">
              <h3 className="flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-foreground">
                {project.title}
                {project.badge ? (
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide text-primary">
                    {project.badge}
                  </span>
                ) : null}
              </h3>
              <p title={project.subtitle} className="truncate text-[13px] leading-5 text-muted-foreground">
                {project.subtitle}
              </p>
            </div>
          </div>
        </header>

        {/* Problem → solution read as a short story (stacked, full-width lines), then scannable capability cards. */}
        <ol data-reveal-group style={step(1)} className="flex flex-col border-t border-border pt-5">
          <li className="grid grid-cols-[2rem_1fr] gap-x-3">
            <span aria-hidden="true" className="flex flex-col items-center">
              <span className="flex size-8 items-center justify-center rounded-full border border-border bg-surface-high text-muted-foreground">
                <Icon name="alert" className="size-4" />
              </span>
              <span className="my-1.5 w-px flex-1 bg-border" />
            </span>
            <div className="flex flex-col gap-1 pb-5">
              <h4 className="pt-1.5 font-mono text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {copy.problemLabel}
              </h4>
              <p className="text-pretty text-[15px] leading-6 text-muted-foreground">{project.problem}</p>
            </div>
          </li>
          <li className="grid grid-cols-[2rem_1fr] gap-x-3">
            <span
              aria-hidden="true"
              className="flex size-8 items-center justify-center rounded-full bg-primary/15 text-primary"
            >
              <Icon name="sparkles" className="size-4" />
            </span>
            <div className="flex flex-col gap-1">
              <h4 className="pt-1.5 font-mono text-[11px] font-medium uppercase tracking-wide text-primary">
                {copy.solutionLabel}
              </h4>
              <p className="text-pretty text-[15px] leading-6 text-foreground">{project.solution}</p>
            </div>
          </li>
        </ol>

        {/* Plain content, not boxed: these are facts, and boxes would read as clickable like the buttons below. */}
        <ul
          aria-label={`${project.title} key capabilities`}
          data-reveal-group
          style={step(3)}
          className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3"
        >
          {project.keyFeatures.map((feature) => (
            <li key={feature.label} className="flex items-start gap-2.5">
              <Icon name={feature.icon} className="mt-px size-[18px] shrink-0 text-primary" />
              <span className="min-w-0 text-balance break-words text-sm leading-5 text-foreground">
                {feature.label}
              </span>
            </li>
          ))}
        </ul>

        {/* Actions close the text column, right after the pitch. Phones: primary full width, secondaries paired. */}
        <div className="mt-auto border-t border-border pt-5">
          <div data-reveal-group style={step(6)} className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            <ButtonLink href={project.caseStudyPath} className="col-span-2">
              {copy.caseStudyLabel}
              <Icon name="arrow-right" />
              <span className="sr-only">: {project.title}</span>
            </ButtonLink>
            {project.repositoryUrl ? (
              <ButtonLink
                href={project.repositoryUrl}
                variant="secondary"
                external
              >
                <Icon name="code" />
                {copy.repositoryLabel}
                <span className="sr-only"> for {project.title} (opens in a new tab)</span>
              </ButtonLink>
            ) : null}
            {project.websiteUrl ? (
              <ButtonLink
                href={project.websiteUrl}
                variant="secondary"
                external
              >
                <Icon name="external-link" />
                {copy.websiteLabel}
                <span className="sr-only"> for {project.title} (opens in a new tab)</span>
              </ButtonLink>
            ) : null}
            {project.downloadUrl ? (
              <ButtonLink
                href={project.downloadUrl}
                variant="secondary"
                external
              >
                <Icon name="download" />
                {copy.downloadLabel}
                <span className="sr-only">
                  {" "}
                  {project.title} for macOS, Windows, and Linux from GitHub Releases (opens in a new tab)
                </span>
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:col-span-6 lg:justify-center lg:border-l lg:border-border lg:pl-8">
        {/* One framed card: the screenshot with its caption (categories + flow) attached below. */}
        <figure className="overflow-hidden rounded-xl border border-border bg-surface-lowest">
          <Link
            href={project.caseStudyPath}
            aria-label={`${copy.caseStudyLabel}: ${project.title}`}
            // The card thumbnail (already loaded) shows through until the full preview arrives.
            style={{ backgroundImage: `url(${thumbnailVariant(project.thumbnail, 240)})` }}
            className="spotlight-image block overflow-hidden border-b border-border bg-surface-high bg-cover bg-top"
          >
            {project.preview && loadPreview ? (
              // Plain <img>: with `images.unoptimized` (static export) next/image cannot emit a srcset.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.preview.src}
                srcSet={project.preview.srcSet}
                sizes={PREVIEW_SIZES}
                alt={project.preview.alt}
                width={project.preview.width}
                height={project.preview.height}
                // Below the fold: lazy keeps it out of the critical path (and stops React
                // from preloading it ahead of the hero photo). The thumbnail shows meanwhile.
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out hover:scale-[1.02]"
              />
            ) : (
              <span className="block aspect-[16/10]" />
            )}
          </Link>
          <figcaption
            data-reveal
            style={step(1)}
            className="spotlight-text flex flex-col gap-1 px-4 py-3 font-mono text-[11px] leading-4"
          >
            <span className="truncate uppercase tracking-wide text-primary">
              <span className="sr-only">Categories: </span>
              {project.categoryLabels.join(" · ")}
            </span>
            <span className="truncate text-muted-foreground">
              <span className="sr-only">How it works: </span>
              {project.flow}
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
