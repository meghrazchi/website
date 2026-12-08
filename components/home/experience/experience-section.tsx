import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteCopy, timeline } from "@/lib/site";

/** "2025-02 - Present" -> "2025.02 – Present" */
function formatPeriod(period: string) {
  return period.replace(/(\d{4})-(\d{2})/g, "$1.$2").replace(" - ", " – ");
}

export function ExperienceSection() {
  const copy = siteCopy.home.experience;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-border py-16"
    >
      <div className="flex flex-col gap-8">
        <SectionHeading
          id="experience-title"
          align="center"
          title={copy.title}
          description={copy.description}
        />

        <ol className="flex flex-col">
          {timeline.map((role, index) => {
            const isCurrent = index === 0;

            return (
              <li
                key={`${role.company}-${role.period}`}
                className="group relative grid grid-cols-1 gap-2 border-l border-border pl-6 lg:grid-cols-12 lg:gap-0 lg:border-l-0 lg:pl-0"
              >
                {/* Phones/tablets: timeline dot on the line, beside the date. */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0.5 -left-2 size-4 rounded-full border-4 border-background lg:hidden ${
                    isCurrent ? "bg-primary ring-4 ring-primary/20" : "bg-surface-high ring-2 ring-border"
                  }`}
                />
                <div className="flex flex-col gap-0.5 lg:col-span-3 lg:flex-col lg:items-end lg:justify-start lg:pt-5 lg:pr-8 lg:text-right">
                  <p
                    className={`font-mono text-[13px] font-medium tabular-nums ${
                      isCurrent ? "text-primary" : `text-foreground transition-colors duration-150 group-hover:text-primary`
                    }`}
                  >
                    {formatPeriod(role.period)}
                  </p>
                  <p className="text-[13px] leading-5 text-muted-foreground transition-colors duration-150 group-hover:text-primary">{role.sector}</p>
                </div>

                <div className="relative pb-10 lg:col-span-9 lg:border-l lg:border-border lg:pl-8">
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-2 hidden size-4 rounded-full border-4 border-background lg:block ${
                      isCurrent
                        ? "bg-primary ring-4 ring-primary/20"
                        : "bg-surface-high ring-2 ring-border transition-colors group-hover:ring-primary"
                    }`}
                  />
                  <article className="flex flex-col gap-3 pt-1 lg:pt-4">
                    <header className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                      <div className="flex flex-col gap-1">
                        <p
                          className={`font-mono text-[11px] font-medium uppercase tracking-wide ${
                            isCurrent
                              ? "text-primary"
                              : "text-muted-foreground transition-colors duration-150 group-hover:text-primary"
                          }`}
                        >
                          {role.company}
                        </p>
                        <h3 className="font-display text-lg font-semibold leading-7 text-foreground transition-colors duration-150 group-hover:text-primary md:text-xl">
                          {role.title}
                        </h3>
                        <p className="max-w-prose text-pretty text-sm leading-6 text-muted-foreground">
                          {role.description}
                        </p>
                      </div>
                      <p className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-primary">
                        <Icon name="trending-up" className="size-3.5" />
                        {role.impact}
                      </p>
                    </header>

                    <ul className="flex flex-col gap-1.5">
                      {role.bullets.map((bullet) => (
                        <Bullet key={bullet} text={bullet} />
                      ))}
                    </ul>

                    <p className="font-mono text-[11px] leading-5 text-muted-foreground">
                      <span className="sr-only">Tech stack: </span>
                      {role.stack}
                    </p>
                  </article>
                </div>
              </li>
            );
          })}
        </ol>

        <Link
          href={copy.detailLink.href}
          className="inline-flex w-fit items-center gap-1.5 pl-6 text-sm font-semibold text-primary hover:underline lg:ml-[25%] lg:pl-8"
        >
          {copy.detailLink.label}
          <Icon name="arrow-right" />
        </Link>
      </div>
    </section>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2 text-sm leading-6 text-foreground">
      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
      {text}
    </li>
  );
}
