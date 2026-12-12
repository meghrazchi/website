import type { CSSProperties } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/shared/button-link";
import { Container } from "@/components/shared/container";
import { Icon } from "@/components/shared/icon";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { cardSrcSet } from "@/components/projects/card-image";
import { buildPageJsonLd } from "@/lib/page-json-ld";
import type { SeoPage } from "@/lib/seo-pages";
import { highlights, siteCopy } from "@/lib/site";
import { GitHubMark, SectionEyebrow, sectionTitleClass } from "./parts";
import { ScenarioExplorer } from "./scenario-explorer";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

type Section = SeoPage["sections"][number];
type Platform = NonNullable<Section["platforms"]>[number];

const EXPLORER_ID = "explorer";
/** Tall screenshots (BillPilot) are capped at this height so the hero stays one screen. */
const MAX_PREVIEW_HEIGHT = 720;
/** Generated `-<w>.webp` siblings of each preview (800 covers a 380px phone column at 2x). */
const PREVIEW_WIDTHS = [360, 520, 640, 800];

function PlatformMark({ os }: { os: Platform["os"] }) {
  if (os === "macos") {
    return (
      <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-current" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
      </svg>
    );
  }
  if (os === "windows") {
    return (
      <svg viewBox="0 0 24 24" className="size-4 shrink-0 fill-current" aria-hidden="true">
        <path d="M3 5.45L10.94 4.3v7.3H3V5.45zm0 13.1l7.94 1.15v-7.2H3v6.05zm8.84 1.28L21 21v-8.5h-9.16v7.33zm0-15.66v7.43H21V3l-9.16 1.17z" />
      </svg>
    );
  }
  return <Icon name="terminal" className="size-4 shrink-0" />;
}

function CaseStudySection({ section, index }: { section: Section; index: number }) {
  return (
    <section id={section.id} className="scroll-reveal scroll-mt-24 py-12 md:py-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-4">
        <SectionEyebrow index={index} label={section.eyebrow ?? section.heading} note={section.note} />
        <h2 className={sectionTitleClass}>
          {section.heading}
        </h2>
        <p className="max-w-3xl text-pretty text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
          {section.body}
        </p>

        {section.bars?.length ? (
          <div className="flex flex-col gap-3 py-3">
            {section.bars.map((bar) => (
              <div key={bar.label} className="flex flex-col gap-1.5">
                <div className="flex flex-wrap justify-between gap-x-4 font-mono text-xs font-medium">
                  <span className={bar.muted ? "text-muted-foreground" : "text-foreground"}>{bar.label}</span>
                  <span className={bar.muted ? "text-muted-foreground" : "text-primary"}>{bar.value}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-high">
                  <div
                    className={`h-full rounded-full ${bar.muted ? "bg-muted-foreground/60" : "bg-primary"}`}
                    style={{ width: `${bar.percent}%` } as CSSProperties}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {section.bullets?.length ? (
          <ul className="flex flex-col gap-3 pt-1">
            {section.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-[15px] leading-6 text-foreground">
                <Icon name="check" className="mt-1 size-4 shrink-0 text-primary" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {section.codeBlock ? (
          <figure className="mt-2 overflow-hidden rounded-xl bg-surface-low">
            <figcaption className="px-5 pt-4 font-mono text-xs font-medium uppercase text-primary">
              {section.codeBlock.title}
            </figcaption>
            <pre className="overflow-x-auto px-5 py-4 font-mono text-[12px] leading-6 text-foreground sm:text-[13px]">
              <code>{section.codeBlock.code}</code>
            </pre>
          </figure>
        ) : null}

        {section.platforms?.length ? (
          <div className="grid grid-cols-1 gap-6 pt-4 md:grid-cols-3">
            {section.platforms.map((platform) => (
              <div key={platform.os} className="flex flex-col gap-1.5">
                <span className="flex items-center gap-2 font-mono text-xs font-medium text-primary">
                  <PlatformMark os={platform.os} />
                  {platform.label}
                </span>
                <span className="font-display text-base font-semibold text-foreground">{platform.title}</span>
                <span className="text-sm leading-6 text-muted-foreground">{platform.detail}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/**
 * Product-showcase case study (/projects/<slug>): centered hero with the full-width screenshot
 * and a stats strip, an interactive scenario explorer, numbered single-column sections, related
 * links (the site footer carries the contact card).
 */
export function ProjectPageView({ page }: { page: SeoPage }) {
  const copy = siteCopy.caseStudy;
  const showcase = page.showcase;
  const project = highlights.find((item) => item.caseStudyPath === `${page.path}/`);
  const jsonLd = buildPageJsonLd(page, { includeFaq: false });

  const isGitLab = page.repositoryUrl?.includes("gitlab.com");
  const preview = page.previewImage;
  const previewMaxWidth = preview
    ? Math.min(preview.width, Math.round((MAX_PREVIEW_HEIGHT * preview.width) / preview.height))
    : 0;

  const related = [
    ...highlights
      .filter((item) => item.caseStudyPath !== `${page.path}/`)
      .map((item) => ({ label: `${item.title}: ${item.subtitle}`, href: item.caseStudyPath })),
    ...copy.guides,
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main id="top">
        <Container>
          {/* Hero */}
          <section className="flex flex-col items-center gap-4 pb-12 pt-10 text-center md:pt-12">
            <Link
              href="/projects/"
              style={order(0)}
              className="page-rise group inline-flex items-center gap-2 self-start rounded-full border border-border bg-surface-low py-1.5 pl-2.5 pr-3.5 font-mono text-xs font-medium text-muted-foreground transition-colors duration-150 hover:border-primary/60 hover:text-foreground"
            >
              <span className="grid size-5 place-items-center rounded-full bg-surface-high text-foreground transition-colors duration-150 group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon
                  name="arrow-right"
                  className="size-3 rotate-180 transition-transform duration-200 ease-out group-hover:-translate-x-0.5"
                />
              </span>
              {copy.backLabel}
            </Link>

            {page.icon ? (
              // Plain <img>: next/image adds nothing with `images.unoptimized`.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                // 192px covers the 96px logo on 2x screens; the 512px original is several times heavier.
                src={page.icon.src.replace(/\.webp(?=\?|$)/, "-192.webp")}
                alt={page.icon.alt}
                width={96}
                height={96}
                style={order(1)}
                className="media-rise size-20 rounded-[22px] border border-border md:size-24 md:rounded-[26px]"
              />
            ) : null}

            <h1
              style={order(2)}
              className="page-rise max-w-4xl text-balance font-display text-[32px] font-bold leading-[38px] tracking-tight text-foreground md:text-5xl md:leading-[56px]"
            >
              {showcase ? (
                <>
                  {showcase.title.lead} <span className="text-primary">{showcase.title.highlight}</span>
                </>
              ) : (
                page.heading
              )}
            </h1>

            <p
              style={order(3)}
              className="page-rise max-w-2xl text-pretty text-base leading-7 text-muted-foreground md:text-lg md:leading-8"
            >
              {showcase?.summary ?? page.intro}
            </p>

            <div style={order(4)} className="page-rise flex flex-wrap items-center justify-center gap-2 pt-1">
              {page.repositoryUrl ? (
                <ButtonLink href={page.repositoryUrl} external>
                  {isGitLab ? null : <GitHubMark />}
                  {isGitLab ? copy.gitlabLabel : copy.githubLabel}
                </ButtonLink>
              ) : null}
              {project?.websiteUrl ? (
                <ButtonLink href={project.websiteUrl} variant="secondary" external>
                  {copy.websiteLabel}
                  <Icon name="external-link" className="size-4" />
                </ButtonLink>
              ) : null}
              {project?.downloadUrl ? (
                <ButtonLink href={project.downloadUrl} variant="secondary" external>
                  <Icon name="download" className="size-4" />
                  {copy.downloadLabel}
                </ButtonLink>
              ) : null}
              {showcase ? (
                <ButtonLink href={`#${EXPLORER_ID}`} variant="secondary">
                  {showcase.explorer.ctaLabel}
                </ButtonLink>
              ) : null}
            </div>

            {/* Product stage: the screenshot unboxed, with the stats strip underneath. */}
            <div className="mt-4 flex w-full flex-col gap-6">
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview.src}
                  srcSet={cardSrcSet({ src: preview.src, width: preview.width, variants: PREVIEW_WIDTHS })}
                  sizes={`min(${previewMaxWidth}px, calc(100vw - 32px))`}
                  alt={preview.alt}
                  width={preview.width}
                  height={preview.height}
                  fetchPriority="high"
                  decoding="async"
                  style={{ maxWidth: previewMaxWidth, "--i": 5 } as CSSProperties}
                  className="media-rise mx-auto h-auto w-full rounded-2xl border border-border"
                />
              ) : null}

              {page.highlights?.length ? (
                <dl
                  aria-label={copy.statsLabel}
                  className="grid grid-cols-2 gap-6 pt-6 text-left lg:grid-cols-4"
                >
                  {page.highlights.map((item) => (
                    <div key={item.label} className="flex flex-col gap-0.5">
                      <dt className="font-mono text-xs font-medium uppercase text-muted-foreground">
                        {item.label}
                      </dt>
                      <dd className="font-display text-base font-semibold text-foreground">{item.value}</dd>
                      <dd className="text-sm leading-6 text-muted-foreground">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </section>

          {/* 01: interactive scenario explorer */}
          {showcase ? (
            <section id={EXPLORER_ID} aria-labelledby={`${EXPLORER_ID}-title`} className="scroll-reveal scroll-mt-24 py-12 md:py-20">
              <div className="flex flex-col gap-8">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
                  <div className="flex max-w-2xl flex-col gap-1">
                    <span className="font-mono text-xs font-medium uppercase text-primary">
                      01 {"//"} {showcase.explorer.eyebrow}
                    </span>
                    <h2
                      id={`${EXPLORER_ID}-title`}
                      className={sectionTitleClass}
                    >
                      {showcase.explorer.title}
                    </h2>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">{showcase.explorer.note}</span>
                </div>
                <ScenarioExplorer explorer={showcase.explorer} />
              </div>
            </section>
          ) : null}

          {/* 02+: case study sections */}
          {page.sections.map((section, index) => (
            <CaseStudySection key={section.heading} section={section} index={index + (showcase ? 2 : 1)} />
          ))}

          {/* Related systems & guides */}
          <section aria-labelledby="related-title" className="scroll-reveal pb-16 pt-4 md:pb-20">
            <div className="mx-auto flex max-w-4xl flex-col gap-4">
              <h2 id="related-title" className="font-mono text-xs font-medium uppercase text-primary">
                {copy.relatedTitle}
              </h2>
              <ul className="flex flex-col gap-3">
                {related.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-3 text-[15px] text-foreground transition-colors hover:text-primary"
                    >
                      <span>{item.label}</span>
                      <Icon
                        name="arrow-right"
                        className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

        </Container>
      </main>
      <SiteFooter />
      <ScrollReveal />
    </>
  );
}
