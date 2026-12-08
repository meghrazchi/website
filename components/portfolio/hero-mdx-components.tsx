import type { CSSProperties } from "react";

type HeroTitleProps = {
  lead: string;
  highlight: string;
  suffix?: string;
};

type HeroDescriptionProps = {
  text: string;
};

/** Delay slot for the staggered hero reveal (see .hero-word / .hero-desc in globals.css). */
const slot = (i: number) => ({ "--i": i }) as CSSProperties;

/** Number of words in the title, so the description can start right after it. */
const HERO_DESC_SLOT = 6;

/**
 * Hero heading revealed word by word. Words are inline-blocks separated by real
 * spaces, so the heading still reads (and wraps/balances) as one sentence.
 */
export function HeroTitle({ lead, highlight, suffix = "." }: HeroTitleProps) {
  const leadWords = lead.split(" ");
  const highlightWords = highlight.split(" ");
  const last = highlightWords.length - 1;

  return (
    <h1
      id="hero-title"
      className="max-w-3xl text-balance font-display text-[32px] font-bold leading-[38px] tracking-tight text-foreground md:text-5xl md:leading-[56px]"
    >
      {leadWords.map((word, i) => (
        <span key={`l${i}`}>
          <span className="hero-word" style={slot(i)}>
            {word}
          </span>{" "}
        </span>
      ))}
      {highlightWords.map((word, i) => (
        <span key={`h${i}`}>
          <span className="hero-word" style={slot(leadWords.length + i)}>
            <span className="text-primary">{word}</span>
            {i === last ? suffix : null}
          </span>
          {i === last ? null : " "}
        </span>
      ))}
    </h1>
  );
}

export function HeroDescription({ text }: HeroDescriptionProps) {
  return (
    <p
      className="hero-desc max-w-prose text-pretty text-base leading-7 text-muted-foreground md:text-lg md:leading-7"
      style={slot(HERO_DESC_SLOT)}
    >
      {text}
    </p>
  );
}
