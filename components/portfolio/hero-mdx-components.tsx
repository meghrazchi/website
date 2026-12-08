type HeroTitleProps = {
  lead: string;
  highlight: string;
  suffix?: string;
};

type HeroDescriptionProps = {
  text: string;
};

export function HeroTitle({ lead, highlight, suffix = "." }: HeroTitleProps) {
  return (
    <h1
      id="hero-title"
      className="max-w-3xl text-balance font-display text-[32px] font-bold leading-[38px] tracking-tight text-foreground md:text-5xl md:leading-[56px]"
    >
      {lead} <span className="text-primary">{highlight}</span>
      {suffix}
    </h1>
  );
}

export function HeroDescription({ text }: HeroDescriptionProps) {
  return (
    <p className="max-w-prose text-pretty text-base leading-7 text-muted-foreground md:text-lg md:leading-7">
      {text}
    </p>
  );
}
