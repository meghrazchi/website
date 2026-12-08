import Link from "next/link";
import type { ReactNode } from "react";
import type { GuideBase } from "@/content/site.mdx";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import { Icon } from "@/components/shared/icon";
import type { SeoPage } from "@/lib/seo-pages";
import { siteConfig } from "@/lib/site";
import { Blueprint, Eyebrow, HeadingText, SectionTitle, pad } from "./guide-parts";
import { TradeoffTabs } from "./tradeoff-tabs";

/**
 * Frame shared by the guide pages (/backend-architecture, /ai-engineering):
 * JSON-LD, split hero with pillar nav and blueprint, metrics strip, the page's
 * own pillar sections (children), and the tradeoff matrix with related links.
 * Everything is server-rendered; only the tradeoff tabs hydrate.
 */
export function GuidePageShell({
  page,
  guide,
  children,
}: {
  page: SeoPage;
  guide: GuideBase;
  children: ReactNode;
}) {
  const sections = page.sections.filter((section) => section.id);

  const pageUrl = `${siteConfig.url}${page.path}/`;
  const personId = `${siteConfig.url}/#person`;
  const modified = page.updatedAt ? `${page.updatedAt}T00:00:00Z` : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: page.heading,
        description: page.metaDescription,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        ...(modified ? { datePublished: modified, dateModified: modified } : {}),
        image: [`${siteConfig.url}${siteConfig.ogImage ?? siteConfig.image}`],
        ...(page.keywords?.length ? { keywords: page.keywords.join(", ") } : {}),
        articleSection: [...sections.map((section) => section.heading), guide.tradeoffs.title],
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        author: { "@id": personId, "@type": "Person", name: siteConfig.name, url: siteConfig.url },
        publisher: { "@id": personId, "@type": "Person", name: siteConfig.name, url: siteConfig.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
          { "@type": "ListItem", position: 2, name: page.heading, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so content can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main id="top" className="flex-1">
        <Container>
          {/* Hero */}
          <header className="flex flex-col gap-8 pt-10 pb-12 md:pt-14">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li className="flex items-center gap-1.5">
                  <Link href="/" className="transition-colors hover:text-primary">
                    Home
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
                <li aria-current="page" className="text-foreground">
                  {page.heading}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col gap-5 lg:col-span-7">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium uppercase tracking-wide text-success">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                    {guide.experienceBadge}
                  </span>
                  <span className="text-muted-foreground">
                    <span aria-hidden="true">· </span>By {siteConfig.name}
                    {page.updatedAt ? (
                      <>
                        {" · Updated "}
                        <time dateTime={page.updatedAt}>{page.updatedAt}</time>
                      </>
                    ) : null}
                  </span>
                </p>
                <h1 className="text-balance font-display text-[34px] font-bold leading-[40px] tracking-tight text-foreground md:text-5xl md:leading-[56px]">
                  <HeadingText heading={page.heading} highlight={page.headingHighlight} />
                </h1>
                <p className="text-pretty text-lg leading-8 text-muted-foreground">{page.intro}</p>
                <nav aria-label={guide.jumpLabel}>
                  <ul className="flex flex-wrap gap-2">
                    {guide.pillars.map((pillar, index) => (
                      <li key={pillar.id}>
                        <a
                          href={`#${pillar.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-low px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
                        >
                          <span className="text-primary">{pad(index + 1)}</span>
                          {pillar.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
              <div className="lg:col-span-5">
                <Blueprint blueprint={guide.blueprint} />
              </div>
            </div>

            {page.highlights?.length ? (
              <dl className="grid grid-cols-2 gap-6 border-y border-border py-6 lg:grid-cols-4">
                {page.highlights.map((item, index) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <dt className="font-mono text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd
                      className={`font-display text-xl font-semibold leading-7 tabular-nums md:text-2xl md:leading-8 ${
                        index === 1 ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {item.value}
                    </dd>
                    <dd className="text-[13px] leading-5 text-muted-foreground">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </header>

          {children}

          {/* Tradeoffs + related links */}
          <section id="tradeoffs" aria-labelledby="tradeoffs-title" className="scroll-mt-24 py-12 md:py-16">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col gap-5 lg:col-span-8">
                <div className="flex flex-col gap-1.5">
                  <Eyebrow>
                    {pad(sections.length + 1)} · {guide.tradeoffs.eyebrow}
                  </Eyebrow>
                  <SectionTitle id="tradeoffs-title">{guide.tradeoffs.title}</SectionTitle>
                  <p className="pt-2 text-pretty text-base leading-7 text-muted-foreground">{guide.tradeoffs.intro}</p>
                </div>
                <TradeoffTabs tradeoffs={guide.tradeoffs} />
              </div>

              {page.related?.length ? (
                <aside
                  aria-labelledby="related-title"
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-surface-low p-5 lg:col-span-4"
                >
                  <h2 id="related-title" className="font-mono text-xs font-medium uppercase tracking-wide text-primary">
                    Related systems & guides
                  </h2>
                  <ul className="flex flex-col divide-y divide-border">
                    {page.related.map((link) => (
                      <li key={link.href + link.label} className="py-2.5 first:pt-0 last:pb-0">
                        <Link
                          href={link.href}
                          className="group flex items-center justify-between gap-3 text-sm leading-5 text-foreground transition-colors hover:text-primary"
                        >
                          <span>{link.label}</span>
                          <Icon
                            name="arrow-right"
                            className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {page.availability ? (
                    <p className="border-t border-border pt-3 text-[13px] leading-5 text-muted-foreground">
                      {page.availability}
                    </p>
                  ) : null}
                </aside>
              ) : null}
            </div>
          </section>

        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
