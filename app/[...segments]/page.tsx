import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPageView } from "@/components/projects/case-study/project-page-view";
import { ProjectsCatalogView } from "@/components/projects/projects-catalog-view";
import { AiPageView } from "@/components/ai/ai-page-view";
import { ExperiencePageView } from "@/components/experience/experience-page-view";
import { BackendPageView } from "@/components/backend/backend-page-view";
import { createSeoPageMetadata } from "@/lib/page-metadata";
import { seoPagePaths, seoPagesByPath } from "@/lib/seo-pages";

type PageProps = {
  params: Promise<{ segments: string[] }>;
};

function getPage(segments: string[]) {
  const path = `/${segments.join("/")}`;
  return seoPagesByPath[path as keyof typeof seoPagesByPath];
}

export const dynamicParams = false;

export function generateStaticParams() {
  return seoPagePaths.map((path) => ({
    segments: path.replace(/^\//, "").split("/"),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { segments } = await params;
  const page = getPage(segments);
  if (!page) {
    return {};
  }
  return createSeoPageMetadata(page);
}

export default async function SeoContentPage({ params }: PageProps) {
  const { segments } = await params;
  const page = getPage(segments);
  if (!page) {
    notFound();
  }
  if (page.path === "/projects") {
    return <ProjectsCatalogView page={page} />;
  }
  if (page.path === "/backend-architecture") {
    return <BackendPageView page={page} />;
  }
  if (page.path === "/ai-engineering") {
    return <AiPageView page={page} />;
  }
  if (page.path.startsWith("/projects/")) {
    return <ProjectPageView page={page} />;
  }
  if (page.path === "/experience") {
    return <ExperiencePageView page={page} />;
  }
  notFound();
}
