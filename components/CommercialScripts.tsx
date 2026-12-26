"use client";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { useCommercialEnabled } from "@/lib/use-commercial";

export function CommercialScripts() {
  const enabled = useCommercialEnabled();
  if (!enabled) return null;
  return <>
    <Script id="r13-adsense" async strategy="afterInteractive"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2686187361737003"
      crossOrigin="anonymous" />
    <GoogleAnalytics gaId="G-P1CXMVNL4C" />
  </>;
}
