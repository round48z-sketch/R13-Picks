import type { Locale } from "@/content/i18n/config";

// Parse the destination from the already-issued tracking URL only. Never resolve
// the link over the network and never manufacture a new tracking URL.
export function destinationHost(issuedUrlOrHtml?: string): string | undefined {
  if (!issuedUrlOrHtml) return;
  const raw=issuedUrlOrHtml.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1] ?? issuedUrlOrHtml;
  try {
    const u=new URL(raw.replace(/&amp;/g,"&"),"https://r13-picks.com");
    if (!["px.a8.net","af.moshimo.com"].includes(u.hostname)) return;
    const dest=u.searchParams.get("a8ejpredirect")??u.searchParams.get("url");
    if (!dest) return;
    return new URL(dest).hostname.toLowerCase();
  } catch { return; }
}
type StoreKind="rakuten"|"amazon"|"yahoo"|"official"|"seller";
const officialHosts=new Set(["store.acer.com","brillamico.jp","www.brillamico.jp","oliviaburton.jp","www.oliviaburton.jp","edifier.jp","www.edifier.jp","final-inc.com","www.final-inc.com","switchbot.jp","www.switchbot.jp","flexispot.jp","www.flexispot.jp","life-pocket.jp","www.life-pocket.jp","kinujo.jp","www.kinujo.jp"]);
function kind(host?:string): StoreKind {
  if (host==="item.rakuten.co.jp"||host==="www.rakuten.co.jp"||host==="rakuten.co.jp") return "rakuten";
  if (host==="amazon.co.jp"||host==="www.amazon.co.jp") return "amazon";
  if (host==="store.shopping.yahoo.co.jp"||host==="shopping.yahoo.co.jp") return "yahoo";
  if (host&&officialHosts.has(host)) return "official";
  return "seller";
}
const captions:Record<StoreKind,Record<Locale,string>>={
  rakuten:{ja:"楽天市場で見る",en:"View on Rakuten",ko:"라쿠텐에서 보기",zh:"在乐天市场查看"},
  amazon:{ja:"Amazonで見る",en:"View on Amazon",ko:"아마존에서 보기",zh:"在 Amazon 查看"},
  yahoo:{ja:"Yahoo!ショッピングで見る",en:"View on Yahoo! Shopping",ko:"Yahoo! 쇼핑에서 보기",zh:"在 Yahoo! 购物查看"},
  official:{ja:"公式サイトで見る",en:"View on official site",ko:"공식 사이트에서 보기",zh:"在官方网站查看"},
  seller:{ja:"商品を見る",en:"View product",ko:"상품 보기",zh:"查看商品"},
};
const stores:Record<StoreKind,Record<Locale,string>>={
  rakuten:{ja:"楽天市場",en:"Rakuten",ko:"라쿠텐",zh:"乐天市场"},
  amazon:{ja:"Amazon",en:"Amazon",ko:"Amazon",zh:"Amazon"},
  yahoo:{ja:"Yahoo!ショッピング",en:"Yahoo! Shopping",ko:"Yahoo! 쇼핑",zh:"Yahoo! 购物"},
  official:{ja:"公式サイト",en:"Official store",ko:"공식 사이트",zh:"官方网站"},
  seller:{ja:"販売元",en:"Seller",ko:"판매처",zh:"销售方"},
};
export function purchaseLabel(value:string|undefined, locale:Locale){return captions[kind(destinationHost(value))][locale]}
export function storeLabel(value:string|undefined, locale:Locale){return stores[kind(destinationHost(value))][locale]}
export const commerceUi={
 ja:{photo:"PR｜販売元の正式商品画像",choose:"商品紹介・購入先へ",back:"購入先を確認する",availability:"価格・在庫は販売元でご確認ください",store:"購入先",details:"詳しく見る",independent:"メーカー提供の商品写真"},
 en:{photo:"Ad · Official product image",choose:"Product details & sellers",back:"Check seller",availability:"Check current price and availability with the seller",store:"Seller",details:"Read details",independent:"Manufacturer-provided product photo"},
 ko:{photo:"광고 · 공식 상품 이미지",choose:"제품 소개 및 구매처",back:"구매처 확인",availability:"최신 가격과 재고는 판매처에서 확인하세요",store:"구매처",details:"자세히 보기",independent:"제조사 제공 제품 사진"},
 zh:{photo:"广告 · 正式商品图片",choose:"商品介绍与购买渠道",back:"查看购买渠道",availability:"请在销售方确认最新价格和库存",store:"购买渠道",details:"查看详情",independent:"厂商提供商品图片"}
} as const;
// Preview text of a signed, issued text ad; the actual HTML is never changed.
export function issuedTextLabel(html:string,locale:Locale) {
  const text=html.match(/<a\b[^>]*>([^<]+)<\/a>/i)?.[1]?.trim();
  return text || captions.seller[locale];
}
