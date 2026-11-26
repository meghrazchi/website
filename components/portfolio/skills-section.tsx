import { siteCopy, techStack } from "@/lib/site";

export function SkillsSection() {
  return (
    <section
      id="stack"
      className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-surface-low p-6 shadow-sm sm:p-8 lg:p-10"
      aria-labelledby="stack-title"
    >
      {/* Header */}
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
        <div>
          <h2
            id="stack-title"
            className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {siteCopy.skills.title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Core architectural competencies, production toolchains, and distributed runtime environments.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-primary/30 bg-surface-lowest px-3.5 py-1.5 font-mono text-xs text-primary shadow-sm">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-primary opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          <span className="tracking-wide">{siteCopy.skills.command}</span>
        </div>
      </header>

      {/* Capabilities Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {techStack.map((group) => (
          <TechGroup key={group.label} group={group} />
        ))}
      </div>

      {/* Footer Meta */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 font-mono text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-primary" aria-hidden="true" />
          <span>Target Architecture: Production Ready / Highly Available</span>
        </div>
        <span>status: active_stack • v2.4</span>
      </div>
    </section>
  );
}

type TechGroupData = (typeof techStack)[number];

function TechGroup({ group }: { group: TechGroupData }) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-border bg-surface-lowest p-4 transition-all duration-300 hover:border-primary/50 hover:bg-surface-high/40 hover:shadow-md">
      <div>
        <div className="mb-3 border-b border-border pb-3">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
            {group.label}
          </h3>
        </div>

        <ul className="space-y-2.5" role="list">
          {group.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground"
            >
              <span
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
