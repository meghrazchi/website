import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import type { SeoPage } from "@/lib/seo-pages";
import { seoPages, siteConfig } from "@/lib/site";

type SeoPageViewProps = {
  page: SeoPage;
};

export function SeoPageView({ page }: SeoPageViewProps) {
  const relatedPages = seoPages.filter((item) => item.path !== page.path);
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

  const faqSchema = page.faqs?.length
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

  const jsonLd = {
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

  const tocSections = page.sections.filter((s) => Boolean(s.id));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main id="top">
        <Container className="space-y-10 py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-primary">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
              </li>
              {isProjectSubpage ? (
                <li className="flex items-center gap-1.5">
                  <Link href="/projects/" className="transition-colors hover:text-primary">
                    Projects
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
              ) : null}
              <li aria-current="page" className="font-semibold text-foreground">
                {page.heading}
              </li>
            </ol>
          </nav>

          <header className="max-w-4xl space-y-5">
            {/* Phones and tablets: logo above the title (full-width heading). Desktop: the logo
                sits beside the title at the height of its two lines (2 × 55px = 110px). */}
            <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-6">
              {page.icon ? (
                <div className="shrink-0 overflow-hidden rounded-2xl border border-border bg-surface-lowest p-1 shadow-sm lg:rounded-3xl">
                  <Image
                    src={page.icon.src}
                    alt={page.icon.alt}
                    width={100}
                    height={100}
                    priority
                    className="size-14 rounded-xl object-cover lg:size-[100px] lg:rounded-[20px]"
                  />
                </div>
              ) : null}
              <h1 className="font-display text-3xl font-semibold leading-tight text-foreground md:text-5xl md:leading-[1.15]">
                {page.heading}
              </h1>
            </div>

            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              {page.intro}
            </p>

            {page.updatedAt ? (
              <p className="font-mono text-xs text-muted-foreground">
                By <span className="font-semibold text-foreground">{siteConfig.name}</span>
                {" · "}
                <time dateTime={page.updatedAt}>Updated {page.updatedAt}</time>
              </p>
            ) : null}

            {page.tags?.length || page.repositoryUrl ? (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {page.repositoryUrl ? (
                  <a
                    href={page.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center rounded bg-primary px-4 py-2 font-mono text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                  >
                    {page.repositoryUrl.includes("gitlab.com")
                      ? "View on GitLab"
                      : "View on GitHub"}
                  </a>
                ) : null}
                {page.tags?.length ? (
                  <ul className="flex flex-wrap gap-2" aria-label="Project technologies and platforms">
                    {page.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded border border-border bg-surface-high px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </header>

          {page.previewImage ? (
            <figure className="max-w-4xl space-y-3">
              <div className="overflow-hidden rounded-xl border border-border bg-surface-lowest p-1.5 shadow-lg">
                <Image
                  src={page.previewImage.src}
                  alt={page.previewImage.alt}
                  width={page.previewImage.width}
                  height={page.previewImage.height}
                  priority
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="h-auto w-full rounded-lg object-cover"
                />
              </div>
              <figcaption className="font-mono text-xs leading-6 text-muted-foreground">
                {page.previewImage.caption}
              </figcaption>
            </figure>
          ) : null}

          {page.highlights?.length ? (
            <section
              aria-label="Key project specifications"
              className="grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {page.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-border bg-surface-lowest p-4"
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-foreground">
                    {item.value}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </section>
          ) : null}

          {tocSections.length > 0 ? (
            <nav
              aria-label="On this page"
              className="max-w-3xl rounded-xl border border-border bg-surface-lowest p-5"
            >
              <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                On This Page
              </p>
              <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {tocSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="font-mono text-xs font-medium text-primary underline-offset-4 hover:underline"
                    >
                      # {section.heading}
                    </a>
                  </li>
                ))}
                {page.faqs?.length ? (
                  <li>
                    <a
                      href="#faq"
                      className="font-mono text-xs font-medium text-primary underline-offset-4 hover:underline"
                    >
                      # Frequently Asked Questions
                    </a>
                  </li>
                ) : null}
              </ol>
            </nav>
          ) : null}

          <div className="max-w-3xl space-y-12">
            {page.sections.map((section) => (
              <section
                key={section.heading}
                id={section.id}
                className="scroll-mt-24 space-y-4"
              >
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  {section.heading}
                </h2>
                <p className="leading-7 text-muted-foreground">{section.body}</p>
                {section.bullets?.length ? (
                  <ul className="list-inside list-disc space-y-2 pl-1 text-sm leading-7 text-foreground">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {section.codeBlock ? (
                  <div className="overflow-hidden rounded-lg border border-border bg-surface-lowest">
                    <div className="border-b border-border bg-surface px-4 py-2 font-mono text-xs font-semibold text-muted-foreground">
                      {section.codeBlock.title}
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-foreground">
                      <code>{section.codeBlock.code}</code>
                    </pre>
                  </div>
                ) : null}
              </section>
            ))}

            {page.faqs?.length ? (
              <section id="faq" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {page.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      open
                      className="group rounded-lg border border-border bg-surface-lowest p-5"
                    >
                      <summary className="cursor-pointer list-none font-display text-base font-semibold text-foreground">
                        {faq.question}
                      </summary>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="max-w-3xl rounded-xl border border-border bg-surface-lowest p-6">
            <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Related Topics &amp; Architecture Guides
            </h2>
            <ul className="flex flex-col gap-2.5">
              {relatedPages.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path.endsWith("/") ? item.path : `${item.path}/`}
                    className="group inline-flex items-center gap-2 font-mono text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    aria-label={`Read topic: ${item.heading}`}
                  >
                    <span className="text-muted-foreground transition-transform group-hover:translate-x-0.5">→</span>
                    <span>{item.heading}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/#contact"
                  className="font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                  aria-label="Go to contact section"
                >
                  Need architecture consulting? Reach out via contact form or email →
                </Link>
              </li>
            </ul>
          </aside>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
