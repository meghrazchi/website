"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  readonly label: string;
  readonly href: string;
};

type PrimaryNavProps = {
  items: readonly NavItem[];
  navLabel: string;
};

function normalizePath(path: string) {
  if (path === "/") return "/";
  return path.replace(/\/+$/, "");
}

function isRouteActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  const current = normalizePath(pathname);
  const target = normalizePath(href);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}

export function PrimaryNav({ items, navLabel }: PrimaryNavProps) {
  const pathname = usePathname() || "/";
  const isHomeActive = isRouteActive(pathname, "/");

  return (
    <nav
      aria-label={navLabel}
      className="hidden items-center gap-2 overflow-x-auto pb-1 text-sm md:flex md:gap-5 md:overflow-visible md:pb-0"
    >
      <Link
        href="/"
        aria-current={isHomeActive ? "page" : undefined}
        className={`whitespace-nowrap border-b-2 py-1 font-mono text-xs font-semibold transition-colors md:text-sm ${
          isHomeActive
            ? "border-primary text-primary"
            : "border-transparent text-muted-foreground hover:border-primary/60 hover:text-primary"
        }`}
      >
        Home
      </Link>

      {items.map((item) => {
        const active = isRouteActive(pathname, item.href);
        return (
          <Link
            key={item.label}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap border-b-2 py-1 font-mono text-xs font-semibold transition-colors md:text-sm ${
              active
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:border-primary/60 hover:text-primary"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
