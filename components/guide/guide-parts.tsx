import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { GuideBase, GuideCard, GuidePipeline } from "@/content/site.mdx";
import { Icon } from "@/components/shared/icon";
import type { SeoPage } from "@/lib/seo-pages";

export type GuideSection = SeoPage["sections"][number];

export const pad = (n: number) => String(n).padStart(2, "0");

/** Delay for a `.scroll-reveal` element revealed alongside its siblings (see app/globals.css). */
export const revealDelay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/** Heading with its highlighted phrase in primary; a trailing "&" stays with the word before it. */
export function HeadingText({ heading, highlight }: { heading: string; highlight?: string }) {
  const at = highlight ? heading.lastIndexOf(highlight) : -1;
  if (!highlight || at < 0) return heading;
  const lead = heading.slice(0, at).replace(/ (&|and) $/, " $1 ");
  return (
    <>
      {lead}
      <span className="text-primary">{highlight}</span>
      {heading.slice(at + highlight.length)}
    </>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs font-medium uppercase tracking-wide text-primary">{children}</p>;
}

export function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="text-balance font-display text-[26px] font-bold leading-8 tracking-tight text-foreground md:text-[32px] md:leading-10"
    >
      {children}
    </h2>
  );
}

export function RelatedLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
    >
      {label}
      <Icon name="arrow-right" className="size-4" />
    </Link>
  );
}

/** Technology list for a card footer; screen readers hear what the list is. */
export function Stack({ value }: { value?: string }) {
  if (!value) return null;
  return (
    <>
      <span className="sr-only">Technologies: </span>
      {value}
    </>
  );
}

/** Text column of a pillar: eyebrow, heading, lead, bold-lead bullets, related case study. */
export function Narrative({ section, index }: { section: GuideSection; index: number }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Eyebrow>
          {pad(index + 1)} · {section.eyebrow ?? section.heading}
        </Eyebrow>
        <SectionTitle id={`${section.id}-title`}>{section.heading}</SectionTitle>
      </div>
      <p className="text-pretty text-base leading-7 text-muted-foreground">{section.body}</p>
      {section.points?.length ? (
        <ul className="flex flex-col gap-3">
          {section.points.map((point) => (
            <li key={point.title} className="flex items-start gap-3 text-base leading-7">
              <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-primary" />
              <span>
                <strong className="font-semibold text-foreground">{point.title}:</strong>{" "}
                <span className="text-muted-foreground">{point.text}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {section.related ? <RelatedLink href={section.related.href} label={section.related.label} /> : null}
    </div>
  );
}

export const sectionClass = "scroll-mt-24 border-b border-border py-12 md:py-16";

/** Pillar laid out as narrative + visual; `reverse` puts the visual on the left on desktop. */
export function SplitPillar({
  section,
  index,
  reverse = false,
  children,
}: {
  section: GuideSection;
  index: number;
  reverse?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className={sectionClass}>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className={`scroll-reveal lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
          <Narrative section={section} index={index} />
        </div>
        <div style={revealDelay(140)} className={`scroll-reveal lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Pillar laid out as a wide header (with stack on the right) above a row of cards. */
export function CardsPillar({
  section,
  index,
  cards,
}: {
  section: GuideSection;
  index: number;
  cards: readonly GuideCard[];
}) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className={sectionClass}>
      <div className="flex flex-col gap-8">
        <div className="scroll-reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-1.5">
            <Eyebrow>
              {pad(index + 1)} · {section.eyebrow}
            </Eyebrow>
            <SectionTitle id={`${section.id}-title`}>{section.heading}</SectionTitle>
            <p className="pt-2 text-pretty text-base leading-7 text-muted-foreground">{section.body}</p>
          </div>
          {section.stack ? (
            <p className="max-w-xs font-mono text-xs leading-5 text-muted-foreground md:text-right">
              <Stack value={section.stack} />
            </p>
          ) : null}
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map((card, cardIndex) => (
            <li
              key={card.title}
              style={revealDelay(cardIndex * 110)}
              className="scroll-reveal flex flex-col gap-3 rounded-2xl border border-border bg-surface-low p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs uppercase tracking-wide text-primary">{card.eyebrow}</p>
                <Icon name={card.icon} className="size-5 shrink-0 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold leading-7 text-foreground">{card.title}</h3>
              <p className="text-pretty text-[15px] leading-6 text-muted-foreground">{card.text}</p>
              {card.link ? (
                <Link
                  href={card.link.href}
                  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-1 font-mono text-xs text-primary underline-offset-4 hover:underline"
                >
                  {card.link.label}
                  <Icon name="arrow-right" className="size-3.5" />
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
        {section.related ? <RelatedLink href={section.related.href} label={section.related.label} /> : null}
      </div>
    </section>
  );
}

/** Shared frame for the visual cards beside each pillar. */
export function VisualCard({
  label,
  badge,
  badgeTone = "primary",
  footer,
  children,
}: {
  label: string;
  badge?: string;
  badgeTone?: "primary" | "success";
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface-low p-5">
      <div className="flex items-center justify-between gap-3 font-mono text-xs uppercase tracking-wide">
        <span className="text-muted-foreground">{label}</span>
        {badge ? (
          <span
            className={`inline-flex items-center gap-1.5 normal-case tracking-normal ${
              badgeTone === "success" ? "text-success" : "text-primary"
            }`}
          >
            {badgeTone === "success" ? (
              <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
            ) : null}
            {badge}
          </span>
        ) : null}
      </div>
      {children}
      {footer ? (
        <p className="border-t border-border pt-3 font-mono text-xs leading-5 text-muted-foreground">{footer}</p>
      ) : null}
    </div>
  );
}

/** Hero card: the four pillars as a top-to-bottom flow, each linking to its section. */
export function Blueprint({ blueprint }: { blueprint: GuideBase["blueprint"] }) {
  return (
    <nav aria-label={blueprint.title} className="flex flex-col gap-4 rounded-2xl border border-border bg-surface-low p-5">
      <div className="flex items-center justify-between gap-3 border-b border-border pb-3 font-mono text-xs uppercase tracking-wide">
        <span className="text-primary">{blueprint.title}</span>
        <span className="normal-case tracking-normal text-muted-foreground">{blueprint.meta}</span>
      </div>
      <ol className="flex flex-col">
        {blueprint.nodes.map((node, index) => (
          <li key={node.target} className="flex flex-col items-stretch">
            {index > 0 ? <span aria-hidden="true" className="mx-auto h-3 w-px bg-border" /> : null}
            <a
              href={`#${node.target}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-lowest p-3 transition-colors hover:border-primary"
            >
              <span className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 font-mono text-xs text-primary">
                  {pad(index + 1)}
                </span>
                <span className="flex flex-col">
                  <span className="font-display text-[15px] font-semibold leading-5 text-foreground transition-colors group-hover:text-primary">
                    {node.title}
                  </span>
                  <span className="font-mono text-xs leading-5 text-muted-foreground">{node.stack}</span>
                </span>
              </span>
              <Icon
                name="arrow-down"
                className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Two sequential steps, then two parallel ones (async pipeline, RAG pipeline). */
export function PipelineSteps({ pipeline }: { pipeline: GuidePipeline }) {
  return (
    <ol className="flex flex-col gap-2 font-mono text-xs leading-5">
      {pipeline.steps.map((step, index) => (
        <li
          key={step.title}
          className={`flex items-center justify-between gap-3 rounded-xl border bg-surface-lowest p-3 ${
            index === 1 ? "border-primary/50" : "border-border"
          }`}
        >
          <span className="text-foreground">{step.title}</span>
          <span className={`shrink-0 ${index === 0 ? "text-primary" : "text-muted-foreground"}`}>{step.detail}</span>
        </li>
      ))}
      <li className="grid grid-cols-2 gap-2">
        {pipeline.workers.map((worker) => (
          <div key={worker.title} className="flex flex-col gap-0.5 rounded-xl border border-border bg-surface-lowest p-3">
            <span className="text-foreground">{worker.title}</span>
            <span className="text-muted-foreground">{worker.detail}</span>
          </div>
        ))}
      </li>
    </ol>
  );
}
