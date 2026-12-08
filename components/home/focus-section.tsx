import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteCopy, statusItems } from "@/lib/site";

export function FocusSection() {
  const copy = siteCopy.home.overview;
  const { philosophyTagline, philosophyText } = siteCopy.profile;

  return (
    <section
      id="overview"
      aria-labelledby="overview-title"
      className="border-t border-border py-16"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5">
          <SectionHeading
            id="overview-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.description}
          />

          <blockquote className="flex flex-col gap-2 border-l-2 border-primary pl-4">
            <p className="font-display text-xl font-semibold leading-7 text-foreground">
              “{philosophyTagline}”
            </p>
            <p className="text-pretty text-[13px] leading-5 text-muted-foreground">
              {philosophyText}
            </p>
          </blockquote>

          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted-foreground">
            {copy.principles.map((principle, index) => (
              <li key={principle} className="flex items-center gap-3">
                {index > 0 ? <span aria-hidden="true">·</span> : null}
                <span className={index === 0 ? "text-primary" : undefined}>{principle}</span>
              </li>
            ))}
          </ul>
        </div>

        <ol className="divide-y divide-border border-y border-border lg:col-span-7">
          {statusItems.map((item, index) => (
            <li key={item.label} className="flex items-start gap-4 py-6">
              <span className="pt-0.5 font-mono text-[13px] font-medium text-primary" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
                  <Icon name={item.icon} className="size-[18px] text-primary" />
                  {item.label}
                </h3>
                <p className="text-pretty text-[13px] leading-5 text-muted-foreground">
                  {item.description}
                </p>
                <p className="flex flex-wrap gap-x-3 gap-y-1 pt-1 font-mono text-[11px]">
                  <span className="text-primary">{item.proof}</span>
                  <span className="text-muted-foreground">{item.stack}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
