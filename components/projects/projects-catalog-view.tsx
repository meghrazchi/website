import type { CSSProperties } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import { Icon } from "@/components/shared/icon";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { cardSrcSet } from "@/components/projects/card-image";
import { GitHubMark } from "@/components/projects/case-study/parts";
import { ProjectFilter, type FilterItem } from "@/components/projects/project-filter";
import { seoPagesByPath, type SeoPage } from "@/lib/seo-pages";
import { highlights, projectCategories, siteConfig, siteCopy } from "@/lib/site";

const copy = siteCopy.projectsPage;
/** The image takes 5 of 12 columns of the max-w-5xl list from lg up (~380px). */
const IMAGE_SIZES = "(min-width: 1024px) 380px, calc(100vw - 32px)";

type Project = (typeof highlights)[number];

const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.id, c.label]));

function previewAlt(project: Project) {
  const page = seoPagesByPath[project.caseStudyPath.replace(/\/$/, "") as SeoPage["path"]];
  return project.previewAlt ?? page?.previewImage?.alt ?? `${project.title} application preview`;
}

function keywordsFor(project: Project) {
  return [
    project.title,
    project.subtitle,
    project.summary,
    project.stack.join(" "),
    project.specs.map((spec) => spec.value).join(" "),
    project.categories.map((id) => categoryLabel[id]).join(" "),
  ]
    .join(" ")
    .toLowerCase();
}

function linkHost(url: string) {
  return new URL(url).host.replace(/^www\./, "");
}

const metaLinkClass =
  "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground";

/** Stagger index for the load-time .page-rise cascade. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const eager = index === 0;
  // Load cascade after the header (0–3): a row's image and text arrive together, rows one after
  // another. Rows still below the fold at hydration are re-hidden by <ScrollReveal /> and play the
  // same reveal when scrolled to.
  const rowOrder = 4 + index * 2;
  const flagship = copy.flagshipSlugs.includes(project.slug);
  const isGitLab = project.repositoryUrl?.includes("gitlab.com");

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      data-reveal-together=""
      className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8"
    >
      <Link
        href={project.caseStudyPath}
        tabIndex={-1}
        aria-hidden="true"
        style={order(rowOrder)}
        className="media-rise scroll-reveal reveal-media group block overflow-hidden rounded-2xl border border-border bg-surface-low lg:col-span-5"
      >
        {/* Plain <img>: with `images.unoptimized` next/image cannot emit a srcset. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cardImage.src}
          srcSet={cardSrcSet(project.cardImage)}
          sizes={IMAGE_SIZES}
          alt={previewAlt(project)}
          width={project.cardImage.width}
          height={project.cardImage.height}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </Link>

      <div
        style={order(rowOrder)}
        className="page-rise scroll-reveal flex flex-col gap-3 lg:col-span-7"
      >
        {flagship ? (
          <p className="flex items-center gap-2 font-mono text-[11px] font-medium text-success">
            <span className="size-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
            {project.status} · {copy.flagshipLabel}
          </p>
        ) : (
          <p className="font-mono text-[11px] font-medium text-primary">
            {categoryLabel[project.categories[0]]} · {project.status}
          </p>
        )}

        <h2
          id={`${project.slug}-title`}
          className="text-balance font-display text-2xl font-semibold leading-8 tracking-tight text-foreground"
        >
          <Link href={project.caseStudyPath} className="transition-colors hover:text-primary">
            {project.title}: {project.subtitle}
          </Link>
        </h2>

        <p className="text-pretty text-[15px] leading-6 text-muted-foreground">{project.summary}</p>

        <p className="font-mono text-[11px] font-medium text-muted-foreground">{project.stack.join(" · ")}</p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
          <Link
            href={project.caseStudyPath}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
          >
            {copy.caseStudyLabel}
            <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {project.websiteUrl ? (
            <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className={metaLinkClass}>
              {linkHost(project.websiteUrl)}
              <Icon name="external-link" className="size-3.5" />
            </a>
          ) : null}
          {project.repositoryUrl ? (
            <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className={metaLinkClass}>
              {isGitLab ? <Icon name="code" className="size-3.5" /> : <GitHubMark />}
              {isGitLab ? "GitLab" : "GitHub"}
            </a>
          ) : null}
          {project.downloadUrl ? (
            <a href={project.downloadUrl} target="_blank" rel="noopener noreferrer" className={metaLinkClass}>
              <Icon name="download" className="size-3.5" />
              {siteCopy.caseStudy.downloadLabel}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/**
 * /projects: minimal header with category pills and a search box over a single-column list,
 * one row per project (screenshot left, story right). The site footer carries the contact card.
 */
export function ProjectsCatalogView({ page }: { page: SeoPage }) {
  const projects = highlights;

  const items: FilterItem[] = projects.map((project, index) => ({
    slug: project.slug,
    categories: project.categories,
    keywords: keywordsFor(project),
    row: <ProjectRow project={project} index={index} />,
  }));

  const categories = projectCategories.map((category) => ({
    ...category,
    count: projects.filter((project) => project.categories.includes(category.id)).length,
  }));

  const pageUrl = `${siteConfig.url}/projects/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: page.metadataTitle,
        description: page.metaDescription,
        inLanguage: "en",
        dateModified: page.updatedAt,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        author: { "@id": `${siteConfig.url}/#person` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            description: project.subtitle,
            url: `${siteConfig.url}${project.caseStudyPath}`,
            image: `${siteConfig.url}${project.cardImage.src}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: copy.breadcrumbHome, item: `${siteConfig.url}/` },
          { "@type": "ListItem", position: 2, name: copy.breadcrumbCurrent, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main id="top" className="flex-1">
        <Container>
          <div className="mx-auto flex max-w-5xl flex-col gap-4 pb-16 pt-12 md:pb-20 md:pt-14">
            <nav aria-label="Breadcrumb" style={order(0)} className="page-rise font-mono text-[11px] text-muted-foreground">
              <ol className="flex items-center gap-2">
                <li className="flex items-center gap-2">
                  <Link href="/" className="transition-colors hover:text-foreground">
                    {copy.breadcrumbHome}
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
                <li aria-current="page" className="text-foreground">
                  {copy.breadcrumbCurrent}
                </li>
              </ol>
            </nav>

            <h1 style={order(1)} className="page-rise text-balance font-display text-[32px] font-bold leading-[38px] tracking-tight text-foreground md:text-5xl md:leading-[56px]">
              {copy.titleLead} <span className="text-primary">{copy.titleHighlight}</span>
            </h1>

            <p style={order(2)} className="page-rise max-w-2xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">
              {copy.description}
            </p>

            <ProjectFilter
              items={items}
              categories={categories}
              copy={{
                filterLabel: copy.filterLabel,
                allLabel: copy.allLabel,
                searchLabel: copy.searchLabel,
                searchPlaceholder: copy.searchPlaceholder,
                emptyTitle: copy.emptyTitle,
                emptyText: copy.emptyText,
                resultsLabel: copy.resultsLabel,
              }}
            />
          </div>
        </Container>
      </main>
      <ScrollReveal />
      <SiteFooter />
    </>
  );
}
