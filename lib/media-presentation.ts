import type { Article, ArticleImage } from "@/content/articles";
import type { Locale } from "@/content/i18n/config";
import { getGuideEditorialPhoto, guidePhotoCaption } from "@/content/guide-editorial-photos";

// An independent product image is not interchangeable with an affiliate ad.
// Add a record only when the source and reuse permission for *this placement*
// have been confirmed. Official ad snippets stay in their original components.
const independentProductPhotos: Record<string, ArticleImage> = {
  "gluck-sonne-coin-necklace": {
    src: "/images/articles/gluck-sonne-coin-necklace.jpg",
    alt: "GLUCK Sonne Coin necklace",
    width: 1500,
    height: 1875,
  },
};
export function productPhoto(slug: string) { return independentProductPhotos[slug]; }

export const brandShareImage: ArticleImage = {
  src: "/images/home/editorial-media-hero.jpg", width: 1800, height: 600,
  alt: "R13 Picks editorial lifestyle imagery",
};

export function guideCover(article: Article, locale: Locale) {
  if (article.layout !== "roundup") return undefined;
  const approved = getGuideEditorialPhoto(article.slug, locale);
  if (approved) return approved;
  // The other existing comparison feature covers were produced as editorial
  // concepts for the guide, never individual product photographs.
  const existing = article.heroImage ?? article.image;
  return existing.src.startsWith("/images/articles/") && /\.jpe?g$/i.test(existing.src)
    ? { ...existing, alt: guidePhotoCaption[locale], position: "center" }
    : { ...brandShareImage, alt: guidePhotoCaption[locale], position: "center" };
}
export function listingPhoto(article: Article, locale: Locale) {
  return article.layout === "roundup" ? guideCover(article, locale) : productPhoto(article.slug);
}
export function metadataPhoto(article: Article, locale: Locale): ArticleImage {
  return listingPhoto(article, locale) ?? brandShareImage;
}
