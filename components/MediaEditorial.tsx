import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/i18n/config";
import { categories } from "@/content/categories";
import { getCategoryCopy } from "@/content/i18n/categories";
import { localizePath } from "@/lib/i18n/path";
import { getAllArticles } from "@/lib/articles";
import { localizeArticle } from "@/lib/i18n/articles";
import { listingPhoto } from "@/lib/media-presentation";
import { mediaCopy } from "@/content/i18n/media";
export { mediaCopy };
export function MediaSidebar({locale,exclude}:{locale:Locale;exclude?:string}) {
  const c=mediaCopy[locale];
  const guides=getAllArticles().filter(a=>a.layout==="roundup"&&a.slug!==exclude);
  const featured=["wireless-earbuds-under-10000","desk-light-clamp-vs-base-3","mens-watch-recommendations-10","desk-setup-5-picks"].map(s=>guides.find(a=>a.slug===s)).filter(Boolean).map(a=>localizeArticle(a!,locale));
  return <aside className="media-sidebar">
    <section className="media-sidebar__section"><h2>{c.editor}</h2>
      <div className="media-sidebar__links">{featured.map((a,i)=>{const p=listingPhoto(a,locale);return <Link className="media-sidebar__story" key={a.slug} href={localizePath(`/picks/${a.slug}`,locale)}><span className="media-number">{String(i+1).padStart(2,"0")}</span>{p&&<Image width={100} height={70} src={p.src} alt={p.alt}/>}<span>{a.title}</span></Link>})}</div>
    </section>
    <section className="media-sidebar__section"><h2>{c.categories}</h2><div className="media-sidebar__categories">{categories.map(cat=><Link key={cat.slug} href={localizePath(`/category/${cat.slug}`,locale)}><span>{getCategoryCopy(locale,cat.slug).localName}</span><span>↗</span></Link>)}</div></section>
    <Link className="media-sidebar__feature" href={localizePath('/picks/desk-setup-5-picks',locale)}><Image src="/images/articles/guide-editorial/desk-setup-5-picks.jpg" width={640} height={360} alt={c.label}/><div><small>{c.label}</small><strong>{c.features} / Desk</strong><span>{c.read} →</span></div></Link>
  </aside>;
}
export function MediaBreadcrumb({locale,category,title}:{locale:Locale;category?:string;title?:string}) {
  const c=mediaCopy[locale]; const cat=categories.find(x=>x.slug===category);
  return <nav className="media-breadcrumb" aria-label="Breadcrumb"><Link href={localizePath("/",locale)}>{c.home}</Link>{cat&&<><span>›</span><Link href={localizePath(`/category/${cat.slug}`,locale)}>{getCategoryCopy(locale,cat.slug).localName}</Link></>}{title&&<><span>›</span><span aria-current="page">{title}</span></>}</nav>
}
