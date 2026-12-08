// Every project thumbnail (`<slug>-thumb.webp`, 448×280) ships with 240w and 360w variants
// next to it, so cards can pick the smallest file that still covers their rendered width.
export function thumbnailVariant(src: string, width: 240 | 360) {
  // Keeps any `?v=` cache-busting query (see lib/asset-version.ts) on the variant.
  return src.replace(/\.webp(?=\?|$)/, `-${width}.webp`);
}

export function thumbnailSrcSet(src: string) {
  return `${thumbnailVariant(src, 240)} 240w, ${thumbnailVariant(src, 360)} 360w, ${src} 448w`;
}
