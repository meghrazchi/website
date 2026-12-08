import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectsCatalogView } from "@/components/projects/projects-catalog-view";
import { AiPageView } from "@/components/ai/ai-page-view";
import { BackendPageView } from "@/components/backend/backend-page-view";
import { SeoPageView } from "@/components/seo/seo-page-view";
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
  return <SeoPageView page={page} />;
}
