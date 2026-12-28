import { getAdditionalOfficialImage } from "@/content/official-image-additions-20261228";
import { commerceUi } from "@/lib/commerce-presentation";
import { productPhoto, metadataPhoto } from "@/lib/media-presentation";
import { MediaSidebar, MediaBreadcrumb, mediaCopy } from "@/components/MediaEditorial";
import { EditorialAlternativeGuides } from "@/components/EditorialAlternativeGuides";
import { getShareImagePath } from "@/lib/editorial-image";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { A8ProductLink } from "@/components/A8ProductLink";
import { AdSlot } from "@/components/AdSlot";
import { PurchaseStatus } from "@/components/PurchaseStatus";
import { pausedPurchases } from "@/content/purchase-availability";
import { commercialLabels } from "@/components/CommercialPreview";
import { AffiliateButton } from "@/components/AffiliateButton";
import { RelatedArticles } from "@/components/RelatedArticles";
import { RoundupArticleView } from "@/components/views/RoundupArticleView";
import { getAffiliateUrl } from "@/content/affiliate-links";
import { getA8ProductLinkHtml } from "@/content/a8-product-links";
import { getMoshimoProductLinkHtml } from "@/content/moshimo-product-links";
import type { Locale } from "@/content/i18n/config";
import { getSiteUrl, siteConfig } from "@/content/site";
import { getUi } from "@/content/i18n/ui";
import {
  getArticleBySlug,
  getArticleCategory,
  getArticleHero,
  getRelatedArticles,
} from "@/lib/articles";
import { localizeArticle } from "@/lib/i18n/articles";
import { localizePath } from "@/lib/i18n/path";

export function ArticleView({ slug, locale }: { slug: string; locale: Locale }) {
  const base = getArticleBySlug(slug);
  if (!base) {
    notFound();
  }

  const article = localizeArticle(base, locale);
  const ui = getUi(locale);
  const category = getArticleCategory(article);
  const related = getRelatedArticles(article, Math.max(2, base.relatedSlugs?.length ?? 0)).map((item) => localizeArticle(item, locale));
  const hero = metadataPhoto(article,locale);
  const actualPhoto = productPhoto(article.slug);
  const c=mediaCopy[locale];
  const commerce = commerceUi[locale];
  const hasPurchase = !article.hideAffiliateCta && Boolean(getAffiliateUrl(article.slug));
  const sonyNotice = {"ja": ["購入前のメーカーお知らせ", "ソニーは一部製造番号のWH-ULT900Nでヘッドバンド回転軸に割れが生じることがあると案内しています。該当する事象が発生した対象製造番号の製品は、2028年1月31日まで無償修理対象です（2026年12月8日更新）。購入前に製造番号・対応条件を販売元と公式案内でご確認ください。", "ソニー公式：対象製造番号と修理条件"], "en": ["Manufacturer notice before purchasing", "Sony reports that some WH-ULT900N serial numbers may develop a crack at the headband swivel. Affected serial-number units exhibiting the specified issue are eligible for free repair through January 31, 2028 (updated December 8, 2026). Check the serial number and conditions with the seller and Sony Japan before buying.", "Sony Japan: affected serial numbers and repair conditions"], "ko": ["구매 전 제조사 공지", "Sony는 일부 WH-ULT900N 제조번호 제품의 헤드밴드 회전축에 균열이 생길 수 있다고 안내했습니다. 해당 증상이 발생한 대상 제조번호 제품은 2028년 1월 31일까지 무상 수리 대상입니다(2026년 12월 8일 갱신). 구매 전 판매처와 일본 Sony 공식 안내에서 제조번호 및 조건을 확인하세요.", "Sony 일본 공식: 대상 제조번호 및 수리 조건"], "zh": ["购买前的厂商公告", "索尼提示，部分序列号的 WH-ULT900N 头带转轴可能出现裂纹。符合指定序列号且出现该问题的产品可在2028年1月31日前免费维修（2026年12月8日更新）。购买前请向销售方并参照索尼日本官方公告确认序列号及维修条件。", "索尼日本官方：涉及序列号与维修条件"]}[locale];
  const singleA8 = getA8ProductLinkHtml(article.slug);
  const oldImageHtml = singleA8 ?? getMoshimoProductLinkHtml(article.slug);
  const freshImageHtml = !oldImageHtml ? getAdditionalOfficialImage(article.slug) : undefined;
  const a8ProductLinkHtml = oldImageHtml ?? freshImageHtml;

  if (article.layout === "roundup") {
    return (
      <RoundupArticleView
        article={article}
        locale={locale}
        category={category}
        related={related}
      />
    );
  }

  const url = `${getSiteUrl()}${localizePath(`/picks/${article.slug}`, locale)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: [getShareImagePath(hero.src).startsWith("http") ? getShareImagePath(hero.src) : `${getSiteUrl()}${getShareImagePath(hero.src)}`],
    datePublished: article.publishedAt,
    mainEntityOfPage: url,
    inLanguage: locale === "zh" ? "zh-CN" : locale,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  return (
    <div className="media-container media-detail"><MediaBreadcrumb locale={locale} category={article.category} title={article.productName}/><div className="media-layout media-layout--detail"><article className="article-page media-single">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="narrow article-head">
        <p className="eyebrow">
          {category ? (
            <Link href={localizePath(`/category/${category.slug}`, locale)}>{category.name}</Link>
          ) : null}
        </p>
        <h1>{article.title}</h1><p className="media-article-date"><time dateTime={article.publishedAt}>{article.publishedAt}</time> · {c.products}</p>
        <p className="pr-note">{pausedPurchases[article.slug] ? commercialLabels[locale].blocked : ui.prNote}</p>
      </div>

      <div className="media-single-lead">
        {actualPhoto && <figure className="media-actual-photo"><Image src={actualPhoto.src} alt={actualPhoto.alt} width={actualPhoto.width} height={actualPhoto.height} sizes="(max-width: 720px) 100vw, 340px" /></figure>}
        {a8ProductLinkHtml && <div className="media-official-product" data-product-photo-slot={article.slug} data-photo-source={freshImageHtml?(freshImageHtml.includes("a8adscript")?"new-a8":"new-moshimo"):singleA8?"single-a8":"single-moshimo"}><p className="commerce-photo-caption">{commerce.photo}</p><A8ProductLink html={a8ProductLinkHtml} locale={locale} name={article.productName ?? article.title} /></div>}
        <div className="media-single-lead__copy">
          <p className="article-intro">{article.intro}</p>
          {article.points.length>0&&<div className="media-toc"><strong>{c.contents}</strong><ul>{article.points.slice(0,3).map(point=><li key={point}>{point}</li>)}</ul></div>}
        {hasPurchase ? (
          <div className="article-cta commerce-single-action" id="purchase">
            <AffiliateButton
              slug={article.slug}
              label={article.ctaLabel}
              tracking={{
                articleSlug: article.slug,
                articleTitle: article.title,
                productName: article.productName,
                category: article.category,
                language: locale,
              }}
            />
            <small className="commerce-price-note">{commerce.availability}</small>
          </div>
        ) : null}

        </div>
      </div>

      <div className="narrow article-body">
        <AdSlot />

        {article.points.length > 0 ? (
          <>
            <h2>{article.pointsTitle ?? ui.featuresFallback}</h2>
            <ul>
              {article.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </>
        ) : null}

        {article.design ? (
          <>
            <h2>{ui.designTitle}</h2>
            <p>{article.design}</p>
          </>
        ) : null}

        {article.sections?.map((section) => (
          <div key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </div>
        ))}

        {article.pairing ? (
          <>
            <h2>{ui.pairingTitle}</h2>
            <p>{article.pairing}</p>
          </>
        ) : null}

        {article.recommendedFor.length > 0 ? (
          <>
            <h2>{article.recommendedTitle ?? ui.recommendedFallback}</h2>
            <ul>
              {article.recommendedFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}

        {article.scenes ? (
          <>
            <h2>{ui.scenesTitle}</h2>
            <ul>
              {article.scenes.map((scene) => (
                <li key={scene}>{scene}</li>
              ))}
            </ul>
          </>
        ) : null}

        {article.summary ? (
          <>
            <h2>{ui.summaryTitle}</h2>
            <p>{article.summary}</p>
          </>
        ) : null}

        {article.slug === "sony-ult-wear" && <section><h2>{sonyNotice[0]}</h2><p>{sonyNotice[1]}</p><p><a href="https://www.sony.jp/headphone/info/20250123.html" target="_blank" rel="noopener noreferrer">{sonyNotice[2]}</a></p></section>}
        {article.sourceLinks?.length ? <section><h2>{{ja:"確認した公式仕様・販売ページ",en:"Official specifications and seller",ko:"공식 사양 및 판매 페이지",zh:"官方规格及销售页面"}[locale]}</h2><ul>{article.sourceLinks.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul></section> : null}
        {article.note ? <p>{article.note}</p> : null}

        {hasPurchase && <div className="commerce-bottom-link"><a href="#purchase" className="commerce-return">{commerce.back} ↑</a></div>}

        <PurchaseStatus slug={article.slug} locale={locale} />
        <EditorialAlternativeGuides slug={article.slug} locale={locale} />
        <AdSlot size="rectangle" />
      </div>

      <div className="narrow">
        <RelatedArticles articles={related} locale={locale} />
      </div>
    </article><MediaSidebar locale={locale} exclude={article.slug}/></div></div>
  );
}
