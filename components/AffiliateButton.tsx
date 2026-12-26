"use client";

import { useCommercialEnabled } from "@/lib/use-commercial";
import { commercialLabels } from "./CommercialPreview";
import type { Locale } from "@/content/i18n/config";
import { verifiedMoshimoPurchases } from "@/content/moshimo-verified-purchases";
import { getAffiliateUrl } from "@/content/affiliate-links";
import { trackAffiliateClick, type AffiliateClickContext } from "@/lib/analytics";

type AffiliateButtonProps = {
  slug: string;
  label: string;
  className?: string;
  tracking?: AffiliateClickContext;
};

export function AffiliateButton({ slug, label, className, tracking }: AffiliateButtonProps) {
  const enabled = useCommercialEnabled();
  const href = getAffiliateUrl(slug);
  if (!href) return null;
  const locale = (tracking?.language ?? "ja") as Locale;
  if (!enabled) return <button type="button" disabled className={`cta-button ${className ?? ""}`} title={commercialLabels[locale].preview}>{label}</button>;
  const officialHtml = verifiedMoshimoPurchases[slug]?.[locale];
  if (officialHtml) return <div className={`verified-purchase-material ${className ?? ""}`} onClick={tracking ? (event) => {
    if (event.target instanceof Element && event.target.closest("a")) trackAffiliateClick(href, tracking);
  } : undefined} dangerouslySetInnerHTML={{ __html: officialHtml }} />;
  const isMoshimo = href.startsWith("//af.moshimo.com/");

  return (
    <a
      href={href}
      className={`cta-button ${className ?? ""}`}
      target="_blank"
      // Moshimo's provided code expects the referrer; `noreferrer` would suppress it.
      rel={isMoshimo ? "nofollow sponsored noopener" : "sponsored noopener noreferrer"}
      referrerPolicy={isMoshimo ? "no-referrer-when-downgrade" : undefined}
      onClick={tracking ? () => trackAffiliateClick(href, tracking) : undefined}
    >
      {label}
    </a>
  );
}
