import { hasAdMaterialReviewHold } from "@/content/ad-material-review";
import { pausedPurchases, pausedComparisonPurchases } from "@/content/purchase-availability";
import type { Locale } from "@/content/i18n/config";
const messages = {
  ja: { conditionsUnconfirmed:"広告掲載条件を再確認中のため、購入リンクを一時停止しています。", ended:"広告提携が終了したため、購入リンクを掲載していません。", unavailable:"以前の販売先が利用できないため、購入リンクを掲載していません。", outOfStock:"確認時点で販売先が在庫切れのため、購入リンクを掲載していません。", reference:"メーカー・販売元の参照情報（広告ではありません）" },
  en: { conditionsUnconfirmed:"The purchase link is paused while the advertising terms are being reviewed.", ended:"The advertising partnership ended; the purchase link has been removed.", unavailable:"The previous seller page is unavailable; the purchase link has been removed.", outOfStock:"The seller was out of stock when checked; the purchase link has been removed.", reference:"Manufacturer or seller reference (not an ad)" },
  ko: { conditionsUnconfirmed:"광고 게재 조건을 다시 확인하는 동안 구매 링크를 일시 중단합니다.", ended:"광고 제휴가 종료되어 구매 링크를 삭제했습니다.", unavailable:"기존 판매 페이지를 사용할 수 없어 구매 링크를 삭제했습니다.", outOfStock:"확인 시 판매처에 재고가 없어 구매 링크를 삭제했습니다.", reference:"제조사·판매처 참고 정보(광고 아님)" },
  zh: { conditionsUnconfirmed:"正在重新核实广告发布条件，购买链接暂时停用。", ended:"广告合作已结束，购买链接已移除。", unavailable:"原销售页面已无法使用，购买链接已移除。", outOfStock:"核实时销售方缺货，购买链接已移除。", reference:"制造商或销售方参考信息（非广告）" },
} as const;
export function PurchaseStatus({ slug, locale, articleSlug }: { slug: string; locale: Locale; articleSlug?: string }) {
  const status = pausedPurchases[slug] ?? (articleSlug ? pausedComparisonPurchases[articleSlug]?.[slug] : undefined);
  if (!status) {
    if (!hasAdMaterialReviewHold(slug)) return null;
    const holdNote = {ja:"一部の広告素材は掲載条件を再確認中のため表示を見合わせています。",en:"Some advertising materials are withheld while publication terms are being reviewed.",ko:"일부 광고 소재는 게재 조건을 다시 확인하는 동안 표시하지 않습니다.",zh:"部分广告素材正在重新核实发布条件，暂不展示。"}[locale];
    return <p className="purchase-status" data-material-review-hold>{holdNote}</p>;
  }
  return <div className="purchase-status" data-purchase-status={status.reason}>
    <p>{messages[locale][status.reason]}</p>
    {"reference" in status && status.reference && <a href={status.reference} target="_blank" rel="noopener noreferrer">{messages[locale].reference}</a>}
  </div>;
}
