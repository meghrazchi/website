import type { CSSProperties } from "react";
import { metrics, siteCopy } from "@/lib/site";
import { CountUp } from "./count-up";

function formatLabel(label: string) {
  return label.replace(/_/g, " ");
}

/** Editorial metrics strip. A <dl> keeps value/label pairs semantic without adding headings. */
export function ImpactMetrics() {
  return (
    <dl
      aria-label={siteCopy.metrics.ariaLabel}
      className="mt-12 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {metrics.map((metric, index) => (
        <div
          key={metric.label}
          // Stats rise in one after another; each number then counts up (see CountUp).
          style={{ "--i": index } as CSSProperties}
          className="metric-reveal flex flex-col gap-1"
        >
          <dt className="font-mono text-[11px] font-medium uppercase tracking-wide text-primary">
            {formatLabel(metric.label)}
          </dt>
          <dd className="font-display text-[32px] font-bold leading-10 tracking-tight tabular-nums text-foreground">
            <CountUp value={metric.value} delay={index * 120} />
          </dd>
          <dd className="text-[13px] leading-5 text-muted-foreground">
            <span className="font-medium text-foreground">{metric.headline}</span> · {metric.detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}
