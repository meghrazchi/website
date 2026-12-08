import Image from "next/image";
import { ButtonLink } from "@/components/shared/button-link";
import { Icon } from "@/components/shared/icon";
import { ImpactMetrics } from "@/components/home/impact-metrics";
import { HeroContent, siteConfig, siteCopy } from "@/lib/site";

export function HeroSection() {
  const { hero } = siteCopy;

  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-12 md:pt-14">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface-low px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            Available · {siteConfig.location}
          </p>

          {/* h1 + intro paragraph are authored in content/site.mdx */}
          <div className="flex flex-col gap-5">
            <HeroContent />
          </div>

          <div className="hero-cta flex flex-wrap items-center gap-3 pt-1">
            <ButtonLink href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <Icon name="arrow-down" />
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-sm lg:col-span-5 lg:mr-0">
          <div className="hero-portrait flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface-low p-4">
            <Image
              src={siteConfig.image}
              alt={`Portrait of ${siteConfig.name}, ${siteConfig.role}`}
              width={288}
              height={288}
              loading="eager"
              fetchPriority="high"
              className="hero-portrait-image aspect-square w-full rounded-xl object-cover object-top"
            />
            <figcaption className="flex items-center justify-between gap-3 px-1">
              <span className="flex flex-col gap-0.5">
                <span className="font-display text-base font-semibold text-foreground">
                  {siteConfig.name}
                </span>
                <span className="text-[13px] leading-5 text-muted-foreground">
                  {hero.portraitCaption}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-primary-soft px-2.5 py-1 font-mono text-[11px] text-primary-soft-foreground">
                {siteCopy.structuredData.addressLocality}, {siteCopy.structuredData.addressCountry}
              </span>
            </figcaption>
          </div>
        </figure>
      </div>

      <ImpactMetrics />
    </section>
  );
}
