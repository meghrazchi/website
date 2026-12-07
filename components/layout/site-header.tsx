import Link from "next/link";
import { navItems, siteConfig, siteCopy } from "@/lib/site";
import { Container } from "@/components/shared/container";
import { BrandLogo } from "@/components/layout/brand-logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { PrimaryNav } from "@/components/layout/primary-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <Container className="flex items-center justify-between gap-4 py-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-mono text-sm font-bold text-primary md:text-base"
          aria-label={`${siteConfig.name} homepage`}
        >
          <BrandLogo size={32} className="size-7 md:size-8" eager />
          <span>{siteConfig.name}</span>
        </Link>

        <PrimaryNav items={navItems} navLabel={siteCopy.header.navLabel} />

        <div className="hidden items-center justify-between gap-4 md:flex md:justify-end">
          {siteCopy.header.language ? (
            <span className="font-mono text-xs font-medium text-muted-foreground">
              {siteCopy.header.language}
            </span>
          ) : null}
          <ThemeToggle
            ariaLabel={siteCopy.header.themeAriaLabel}
            label={siteCopy.header.themeLabel}
          />
        </div>

        <MobileMenu
          closeMenuLabel={siteCopy.header.closeMenuLabel}
          language={siteCopy.header.language}
          links={navItems}
          menuAriaLabel={siteCopy.header.menuAriaLabel}
          menuLabel={siteCopy.header.menuLabel}
          navLabel={siteCopy.header.navLabel}
          themeAriaLabel={siteCopy.header.themeAriaLabel}
          themeLabel={siteCopy.header.themeLabel}
        />
      </Container>
    </header>
  );
}
