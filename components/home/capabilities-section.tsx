import { StackGraph } from "@/components/home/stack-graph";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteCopy, stackGraph, techStack } from "@/lib/site";

export function CapabilitiesSection() {
  const copy = siteCopy.home.capabilities;

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="border-t border-border py-16"
    >
      <div className="flex flex-col gap-8">
        <SectionHeading
          id="capabilities-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />

        {/* Wide screens: interactive knowledge graph (needs ~900px to stay legible). */}
        <div className="hidden lg:block">
          <StackGraph data={stackGraph} />
        </div>

        {/* Narrow screens: grouped cards. Flex-wrap (not grid) so an incomplete last row is centered. */}
        <div className="flex flex-wrap justify-center gap-3 lg:hidden">
          {techStack.map((group) => (
            <article
              key={group.label}
              className="flex w-full flex-col gap-3 rounded-xl border border-border bg-surface-low p-4 sm:w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-1.5rem)/3)]"
            >
              <h3 className="flex items-center gap-2 font-display text-[15px] font-semibold leading-6 text-foreground">
                <Icon name={group.icon} className="size-[18px] text-primary" />
                {group.label}
              </h3>
              <ul className="flex list-disc flex-col gap-2 border-t border-border pt-3 pl-4 font-mono text-xs text-foreground marker:text-primary">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
