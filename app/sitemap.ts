import type { MetadataRoute } from "next";
import { seoPages, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

const flagshipPaths = new Set([
  "/projects/rudix",
  "/projects/concord",
  "/projects/luigi",
  "/projects/fossil",
  "/projects/wandel",
]);

const pillarPaths = new Set([
  "/backend-architecture",
  "/ai-engineering",
  "/projects",
  "/experience",
]);

function toAbsoluteUrl(path: string) {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const datedPages = seoPages
    .map((page) => page.updatedAt)
    .filter((value): value is string => Boolean(value))
    .sort();

  const latestUpdate = datedPages.at(-1) ?? "2026-11-26";

  const homeImages = [
    siteConfig.ogImage ? toAbsoluteUrl(siteConfig.ogImage) : null,
    siteConfig.image ? toAbsoluteUrl(siteConfig.image) : null,
  ].filter((value): value is string => Boolean(value));

  const sortedSeoPages = [...seoPages].sort((a, b) => {
    const score = (p: string) =>
      pillarPaths.has(p) ? 0 : flagshipPaths.has(p) ? 1 : 2;
    return score(a.path) - score(b.path);
  });

  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: new Date(latestUpdate),
      changeFrequency: "weekly",
      priority: 1,
      images: homeImages,
    },
    ...sortedSeoPages.map((page) => {
      const normalizedPath = page.path.endsWith("/") ? page.path : `${page.path}/`;
      const pageImages = [
        page.previewImage?.src ? toAbsoluteUrl(page.previewImage.src) : null,
        page.icon?.src ? toAbsoluteUrl(page.icon.src) : null,
      ].filter((value): value is string => Boolean(value));

      const priority =
        pillarPaths.has(page.path) || flagshipPaths.has(page.path) ? 0.9 : 0.85;

      return {
        url: `${siteConfig.url}${normalizedPath}`,
        lastModified: new Date(page.updatedAt ?? latestUpdate),
        changeFrequency: "monthly" as const,
        priority,
        ...(pageImages.length > 0 ? { images: pageImages } : {}),
      };
    }),
  ];
}
