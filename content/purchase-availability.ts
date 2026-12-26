// Manual evidence from direct seller pages checked 2026-12-25/27.
// No replacement CTA until the exact product and approved ad are verified.
// The article, its permanent URL, and its editorial photos remain in place.
export const pausedPurchases: Record<string, { reason: "ended" | "unavailable" | "outOfStock" | "conditionsUnconfirmed"; reference?: string }> = {
  // 2026-12-27 repeated inaccessible or inconclusive seller stock; do not claim sold out.
  "acer-vg270s6bmix": { reason: "conditionsUnconfirmed" },
  "acer-extensa-15-ex215-24-a38u": { reason: "conditionsUnconfirmed" },
  "acer-chromebook-315-cb315-7h-h18p": { reason: "conditionsUnconfirmed" },
  "acer-pm161qta1bmiuux": { reason: "conditionsUnconfirmed" },
  "acer-ek271p6bi": { reason: "conditionsUnconfirmed" },
  "acer-ek241ygbmix": { reason: "conditionsUnconfirmed" },
  "acer-nitro-16s-ai-an16s-61-f93z57t": { reason: "conditionsUnconfirmed" },
  "acer-swift-air-16-sfa16-61m-n73y": { reason: "conditionsUnconfirmed" },
  "acer-aspire-lite-15-al15-74p-n76y": { reason: "conditionsUnconfirmed" },
  "tamas-te015": { reason: "conditionsUnconfirmed" },
  "tamas-pr-wc64": { reason: "conditionsUnconfirmed" },
  "tamas-pr-ap160uc3": { reason: "conditionsUnconfirmed" },
  "tamas-pr-apc265c": { reason: "conditionsUnconfirmed" },
  // A8 program detail 2026-12-27 limits Re・De destination to /collections/rede.
  // GTRacing program lists gtracing.jp; current CH488 seller is jp.gtplayer.com.
  "gtplayer-ch488": { reason: "conditionsUnconfirmed" },
  "rede-suhada": { reason: "conditionsUnconfirmed" },
  "rede-hairstraight": { reason: "conditionsUnconfirmed" },
  "rede-hairdry-plus": { reason: "conditionsUnconfirmed" },
  // Direct seller page showed out-of-stock on 2026-12-27.
  "tamas-tbs86k": { reason: "outOfStock" },
  "self-reflection-moon-to-moon": { reason: "outOfStock" },
  "epeios-okare-pulse": { reason: "ended", reference: "https://epeios.jp/products/okare_pulse" },
  "rgb-wired-gaming-mouse02": { reason: "unavailable" },
  "nec-mobile-silver-refurbished": { reason: "outOfStock" },
  "edifier-comfo-q": { reason: "outOfStock", reference: "https://www.edifier.jp/products/comfo-q" },
};

// Only the separate Rakuten destinations in this comparison showed out-of-stock.
// The single-product Acer seller is separate: do not pause it on this evidence.
export const pausedComparisonPurchases: Record<string, Record<string, { reason: "outOfStock" }>> = {
  "monitor-size-24-vs-27": {
    "acer-ek241ygbmix": { reason: "outOfStock" },
    "acer-ek271p6bi": { reason: "outOfStock" },
  },
};
