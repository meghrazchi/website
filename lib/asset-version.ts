import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/*
 * Cache-busting for images in /public. Next only fingerprints /_next/static, so public
 * images get `?v=<hash>` instead, a hash of every image file. nginx serves URLs that
 * carry `v` with a one-year immutable cache (see nginx.conf); changing, adding or
 * removing any image changes the hash, so browsers and Cloudflare fetch fresh copies.
 * Build-time only (reads the filesystem): import it from server code, never a client component.
 */

const IMAGE_EXTENSIONS = /\.(?:avif|gif|ico|jpe?g|png|svg|webp)$/i;
const PUBLIC_DIR = path.join(process.cwd(), "public");

function hashPublicImages() {
  const hash = createHash("sha256");
  const files = (readdirSync(PUBLIC_DIR, { recursive: true }) as string[])
    .filter((file) => IMAGE_EXTENSIONS.test(file))
    .sort();
  for (const file of files) {
    hash.update(file);
    hash.update(readFileSync(path.join(PUBLIC_DIR, file)));
  }
  return hash.digest("hex").slice(0, 10);
}

export const ASSET_VERSION = hashPublicImages();

const LOCAL_IMAGE = /^\/[^\s?#]+\.(?:avif|gif|ico|jpe?g|png|svg|webp)$/i;
const SRCSET_ENTRY = /^\s*(\/[^\s?#]+\.(?:avif|gif|ico|jpe?g|png|svg|webp))(\s+\d+(?:\.\d+)?[wx])\s*$/i;

/** `/projects/a.webp` → `/projects/a.webp?v=<hash>`. Anything else is returned unchanged. */
export function versioned(url: string): string {
  if (LOCAL_IMAGE.test(url)) return `${url}?v=${ASSET_VERSION}`;
  // srcset strings: "/a-640.webp 640w, /a-1024.webp 1024w"
  const entries = url.split(",");
  if (entries.length > 1 && entries.every((entry) => SRCSET_ENTRY.test(entry))) {
    return entries
      .map((entry) => entry.trim().replace(SRCSET_ENTRY, `$1?v=${ASSET_VERSION}$2`))
      .join(", ");
  }
  return url;
}

/** Deep-copies content data, versioning every local image URL string inside it. */
export function withVersionedImages<T>(value: T): T {
  if (typeof value === "string") return versioned(value) as T;
  if (Array.isArray(value)) return value.map(withVersionedImages) as T;
  // Plain data objects only: React elements (which have `$$typeof`) and class instances pass through.
  if (
    value &&
    typeof value === "object" &&
    Object.getPrototypeOf(value) === Object.prototype &&
    !("$$typeof" in value)
  ) {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, withVersionedImages(entry)]),
    ) as T;
  }
  return value;
}
