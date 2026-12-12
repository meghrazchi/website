import type { CSSProperties } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import { Icon } from "@/components/shared/icon";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { buildPageJsonLd } from "@/lib/page-json-ld";
import type { SeoPage } from "@/lib/seo-pages";
import { siteConfig, siteCopy, timeline } from "@/lib/site";
import { RoleTabs, type RoleTab } from "./role-tabs";

type Role = (typeof timeline)[number];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-02 - Present" -> ["2025-02", "Present"] */
const periodParts = (period: string) => period.split(" - ").map((part) => part.trim());

/** "2025-02 - Present" -> "2025 – Present" (tab label). */
function periodYears(period: string) {
  return periodParts(period)
    .map((part) => part.slice(0, 4).match(/^\d{4}$/) ? part.slice(0, 4) : part)
    .join(" – ");
}

/** "2025-02" -> "Feb 2025"; anything else ("Present") passes through. */
function monthYear(part: string) {
  const match = part.match(/^(\d{4})-(\d{2})$/);
  return match ? `${MONTHS[Number(match[2]) - 1]} ${match[1]}` : part;
}

const roleId = (role: Role) => role.company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Stagger index for the CSS cascades (.page-rise, .role-swap). */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

const eyebrowClass = "font-mono text-xs font-medium uppercase text-primary";

function RolePanel({ role }: { role: Role }) {
  const [start, end] = periodParts(role.period);
  return (
    <article className="flex flex-col gap-4">
      <div style={order(0)} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-xs font-medium">
        <span className="uppercase text-primary">
          {role.sector} ·{" "}
          <time dateTime={start}>{monthYear(start)}</time> –{" "}
          {end && /^\d{4}-\d{2}$/.test(end) ? <time dateTime={end}>{monthYear(end)}</time> : end}
        </span>
        <span className="tabular-nums text-success">{role.impact}</span>
      </div>
      <h3 style={order(1)} className="text-balance font-display text-xl font-semibold leading-7 text-foreground md:text-2xl md:leading-8">
        {role.title} · {role.company}
      </h3>
      <p style={order(2)} className="max-w-3xl text-pretty text-base leading-7 text-muted-foreground">
        {role.description}
      </p>
      <ul className="flex flex-col gap-2.5">
        {role.bullets.map((bullet, index) => (
          <li key={bullet} style={order(index)} className="flex items-start gap-3 text-[15px] leading-6 text-foreground">
            <Icon name="check" className="mt-1 size-4 shrink-0 text-primary" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <p style={order(3 + Math.min(role.bullets.length, 8))} className="pt-2 font-mono text-xs leading-5 text-muted-foreground">
        {role.stack}
      </p>
    </article>
  );
}

/** /experience: impact strip, role-by-role career timeline, and leadership principles. */
export function ExperiencePageView({ page }: { page: SeoPage }) {
  const copy = siteCopy.experiencePage;
  const jsonLd = buildPageJsonLd(page, { includeFaq: false });
  const leadership = page.sections.find((section) => section.id === "leadership");

  const tabs: RoleTab[] = timeline.map((role) => ({
    id: roleId(role),
    period: periodYears(role.period).replace(copy.presentLabel, "Now"),
    company: role.company,
  }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main id="top">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col">
            {/* Hero + unboxed impact strip */}
            <section className="flex flex-col gap-4 pb-12 pt-12 md:pt-14">
              <nav aria-label="Breadcrumb" style={order(0)} className="page-rise font-mono text-xs text-muted-foreground">
                <ol className="flex flex-wrap items-center gap-2">
                  <li className="flex items-center gap-2">
                    <Link href="/" className="transition-colors hover:text-foreground">
                      {copy.breadcrumbHome}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </li>
                  <li aria-current="page" className="text-foreground">
                    {copy.breadcrumbCurrent}
                  </li>
                </ol>
              </nav>

              <h1 style={order(1)} className="page-rise text-balance font-display text-[32px] font-bold leading-[38px] tracking-tight text-foreground md:text-5xl md:leading-[56px]">
                {copy.titleLead} <span className="text-primary">{copy.titleHighlight}</span>
              </h1>

              <p style={order(2)} className="page-rise max-w-2xl text-pretty text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                {page.intro}
              </p>

              {page.highlights?.length ? (
                <dl aria-label={copy.statsLabel} className="grid grid-cols-2 gap-6 pt-6 md:grid-cols-4">
                  {page.highlights.map((item, index) => (
                    <div key={item.label} style={order(3 + index)} className="page-rise flex flex-col gap-0.5">
                      <dt className="font-mono text-xs font-medium uppercase text-muted-foreground">{item.label}</dt>
                      <dd
                        className={`font-display text-2xl font-semibold leading-8 tabular-nums ${
                          item.tone === "primary" ? "text-primary" : item.tone === "success" ? "text-success" : "text-foreground"
                        }`}
                      >
                        {item.value}
                      </dd>
                      <dd className="text-sm leading-6 text-muted-foreground">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </section>

            {/* Career timeline: era tabs + role spotlight */}
            <section aria-labelledby="timeline-title" className="scroll-reveal flex flex-col gap-6 py-12">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h2 id="timeline-title" className={eyebrowClass}>
                  {copy.timelineTitle}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">{siteConfig.location}</span>
              </div>
              <RoleTabs tabs={tabs} label={copy.tablistLabel}>
                {timeline.map((role) => (
                  <RolePanel key={roleId(role)} role={role} />
                ))}
              </RoleTabs>
            </section>

            {/* Leadership principles */}
            <section aria-labelledby="leadership-title" className="flex flex-col gap-4 pb-16 pt-12 md:pb-20">
              <span className={`scroll-reveal ${eyebrowClass}`}>{copy.leadershipEyebrow}</span>
              {leadership ? (
                <div className="scroll-reveal flex flex-col gap-4">
                  <h2
                    id="leadership-title"
                    className="text-balance font-display text-2xl font-bold leading-tight tracking-tight text-foreground md:text-[32px] md:leading-10"
                  >
                    {leadership.heading}
                  </h2>
                  <p className="max-w-3xl text-pretty text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                    {leadership.body}
                  </p>
                </div>
              ) : null}
              <div className="grid grid-cols-1 gap-6 pt-4 md:grid-cols-3">
                {copy.principles.map((principle) => (
                  <div key={principle.title} className="scroll-reveal flex flex-col gap-1.5">
                    <Icon name={principle.icon} className="size-5 text-primary" />
                    <h3 className="font-display text-base font-semibold text-foreground">{principle.title}</h3>
                    <p className="text-sm leading-6 text-muted-foreground">{principle.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </Container>
      </main>
      <ScrollReveal />
      <SiteFooter secondaryLink={{ href: "/projects/", label: "Explore Projects" }} />
    </>
  );
}
