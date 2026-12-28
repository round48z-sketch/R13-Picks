import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { CategorySubTabs } from "@/components/CategorySubTabs";
import { MediaBreadcrumb,MediaSidebar,mediaCopy } from "@/components/MediaEditorial";
import { getCategory } from "@/content/categories";
import type { Locale } from "@/content/i18n/config";
import { getCategoryCopy } from "@/content/i18n/categories";
import { getUi } from "@/content/i18n/ui";
import { categoryHasSubTabs } from "@/content/subcategories";
import { getArticlesByCategory } from "@/lib/articles";
import { localizeArticle } from "@/lib/i18n/articles";
export function CategoryView({slug,locale}:{slug:string;locale:Locale}){
 const category=getCategory(slug); if(!category)notFound();
 const copy=getCategoryCopy(locale,category.slug),ui=getUi(locale),c=mediaCopy[locale];
 const articles=getArticlesByCategory(category.slug).map(a=>localizeArticle(a,locale));
 const guides=articles.filter(a=>a.layout==="roundup"),products=articles.filter(a=>a.layout!=="roundup");
 return <div className="media-container media-category"><MediaBreadcrumb locale={locale} category={slug}/><header className="media-category-head"><p className="media-kicker">{category.name.toUpperCase()} / EDITORIAL</p><h1>{copy.localName}</h1><p>{copy.lead}</p></header><div className="media-layout"><div className="media-main-column">
 {guides.length>0&&<section><div className="media-section-heading"><h2>{c.guide}</h2></div><div className="media-grid">{guides.map(a=><ArticleCard key={a.slug} article={a} locale={locale}/>)}</div></section>}
 <section><div className="media-section-heading"><h2>{c.products}</h2><span>{products.length}</span></div>{categoryHasSubTabs(category.slug)?<CategorySubTabs category={category.slug} articles={products} locale={locale} emptyState={<p>{ui.emptyCategory}</p>}/>:<div className="media-product-list">{products.map(a=><ArticleCard key={a.slug} article={a} locale={locale}/>)}</div>}</section>
 </div><MediaSidebar locale={locale}/></div></div>;
}
