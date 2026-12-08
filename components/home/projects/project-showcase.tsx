import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { highlights, projectCategories, siteCopy } from "@/lib/site";
import { seoPagesByPath, type SeoPage } from "@/lib/seo-pages";
import { ProjectSpotlight, type ShowcaseProject } from "./project-spotlight";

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

  const projects: ShowcaseProject[] = highlights.map((project) => {
    const preview = seoPagesByPath[toSeoPath(project.caseStudyPath)]?.previewImage;
    return {
      ...project,
      categoryLabels: project.categories.map((id) => categoryLabels.get(id) ?? id),
      preview: preview ? spotlightPreview(project.spotlightImages, preview.alt) : null,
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
        <ProjectSpotlight
          projects={projects}
          categories={projectCategories}
          copy={copy}
        />
      </div>
    </section>
  );
}
