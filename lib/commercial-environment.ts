// Build-time flag is set exclusively by next.config.ts from Vercel's system variable.
// A production-build flag alone is not sufficient: the exact registered origin is required.
export function isCommercialOrigin(build: boolean, origin?: string): boolean {
  return build && origin === "https://r13-picks.com";
}
export function commercialEnabled(): boolean {
  return isCommercialOrigin(
    process.env.NEXT_PUBLIC_R13_PRODUCTION_BUILD === "true",
    typeof window === "undefined" ? undefined : window.location.origin,
  );
}
