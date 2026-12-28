import Link from "next/link";
import type { Locale } from "@/content/i18n/config";
import { editorialAlternativeGuides } from "@/content/editorial-alternative-guides";
import { getAffiliateUrl } from "@/content/affiliate-links";
import { getArticleBySlug } from "@/lib/articles";
import { localizeArticle } from "@/lib/i18n/articles";
import { localizePath } from "@/lib/i18n/path";

const title: Record<Locale,string> = {
  ja:"仕様や使い方を比べる関連記事",
  en:"Related guides for comparing features and use",
  ko:"사양과 사용 용도를 비교하는 관련 글",
  zh:"比较规格与使用场景的相关阅读",
};
const note: Record<Locale,string> = {
  ja:"同一商品や在庫の保証ではありません。各記事で仕様・利用条件をご確認ください。",
  en:"These are different products, not guaranteed to be available. Check the specifications and conditions in each guide.",
  ko:"동일 상품이나 재고를 보장하지 않습니다. 각 글에서 사양과 이용 조건을 확인하세요.",
  zh:"这些并非同一商品，也不保证有货。请在各篇文章中核对规格及使用条件。",
};

/** Editorial-only internal navigation. If a destination's CTA is suspended, omit the route. */
export function EditorialAlternativeGuides({slug,locale}:{slug:string;locale:Locale}) {
  const guides=(editorialAlternativeGuides[slug] ?? []).flatMap(entry=>{
    const target=getArticleBySlug(entry.slug);
    if (!target || target.slug===slug || target.hideAffiliateCta || !getAffiliateUrl(entry.slug)) return [];
    return [{...entry, article:localizeArticle(target,locale)}];
  });
  if (!guides.length) return null;
  return (
    <section className="editorial-alternative-guides" aria-labelledby="editorial-alternative-guides-heading">
      <h2 id="editorial-alternative-guides-heading">{title[locale]}</h2>
      <ul>
        {guides.map(({slug,reason,article})=>(
          <li key={slug}>
            <Link href={localizePath(`/picks/${slug}`,locale)}>{article.title}</Link>
            <p>{reason[locale]}</p>
          </li>
        ))}
      </ul>
      <p>{note[locale]}</p>
    </section>
  );
}
