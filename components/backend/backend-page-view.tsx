import { CardsPillar, PipelineSteps, SplitPillar, Stack, VisualCard } from "@/components/guide/guide-parts";
import { GuidePageShell } from "@/components/guide/guide-page-shell";
import type { SeoPage } from "@/lib/seo-pages";
import { backendGuide as guide } from "@/lib/site";
import { Benchmarks, StranglerDiagram } from "./backend-visuals";

/**
 * /backend-architecture: one pillar per section, each paired with a visual
 * (strangler-fig diagram, async pipeline, security layers, production results).
 */
export function BackendPageView({ page }: { page: SeoPage }) {
  const ids = ["microservices", "event-driven", "cloud-native-security", "observability-performance"];
  const [decomposition, events, security, observability] = ids.map(
    (id) => page.sections.find((section) => section.id === id)!,
  );

  return (
    <GuidePageShell page={page} guide={guide}>
      <SplitPillar section={decomposition} index={0}>
        <VisualCard
          label={guide.decomposition.label}
          badge={guide.decomposition.badge}
          footer={<Stack value={decomposition.stack} />}
        >
          <StranglerDiagram decomposition={guide.decomposition} />
        </VisualCard>
      </SplitPillar>

      <SplitPillar section={events} index={1} reverse>
        <VisualCard
          label={guide.pipeline.label}
          badge={guide.pipeline.badge}
          badgeTone="success"
          footer={<Stack value={events.stack} />}
        >
          <PipelineSteps pipeline={guide.pipeline} />
        </VisualCard>
      </SplitPillar>

      <CardsPillar section={security} index={2} cards={guide.securityLayers} />

      <SplitPillar section={observability} index={3}>
        <VisualCard
          label={guide.benchmarks.label}
          badge={guide.benchmarks.badge}
          badgeTone="success"
          footer={<Stack value={observability.stack} />}
        >
          <Benchmarks benchmarks={guide.benchmarks} />
        </VisualCard>
      </SplitPillar>
    </GuidePageShell>
  );
}
