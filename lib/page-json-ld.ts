import type { SeoPage } from "@/lib/seo-pages";
import { siteConfig } from "@/lib/site";

/** Article + SoftwareApplication (+ optional FAQPage) + BreadcrumbList structured data for a content page. */
export function buildPageJsonLd(page: SeoPage, { includeFaq = true }: { includeFaq?: boolean } = {}) {
  const pageUrl = `${siteConfig.url}${page.path.endsWith("/") ? page.path : `${page.path}/`}`;
  const previewImageUrl = page.previewImage
    ? `${siteConfig.url}${page.previewImage.src}`
    : `${siteConfig.url}${siteConfig.ogImage ?? "/behzad-meghrazchi-og.webp"}`;
  const iconImageUrl = page.icon ? `${siteConfig.url}${page.icon.src}` : undefined;
  const datePublished = page.updatedAt ? `${page.updatedAt}T00:00:00Z` : "2026-10-16T00:00:00Z";
  const dateModified = page.updatedAt ? `${page.updatedAt}T00:00:00Z` : "2026-11-25T00:00:00Z";

  const isProjectSubpage = page.path.startsWith("/projects/") && page.path !== "/projects";

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${siteConfig.url}/`,
    },
    ...(isProjectSubpage
      ? [
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${siteConfig.url}/projects/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.heading,
            item: pageUrl,
          },
        ]
      : [
          {
            "@type": "ListItem",
            position: 2,
            name: page.heading,
            item: pageUrl,
          },
        ]),
  ];

  const softwareSchema = page.software
    ? [
        {
          "@type": "SoftwareApplication",
          name: page.software.name,
          description: page.metaDescription,
          url: pageUrl,
          applicationCategory: page.software.applicationCategory,
          operatingSystem: page.software.operatingSystem,
          programmingLanguage: page.software.programmingLanguage,
          ...(page.software.featureList?.length
            ? { featureList: page.software.featureList }
            : {}),
          ...(page.keywords?.length ? { keywords: page.keywords.join(", ") } : {}),
          ...(page.repositoryUrl ? { codeRepository: page.repositoryUrl } : {}),
          ...(iconImageUrl ? { image: iconImageUrl } : {}),
          ...(page.previewImage
            ? {
                screenshot: {
                  "@type": "ImageObject",
                  url: previewImageUrl,
                  width: page.previewImage.width,
                  height: page.previewImage.height,
                  caption: page.previewImage.caption,
                },
              }
            : {}),
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          author: {
            "@type": "Person",
            name: siteConfig.name,
            url: siteConfig.url,
          },
        },
      ]
    : [];

  const faqSchema = includeFaq && page.faqs?.length
    ? [
        {
          "@type": "FAQPage",
          mainEntity: page.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      ]
    : [];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isProjectSubpage ? "TechArticle" : "Article",
        headline: page.heading,
        description: page.metaDescription,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        datePublished,
        dateModified,
        image: [previewImageUrl],
        about: page.heading,
        ...(page.keywords?.length ? { keywords: page.keywords.join(", ") } : {}),
        author: {
          "@type": "Person",
          name: siteConfig.name,
          url: siteConfig.url,
          sameAs: [
            "https://www.linkedin.com/in/behzad-meghrazchi/",
            "https://github.com/meghrazchi",
          ],
        },
        publisher: {
          "@type": "Person",
          name: siteConfig.name,
          url: siteConfig.url,
        },
      },
      ...softwareSchema,
      ...faqSchema,
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
    ],
  };
}
