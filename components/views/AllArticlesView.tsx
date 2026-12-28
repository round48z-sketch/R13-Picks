import { ArticleCard } from "@/components/ArticleCard";
import { MediaSidebar,mediaCopy } from "@/components/MediaEditorial";
import type { Locale } from "@/content/i18n/config";
import { getUi } from "@/content/i18n/ui";
import { getAllArticles } from "@/lib/articles";
import { localizeArticle } from "@/lib/i18n/articles";
export function AllArticlesView({locale}:{locale:Locale}){
const ui=getUi(locale),c=mediaCopy[locale],articles=getAllArticles().map(a=>localizeArticle(a,locale));
return <div className="media-container media-category"><header className="media-category-head"><p className="media-kicker">THE ARCHIVE</p><h1>{ui.allArticlesTitle}</h1><p>{ui.allArticlesLead}</p></header><div className="media-layout"><div className="media-main-column"><section><h2 className="media-section-heading">{c.guide}</h2><div className="media-grid">{articles.filter(a=>a.layout==="roundup").map(a=><ArticleCard key={a.slug} article={a} locale={locale}/>)}</div></section><section><h2 className="media-section-heading">{c.products}</h2><div className="media-product-list">{articles.filter(a=>a.layout!=="roundup").map(a=><ArticleCard key={a.slug} article={a} locale={locale}/>)}</div></section></div><MediaSidebar locale={locale}/></div></div>
}
