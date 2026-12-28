// 2026-12-27 review: hold individual unresolved materials only.
// Historical verified issuance records may be used; absence of a newly retrieved original alone is not a violation.
// Existing product-level pauses in purchase-availability.ts remain independent.
const reviewHolds: Record<string, readonly string[]> = {
  "a8ProductLinks": [
    "final-ze300"
  ],
  "affiliateLinks": [
    "elecom-m-k6urbk-rs",
    "final-ze300",
    "lad-weather-lad024",
    "lit000101-desk-lamp",
    "logicool-g203-bk",
    "logicool-m240gr",
    "logicool-m650mgr",
    "minifocus-10003862",
    "nakabayashi-mus-rit126bk",
    "olevs-os2892",
    "salvatore-marra-sm16110",
    "sanwa-400-ma096",
    "sanwa-400-ma124bk",
    "sanwa-direct-400-ma097",
    "spqr-ventuno-pr",
    "ugreen-55897-65w-retractable-charger",
    "ugreen-65w-gan-charger-10334",
    "wasser27-led-desk-light"
  ],
  "moshimoProductLinks": [
    "blenck-q23",
    "blenck-sb-a100",
    "buffalo-bsmbu308gr",
    "elecom-m-k6urbk-rs",
    "elecom-m-xgl30ubskabk",
    "elecom-m-y8ubbk",
    "lad-weather-lad017",
    "lad-weather-lad024",
    "logicool-g203-bk",
    "logicool-m240gr",
    "logicool-m650mgr",
    "pcastore-mini-mouse-10002930",
    "salvatore-marra-sm16110",
    "sanwa-400-ma096",
    "sanwa-400-ma124bk",
    "sanwa-400-mawbt207",
    "sanwa-direct-800-led079",
    "seiko-prospex-sbej029",
    "spqr-ventuno-pr",
    "ugreen-45418-laptop-stand",
    "wasser27-led-desk-light",
    "wasser39-led-clamp-light",
    "wasser90-led-clamp-light"
  ]
};
export function isAdMaterialHeld(source: string, slug: string) {
  return reviewHolds[source]?.includes(slug) ?? false;
}
export function reviewMaterial<T extends string | undefined>(source: string, slug: string, material: T): T | undefined {
  return isAdMaterialHeld(source, slug) ? undefined : material;
}
export function hasAdMaterialReviewHold(slug: string) {
  return Object.values(reviewHolds).some((items) => items.includes(slug));
}
