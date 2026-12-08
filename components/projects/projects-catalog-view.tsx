import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import { ProjectCard, type CatalogProject } from "@/components/projects/project-card";
import { ProjectCatalog, type CatalogGroup } from "@/components/projects/project-catalog";
import { seoPagesByPath, type SeoPage } from "@/lib/seo-pages";
import { highlights, projectCategories, siteConfig, siteCopy } from "@/lib/site";

type ProjectsCatalogViewProps = {
  page: SeoPage;
};

const copy = siteCopy.projectsPage;

function caseStudyPage(path: string) {
  return seoPagesByPath[path.replace(/\/$/, "") as SeoPage["path"]];
}

const projects: CatalogProject[] = highlights.map((project) => ({
  ...project,
  previewAlt:
    project.previewAlt ??
    caseStudyPage(project.caseStudyPath)?.previewImage?.alt ??
    `${project.title} application preview`,
}));

const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.id, c.label]));

function keywordsFor(project: CatalogProject) {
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

export function ProjectsCatalogView({ page }: ProjectsCatalogViewProps) {
  const flagship = projects.filter((p) => copy.flagshipSlugs.includes(p.slug));
  const more = projects.filter((p) => !copy.flagshipSlugs.includes(p.slug));

  const groups: CatalogGroup[] = [
    {
      id: "flagship",
      title: copy.flagship.title,
      meta: copy.flagship.meta,
      layout: "flagship",
      items: flagship.map((project, index) => ({
        slug: project.slug,
        categories: project.categories,
        keywords: keywordsFor(project),
        card: (
          <ProjectCard
            project={project}
            variant="flagship"
            caseStudyLabel={copy.caseStudyLabel}
            eager
            highPriority={index === 0}
          />
        ),
      })),
    },
    {
      id: "more-systems",
      title: copy.more.title,
      meta: copy.more.meta,
      layout: "grid",
      items: more.map((project) => ({
        slug: project.slug,
        categories: project.categories,
        keywords: keywordsFor(project),
        card: (
          <ProjectCard project={project} variant="compact" caseStudyLabel={copy.caseStudyShortLabel} />
        ),
      })),
    },
  ];

  const categories = projectCategories.map((category) => ({
    ...category,
    count: projects.filter((p) => p.categories.includes(category.id)).length,
  }));

  const pageUrl = `${siteConfig.url}/projects/`;
  const ordered = [...flagship, ...more];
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
          numberOfItems: ordered.length,
          itemListElement: ordered.map((project, index) => ({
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
        <Container className="flex flex-col gap-12 pt-10 pb-4 md:gap-14 md:pt-12">
          <div className="flex flex-col gap-8">
            <header className="flex flex-col gap-4">
              <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted-foreground">
                <ol className="flex items-center gap-2">
                  <li className="flex items-center gap-2">
                    <Link href="/" className="transition-colors duration-150 hover:text-foreground">
                      {copy.breadcrumbHome}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </li>
                  <li aria-current="page" className="text-foreground">
                    {copy.breadcrumbCurrent}
                  </li>
                </ol>
              </nav>
              <div className="flex flex-col gap-3">
                <h1 className="max-w-4xl font-display text-[32px] leading-[38px] font-bold tracking-tight text-balance text-foreground md:text-5xl md:leading-[56px]">
                  {copy.titleLead} <span className="text-primary">{copy.titleHighlight}</span>
                </h1>
                <p className="max-w-3xl text-lg leading-7 text-pretty text-muted-foreground">
                  {copy.description}
                </p>
              </div>
            </header>

            <ProjectCatalog
              groups={groups}
              categories={categories}
              copy={{
                filterLabel: copy.filterLabel,
                allLabel: copy.allLabel,
                searchLabel: copy.searchLabel,
                searchPlaceholder: copy.searchPlaceholder,
                resultsLabel: copy.resultsLabel,
                emptyLabel: copy.emptyLabel,
                resetLabel: copy.resetLabel,
              }}
            />
          </div>

          <section
            aria-labelledby="standards-heading"
            className="flex flex-col gap-6 border-t border-border pt-12 md:pt-14"
          >
            <div className="flex flex-col gap-1">
              <p className="font-mono text-xs font-medium tracking-wide text-primary uppercase">
                {copy.standards.eyebrow}
              </p>
              <h2
                id="standards-heading"
                className="font-display text-[28px] leading-9 font-bold tracking-tight text-foreground md:text-[32px] md:leading-10"
              >
                {copy.standards.title}
              </h2>
            </div>
            <ul className="grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {copy.standards.items.map((item) => (
                <li key={item.title} className="flex flex-col gap-1.5">
                  <h3 className="font-display text-base leading-6 font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-5 text-pretty text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
