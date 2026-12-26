import type { Locale } from "@/content/i18n/config";
export const commercialLabels = {
  ja: { preview: "確認用・広告無効", blocked: "購入リンクは現在掲載していません", product: "商品を見る", photo: "商品写真は確認用表示です" },
  en: { preview: "Review only · advertising disabled", blocked: "Purchase link currently unavailable", product: "View product", photo: "Product photo omitted for review" },
  ko: { preview: "검토용 · 광고 비활성", blocked: "현재 구매 링크를 제공하지 않습니다", product: "상품 보기", photo: "검토용 상품 사진 표시" },
  zh: { preview: "仅供确认・广告已关闭", blocked: "当前不提供购买链接", product: "查看商品", photo: "商品图片仅供确认" },
} as const;

export function CommercialPreview({ locale = "ja", name, image }: { locale?: Locale; name?: string; image?: string }) {
  const safeImage = image?.startsWith("/images/") && !image.startsWith("//");
  return <div className="commercial-preview-media" data-commercial-preview>
    {safeImage ? <img src={image} alt={name ?? ""} /> : <span>{name ?? commercialLabels[locale].photo}</span>}
    <small>{commercialLabels[locale].preview}</small>
  </div>;
}
