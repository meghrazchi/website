import type { ReactNode } from "react";

type SectionHeadingProps = {
  /** id for the <h2>; pair with aria-labelledby on the parent <section>. */
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  /** Optional trailing content (filters, links) aligned to the heading row. */
  aside?: ReactNode;
  align?: "start" | "center";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  aside,
  align = "start",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 ${
        centered ? "items-center text-center" : "justify-between md:flex-row md:items-end"
      }`}
    >
      <div className={`flex max-w-2xl flex-col gap-2 ${centered ? "items-center" : ""}`}>
        {eyebrow ? (
          <p className="font-mono text-xs font-medium uppercase tracking-wide text-primary">
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={id}
          className="text-balance font-display text-[28px] font-bold leading-9 tracking-tight text-foreground md:text-[32px] md:leading-10"
        >
          {title}
        </h2>
        {description ? (
          <p className={`text-[15px] leading-6 text-muted-foreground ${centered ? "text-balance" : "text-pretty"}`}>
            {description}
          </p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
