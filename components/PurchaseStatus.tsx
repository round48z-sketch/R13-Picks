import { pausedPurchases, pausedComparisonPurchases } from "@/content/purchase-availability";
import type { Locale } from "@/content/i18n/config";
const messages = {
  ja: { conditionsUnconfirmed:"広告掲載条件を再確認中のため、購入リンクを一時停止しています。", ended:"広告提携が終了したため、購入リンクを掲載していません。", unavailable:"以前の販売先が利用できないため、購入リンクを掲載していません。", outOfStock:"確認時点で販売先が在庫切れのため、購入リンクを掲載していません。", reference:"メーカー公式情報（広告ではありません）" },
  en: { conditionsUnconfirmed:"The purchase link is paused while the advertising terms are being reviewed.", ended:"The advertising partnership ended; the purchase link has been removed.", unavailable:"The previous seller page is unavailable; the purchase link has been removed.", outOfStock:"The seller was out of stock when checked; the purchase link has been removed.", reference:"Manufacturer information (not an ad)" },
  ko: { conditionsUnconfirmed:"광고 게재 조건을 다시 확인하는 동안 구매 링크를 일시 중단합니다.", ended:"광고 제휴가 종료되어 구매 링크를 삭제했습니다.", unavailable:"기존 판매 페이지를 사용할 수 없어 구매 링크를 삭제했습니다.", outOfStock:"확인 시 판매처에 재고가 없어 구매 링크를 삭제했습니다.", reference:"제조사 공식 정보(광고 아님)" },
  zh: { conditionsUnconfirmed:"正在重新核实广告发布条件，购买链接暂时停用。", ended:"广告合作已结束，购买链接已移除。", unavailable:"原销售页面已无法使用，购买链接已移除。", outOfStock:"核实时销售方缺货，购买链接已移除。", reference:"制造商官方信息（非广告）" },
} as const;
export function PurchaseStatus({ slug, locale, articleSlug }: { slug: string; locale: Locale; articleSlug?: string }) {
  const status = pausedPurchases[slug] ?? (articleSlug ? pausedComparisonPurchases[articleSlug]?.[slug] : undefined);
  if (!status) return null;
  return <div className="purchase-status" data-purchase-status={status.reason}>
    <p>{messages[locale][status.reason]}</p>
    {"reference" in status && status.reference && <a href={status.reference} target="_blank" rel="noopener noreferrer">{messages[locale].reference}</a>}
  </div>;
}
