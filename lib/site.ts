import HeroContent from "@/content/site.mdx";
import * as content from "@/content/site.mdx";
import { withVersionedImages } from "@/lib/asset-version";

// Every local image URL in the content gets a `?v=` cache-busting query (lib/asset-version.ts).
export const aiGuide = withVersionedImages(content.aiGuide);
export const backendGuide = withVersionedImages(content.backendGuide);
export const footerLinks = withVersionedImages(content.footerLinks);
export const heroContent = withVersionedImages(content.heroContent);
export const highlights = withVersionedImages(content.highlights);
export const metrics = withVersionedImages(content.metrics);
export const navItems = withVersionedImages(content.navItems);
export const profileCode = withVersionedImages(content.profileCode);
export const projectCategories = withVersionedImages(content.projectCategories);
export const seoPages = withVersionedImages(content.seoPages);
export const siteConfig = withVersionedImages(content.siteConfig);
export const siteCopy = withVersionedImages(content.siteCopy);
export const stackGraph = withVersionedImages(content.stackGraph);
export const statusItems = withVersionedImages(content.statusItems);
export const techStack = withVersionedImages(content.techStack);
export const timeline = withVersionedImages(content.timeline);

export { HeroContent };
