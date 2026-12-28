import type {
  Article,
  ComparisonTable,
  RoundupPick,
  UseCaseBlock,
  UseCaseGroup,
} from "@/content/articles";

/** Translatable fields of a roundup pick. Image stays on the base JA article. */
export type RoundupPickTranslation = Omit<RoundupPick, "image">;

/** Translatable fields of an article. Shared fields (slug, image src/size, dates, category) stay on the base article. */
export type ArticleTranslation = {
  title: string;
  seoTitle: string;
  description: string;
  productType?: string;
  excerpt: string;
  intro: string;
  pointsTitle?: string;
  points: string[];
  sections?: { title: string; body: string }[];
  sectionsTitle?: string;
  design?: string;
  pairing?: string;
  recommendedTitle?: string;
  recommendedFor: string[];
  scenes?: string[];
  summary?: string;
  note?: string;
  ctaLabel: string;
  imageAlt: string;
  sourceLinks?: Article["sourceLinks"];
  overviewTitle?: string;
  comparisonTable?: ComparisonTable;
  picksTitle?: string;
  picks?: RoundupPickTranslation[];
  pickFeaturesLabel?: string;
  pickRecommendedLabel?: string;
  pickCautionLabel?: string;
  useCasesTitle?: string;
  useCases?: UseCaseBlock[];
  useCaseGroups?: UseCaseGroup[];
};

export type LocalizedArticle = Article;
