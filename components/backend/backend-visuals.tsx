import type { backendGuide } from "@/content/site.mdx";

type Guide = typeof backendGuide;

/** Strangler-fig diagram: gateway → new services + legacy core → shared data layer. */
export function StranglerDiagram({ decomposition }: { decomposition: Guide["decomposition"] }) {
  const xs = [60, 180, 300];
  return (
    <svg viewBox="0 0 360 210" className="h-auto w-full" fill="none" role="img" aria-label={decomposition.diagramLabel}>
      <rect x="70" y="10" width="220" height="36" rx="8" strokeWidth="1.5" className="fill-primary/15 stroke-primary" />
      <text x="180" y="32" textAnchor="middle" fontSize="11" className="fill-foreground font-mono">
        {decomposition.gateway}
      </text>

      {decomposition.services.map((service, i) => (
        <g key={service.name}>
          <path
            d={`M${135 + i * 45} 46 L${xs[i]} 84`}
            strokeWidth="1.5"
            strokeDasharray={service.legacy ? "4 3" : undefined}
            className={service.legacy ? "stroke-muted-foreground" : "stroke-primary"}
          />
          <rect
            x={xs[i] - 50}
            y="84"
            width="100"
            height="50"
            rx="8"
            strokeWidth="1.5"
            strokeDasharray={service.legacy ? "4 3" : undefined}
            className={service.legacy ? "fill-surface-high stroke-border" : "fill-surface-high stroke-primary"}
          />
          <text
            x={xs[i]}
            y="106"
            textAnchor="middle"
            fontSize="11"
            fontWeight="500"
            className={`font-mono ${service.legacy ? "fill-muted-foreground" : "fill-foreground"}`}
          >
            {service.name}
          </text>
          <text x={xs[i]} y="122" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">
            {service.sub}
          </text>
          {service.legacy ? null : (
            <path d={`M${xs[i]} 134 L${xs[i]} 160`} strokeWidth="1.5" className="stroke-border" />
          )}
        </g>
      ))}

      <rect x="10" y="160" width="340" height="38" rx="8" strokeWidth="1.5" className="fill-surface-high stroke-border" />
      <text x="180" y="183" textAnchor="middle" fontSize="11" className="fill-foreground font-mono">
        {decomposition.data}
      </text>
    </svg>
  );
}

/**
 * Before/after bars per metric. Each metric is normalized to its own "before"
 * (100%), so bars are honest within a row; units differ between rows.
 */
export function Benchmarks({ benchmarks }: { benchmarks: Guide["benchmarks"] }) {
  return (
    <ul className="flex flex-col gap-5">
      {benchmarks.items.map((item) => (
        <li key={item.label} className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-medium text-foreground">
              {item.label}
              <span className="font-normal text-muted-foreground"> · {item.source}</span>
            </span>
            <span className="shrink-0 font-mono text-sm font-medium tabular-nums text-primary">{item.value}</span>
          </div>
          <div aria-hidden="true" className="grid grid-cols-[3rem_1fr] items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-muted-foreground">
            <span>{benchmarks.beforeLabel}</span>
            <span className="h-2 rounded-full bg-surface-highest" />
            <span>{benchmarks.afterLabel}</span>
            <span className="h-2 rounded-full bg-primary" style={{ width: `${item.after}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
