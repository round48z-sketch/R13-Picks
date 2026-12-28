import Link from "next/link";
import Image from "next/image";
import { ArticleCard } from "@/components/ArticleCard";
import { GlobalSearch } from "@/components/GlobalSearch";
import { MediaSidebar,mediaCopy } from "@/components/MediaEditorial";
import type { Locale } from "@/content/i18n/config";
import { getSiteDescription } from "@/content/i18n/site";
import { getAllArticles } from "@/lib/articles";
import { localizeArticle } from "@/lib/i18n/articles";
import { localizePath } from "@/lib/i18n/path";
import { buildGlobalSearchIndex } from "@/lib/search-index";
export function HomeView({locale}:{locale:Locale}) {
  const c=mediaCopy[locale];
  const articles=getAllArticles().map(a=>localizeArticle(a,locale));
  const guides=articles.filter(a=>a.layout==="roundup");
  const featuredSlugs=["wireless-earbuds-under-10000","desk-light-clamp-vs-base-3","slim-wallet-vs-sacoche"];
  const featured=featuredSlugs.map(slug=>guides.find(a=>a.slug===slug)).filter(Boolean);
  return <>
    <section className="media-home-hero" aria-label={c.brand}>
      <Image src="/images/home/editorial-media-hero.jpg" alt={c.label} fill priority sizes="100vw" style={{objectFit:"cover",objectPosition:"center 54%"}}/>
      <div className="media-home-hero__veil"/>
      <div className="media-home-hero__inner"><p className="media-kicker">THE ART OF EVERYDAY CHOICES</p><h1>{locale==="ja"?<><span className="media-headline-part">暮らしを、</span><span className="media-headline-part">もっとスマートに。</span></>:c.brand}</h1><p>{c.lead}</p><Link href={localizePath("/about",locale)} className="media-outline">{c.about}　→</Link><div className="media-home-search"><GlobalSearch entries={buildGlobalSearchIndex(locale)} locale={locale} variant="hero"/></div></div>
      <span className="media-hero-caption">{c.label}</span>
    </section>
    <div className="media-layout media-container media-home-layout">
      <div className="media-main-column">
        <section id="featured"><div className="media-section-heading"><div><p className="media-kicker">FEATURED STORIES</p><h2>{c.latest}</h2></div><Link href={localizePath("/picks",locale)}>{c.all} →</Link></div>
          <div className="media-grid media-grid--feature">{featured.map(a=><ArticleCard key={a!.slug} article={a!} locale={locale}/>)}</div>
        </section>
        <section id="latest"><div className="media-section-heading"><div><p className="media-kicker">LATEST GUIDES</p><h2>{c.guide}</h2></div></div><div className="media-grid">{guides.filter(a=>!featuredSlugs.includes(a.slug)).slice(0,12).map(a=><ArticleCard key={a.slug} article={a} locale={locale}/>)}</div></section>
        <section><div className="media-section-heading"><div><p className="media-kicker">PRODUCT NOTES</p><h2>{c.products}</h2></div><Link href={localizePath("/picks",locale)}>{c.all} →</Link></div><div className="media-product-list">{articles.filter(a=>a.layout!=="roundup").slice(0,8).map(a=><ArticleCard key={a.slug} article={a} locale={locale}/>)}</div></section>
      </div><MediaSidebar locale={locale}/>
    </div>
  </>;
}
export function getHomeDescription(locale:Locale){return getSiteDescription(locale);}
