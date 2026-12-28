"use client";

import { isAdMaterialHeld } from "@/content/ad-material-review";
import { useEffect, useState } from "react";
import { commercialEnabled } from "@/lib/commercial-environment";
import { trialAdMaterials, type TrialProductId } from "@/content/trial-ad-materials-20261225";
import type { Locale } from "@/content/i18n/config";
import { MoshimoOfficialMaterial } from "@/components/MoshimoOfficialMaterial";
import { RoundupMoshimoPurchase } from "./RoundupMoshimoPurchase";
import { trackAffiliateClick, type AffiliateClickContext } from "@/lib/analytics";

const labels = {
  ja: { product:"商品を見る", preview:"商品写真・確認用（広告無効）", live:"PR｜商品写真から販売元へ", inactive:"プレビューのため購入リンク無効" },
  en: { product:"View product", preview:"Product photo for review (advertising disabled)", live:"Ad · Product photo links to seller", inactive:"Purchase link disabled in preview" },
  ko: { product:"상품 보기", preview:"검토용 제품 사진(광고 비활성)", live:"광고 · 사진에서 판매처로", inactive:"미리보기에서 구매 링크 비활성" },
  zh: { product:"查看商品", preview:"商品图片仅供确认（广告已关闭）", live:"广告 · 商品图片链接至销售方", inactive:"预览中购买链接已关闭" },
} as const;

export function TrialProductAd({ id, locale, name, placement, productionBuild, tracking }: {
  id: string; locale: Locale; name: string; placement: "photo" | "purchase";
  productionBuild: boolean; tracking: AffiliateClickContext;
}) {
  const [live,setLive] = useState(false);
  const [fixture,setFixture] = useState(false);
  useEffect(() => {
    // Real markup is never inserted in SSR, preview deployments or local testing.
    // Enable only in the approved Vercel production build on the registered domain.
    setLive(productionBuild && commercialEnabled());
    // Private local QA fixtures are not part of the deployment patch.
    setFixture(process.env.NEXT_PUBLIC_R13_TRIAL_LOCAL_PREVIEW === "1" &&
      ["localhost","127.0.0.1"].includes(window.location.hostname));
  },[productionBuild]);
  const material = trialAdMaterials[id as TrialProductId];
  if (!material) return null;
  const label = labels[locale];
  // Independent editorial figures replace merchant photos whose reuse permission
  // could not be established. Preserve the separate issued purchase URL.
  if (material.network === "a8" && placement === "photo") {
    const caption = { ja: "編集部の仕様図（商品写真ではありません）", en: "Editorial specification graphic (not a product photo)", ko: "편집부 사양 안내 그림(제품 사진 아님)", zh: "编辑部规格图（非商品照片）" }[locale];
    return <div className="roundup-official-ad">
      <div className="roundup-official-ad__asset">
        <img src={"/images/articles/"+id+"-editorial.svg"} alt={name+" — "+caption} width={400} height={400} style={{maxWidth:"100%",height:"auto",margin:"0 auto"}} />
      </div>
      <p>{caption}</p>
    </div>;
  }

  if (isAdMaterialHeld(placement === "purchase" && material.network === "moshimo" ? "trialAdMaterials (original before permitted label substitution)" : "trialAdMaterials",id)) {
    if (placement === "purchase") return null;
    return <div className="roundup-official-ad"><p>{name}</p></div>;
  }
  if (!live) {
    if (placement === "purchase") return (
      <div className="roundup-purchase-ad trial-inert-purchase">
        <button type="button" className="cta-button cta-button--inline" disabled title={label.inactive}>{label.product}</button>
      </div>
    );
    return (
      <div className="roundup-official-ad trial-inert-photo">
        <div className="roundup-official-ad__asset">
          {fixture ? <img src={"/__trial_preview/"+material.imageFile} alt={name+" — "+label.preview} style={{maxWidth:"100%",maxHeight:300,objectFit:"contain",margin:"0 auto",width:"auto",height:"auto"}} />
            : <div aria-label={name} style={{display:"grid",placeItems:"center",minHeight:180,background:"#1c1c1c",padding:24}}>{name}</div>}
        </div>
        <p>{label.preview}</p>
      </div>
    );
  }
  if (material.network === "moshimo") {
    if (placement === "photo") return <MoshimoOfficialMaterial html={material.imageHtml} label={label.live} tracking={tracking} />;
    // The official Moshimo product-link generator expressly permits changing
    // the visible text. All other issued markup, including its pixel, stays intact.
    const html = material.textHtmlOriginal.replace(/>([^<]*)<\/a>/,">"+label.product+"</a>");
    return <RoundupMoshimoPurchase slug={id} locale={locale} officialHtml={html} materialSource="trialAdMaterials (original before permitted label substitution)" tracking={tracking} />;
  }
  // Issued A8 purchase URL remains separate from the independent figure.
  const click = () => trackAffiliateClick(material.link,tracking);
  return <div className="roundup-purchase-ad"><a href={material.link} target="_blank" rel="nofollow sponsored" onClick={click}>{label.product}</a></div>;
}
