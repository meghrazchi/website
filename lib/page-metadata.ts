import type { Metadata } from "next";
import type { SeoPage } from "@/lib/seo-pages";
import { siteConfig } from "@/lib/site";

export function createSeoPageMetadata(page: SeoPage): Metadata {
  const url = page.path.endsWith("/") ? page.path : `${page.path}/`;
  const preview = page.previewImage;
  const ogImage = preview?.src ?? siteConfig.ogImage ?? "/behzad-meghrazchi-og.webp";
  const ogType = ogImage.endsWith(".png")
    ? "image/png"
    : ogImage.endsWith(".jpg") || ogImage.endsWith(".jpeg")
    ? "image/jpeg"
    : "image/webp";
  const ogWidth = preview?.width ?? 1200;
  const ogHeight = preview?.height ?? 630;
  const ogAlt = preview?.alt ?? `${page.heading} | ${siteConfig.name}`;

  return {
    title: page.metadataTitle,
    description: page.metaDescription,
    ...(page.keywords?.length ? { keywords: [...page.keywords] } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: page.metadataTitle,
      description: page.metaDescription,
      url,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "article",
      images: [
        {
          url: ogImage,
          type: ogType,
          width: ogWidth,
          height: ogHeight,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metadataTitle,
      description: page.metaDescription,
      images: [
        {
          url: ogImage,
          type: ogType,
          width: ogWidth,
          height: ogHeight,
          alt: ogAlt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
