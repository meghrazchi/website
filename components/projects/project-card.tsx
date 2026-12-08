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
        <header className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Image
              src={project.icon.src}
              alt=""
              width={flagship ? 40 : 36}
              height={flagship ? 40 : 36}
              className={`${flagship ? "size-10" : "size-9"} shrink-0 rounded-lg border border-border`}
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
              <p className="text-[13px] leading-5 text-muted-foreground">{project.subtitle}</p>
            </div>
          </div>
          {flagship ? (
            <p className="hidden shrink-0 items-center gap-1.5 pt-1 font-mono text-[11px] font-medium text-success sm:inline-flex">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              {project.status}
            </p>
          ) : null}
        </header>

        <Link
          href={project.caseStudyPath}
          tabIndex={-1}
          className="block overflow-hidden rounded-xl border border-border bg-surface-low"
        >
          <Image
            src={project.cardImage.src}
            alt={project.previewAlt}
            width={project.cardImage.width}
            height={project.cardImage.height}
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
