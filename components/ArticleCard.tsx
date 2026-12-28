import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/articles";
import type { Locale } from "@/content/i18n/config";
import { getUi } from "@/content/i18n/ui";
import { getArticleCategory, formatDate } from "@/lib/articles";
import { localizePath } from "@/lib/i18n/path";
import { listingPhoto } from "@/lib/media-presentation";
import { localeIntl } from "@/content/i18n/config";
export function ArticleCard({article,locale="ja"}:{article:Article;locale?:Locale}) {
  const category = getArticleCategory(article);
  const ui = getUi(locale);
  const photo = listingPhoto(article,locale);
  const guide = article.layout === "roundup";
  const kind = guide ? {ja:"特集・比較",en:"Buying guide",ko:"특집·비교",zh:"专题·对比"}[locale] : {ja:"商品ガイド",en:"Product guide",ko:"제품 가이드",zh:"产品指南"}[locale];
  return <article className={`article-card media-card ${guide?"media-card--guide":"media-card--product"} ${photo?"":"media-card--text"}`}>
    <Link href={localizePath(`/picks/${article.slug}`,locale)} className="article-card__link">
      {photo && <div className="article-card__image media-card__photo">
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 680px) 94vw, (max-width: 1024px) 45vw, 360px" style={{objectFit:guide?"cover":"contain"}}/>
        {guide && <small className="media-card__image-label">{({ja:"イメージ",en:"Illustration",ko:"이미지",zh:"示意图"})[locale]}</small>}
      </div>}
      <div className="article-card__body">
        <p className="eyebrow">{category?.name} <span className="media-separator">/</span> {kind}</p>
        <h3>{article.title}</h3><p>{article.excerpt}</p>
        <div className="media-card__foot"><time dateTime={article.publishedAt}>{formatDate(article.publishedAt,localeIntl[locale])}</time><span className="text-link">{ui.readMore} ↗</span></div>
      </div>
    </Link>
  </article>;
}
