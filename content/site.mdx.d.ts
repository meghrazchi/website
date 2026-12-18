import type { ComponentType } from "react";

declare module "@/content/site.mdx" {
  export type MetricTone = "positive" | "neutral";
  export type IconName = import("@/components/shared/icon").IconName;
  export type ProjectCategoryId =
    | "ai-rag"
    | "mcp-agents"
    | "security"
    | "desktop-cli"
    | "backend-saas";
  export type ProjectShowcase = {
    readonly title: { readonly lead: string; readonly highlight: string };
    readonly summary: string;
    readonly explorer: {
      readonly eyebrow: string;
      readonly title: string;
      readonly note: string;
      /** Hero button that jumps to the explorer. */
      readonly ctaLabel: string;
      readonly tablistLabel: string;
      readonly presets: readonly {
        readonly id: string;
        readonly title: string;
        readonly description: string;
        readonly tag: string;
        readonly panelLabel: string;
        readonly result: string;
        /** Terminal lines: commands start with "$ ", comments with "# ", steps with "→ ". */
        readonly code: string;
        readonly facts: readonly { readonly label: string; readonly value: string }[];
      }[];
      readonly footer: { readonly text: string; readonly tag: string };
    };
  };
  type LinkCopy = { readonly label: string; readonly href: string };

  export const siteConfig: {
    readonly name: string;
    readonly title: string;
    readonly role: string;
    readonly systemName: string;
    readonly location: string;
    readonly url: string;
    readonly description: string;
    readonly email: string;
    readonly image: string;
    readonly ogImage?: string;
  };

  export const siteCopy: {
    readonly header: {
      readonly navLabel: string;
      readonly menuLabel: string;
      readonly menuAriaLabel: string;
      readonly closeMenuLabel: string;
      readonly language: string;
      readonly themeLabel: string;
      readonly themeAriaLabel: string;
    };
    readonly hero: {
      readonly systemStatusPrefix: string;
      readonly processFile: string;
      readonly identityStatus: string;
      readonly primaryCta: {
        readonly label: string;
        readonly href: string;
      };
      readonly secondaryCta: {
        readonly label: string;
        readonly href: string;
      };
      readonly portraitCaption: string;
    };
    readonly home: {
      readonly overview: {
        readonly eyebrow: string;
        readonly title: string;
        readonly description: string;
        readonly principles: readonly string[];
      };
      readonly projects: {
        readonly eyebrow?: string;
        readonly title: string;
        readonly description: string;
        readonly allLabel: string;
        readonly caseStudyLabel: string;
        readonly repositoryLabel: string;
        readonly websiteLabel: string;
        readonly downloadLabel: string;
        readonly problemLabel: string;
        readonly solutionLabel: string;
        readonly pauseLabel: string;
        readonly playLabel: string;
        readonly catalogLink: LinkCopy;
      };
      readonly capabilities: {
        readonly eyebrow: string;
        readonly title: string;
        readonly description: string;
      };
      readonly experience: {
        readonly title: string;
        readonly description: string;
        readonly detailLink: LinkCopy;
      };
    };
    readonly projectsPage: {
      readonly breadcrumbHome: string;
      readonly breadcrumbCurrent: string;
      readonly titleLead: string;
      readonly titleHighlight: string;
      readonly description: string;
      readonly filterLabel: string;
      readonly allLabel: string;
      readonly searchLabel: string;
      readonly searchPlaceholder: string;
      readonly emptyTitle: string;
      readonly emptyText: string;
      readonly resultsLabel: string;
      readonly flagshipSlugs: readonly string[];
      readonly flagshipLabel: string;
      readonly caseStudyLabel: string;
    };
    /** Project case study pages (/projects/<slug>). */
    readonly caseStudy: {
      /** Back link to /projects at the top of each case study. */
      readonly backLabel: string;
      readonly githubLabel: string;
      readonly gitlabLabel: string;
      readonly websiteLabel: string;
      readonly downloadLabel: string;
      readonly statsLabel: string;
      readonly relatedTitle: string;
      readonly guides: readonly LinkCopy[];
    };
    /** The /experience page. */
    readonly experiencePage: {
      readonly breadcrumbHome: string;
      readonly breadcrumbCurrent: string;
      readonly titleLead: string;
      readonly titleHighlight: string;
      readonly statsLabel: string;
      readonly timelineTitle: string;
      readonly tablistLabel: string;
      readonly presentLabel: string;
      readonly leadershipEyebrow: string;
      readonly principles: readonly { readonly icon: IconName; readonly title: string; readonly text: string }[];
    };
    readonly metrics: {
      readonly ariaLabel: string;
    };
    readonly projects: {
      readonly title: string;
      readonly repositoryLabel: string;
      readonly featuredWatermark: string;
    };
    readonly profile: {
      readonly windowTitle: string;
      readonly codeComment: string;
      readonly philosophyTitle: string;
      readonly philosophyTagline: string;
      readonly philosophyText: string;
      readonly statusTitle: string;
      readonly statusLiveFeedLabel: string;
      readonly terminalBar: {
        readonly filter: string;
        readonly file: string;
      };
    };
    readonly skills: {
      readonly title: string;
      readonly command: string;
    };
    readonly timeline: {
      readonly title: string;
      readonly loadMoreLabel: string;
    };
    readonly footer: {
      readonly copyrightPrefix: string;
      readonly emailLabel: string;
    };
    readonly structuredData: {
      readonly addressLocality: string;
      readonly addressCountry: string;
      readonly knowsAbout: readonly string[];
    };
  };

  export const navItems: readonly {
    readonly label: string;
    readonly href: string;
  }[];

  export const metrics: readonly {
    readonly label: string;
    readonly value: string;
    readonly headline: string;
    readonly detail: string;
    readonly tone: MetricTone;
  }[];

  export const profileCode: {
    readonly identity: {
      readonly full_name: string;
      readonly title: string;
      readonly expertise: readonly string[];
      readonly mission: string;
    };
    readonly bio: string;
    readonly stack_philosophy: string;
    readonly core_tech_stack: {
      readonly languages: readonly string[];
      readonly infrastructure: readonly string[];
      readonly data_stores: readonly string[];
    };
    readonly impact_metrics: {
      readonly p99_latency_reduction: string;
      readonly peak_throughput: string;
      readonly service_availability: string;
    };
    readonly endpoints: {
      readonly github: string;
      readonly linkedin: string;
      readonly status_feed: string;
    };
  };

  export const statusItems: readonly {
    readonly icon: IconName;
    readonly label: string;
    readonly description: string;
    readonly proof: string;
    readonly stack: string;
  }[];

  export const projectCategories: readonly {
    readonly id: ProjectCategoryId;
    readonly label: string;
  }[];

  export const highlights: readonly {
    readonly slug: string;
    readonly showOnHome?: boolean;
    readonly title: string;
    readonly subtitle: string;
    readonly badge?: string;
    readonly tagline: string;
    readonly categories: readonly ProjectCategoryId[];
    readonly icon: {
      readonly src: string;
      readonly alt: string;
    };
    readonly thumbnail: string;
    /** Short status pill shown on the projects catalog (e.g. "100% Offline"). */
    readonly status: string;
    /** One-paragraph description used on the projects catalog. */
    readonly summary: string;
    readonly specs: readonly { readonly label: string; readonly value: string }[];
    /** 16:10 preview crop for catalog cards. */
    readonly cardImage: {
      readonly src: string;
      readonly width: number;
      readonly height: number;
    };
    /** 16:10 top crops for the home spotlight preview, smallest first (rendered as a srcset). */
    readonly spotlightImages: readonly { readonly src: string; readonly width: number }[];
    /** Alt text for the card/spotlight screenshot when it differs from the case study preview. */
    readonly previewAlt?: string;
    readonly problem: string;
    readonly solution: string;
    readonly keyFeatures: readonly { readonly icon: IconName; readonly label: string }[];
    readonly flow: string;
    readonly stack: readonly string[];
    readonly websiteUrl?: string;
    readonly repositoryUrl?: string;
    /** GitHub Releases "latest" URL for downloadable desktop apps. */
    readonly downloadUrl?: string;
    readonly caseStudyPath: string;
  }[];

  export const techStack: readonly {
    readonly label: string;
    readonly icon: IconName;
    readonly items: readonly string[];
  }[];

  export const stackGraph: {
    readonly copy: {
      readonly filterLabel: string;
      readonly allLabel: string;
      readonly graphLabel: string;
      readonly columns: { readonly domains: string; readonly technologies: string; readonly systems: string };
      readonly defaultBadge: string;
      readonly defaultTitle: string;
      readonly defaultDescription: string;
      readonly badges: { readonly domain: string; readonly technology: string; readonly system: string };
      readonly powersLabel: string;
      readonly usesLabel: string;
      readonly caseStudyLabel: string;
      readonly repositoryLabel: string;
    };
    readonly domains: readonly {
      readonly id: string;
      readonly label: string;
      readonly color: string;
      readonly description: string;
    }[];
    readonly technologies: readonly {
      readonly id: string;
      readonly domain: string;
      readonly label: string;
      readonly description: string;
      readonly powers: readonly string[];
    }[];
    readonly systems: readonly {
      readonly id: string;
      readonly label: string;
      readonly sub: string;
      readonly href: string;
      readonly description: string;
    }[];
  };

  export const timeline: readonly {
    readonly period: string;
    readonly title: string;
    readonly company: string;
    readonly sector: string;
    readonly impact: string;
    readonly stack: string;
    readonly description: string;
    readonly bullets: readonly string[];
    readonly tags?: readonly string[];
  }[];

  export const footerLinks: readonly {
    readonly label: string;
    readonly href: string;
  }[];

  /** Shared shape of the guide pages (backend, AI): hero, pillar nav, blueprint, tradeoffs. */
  export type GuideBase = {
    readonly jumpLabel: string;
    readonly pillars: readonly { readonly id: string; readonly label: string }[];
    readonly blueprint: {
      readonly title: string;
      readonly meta: string;
      readonly nodes: readonly { readonly target: string; readonly title: string; readonly stack: string }[];
    };
    readonly tradeoffs: {
      readonly eyebrow: string;
      readonly title: string;
      readonly intro: string;
      readonly tabsLabel: string;
      readonly proofLabel: string;
      readonly scenarios: readonly {
        readonly id: string;
        readonly tab: string;
        readonly whenLabel: string;
        readonly when: string;
        readonly avoidLabel: string;
        readonly avoid: string;
        readonly proof: string;
        readonly tag: string;
      }[];
    };
  };

  export type GuidePipeline = {
    readonly label: string;
    readonly badge: string;
    readonly steps: readonly { readonly title: string; readonly detail: string }[];
    readonly workers: readonly { readonly title: string; readonly detail: string }[];
  };

  export type GuideCard = {
    readonly eyebrow: string;
    readonly icon: IconName;
    readonly title: string;
    readonly text: string;
    readonly link?: LinkCopy;
  };

  export const backendGuide: GuideBase & {
    readonly decomposition: {
      readonly label: string;
      readonly badge: string;
      readonly diagramLabel: string;
      readonly gateway: string;
      readonly services: readonly { readonly name: string; readonly sub: string; readonly legacy: boolean }[];
      readonly data: string;
    };
    readonly pipeline: GuidePipeline;
    readonly securityLayers: readonly GuideCard[];
    readonly benchmarks: {
      readonly label: string;
      readonly badge: string;
      readonly beforeLabel: string;
      readonly afterLabel: string;
      /** `after` is the post-change value as a percentage of the before value (lower is better). */
      readonly items: readonly { readonly label: string; readonly value: string; readonly source: string; readonly after: number }[];
    };
  };

  export const aiGuide: GuideBase & {
    readonly router: {
      readonly label: string;
      readonly badge: string;
      readonly diagramLabel: string;
      readonly gateway: string;
      /** Exactly two provider groups: the primary route and the fallback. */
      readonly providers: readonly { readonly name: string; readonly sub: string }[];
      readonly guardrail: string;
    };
    readonly ragPipeline: GuidePipeline;
    readonly mcpServers: readonly GuideCard[];
    readonly governance: {
      readonly label: string;
      readonly badge: string;
      readonly items: readonly { readonly label: string; readonly value: string; readonly tone?: "primary" | "success" }[];
    };
  };

  export const seoPages: readonly {
    readonly path: string;
    readonly metadataTitle: string;
    readonly metaDescription: string;
    readonly keywords?: readonly string[];
    /** Guide pages: small label above the H1. */
    readonly eyebrow?: string;
    readonly heading: string;
    /** Guide pages: part of the heading shown in the primary color. */
    readonly headingHighlight?: string;
    readonly intro: string;
    readonly updatedAt?: string;
    readonly repositoryUrl?: string;
    readonly tags?: readonly string[];
    readonly icon?: {
      readonly src: string;
      readonly alt: string;
      readonly width: number;
      readonly height: number;
    };
    readonly previewImage?: {
      readonly src: string;
      readonly alt: string;
      readonly caption: string;
      readonly width: number;
      readonly height: number;
    };
    readonly highlights?: readonly {
      readonly label: string;
      readonly value: string;
      readonly detail: string;
      /** Accent color for the value; plain foreground when omitted. */
      readonly tone?: "primary" | "success";
    }[];
    readonly software?: {
      readonly name: string;
      readonly applicationCategory: string;
      readonly operatingSystem: string;
      readonly programmingLanguage: readonly string[];
      readonly featureList?: readonly string[];
    };
    readonly sections: readonly {
      readonly id?: string;
      readonly eyebrow?: string;
      readonly heading: string;
      readonly body: string;
      readonly bullets?: readonly string[];
      /** Guide pages: bullets with a bold lead-in. */
      readonly points?: readonly { readonly title: string; readonly text: string }[];
      /** Guide pages: technologies used, shown as a mono line. */
      readonly stack?: string;
      /** Guide pages: related case study or page for internal linking. */
      readonly related?: { readonly label: string; readonly href: string };
      readonly codeBlock?: {
        readonly title: string;
        readonly code: string;
      };
      /** Case studies: short label on the right of the section eyebrow. */
      readonly note?: string;
      /** Case studies: qualitative comparison bars (percent = bar fill, 0-100). */
      readonly bars?: readonly {
        readonly label: string;
        readonly value: string;
        readonly percent: number;
        readonly muted?: boolean;
      }[];
      /** Case studies: supported platforms / builds. */
      readonly platforms?: readonly {
        readonly os: "macos" | "windows" | "linux";
        readonly label: string;
        readonly title: string;
        readonly detail: string;
      }[];
    }[];
    /** Case studies: hero copy and the interactive scenario explorer. */
    readonly showcase?: ProjectShowcase;
    readonly faqs?: readonly {
      readonly question: string;
      readonly answer: string;
    }[];
    /** Guide pages: sidebar links to related case studies and pages. */
    readonly related?: readonly { readonly label: string; readonly href: string }[];
    /** Guide pages: availability note under the related links. */
    readonly availability?: string;
  }[];

  export const heroContent: {
    readonly title: {
      readonly lead: string;
      readonly highlight: string;
      readonly suffix?: string;
    };
    readonly description: string;
  };

  const MDXContent: ComponentType;
  export default MDXContent;
}
