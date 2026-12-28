"use client";

import { useCommercialEnabled } from "@/lib/use-commercial";
import { commercialLabels } from "./CommercialPreview";
import type { Locale } from "@/content/i18n/config";
import { verifiedMoshimoPurchases } from "@/content/moshimo-verified-purchases";
import { getAffiliateUrl } from "@/content/affiliate-links";
import { purchaseLabel, storeLabel, issuedTextLabel } from "@/lib/commerce-presentation";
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
  const officialHtml = verifiedMoshimoPurchases[slug]?.[locale];
  const saleLabel = purchaseLabel(officialHtml ?? href,locale);
  if (!enabled) return officialHtml
    ? <div className={`commerce-issued-action ${className ?? ""}`}><span className="commerce-store">{storeLabel(officialHtml,locale)}</span><button type="button" disabled className="cta-button commerce-primary" title={commercialLabels[locale].preview}>{issuedTextLabel(officialHtml,locale)}</button></div>
    : <button type="button" disabled className={`cta-button commerce-primary ${className ?? ""}`} title={commercialLabels[locale].preview}>{saleLabel}</button>;
  if (officialHtml) return <div className={`commerce-issued-action ${className ?? ""}`}><span className="commerce-store">{storeLabel(officialHtml,locale)}</span><div className="verified-purchase-material commerce-primary" onClick={tracking ? (event) => {
    if (event.target instanceof Element && event.target.closest("a")) trackAffiliateClick(href, tracking);
  } : undefined} dangerouslySetInnerHTML={{ __html: officialHtml }} /></div>;
  const isMoshimo = href.startsWith("//af.moshimo.com/");

  return (
    <a
      href={href}
      className={`cta-button commerce-primary ${className ?? ""}`}
      target="_blank"
      // Moshimo's provided code expects the referrer; `noreferrer` would suppress it.
      rel={isMoshimo ? "nofollow sponsored noopener" : "sponsored noopener noreferrer"}
      referrerPolicy={isMoshimo ? "no-referrer-when-downgrade" : undefined}
      onClick={tracking ? () => trackAffiliateClick(href, tracking) : undefined}
    >
      {saleLabel}
    </a>
  );
}
