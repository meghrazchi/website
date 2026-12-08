import { CardsPillar, PipelineSteps, SplitPillar, Stack, VisualCard } from "@/components/guide/guide-parts";
import { GuidePageShell } from "@/components/guide/guide-page-shell";
import type { SeoPage } from "@/lib/seo-pages";
import { aiGuide as guide } from "@/lib/site";
import { GovernanceGrid, RouterDiagram } from "./ai-visuals";

/**
 * /ai-engineering: LLM gateway diagram, permission-aware RAG pipeline,
 * MCP server cards, and Langfuse governance checks, one per pillar.
 */
export function AiPageView({ page }: { page: SeoPage }) {
  const ids = ["llm-reliability", "enterprise-rag", "agentic-mcp", "ai-observability"];
  const [reliability, rag, mcp, observability] = ids.map(
    (id) => page.sections.find((section) => section.id === id)!,
  );

  return (
    <GuidePageShell page={page} guide={guide}>
      <SplitPillar section={reliability} index={0}>
        <VisualCard label={guide.router.label} badge={guide.router.badge} footer={<Stack value={reliability.stack} />}>
          <RouterDiagram router={guide.router} />
        </VisualCard>
      </SplitPillar>

      <SplitPillar section={rag} index={1} reverse>
        <VisualCard
          label={guide.ragPipeline.label}
          badge={guide.ragPipeline.badge}
          badgeTone="success"
          footer={<Stack value={rag.stack} />}
        >
          <PipelineSteps pipeline={guide.ragPipeline} />
        </VisualCard>
      </SplitPillar>

      <CardsPillar section={mcp} index={2} cards={guide.mcpServers} />

      <SplitPillar section={observability} index={3}>
        <VisualCard
          label={guide.governance.label}
          badge={guide.governance.badge}
          badgeTone="success"
          footer={<Stack value={observability.stack} />}
        >
          <GovernanceGrid governance={guide.governance} />
        </VisualCard>
      </SplitPillar>
    </GuidePageShell>
  );
}
