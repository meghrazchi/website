/** Every `<slug>-card.webp` ships with `-360`/`-520`/`-640` variants below its own width. */
const CARD_WIDTHS = [360, 520, 640];

/**
 * srcset for an image with generated `-<w>.webp` siblings: each listed width below the
 * original's, then the original itself.
 */
export function cardSrcSet({
  src,
  width,
  variants = CARD_WIDTHS,
}: {
  src: string;
  width: number;
  variants?: readonly number[];
}) {
  // Keeps any `?v=` cache-busting query (see lib/asset-version.ts) on each variant.
  const variant = (w: number) => src.replace(/\.webp(?=\?|$)/, `-${w}.webp`);
  const entries = variants.filter((w) => w < width).map((w) => `${variant(w)} ${w}w`);
  return [...entries, `${src} ${width}w`].join(", ");
}
