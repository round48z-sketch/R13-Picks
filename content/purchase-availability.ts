// Manual evidence from direct seller pages checked 2026-12-25/27.
// No replacement CTA until the exact product and approved ad are verified.
// The article, its permanent URL, and its editorial photos remain in place.
export const pausedPurchases: Record<string, { reason: "ended" | "unavailable" | "outOfStock" | "conditionsUnconfirmed"; reference?: string }> = {
  // 2026-12-27 repeated inaccessible or inconclusive seller stock; do not claim sold out.
  // 2026-12-27: old SM15116 bundle item-51720 could not be reconfirmed; search returned a different item.
  "salvatore-marra-sm15116": { reason: "conditionsUnconfirmed" },
  "acer-nitro-16s-ai-an16s-61-f93z57t": { reason: "conditionsUnconfirmed" },
  "tamas-te015": { reason: "conditionsUnconfirmed" },
  "tamas-pr-wc64": { reason: "conditionsUnconfirmed" },
  "tamas-pr-ap160uc3": { reason: "conditionsUnconfirmed" },
  "tamas-pr-apc265c": { reason: "conditionsUnconfirmed" },
  // Seller explicitly warns that the conformity mark is absent; do not promote Japan use.
  "wayetto-wtms0001": { reason: "conditionsUnconfirmed" },
  // Manufacturer exact model page lists discontinued; retail stock and approved material not yet reconfirmed.
  // Same JAN at manufacturer/store, but saved Moshimo original did not match exact seller/item.
  // Manufacturer Japanese product table conflicts with the official retailer electrical data.
  "ugreen-nexode-65w-35530": { reason: "conditionsUnconfirmed", reference: "https://item.rakuten.co.jp/ugreen-gear/35530/" },
  "elecom-ec-ac8565wh-65w-charger": { reason: "conditionsUnconfirmed", reference: "https://www.elecom.co.jp/products/EC-AC8565WH.html" },
  "elecom-mpa-accp20wf": { reason: "conditionsUnconfirmed", reference: "https://www.elecom.co.jp/products/MPA-ACCP20WF.html" },
  // A8 program detail 2026-12-27 limits Re・De destination to /collections/rede.
  // GTRacing program lists gtracing.jp; current CH488 seller is jp.gtplayer.com.
  "gtplayer-ch488": { reason: "conditionsUnconfirmed" },
  "rede-suhada": { reason: "conditionsUnconfirmed" },
  "rede-hairstraight": { reason: "conditionsUnconfirmed" },
  "rede-hairdry-plus": { reason: "conditionsUnconfirmed" },
  // Direct seller page showed out-of-stock on 2026-12-27.
  "tamas-tbs86k": { reason: "outOfStock" },
  // Legacy ad landing page combines models; exact Kitamura ad found, retailer inventory not established.
  "coach-perry-14503258": { reason: "conditionsUnconfirmed", reference: "https://item.rakuten.co.jp/nanaple/14503258/" },
  "self-reflection-moon-to-moon": { reason: "outOfStock" },
  "epeios-okare-pulse": { reason: "ended", reference: "https://epeios.jp/products/okare_pulse" },
  "rgb-wired-gaming-mouse02": { reason: "unavailable" },
  "nec-mobile-silver-refurbished": { reason: "outOfStock" },
  // COFO manufacturer and retailer list materially different dimensions and lumbar support (12/27).
  "cofo-chair-lite": { reason: "conditionsUnconfirmed", reference: "https://cofo.jp/collections/chair/products/cofo-chair-lite" },
  "edifier-comfo-q": { reason: "outOfStock", reference: "https://www.edifier.jp/products/comfo-q" },
};

// Only the separate Rakuten destinations in this comparison showed out-of-stock.
// The single-product Acer seller is separate: do not pause it on this evidence.
export const pausedComparisonPurchases: Record<string, Record<string, { reason: "outOfStock" }>> = {
  // Former Rakuten routes remain retired. The comparison now uses separately verified Japanese Acer A8 free URLs.
};
