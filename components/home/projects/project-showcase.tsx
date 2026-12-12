import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { highlights, projectCategories, siteCopy } from "@/lib/site";
import { seoPagesByPath, type SeoPage } from "@/lib/seo-pages";
import { ProjectSpotlight, type ShowcaseProject } from "./project-spotlight";
import { thumbnailSrcSet } from "./thumbnail";

function toSeoPath(caseStudyPath: string) {
  return caseStudyPath.replace(/\/+$/, "") as SeoPage["path"];
}

/** 16:10 top crops as a srcset; the largest doubles as the fallback src. */
function spotlightPreview(images: ShowcaseProject["spotlightImages"], alt: string) {
  const largest = images[images.length - 1];
  return {
    src: largest.src,
    srcSet: images.map((image) => `${image.src} ${image.width}w`).join(", "),
    alt,
    width: largest.width,
    height: Math.round((largest.width * 10) / 16),
  };
}

/**
 * Server component: resolves project data (preview images come from the case
 * study pages so alt text and dimensions have a single source of truth) and
 * hands a small serializable list to the interactive spotlight.
 */
export function ProjectShowcase() {
  const copy = siteCopy.home.projects;
  const categoryLabels = new Map(projectCategories.map((c) => [c.id, c.label]));

  const hiddenOnHome = new Set(["word-ladder", "fossil"]);
  const projects: ShowcaseProject[] = highlights
    .filter((project) => !hiddenOnHome.has(project.slug))
    .map((project) => {
    const preview = seoPagesByPath[toSeoPath(project.caseStudyPath)]?.previewImage;
    return {
      ...project,
      categoryLabels: project.categories.map((id) => categoryLabels.get(id) ?? id),
      preview: preview ? spotlightPreview(project.spotlightImages, project.previewAlt ?? preview.alt) : null,
    };
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-border py-16"
    >
      <div className="flex flex-col gap-8">
        <SectionHeading
          id="projects-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          aside={
            <Link
              href={copy.catalogLink.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              {copy.catalogLink.label}
              <Icon name="arrow-right" />
            </Link>
          }
        />
        {/* Phones and tablets: plain cards that link straight to each case study. */}
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:hidden">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={project.caseStudyPath}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface-low transition-colors duration-150 hover:border-primary"
              >
                {/* Plain <img>: with `images.unoptimized` next/image cannot emit a srcset. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.thumbnail}
                  srcSet={thumbnailSrcSet(project.thumbnail)}
                  sizes="(min-width: 640px) 50vw, 46vw"
                  alt=""
                  width={448}
                  height={280}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full border-b border-border object-cover object-top"
                />
                <span className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
                  <span className="flex items-center gap-2">
                    <Image src={project.icon.src} alt="" width={24} height={24} className="size-5 rounded-md sm:size-6" />
                    <span className="min-w-0 truncate font-display text-[15px] font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base">
                      {project.title}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] uppercase text-primary">{project.categoryLabels[0]}</span>
                  <span className="text-pretty text-[13px] leading-5 text-muted-foreground sm:text-sm">
                    {project.tagline}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop: interactive spotlight (also in the HTML on small screens, just not displayed). */}
        <div className="hidden lg:block">
          <ProjectSpotlight projects={projects} categories={projectCategories} copy={copy} />
        </div>
      </div>
    </section>
  );
}
