"use client";

import { useCommercialEnabled } from "@/lib/use-commercial";
import { CommercialPreview } from "./CommercialPreview";
import type { Locale } from "@/content/i18n/config";
import type { MouseEvent } from "react";
import { trackAffiliateClick, type AffiliateClickContext } from "@/lib/analytics";

/** The supplied HTML remains unchanged; observe clicks without modifying the ad or preventing navigation. */
export function MoshimoOfficialMaterial({ html, label, tracking }: {
  html: string;
  label: string;
  tracking: AffiliateClickContext;
}) {
  const enabled = useCommercialEnabled();
  if (!enabled) return <CommercialPreview locale={tracking.language as Locale} name={tracking.productName} />;
  function onClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest("a");
    if (link?.hostname === "af.moshimo.com") trackAffiliateClick(link.href, tracking);
  }
  return <div aria-label={label} className="roundup-official-ad" onClick={onClick}>
    <div className="roundup-official-ad__asset" dangerouslySetInnerHTML={{ __html: html }} />
    <p>{label}</p>
  </div>;
}
