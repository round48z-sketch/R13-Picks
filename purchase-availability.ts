// Manual evidence from direct seller pages checked 2026-12-25/27.
// No replacement CTA until the exact product and approved ad are verified.
// The article, its permanent URL, and its editorial photos remain in place.
export const pausedPurchases: Record<string, { reason: "ended" | "unavailable" | "outOfStock"; reference?: string }> = {
  "epeios-okare-pulse": { reason: "ended", reference: "https://epeios.jp/products/okare_pulse" },
  "rgb-wired-gaming-mouse02": { reason: "unavailable" },
  "nec-mobile-silver-refurbished": { reason: "outOfStock" },
  "edifier-comfo-q": { reason: "outOfStock", reference: "https://www.edifier.jp/products/comfo-q" },
};
