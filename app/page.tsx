import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { ExperienceSection } from "@/components/home/experience/experience-section";
import { FocusSection } from "@/components/home/focus-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProjectShowcase } from "@/components/home/projects/project-showcase";
import { highlights, siteConfig, siteCopy, timeline } from "@/lib/site";

const personId = `${siteConfig.url}/#person`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteConfig.url}/#profile`,
      name: `${siteConfig.name} - ${siteConfig.title}`,
      url: `${siteConfig.url}/`,
      description: siteConfig.description,
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: siteConfig.name,
      jobTitle: siteConfig.title,
      url: siteConfig.url,
      image: `${siteConfig.url}${siteConfig.ogImage ?? siteConfig.image}`,
      email: siteConfig.email,
      sameAs: [
        "https://www.linkedin.com/in/behzad-meghrazchi/",
        "https://github.com/meghrazchi",
      ],
      worksFor: {
        "@type": "Organization",
        name: timeline[0]?.company,
      },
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
        name: siteConfig.title,
        occupationalCategory: "15-1252.00",
        skills:
          "Distributed Systems, RAG, Model Context Protocol (MCP), Kubernetes, Rust, Python, Go, TypeScript",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: `${siteConfig.name} - Technical Portfolio`,
      url: `${siteConfig.url}/`,
      description: siteConfig.description,
      author: { "@id": personId },
    },
    {
      "@type": "ItemList",
      name: siteCopy.home.projects.title,
      itemListElement: highlights
        .filter((project) => project.showOnHome !== false)
        .map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteConfig.url}${project.caseStudyPath}`,
        name: `${project.title} - ${project.subtitle}`,
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so content can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main id="top" className="flex-1">
        <Container>
          <HeroSection />
          <ProjectShowcase />
          <FocusSection />
          <CapabilitiesSection />
          <ExperienceSection />
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
