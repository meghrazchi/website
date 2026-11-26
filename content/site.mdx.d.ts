import type { ComponentType } from "react";

declare module "@/content/site.mdx" {
  export type MetricTone = "positive" | "neutral";
  export type HttpMethod = "GET" | "POST" | "CORE";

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
    readonly label: string;
    readonly description: string;
  }[];

  export const highlights: readonly {
    readonly method: HttpMethod;
    readonly endpoint: string;
    readonly title: string;
    readonly subtitle?: string;
    readonly badge?: string;
    readonly statusBadge?: string;
    readonly categories?: readonly ("ai-rag" | "mcp-cli" | "enterprise")[];
    readonly description: string;
    readonly stack: readonly string[];
    readonly icon?: {
      readonly src: string;
      readonly alt: string;
    };
    readonly websiteUrl?: string;
    readonly repositoryUrl?: string;
    readonly caseStudyPath?: string;
    readonly watermark?: string;
    readonly featured: boolean;
  }[];

  export const techStack: readonly {
    readonly label: string;
    readonly items: readonly string[];
  }[];

  export const timeline: readonly {
    readonly period: string;
    readonly title: string;
    readonly company: string;
    readonly description: string;
    readonly bullets: readonly string[];
    readonly tags?: readonly string[];
  }[];

  export const footerLinks: readonly {
    readonly label: string;
    readonly href: string;
  }[];

  export const seoPages: readonly {
    readonly path: string;
    readonly metadataTitle: string;
    readonly metaDescription: string;
    readonly keywords?: readonly string[];
    readonly heading: string;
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
      readonly heading: string;
      readonly body: string;
      readonly bullets?: readonly string[];
      readonly codeBlock?: {
        readonly title: string;
        readonly code: string;
      };
    }[];
    readonly faqs?: readonly {
      readonly question: string;
      readonly answer: string;
    }[];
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
