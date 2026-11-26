import { siteCopy, techStack } from "@/lib/site";

type AccentStyle = {
  heading: string;
  dot: string;
  hoverBorder: string;
  hoverNum: string;
};

const categoryAccents: readonly AccentStyle[] = [
  {
    heading: "text-sky-700 dark:text-sky-400",
    dot: "bg-sky-600 dark:bg-sky-400",
    hoverBorder: "hover:border-sky-500/40",
    hoverNum: "group-hover:text-sky-700 dark:group-hover:text-sky-300",
  },
  {
    heading: "text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-600 dark:bg-emerald-400",
    hoverBorder: "hover:border-emerald-500/40",
    hoverNum: "group-hover:text-emerald-700 dark:group-hover:text-emerald-300",
  },
  {
    heading: "text-cyan-700 dark:text-cyan-400",
    dot: "bg-cyan-600 dark:bg-cyan-400",
    hoverBorder: "hover:border-cyan-500/40",
    hoverNum: "group-hover:text-cyan-700 dark:group-hover:text-cyan-300",
  },
  {
    heading: "text-violet-700 dark:text-violet-400",
    dot: "bg-violet-600 dark:bg-violet-400",
    hoverBorder: "hover:border-violet-500/40",
    hoverNum: "group-hover:text-violet-700 dark:group-hover:text-violet-300",
  },
  {
    heading: "text-amber-700 dark:text-amber-400",
    dot: "bg-amber-600 dark:bg-amber-400",
    hoverBorder: "hover:border-amber-500/40",
    hoverNum: "group-hover:text-amber-700 dark:group-hover:text-amber-300",
  },
  {
    heading: "text-rose-700 dark:text-rose-400",
    dot: "bg-rose-600 dark:bg-rose-400",
    hoverBorder: "hover:border-rose-500/40",
    hoverNum: "group-hover:text-rose-700 dark:group-hover:text-rose-300",
  },
];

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
        {techStack.map((group, index) => (
          <TechGroup
            key={group.label}
            group={group}
            index={index}
            accent={categoryAccents[index % categoryAccents.length]}
          />
        ))}
      </div>

      {/* Footer Meta */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 font-mono text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-emerald-500" aria-hidden="true" />
          <span>Target Architecture: Production Ready / Highly Available</span>
        </div>
        <span>status: active_stack • v2.4</span>
      </div>
    </section>
  );
}

type TechGroupData = (typeof techStack)[number];

function TechGroup({
  group,
  index,
  accent,
}: {
  group: TechGroupData;
  index: number;
  accent: AccentStyle;
}) {
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`group flex flex-col justify-between rounded-xl border border-border bg-surface-lowest p-4 transition-all duration-300 hover:bg-surface-high/40 hover:shadow-md ${accent.hoverBorder}`}
    >
      <div>
        <div className="mb-3 flex items-start justify-between gap-2 border-b border-border pb-3">
          <h3
            className={`font-mono text-xs font-semibold uppercase tracking-wider ${accent.heading}`}
          >
            {group.label}
          </h3>
          <span
            className={`shrink-0 font-mono text-[10px] text-muted-foreground transition-colors ${accent.hoverNum}`}
          >
            {numberLabel}
          </span>
        </div>

        <ul className="space-y-2.5" role="list">
          {group.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground"
            >
              <span
                className={`mt-1.5 size-1.5 shrink-0 rounded-full ${accent.dot}`}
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
