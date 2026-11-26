import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import { HeroSection } from "@/components/portfolio/hero-section";
import { HighlightsSection } from "@/components/portfolio/highlights-section";
import { MetricsGrid } from "@/components/portfolio/metrics-grid";
import { ProfileSection } from "@/components/portfolio/profile-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { TimelineSection } from "@/components/portfolio/timeline-section";
import { siteConfig, siteCopy } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      name: `${siteConfig.name} - Senior Backend & AI Platform Engineer`,
      url: `${siteConfig.url}/`,
      description: siteConfig.description,
      mainEntity: {
        "@type": "Person",
        name: siteConfig.name,
        jobTitle: siteConfig.title,
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.ogImage ?? siteConfig.image}`,
        email: siteConfig.email,
        sameAs: [
          "https://www.linkedin.com/in/behzad-meghrazchi/",
          "https://github.com/meghrazchi",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: siteCopy.structuredData.addressLocality,
          addressCountry: siteCopy.structuredData.addressCountry,
        },
        areaServed: ["Munich", "Germany", "European Union"],
        knowsLanguage: ["en", "de"],
        knowsAbout: siteCopy.structuredData.knowsAbout,
        hasOccupation: {
          "@type": "Occupation",
          name: "Senior Backend & AI Platform Engineer",
          occupationalCategory: "15-1252.00",
          skills: "Distributed Systems, RAG, Model Context Protocol (MCP), Kubernetes, Rust, Python, Go, TypeScript",
        },
      },
    },
    {
      "@type": "WebSite",
      name: `${siteConfig.name} - Technical Portfolio`,
      url: `${siteConfig.url}/`,
      description: siteConfig.description,
      author: {
        "@type": "Person",
        name: siteConfig.name,
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main>
        <Container className="space-y-16 py-8 md:py-12">
          <HeroSection />
          <MetricsGrid />
          <ProfileSection />
          <HighlightsSection />
          <SkillsSection />
          <TimelineSection />
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
