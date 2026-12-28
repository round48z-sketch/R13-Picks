import { ArticleCard } from "@/components/ArticleCard";
import type { Article } from "@/content/articles";
import type { Locale } from "@/content/i18n/config";
export function GuideCard({article,locale="ja"}:{article:Article;locale?:Locale}) {
  return <ArticleCard article={article} locale={locale}/>;
}
