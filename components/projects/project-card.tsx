import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/shared/button-link";
import { Icon } from "@/components/shared/icon";
import type { highlights } from "@/lib/site";

export type CatalogProject = (typeof highlights)[number] & {
  /** Alt text for the preview crop (from the case study's preview image). */
  previewAlt: string;
};

type ProjectCardProps = {
  project: CatalogProject;
  variant: "flagship" | "compact";
  caseStudyLabel: string;
  /** Eagerly load the preview (above-the-fold cards only). */
  eager?: boolean;
  /** Mark the preview as the likely LCP element. */
  highPriority?: boolean;
};

// Rendered widths measured from the catalog layout (flagship pair vs. compact grid).
const FLAGSHIP_SIZES = "(min-width: 1280px) 512px, (min-width: 1024px) 38vw, (min-width: 768px) 79vw, calc(100vw - 80px)";
const COMPACT_SIZES = "(min-width: 1280px) 327px, (min-width: 1024px) 24vw, (min-width: 768px) 36vw, calc(100vw - 80px)";

/** Every `<slug>-card.webp` ships with `-360`/`-520`/`-640` variants below its own width. */
function cardSrcSet({ src, width }: { src: string; width: number }) {
  // Keeps any `?v=` cache-busting query (see lib/asset-version.ts) on each variant.
  const variant = (w: number) => src.replace(/\.webp(?=\?|$)/, `-${w}.webp`);
  const variants = [360, 520, 640].filter((w) => w < width).map((w) => `${variant(w)} ${w}w`);
  return [...variants, `${src} ${width}w`].join(", ");
}

function repositoryHost(url: string) {
  return url.includes("gitlab.com") ? "GitLab" : "GitHub";
}

function websiteHost(url: string) {
  return new URL(url).host.replace(/^www\./, "");
}

/**
 * Server-rendered catalog card. All copy, links and images are in the static
 * HTML, so crawlers index every project regardless of the client-side filter.
 */
export function ProjectCard({
  project,
  variant,
  caseStudyLabel,
  eager = false,
  highPriority = false,
}: ProjectCardProps) {
  const flagship = variant === "flagship";
  const titleId = `project-${project.slug}`;
  const newTab = <span className="sr-only"> (opens in a new tab)</span>;

  return (
    <article
      aria-labelledby={titleId}
      className={`group flex h-full w-full flex-col justify-between rounded-2xl border border-border bg-surface-lowest transition-colors duration-150 ease-out hover:border-primary/50 ${
        flagship ? "gap-6 p-5 sm:p-8" : "gap-5 p-5 sm:p-6"
      }`}
    >
      <div className={`flex flex-col ${flagship ? "gap-5" : "gap-4"}`}>
        {/* Status on its own line, so the title and subtitle get the full card width. */}
        {flagship ? (
          <p className="-mb-1 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-success">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            {project.status}
          </p>
        ) : null}
        <header className="flex items-start gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <Image
              src={project.icon.src}
              alt=""
              // Logo height = title + one subtitle line (32+20 flagship, 28+20 regular);
              // if the subtitle wraps, the logo stays aligned with the top of the title.
              width={flagship ? 52 : 48}
              height={flagship ? 52 : 48}
              className={`${flagship ? "size-13 rounded-xl" : "size-12 rounded-lg"} shrink-0 border border-border`}
            />
            <div className="min-w-0">
              <h3
                id={titleId}
                className={`font-display font-bold tracking-tight text-foreground transition-colors duration-150 group-hover:text-primary ${
                  flagship ? "text-2xl leading-8" : "text-xl leading-7"
                }`}
              >
                {project.title}
              </h3>
              <p title={project.subtitle} className="text-[13px] leading-5 text-muted-foreground sm:truncate lg:overflow-visible lg:whitespace-normal lg:text-xs xl:truncate xl:text-[13px]">
                {project.subtitle}
              </p>
            </div>
          </div>
        </header>

        <Link
          href={project.caseStudyPath}
          tabIndex={-1}
          className="block overflow-hidden rounded-xl border border-border bg-surface-low"
        >
          {/* Plain <img>: with `images.unoptimized` next/image cannot emit a srcset. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.cardImage.src}
            srcSet={cardSrcSet(project.cardImage)}
            sizes={flagship ? FLAGSHIP_SIZES : COMPACT_SIZES}
            alt={project.previewAlt}
            width={project.cardImage.width}
            height={project.cardImage.height}
            decoding="async"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={highPriority ? "high" : "auto"}
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
          />
        </Link>

        <p
          className={`text-pretty text-muted-foreground ${
            flagship ? "text-[15px] leading-6" : "text-sm leading-6"
          }`}
        >
          {project.summary}
        </p>

        <dl
          className={`border-y border-border py-3 font-mono text-[11px] leading-4 ${
            flagship ? "grid grid-cols-2 gap-3 sm:grid-cols-4" : "flex flex-col gap-2"
          }`}
        >
          {project.specs.map((spec) => (
            <div
              key={spec.label}
              className={flagship ? "flex flex-col gap-1" : "flex items-center justify-between gap-3"}
            >
              <dt className="uppercase tracking-wide text-muted-foreground">{spec.label}</dt>
              <dd className="font-medium text-foreground">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <p className="font-mono text-[11px] leading-4 text-muted-foreground">
          <span className="sr-only">Tech stack: </span>
          {project.stack.join(" · ")}
        </p>
      </div>

      <div
        className={
          flagship ? "flex flex-wrap items-center gap-2" : "grid grid-cols-2 gap-2"
        }
      >
        <ButtonLink href={project.caseStudyPath} className={flagship ? "" : "px-3"}>
          {caseStudyLabel}
          <span className="sr-only">: {project.title}</span>
          <Icon name="arrow-right" />
        </ButtonLink>
        {flagship && project.websiteUrl ? (
          <ButtonLink href={project.websiteUrl} variant="secondary" external>
            {websiteHost(project.websiteUrl)}
            {newTab}
            <Icon name="external-link" className="size-3.5" />
          </ButtonLink>
        ) : null}
        {project.repositoryUrl ? (
          <ButtonLink
            href={project.repositoryUrl}
            variant="secondary"
            external
            className={flagship ? "" : "px-3"}
          >
            {repositoryHost(project.repositoryUrl)}
            <span className="sr-only"> repository for {project.title}</span>
            {newTab}
            <Icon name="code" className="size-3.5" />
          </ButtonLink>
        ) : null}
        {flagship && project.downloadUrl ? (
          <ButtonLink href={project.downloadUrl} variant="secondary" external>
            Download
            <span className="sr-only">
              {" "}
              {project.title} for macOS, Windows, and Linux from GitHub Releases
            </span>
            {newTab}
            <Icon name="download" className="size-3.5" />
          </ButtonLink>
        ) : null}
      </div>
    </article>
  );
}
