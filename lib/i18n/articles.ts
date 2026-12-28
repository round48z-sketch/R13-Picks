import { getGuideEditorialPhoto, getProductConceptPhoto } from "@/content/guide-editorial-photos";
import type { Article, RoundupPick } from "@/content/articles";
import type { Locale } from "@/content/i18n/config";
import type { ArticleTranslation, RoundupPickTranslation } from "@/content/i18n/article-types";
import { articleTranslationsEn } from "@/content/i18n/articles-en";
import { articleTranslationsKo } from "@/content/i18n/articles-ko";
import { articleTranslationsZh } from "@/content/i18n/articles-zh";

const translationMaps: Record<Exclude<Locale, "ja">, Record<string, ArticleTranslation>> = {
  en: articleTranslationsEn,
  ko: articleTranslationsKo,
  zh: articleTranslationsZh,
};

function mergeRoundupPicks(
  basePicks: RoundupPick[] | undefined,
  translated: RoundupPickTranslation[] | undefined,
  locale: Exclude<Locale, "ja">,
): RoundupPick[] | undefined {
  if (!translated) {
    return basePicks;
  }
  if (!basePicks) {
    return undefined;
  }

  return translated.map((pick) => {
    const basePick = basePicks.find((item) => item.slug === pick.slug);
    const baseImage = basePick?.image;
    const isEditorialDiagram = baseImage?.src.endsWith("-editorial.svg") || baseImage?.src.endsWith("-rights-26.svg") || baseImage?.src.endsWith("-rights-27.svg") || baseImage?.src.endsWith("-phase19-spec.svg");
    const editorialAlt = { en: "Editorial specification illustration (not a product photograph)", ko: "편집부 사양 그림(상품 사진 아님)", zh: "编辑规格插图（非商品照片）" }[locale];
    return {
      ...pick,
      image: isEditorialDiagram && baseImage ? { ...baseImage, alt: pick.name + " — " + editorialAlt } : baseImage ?? {
        src: "",
        alt: pick.name,
        width: 1008,
        height: 1792,
      },
    };
  });
}

export function localizeArticle(article: Article, locale: Locale): Article {
  const photo = getGuideEditorialPhoto(article.slug, locale);
  const withEditorialPhoto = (value: Article): Article => {
    const adapted = photo ? { ...value, heroImage: photo, thumbnailImage: photo, guideThumbnailImage: photo } : value;
    if (!adapted.picks) return adapted;
    return {
      ...adapted,
      picks: adapted.picks.map((pick) => {
        const needsPhoto = pick.image.src.endsWith(".svg") || /^gluck-(twist-bangle|anchor-chain-bracelet|horseshoe-necklace)$/.test(pick.slug);
        const concept = needsPhoto ? getProductConceptPhoto(pick.slug, locale) : undefined;
        return concept ? { ...pick, image: concept } : pick;
      }),
    };
  };
  if (locale === "ja") {
    return withEditorialPhoto(article);
  }

  const translation = translationMaps[locale][article.slug];
  if (!translation) {
    return withEditorialPhoto(article);
  }

  const imageAlt = (src: string, ordinary: string) => {
    if (!/-rights-(26|27)\.svg$/.test(src)) return ordinary;
    const label = {en: "Editorial specification or buying guide (not a product photograph)", ko: "편집부 사양·구매 가이드(상품 사진 아님)", zh: "编辑规格或选购图（非商品照片）"}[locale];
    return translation.title + " — " + label;
  };

  return withEditorialPhoto({
    ...article,
    title: translation.title,
    seoTitle: translation.seoTitle,
    description: translation.description,
    productType: translation.productType ?? article.productType,
    excerpt: translation.excerpt,
    intro: translation.intro,
    pointsTitle: translation.pointsTitle,
    points: translation.points,
    sections: translation.sections,
    sectionsTitle: translation.sectionsTitle ?? article.sectionsTitle,
    design: translation.design,
    pairing: translation.pairing,
    recommendedTitle: translation.recommendedTitle,
    recommendedFor: translation.recommendedFor,
    scenes: translation.scenes,
    summary: translation.summary,
    note: translation.note,
    sourceLinks: translation.sourceLinks ?? article.sourceLinks,
    ctaLabel: translation.ctaLabel,
    overviewTitle: translation.overviewTitle ?? article.overviewTitle,
    comparisonTable: translation.comparisonTable ?? article.comparisonTable,
    picksTitle: translation.picksTitle ?? article.picksTitle,
    picks: mergeRoundupPicks(article.picks, translation.picks, locale),
    pickFeaturesLabel: translation.pickFeaturesLabel ?? article.pickFeaturesLabel,
    pickRecommendedLabel: translation.pickRecommendedLabel ?? article.pickRecommendedLabel,
    pickCautionLabel: translation.pickCautionLabel ?? article.pickCautionLabel,
    useCasesTitle: translation.useCasesTitle ?? article.useCasesTitle,
    useCases: translation.useCases ?? article.useCases,
    useCaseGroups: translation.useCaseGroups ?? article.useCaseGroups,
    image: {
      ...article.image,
      alt: imageAlt(article.image.src, translation.imageAlt),
    },
    heroImage: (article.heroImage && /-rights-(26|27)\.svg$/.test(article.heroImage.src)) ? { ...article.heroImage, alt: imageAlt(article.heroImage.src, translation.imageAlt) } : article.heroImage,
    thumbnailImage: article.thumbnailImage
      ? {
          ...article.thumbnailImage,
          alt: imageAlt(article.thumbnailImage.src, translation.imageAlt),
        }
      : article.thumbnailImage,
    guideThumbnailImage: article.guideThumbnailImage
      ? {
          ...article.guideThumbnailImage,
          alt: imageAlt(article.guideThumbnailImage.src, translation.imageAlt),
        }
      : article.guideThumbnailImage,
  });
}
