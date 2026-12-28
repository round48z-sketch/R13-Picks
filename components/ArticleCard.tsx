import { getGuideEditorialPhoto, guidePhotoShortLabel } from "@/content/guide-editorial-photos";
import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/articles";
import type { Locale } from "@/content/i18n/config";
import { getUi } from "@/content/i18n/ui";
import { getArticleCategory, getArticleThumbnail } from "@/lib/articles";
import { localizePath } from "@/lib/i18n/path";

type ArticleCardProps = {
  article: Article;
  locale?: Locale;
};

export function ArticleCard({ article, locale = "ja" }: ArticleCardProps) {
  const category = getArticleCategory(article);
  const ui = getUi(locale);
  const editorialPhoto = getGuideEditorialPhoto(article.slug, locale);
  const thumbnail = editorialPhoto ?? article.guideThumbnailImage ?? getArticleThumbnail(article);
  const isRoundupCollage = !editorialPhoto && (
    Boolean(article.guideThumbnailImage) ||
    article.slug === "beauty-appliances-5-picks" ||
    article.slug === "desk-setup-5-picks" ||
    article.slug === "wireless-earbuds-under-10000" ||
    article.slug === "refurbished-laptops-5-picks");

  return (
    <article className="article-card">
      <Link
        href={localizePath(`/picks/${article.slug}`, locale)}
        className="article-card__link"
      >
        <div
          className={
            isRoundupCollage
              ? "article-card__image article-card__image--roundup-5-thumb"
              : "article-card__image"
          }
        >
          <Image
            src={thumbnail.src}
            alt={thumbnail.alt}
            fill
            sizes="(max-width: 979px) 92vw, 420px"
            unoptimized={thumbnail.src.includes("thumbnail.image.rakuten.co.jp/@0_gold/")}
            style={
              isRoundupCollage
                ? { objectFit: "contain", objectPosition: "center" }
                : { objectFit: "cover", objectPosition: editorialPhoto?.position ?? "center" }
            }
          />
        </div>
        <div className="article-card__body">
          {editorialPhoto && <span className="guide-editorial-photo__label">{guidePhotoShortLabel[locale]}</span>}
          <p className="eyebrow">{category?.name}</p>
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
          <span className="text-link">{ui.readMore}</span>
        </div>
      </Link>
    </article>
  );
}
