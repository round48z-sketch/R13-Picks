"use client";

import { purchaseLabel,storeLabel,issuedTextLabel } from "@/lib/commerce-presentation";
import { isAdMaterialHeld } from "@/content/ad-material-review";
import { useCommercialEnabled } from "@/lib/use-commercial";
import { commercialLabels } from "@/components/CommercialPreview";
import type { MouseEvent } from "react";
import type { Locale } from "@/content/i18n/config";
import { trackAffiliateClick, type AffiliateClickContext } from "@/lib/analytics";

// Official Moshimo Rakuten "どこでもリンク" source, generated individually for
// each of the five products and four languages on 2026-12-22.
// Keep the entire issued HTML (including its impression pixel) unchanged.
const purchaseMaterials: Record<string, Record<Locale, string>> = {
  "ugreen-45418-laptop-stand": {
    "ja": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fugreen-gear%2F45418%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>商品を見る</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "en": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fugreen-gear%2F45418%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>View product</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "ko": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fugreen-gear%2F45418%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>상품 보기</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "zh": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fugreen-gear%2F45418%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>查看商品</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">"
  },
  "wayetto-wtps0006-laptop-stand": {
    "ja": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fwayetto%2Fwtps0006%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>商品を見る</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "en": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fwayetto%2Fwtps0006%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>View product</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "ko": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fwayetto%2Fwtps0006%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>상품 보기</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "zh": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fwayetto%2Fwtps0006%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>查看商品</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">"
  },
  "wasser39-led-clamp-light": {
    "ja": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Frennkou-syouji%2Fwasser39%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>商品を見る</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "en": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Frennkou-syouji%2Fwasser39%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>View product</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "ko": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Frennkou-syouji%2Fwasser39%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>상품 보기</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "zh": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Frennkou-syouji%2Fwasser39%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>查看商品</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">"
  },
  "wasser90-led-clamp-light": {
    "ja": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Frennkou-syouji%2Fwasser90%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>商品を見る</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "en": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Frennkou-syouji%2Fwasser90%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>View product</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "ko": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Frennkou-syouji%2Fwasser90%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>상품 보기</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "zh": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Frennkou-syouji%2Fwasser90%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>查看商品</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">"
  },
  "atrise-y0662-led-desk-light": {
    "ja": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fauc-risecreation%2Fy0662%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>商品を見る</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "en": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fauc-risecreation%2Fy0662%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>View product</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "ko": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fauc-risecreation%2Fy0662%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>상품 보기</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "zh": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fauc-risecreation%2Fy0662%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>查看商品</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">"
  }
};

export function RoundupMoshimoPurchase({ slug, locale, tracking, officialHtml, materialSource = "RoundupMoshimoPurchase" }: {
  slug: string;
  locale: Locale;
  officialHtml?: string;
  materialSource?: string;
  tracking: AffiliateClickContext;
}) {
  const enabled = useCommercialEnabled();
  // Do not fall back across evidence sources. A night/trial slot without its own approved material stays empty.
  const html = officialHtml ?? (materialSource === "RoundupMoshimoPurchase" ? purchaseMaterials[slug]?.[locale] : undefined);
  if (!html || isAdMaterialHeld(materialSource,slug)) return null;
  if (!enabled) return <div className="commerce-issued-action"><span className="commerce-store">{storeLabel(html,locale)}</span><div className="roundup-purchase-ad"><button type="button" disabled className="cta-button cta-button--inline commerce-primary" title={commercialLabels[locale].preview}>{issuedTextLabel(html,locale)}</button></div></div>;
  function onClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest("a");
    if (link && (link.hostname === "af.moshimo.com" || link.hostname === "px.a8.net")) trackAffiliateClick(link.href, tracking);
  }
  return <div className="commerce-issued-action"><span className="commerce-store">{storeLabel(html,locale)}</span><div className="roundup-purchase-ad commerce-primary" onClick={onClick}
    dangerouslySetInnerHTML={{ __html: html }} /></div>;
}
