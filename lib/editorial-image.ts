// A raster share image accompanies every article hero/thumbnail SVG.
// The reader-facing SVG stays sharp; the share format works in social-preview crawlers.
export function getShareImagePath(src: string): string {
  return src.startsWith("/images/articles/") && src.endsWith(".svg")
    ? "/images/og/" + src.slice("/images/articles/".length, -4) + ".jpg"
    : src;
}
