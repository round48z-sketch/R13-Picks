import { getGuideEditorialPhoto, getProductConceptPhoto, isProductConcept, guidePhotoCaption, guidePhotoShortLabel, guidePhotoSupplement } from "@/content/guide-editorial-photos";
import { EditorialAlternativeGuides } from "@/components/EditorialAlternativeGuides";
import { getShareImagePath } from "@/lib/editorial-image";
import Image from "next/image";
import { TrialProductAd } from "./TrialProductAd";
import { trialGuideSlugs, trialSourceLabel } from "@/content/trial-editorial-20261225";
import Link from "next/link";
import { RoundupMoshimoPurchase } from "./RoundupMoshimoPurchase";
import { MoshimoOfficialMaterial } from "@/components/MoshimoOfficialMaterial";
import { A8ProductLink } from "@/components/A8ProductLink";
import { AdSlot } from "@/components/AdSlot";
import { pausedPurchases, pausedComparisonPurchases } from "@/content/purchase-availability";
import { PurchaseStatus } from "@/components/PurchaseStatus";
import { AffiliateButton } from "@/components/AffiliateButton";
import { RelatedArticles } from "@/components/RelatedArticles";
import type { Article } from "@/content/articles";
import { getA8ProductLinkHtml } from "@/content/a8-product-links";
import { monitorGuideSlug, headphoneGuideSlug, nightImageAds, nightPurchaseAds, nightSourceLabel } from "@/content/night-editorial-20261223";
import { deskGuideSlug, hubGuideSlug, robotGuideSlug, chairGuideSlug, speakerGuideSlug } from "@/content/day-editorial-20261223";
import { miniGuideSlug, panGuideSlug } from "@/content/discovery-editorial-20261223";
import { walletGuideSlug, dryerGuideSlug } from "@/content/extra-editorial-20261223";
import { getPilotMoshimoMaterial } from "@/content/pilot-moshimo-rakuten-materials";
import { reviewMaterial } from "@/content/ad-material-review";
import { getAffiliateUrl, affiliateLinks } from "@/content/affiliate-links";
import type { Locale } from "@/content/i18n/config";
import { getUi } from "@/content/i18n/ui";
import { getSiteUrl, siteConfig } from "@/content/site";
import type { Category } from "@/content/categories";
import { getArticleBySlug } from "@/lib/articles";
import { localizePath } from "@/lib/i18n/path";

type RoundupArticleViewProps = {
  article: Article;
  locale: Locale;
  category: Category | undefined;
  related: Article[];
};

export function RoundupArticleView({
  article,
  locale,
  category,
  related,
}: RoundupArticleViewProps) {
  const ui = getUi(locale);
  const picks = article.picks ?? [];
  const hasConceptPicks = picks.some((pick) => isProductConcept(pick.slug, pick.image.src));
  const officialMaterials = article.roundupUseOfficialMoshimo === true;
  const isDayGuide = article.slug === deskGuideSlug || article.slug === hubGuideSlug || article.slug === robotGuideSlug || article.slug === chairGuideSlug || article.slug === speakerGuideSlug;
  const isTrialGuide = trialGuideSlugs.some(slug => slug === article.slug);
  const isDiscoveryGuide = article.slug === miniGuideSlug || article.slug === panGuideSlug || isDayGuide || isTrialGuide;
  const isExtraGuide = article.slug === walletGuideSlug || article.slug === dryerGuideSlug || isDiscoveryGuide;
  const isNightGuide = article.slug === monitorGuideSlug || article.slug === headphoneGuideSlug || isExtraGuide;
  const isA8NightGuide = !isTrialGuide && (article.slug === headphoneGuideSlug || isExtraGuide);
  // Scope the direct purchase button to the explicitly approved guides.
  const directPurchase = officialMaterials && (
    article.slug === "laptop-stand-comparison-2" ||
    article.slug === "desk-light-clamp-vs-base-3" || isNightGuide
  );
  const sourceLabel = { ja: "確認した販売元・公式資料", en: "Seller and official sources", ko: "판매처 및 공식 자료", zh: "销售方与官方资料" }[locale];
  const adMaterialLabel = { ja: "PR｜商品写真から楽天市場の商品ページへ", en: "Ad · Product photo links to Rakuten", ko: "광고 · 상품 사진을 누르면 라쿠텐 상품 페이지", zh: "广告 · 商品图片链接至乐天商品页" }[locale];
  const a8Label = isExtraGuide ? { ja: "PR｜商品写真から販売元の商品ページへ", en: "Ad · Product photo links to the seller", ko: "광고 · 상품 사진을 누르면 판매처 페이지", zh: "广告 · 商品图片链接至销售方商品页" }[locale] : { ja: "PR｜商品写真からe☆イヤホンの商品ページへ", en: "Ad · Product photo links to e☆earphone", ko: "광고 · 상품 사진을 누르면 e☆이어폰 상품 페이지", zh: "广告 · 商品图片链接至 e☆earphone 商品页" }[locale];
  const editorialPhoto = getGuideEditorialPhoto(article.slug, locale);
  const hero = article.heroImage ?? article.image;
  const url = `${getSiteUrl()}${localizePath(`/picks/${article.slug}`, locale)}`;
  const jsonLdImage = getShareImagePath(hero.src).startsWith("http") ? getShareImagePath(hero.src) : `${getSiteUrl()}${getShareImagePath(hero.src)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: [jsonLdImage],
    datePublished: article.publishedAt,
    mainEntityOfPage: url,
    inLanguage: locale === "zh" ? "zh-CN" : locale,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  const table = article.comparisonTable;
  const headers = table?.headers ?? [];

  const isFivePicksRoundup =
    article.slug === "beauty-appliances-5-picks" ||
    article.slug === "desk-setup-5-picks" ||
    article.slug === "refurbished-laptops-5-picks" ||
    article.slug === "black-wireless-earbuds" ||
    article.slug === "mouse-recommendations-10" ||
    article.slug === "wired-mouse-recommendations-5" ||
    article.slug === "silent-mouse-recommendations-5";
  const isScrollTableOnMobile =
    article.slug === "65w-usb-c-charger-recommendations-5" ||
    article.slug === "usb-c-charger-recommendations-8" ||
    article.slug === "travel-usb-c-charger-recommendations-7";
  const roundupPageClass = isFivePicksRoundup
    ? "article-page article-page--roundup roundup-page roundup-page--picks-5"
    : "article-page article-page--roundup roundup-page";

  const sectionsBlock =
    article.sectionsTitle && article.sections && article.sections.length > 0 ? (
      <section>
        <h2>{article.sectionsTitle}</h2>
        {article.sections.map((section, index) => (
          <div key={section.title} id={isDiscoveryGuide && index < picks.length ? `guide-detail-${picks[index].slug}` : undefined}>
            <h3>{section.title}</h3>
            <p>{section.body}</p>
          </div>
        ))}
      </section>
    ) : null;

  const useCaseGroupsBlock = article.useCaseGroups?.map((group) => (
    <section key={group.title}>
      <h2>{group.title}</h2>
      <p>{group.body}</p>
      <ul>
        {group.productSlugs.map((slug) => (
          <li key={slug}>
            <Link href={localizePath(`/picks/${slug}`, locale)}>
              {picks.find((pick) => pick.slug === slug)?.name ??
                related.find((item) => item.slug === slug)?.title ??
                slug}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ));

  const tableBlock =
    table ? (
      <section
        className={isScrollTableOnMobile ? "roundup-compare roundup-compare--scroll" : "roundup-compare"}
        aria-labelledby="roundup-compare-heading"
      >
        {table.title ? <h2 id="roundup-compare-heading">{table.title}</h2> : null}

        <div className="roundup-compare__desktop">
          <div className="article-table-scroll">
            <table className="article-table roundup-table">
              <thead>
                <tr>
                  {headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="roundup-compare__mobile">
          {table.rows.map((row) => (
            <article key={row.join("|")} className="roundup-compare-card">
              <h3>{row[0]}</h3>
              <dl>
                {row.slice(1).map((cell, index) => (
                  <div key={`${row[0]}-${headers[index + 1]}`}>
                    <dt>{headers[index + 1]}</dt>
                    <dd>{cell}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>
    ) : null;

  const modelStrip = (
          <div className="roundup-hero__strip-wrap" aria-label={hasConceptPicks ? guidePhotoCaption[locale] : editorialPhoto ? guidePhotoSupplement[locale].title : "掲載モデル比較ビジュアル"}>
            <div className="roundup-hero__strip">
              {picks.map((pick, index) => (
                <Link
                  key={pick.slug}
                  href={localizePath(`/picks/${pick.slug}`, locale)}
                  className="roundup-hero__strip-cell"
                  title={pick.name}
                >
                  <div className="roundup-hero__strip-img-box">
                    <Image
                      src={pick.image.src}
                      alt={pick.image.alt}
                      width={pick.image.width || 400}
                      height={pick.image.height || 400}
                      priority={!editorialPhoto && index < 7}
                      sizes="(max-width: 768px) 110px, 150px"
                      unoptimized={pick.image.src.includes("thumbnail.image.rakuten.co.jp/@0_gold/")}
                      className="roundup-hero__strip-img"
                    />
                  </div>
                </Link>
              ))}
            </div>
            {hasConceptPicks && <p className="guide-editorial-photo__caption">{guidePhotoCaption[locale]}</p>}
          </div>
  );

  return (
    <article className={isDiscoveryGuide ? `${roundupPageClass} roundup-page--discovery` : roundupPageClass}>
      {directPurchase && <style>{`
        .roundup-pick-card__ctas--purchase {
          flex-direction: column;
          align-items: flex-start;
        }
        .roundup-purchase-ad {
          display: flex;
          align-items: center;
          max-width: 100%;
        }
        .roundup-purchase-ad > a {
          box-sizing: border-box;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 180px;
          max-width: 100%;
          min-height: 52px;
          padding: 0 20px;
          border: 1px solid #f3f3f3;
          background: #f3f3f3;
          color: #111;
          font-family: var(--display);
          font-size: 12px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          text-decoration: none;
        }
        .roundup-purchase-ad > a:hover,
        .roundup-purchase-ad > a:focus-visible {
          background: transparent;
          color: var(--ink);
        }
        @media (min-width: 768px) {
          .roundup-purchase-ad > a { min-width: 280px; }
        }
      `}</style>}
      {isA8NightGuide && <style>{`
        .roundup-pick-card--night-a8 .a8-product-link { overflow-x:auto; max-width:100%; }
        .roundup-pick-card--night-a8 .a8-product-link .a8ad {display:block; width:360px; margin:0 auto;}
        .roundup-pick-card--night-a8 .a8-product-link .a8ad a > img {display:block;max-width:none;}
        .roundup-pick-card--night-a8 .roundup-official-ad__asset {overflow-x:auto;}
        @media (min-width: 768px) {
          .roundup-pick-card--night-a8 {grid-template-columns:360px minmax(0,1fr);gap:22px;}
        }
        @media (max-width: 767px) {
          .roundup-pick-card--night-a8 {width:calc(100vw - 12px); margin-inline:calc((100% - (100vw - 12px))/2);padding:8px;}
          .roundup-pick-card--night-a8 .roundup-pick-card__content {padding:8px;}
        }
      `}</style>}
      {isDayGuide && <style>{`.roundup-pick-card--night-a8 .a8-product-link .a8ad a > img {max-width:100%;height:auto;object-fit:contain;} .roundup-pick-card--night-a8 .a8-product-link .a8ad a {display:block;background:#f4f4f4;} .roundup-pick-card--night-a8 .a8-product-link .a8ad {max-width:100%;}`}</style>}
      {isExtraGuide && <style>{`.roundup-pick-card--extra-a8 .a8-product-link .a8ad a > img {margin:0 auto;}`}</style>}
      {isTrialGuide && <style>{`
        .trial-inert-purchase {width:100%;}
        .trial-inert-purchase button {min-height:52px; width:100%; background:#f3f3f3; color:#111; border:1px solid #f3f3f3; opacity:.8; cursor:not-allowed;}
        .trial-inert-photo img {max-width:100%;height:auto;}
      `}</style>}
      {isDiscoveryGuide && <style>{`
        .roundup-page--discovery .roundup-pick-card--night-a8 .a8-product-link .a8ad {width:300px;}
        .roundup-page--discovery [id^="guide-detail-"], .roundup-page--discovery [id^="guide-pick-"] {scroll-margin-top:80px;}
        .roundup-page--discovery .roundup-pick-card__ctas, .roundup-page--discovery .roundup-purchase-ad {width:100%;}
        .roundup-page--discovery .roundup-pick-card__ctas .cta-button,
        .roundup-page--discovery .roundup-purchase-ad > a {min-width:0;width:100%;max-width:100%;box-sizing:border-box;}
        @media (min-width:768px) {
          .roundup-page--discovery .roundup-pick-card--night-a8 {grid-template-columns:300px minmax(0,1fr);}
        }
      `}</style>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="roundup-hero">
        {editorialPhoto ? (
          <figure className="roundup-hero__banner guide-editorial-photo">
            <Image src={editorialPhoto.src} alt={editorialPhoto.alt} width={editorialPhoto.width} height={editorialPhoto.height} priority sizes="100vw" />
            <figcaption className="guide-editorial-photo__caption">{guidePhotoCaption[locale]}</figcaption>
          </figure>
        ) : picks.length > 0 && !officialMaterials ? (
          modelStrip
        ) : (
          <div className="roundup-hero__banner">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              priority
              sizes="100vw"
            />
          </div>
        )}
        <div className="narrow roundup-hero__copy">
          <p className="eyebrow">
            {category ? (
              <Link href={localizePath(`/category/${category.slug}`, locale)}>{category.name}</Link>
            ) : null}
          </p>
          <p className="roundup-hero__type">{article.productType}</p>
          <h1>{article.title}</h1>
          <p className="pr-note">{ui.prNote}</p>
        </div>
      </div>

      <div className="narrow article-body roundup-body">
        <p className="article-intro">{article.intro}</p>
        {editorialPhoto && picks.length > 0 && !officialMaterials ? (
          <section className="guide-editorial-supplement">
            <h2>{guidePhotoSupplement[locale].title}</h2>
            <p>{hasConceptPicks ? guidePhotoCaption[locale] : guidePhotoSupplement[locale].detail}</p>
            {modelStrip}
          </section>
        ) : null}

        {picks.length > 0 ? (
          <section className="roundup-overview" aria-labelledby="roundup-overview-heading">
            <h2 id="roundup-overview-heading">{article.overviewTitle ?? "Overview"}</h2>
            <div className="roundup-overview__grid">
              {picks.map((pick) => (
                <Link
                  key={pick.slug}
                  href={isDiscoveryGuide ? `#guide-pick-${pick.slug}` : localizePath(`/picks/${pick.slug}`, locale)}
                  className="roundup-overview-card"
                >
                  {!officialMaterials && <div className="roundup-overview-card__media">
                    <Image
                      src={pick.image.src}
                      alt={pick.image.alt}
                      fill
                      sizes="(max-width: 720px) 45vw, 180px"
                      unoptimized={pick.image.src.includes("thumbnail.image.rakuten.co.jp/@0_gold/")}
                      style={{ objectFit: "cover" }}
                    />
                  </div>}
                  <div className="roundup-overview-card__body">
                    <p className="roundup-overview-card__name">{pick.name}</p>
                    {!officialMaterials && isProductConcept(pick.slug, pick.image.src) && <span className="guide-editorial-photo__label">{guidePhotoShortLabel[locale]}</span>}
                    <p className="roundup-overview-card__label">{pick.shortLabel}</p>
                    {pick.priceGuide && <p className="roundup-overview-card__price">{pick.priceGuide}</p>}
                    <span className="roundup-overview-card__cta">{pick.linkLabel ?? ui.readMore}</span>
                  </div>
                </Link>
              ))}
            </div>
            {article.note ? <p className="roundup-price-note">{article.note}</p> : null}
          </section>
        ) : null}

        <AdSlot />

        {article.points.length > 0 ? (
          <section>
            <h2>{article.pointsTitle ?? ui.featuresFallback}</h2>
            <ul className="roundup-points">
              {article.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {article.comparisonTableFirst ? (
          <>
            {tableBlock}
            {useCaseGroupsBlock}
            {sectionsBlock}
          </>
        ) : (
          <>
            {sectionsBlock}
            {useCaseGroupsBlock}
            {tableBlock}
          </>
        )}

        {picks.length > 0 ? (
          <section className="roundup-picks" aria-labelledby="roundup-picks-heading">
            <h2 id="roundup-picks-heading">{article.picksTitle ?? ui.readMore}</h2>
            {picks.map((pick) => {
              const paused = pausedPurchases[pick.slug] || pausedComparisonPurchases[article.slug]?.[pick.slug];
              const acerJapanDirect = article.slug === monitorGuideSlug && ["acer-ek241ygbmix", "acer-ek271p6bi"].includes(pick.slug) && !paused && affiliateLinks[pick.slug]?.startsWith("https://px.a8.net/");
              const conceptPhoto = getProductConceptPhoto(pick.slug, locale);
              const rawDiagram = getArticleBySlug(pick.slug)?.image ?? pick.image;
              const safeDiagram = rawDiagram.src.endsWith(".svg") || /^gluck-(twist-bangle|anchor-chain-bracelet|horseshoe-necklace)$/.test(pick.slug) ? conceptPhoto ?? rawDiagram : rawDiagram;
              const acerDiagram = acerJapanDirect ? safeDiagram : undefined;
              const a8Html = paused ? undefined : getA8ProductLinkHtml(pick.slug);
              const officialHtml = !paused && officialMaterials && !isTrialGuide ? (isNightGuide ? reviewMaterial("nightImageAds",pick.slug,nightImageAds[pick.slug]) : reviewMaterial("pilotMoshimoMaterials",pick.slug,getPilotMoshimoMaterial(pick.slug))) : undefined;
              const trialTracking = { articleSlug: article.slug, articleTitle: article.title, productName: pick.name, category: article.category, language: locale };
              return (
                <article key={pick.slug} id={isDiscoveryGuide ? `guide-pick-${pick.slug}` : undefined} className={officialMaterials ? `roundup-pick-card roundup-pick-card--editorial${isA8NightGuide ? " roundup-pick-card--night-a8" : ""}${isExtraGuide ? " roundup-pick-card--extra-a8" : ""}` : "roundup-pick-card"}>
                  {isTrialGuide && !paused ? <div className="roundup-pick-card__official-photo"><TrialProductAd id={pick.slug} locale={locale} name={pick.name} placement="photo" productionBuild={process.env.VERCEL_ENV === "production"} tracking={trialTracking} /></div> : officialMaterials && officialHtml ? (
                    <div className="roundup-pick-card__official-photo">
                      {isA8NightGuide ? (
                        <div className="roundup-official-ad" aria-label={a8Label}>
                          <A8ProductLink html={officialHtml} locale={locale} name={pick.name} image={pick.image.src} />
                          <p>{a8Label}</p>
                        </div>
                      ) : <MoshimoOfficialMaterial html={officialHtml} label={adMaterialLabel} tracking={{ articleSlug: article.slug, articleTitle: article.title, productName: pick.name, category: article.category, language: locale }} />}
                    </div>
                  ) : acerDiagram ? <div className="roundup-pick-card__media">
                    <Image src={acerDiagram.src} alt={isProductConcept(pick.slug, acerDiagram.src) ? guidePhotoCaption[locale] : pick.name + " — " + {ja:"編集部の仕様図（商品写真ではありません）",en:"Editorial specification graphic (not a product photo)",ko:"편집 사양 그림(상품 사진 아님)",zh:"编辑规格图（非商品照片）"}[locale]} fill sizes="(max-width: 720px) 100vw, 280px" style={{objectFit:isProductConcept(pick.slug, acerDiagram.src) ? "cover" : "contain"}} />
                  </div> : officialMaterials && safeDiagram?.src.startsWith("/images/") ? <div className="roundup-pick-card__media"><Image src={safeDiagram.src} alt={safeDiagram.alt} fill sizes="(max-width: 720px) 100vw, 280px" style={{objectFit:isProductConcept(pick.slug, safeDiagram.src) ? "cover" : "contain"}} /></div> : !officialMaterials ? <div
                    className={
                      a8Html
                        ? "roundup-pick-card__media roundup-pick-card__media--a8"
                        : "roundup-pick-card__media"
                    }
                  >
                    {a8Html ? (
                      <A8ProductLink html={a8Html} locale={locale} name={pick.name} image={pick.image.src} />
                    ) : (
                      <Image
                        src={pick.image.src}
                        alt={pick.image.alt}
                        fill
                        sizes="(max-width: 720px) 100vw, 280px"
                        unoptimized={pick.image.src.includes("thumbnail.image.rakuten.co.jp/@0_gold/")}
                        style={{ objectFit: "cover" }}
                      />
                    )}
                  </div> : null}
                  <div className="roundup-pick-card__content">
                    <h3>
                      <Link href={isDiscoveryGuide ? `#guide-detail-${pick.slug}` : localizePath(`/picks/${pick.slug}`, locale)}>{pick.name}</Link>
                    </h3>
                    {(!(isTrialGuide && !paused) && !(officialMaterials && officialHtml) && ((officialMaterials && isProductConcept(pick.slug, safeDiagram.src)) || (!officialMaterials && !a8Html && isProductConcept(pick.slug, pick.image.src)))) && <span className="guide-editorial-photo__label">{guidePhotoShortLabel[locale]}</span>}
                    <p className="roundup-pick-card__tagline">{pick.tagline}</p>
                    {pick.priceGuide && <p className="roundup-pick-card__price">{pick.priceGuide}</p>}
                    {pick.tags.length > 0 ? (
                      <ul className="roundup-tags">
                        {pick.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    ) : null}
                    <p className="roundup-pick-card__label">{article.pickFeaturesLabel ?? "Features"}</p>
                    <ul>
                      {pick.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <p className="roundup-pick-card__label">
                      {article.pickRecommendedLabel ?? "Good for"}
                    </p>
                    <ul>
                      {pick.recommendedFor.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {pick.cautions && pick.cautions.length > 0 ? (
                      <>
                        <p className="roundup-pick-card__label">
                          {article.pickCautionLabel ?? "Notes"}
                        </p>
                        <ul>
                          {pick.cautions.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                    <div className={directPurchase ? "roundup-pick-card__ctas roundup-pick-card__ctas--purchase" : "roundup-pick-card__ctas"}>
                      <Link
                        href={isDiscoveryGuide ? `#guide-detail-${pick.slug}` : localizePath(`/picks/${pick.slug}`, locale)}
                        className="cta-button cta-button--inline"
                      >
                        {pick.linkLabel ?? ui.readMore}
                      </Link>
                      {isTrialGuide && !paused ? <TrialProductAd id={pick.slug} locale={locale} name={pick.name} placement="purchase" productionBuild={process.env.VERCEL_ENV === "production"} tracking={trialTracking} /> : directPurchase && !paused && (
                        <RoundupMoshimoPurchase slug={pick.slug} locale={locale} officialHtml={isNightGuide ? nightPurchaseAds[pick.slug]?.[locale] : undefined} materialSource={isNightGuide ? "nightPurchaseAds" : "RoundupMoshimoPurchase"} tracking={{
                          articleSlug: article.slug, articleTitle: article.title, productName: pick.name,
                          category: article.category, language: locale,
                        }} />
                      )}
                      {acerJapanDirect ? <AffiliateButton slug={pick.slug} label={{ja:"日本公式ストアを見る",en:"View Japan store",ko:"일본 공식 스토어 보기",zh:"查看日本官方商店"}[locale]} className="cta-button--inline" tracking={trialTracking} /> : null}
                      {!paused && !officialMaterials && getAffiliateUrl(pick.slug) ? (
                        <AffiliateButton
                          slug={pick.slug}
                          label={ui.viewProduct}
                          className="cta-button--inline"
                          tracking={{
                            articleSlug: article.slug,
                            articleTitle: article.title,
                            productName: getArticleBySlug(pick.slug)?.productName ?? pick.name,
                            category: article.category,
                            language: locale,
                          }}
                        />
                      ) : null}
                    </div>
                    <PurchaseStatus slug={pick.slug} locale={locale} articleSlug={article.slug} />
                  </div>
                </article>
              );
            })}
          </section>
        ) : null}

        {article.useCases && article.useCases.length > 0 ? (
          <section className="roundup-use-cases" aria-labelledby="roundup-use-cases-heading">
            <h2 id="roundup-use-cases-heading">{article.useCasesTitle ?? "Use cases"}</h2>
            <div className="roundup-use-cases__grid">
              {article.useCases.map((useCase) => (
                <Link
                  key={`${useCase.title}-${useCase.productSlug}`}
                  href={localizePath(`/picks/${useCase.productSlug}`, locale)}
                  className="roundup-use-case"
                >
                  <p className="roundup-use-case__title">{useCase.title}</p>
                  <p className="roundup-use-case__product">{useCase.productName}</p>
                  {useCase.body ? <p className="roundup-use-case__body">{useCase.body}</p> : null}
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {article.recommendedFor.length > 0 ? (
          <section>
            <h2>{article.recommendedTitle ?? ui.recommendedFallback}</h2>
            <ul>
              {article.recommendedFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {article.summary ? (
          <section>
            <h2>{ui.summaryTitle}</h2>
            <p>{article.summary}</p>
          </section>
        ) : null}

        {article.sourceLinks && article.sourceLinks.length > 0 && (
          <section><h2>{sourceLabel}</h2><ul>{article.sourceLinks.map(source => <li key={source.url}><a href={source.url} rel="noopener noreferrer" target="_blank">{isTrialGuide ? trialSourceLabel(source.url, locale, source.label) : isNightGuide ? nightSourceLabel(source.url, locale, source.label) : source.label}</a></li>)}</ul></section>
        )}
        <EditorialAlternativeGuides slug={article.slug} locale={locale} />
        <AdSlot size="rectangle" />
      </div>

      <div className="narrow">
        <RelatedArticles articles={related} locale={locale} />
      </div>
    </article>
  );
}
