import type { aiGuide } from "@/content/site.mdx";

type Guide = typeof aiGuide;

/** LLM gateway: typed gateway → primary cloud route + dashed fallback to local inference → guardrails. */
export function RouterDiagram({ router }: { router: Guide["router"] }) {
  const [primary, fallback] = router.providers;
  const boxes = [
    { provider: primary, x: 8, cx: 88, isFallback: false },
    { provider: fallback, x: 192, cx: 272, isFallback: true },
  ];
  return (
    <svg viewBox="0 0 360 210" className="h-auto w-full" fill="none" role="img" aria-label={router.diagramLabel}>
      <rect x="60" y="10" width="240" height="36" rx="8" strokeWidth="1.5" className="fill-primary/15 stroke-primary" />
      <text x="180" y="32" textAnchor="middle" fontSize="11" className="fill-foreground font-mono">
        {router.gateway}
      </text>

      {boxes.map(({ provider, x, cx, isFallback }) =>
        provider ? (
          <g key={provider.name}>
            <path
              d={isFallback ? "M225 46 L272 84" : "M135 46 L88 84"}
              strokeWidth="1.5"
              strokeDasharray={isFallback ? "4 3" : undefined}
              className={isFallback ? "stroke-muted-foreground" : "stroke-primary"}
            />
            <rect
              x={x}
              y="84"
              width="160"
              height="50"
              rx="8"
              strokeWidth="1.5"
              className={isFallback ? "fill-surface-high stroke-border" : "fill-surface-high stroke-primary"}
            />
            <text x={cx} y="106" textAnchor="middle" fontSize="11" fontWeight="500" className="fill-foreground font-mono">
              {provider.name}
            </text>
            <text x={cx} y="122" textAnchor="middle" fontSize="10" className="fill-muted-foreground font-mono">
              {provider.sub}
            </text>
            <path d={isFallback ? "M272 134 L215 162" : "M88 134 L145 162"} strokeWidth="1.5" className="stroke-border" />
          </g>
        ) : null,
      )}

      <rect x="20" y="162" width="320" height="36" rx="8" strokeWidth="1.5" className="fill-surface-high stroke-border" />
      <text x="180" y="184" textAnchor="middle" fontSize="11" className="fill-foreground font-mono">
        {router.guardrail}
      </text>
    </svg>
  );
}

/** Four governance checks as label/value tiles. */
export function GovernanceGrid({ governance }: { governance: Guide["governance"] }) {
  const tone = { primary: "text-primary", success: "text-success" } as const;
  return (
    <dl className="grid grid-cols-2 gap-2">
      {governance.items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1 rounded-xl border border-border bg-surface-lowest p-3">
          <dt className="font-mono text-xs leading-5 text-muted-foreground">{item.label}</dt>
          <dd className={`font-display text-[15px] font-semibold leading-5 ${item.tone ? tone[item.tone] : "text-foreground"}`}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
