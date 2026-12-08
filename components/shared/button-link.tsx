import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  ariaLabel?: string;
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 ease-out";

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary:
    "border border-border bg-surface-lowest text-foreground hover:border-muted-foreground/40 hover:bg-surface-high",
} as const;

/**
 * Link styled as a button. Internal routes use next/link (prefetch + client
 * navigation); in-page anchors and external URLs render a plain <a>.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href.startsWith("/") && !external) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
