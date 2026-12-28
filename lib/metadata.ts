import type { Metadata } from "next";
import { getShareImagePath } from "@/lib/editorial-image";
import { getSiteUrl, siteConfig } from "@/content/site";
import { localeOgLocale, type Locale } from "@/content/i18n/config";
import { getAlternateLanguagePaths, localizePath } from "@/lib/i18n/path";
import { getSiteDescription } from "@/content/i18n/site";

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  locale?: Locale;
};

export function buildMetadata({
  title,
  description,
  path = "/",
  image = siteConfig.defaultOgImage,
  type = "website",
  publishedTime,
  locale = "ja",
}: BuildMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const localizedPath = localizePath(path, locale);
  const url = `${siteUrl}${localizedPath === "/" ? "/" : localizedPath}`;
  const shareImage = getShareImagePath(image);
  const imageUrl = shareImage.startsWith("http") ? shareImage : `${siteUrl}${shareImage}`;
  const languages = getAlternateLanguagePaths(path);
  const absoluteLanguages = Object.fromEntries(
    Object.entries(languages).map(([key, value]) => [
      key,
      `${siteUrl}${value === "/" ? "/" : value}`,
    ]),
  );

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: absoluteLanguages,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: localeOgLocale[locale],
      type,
      publishedTime,
      images: [
        {
          url: imageUrl,
          ...(shareImage !== image ? { width: 1200, height: 630 } : {}),
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    other: {
      "pinterest:title": title,
      "pinterest:description": description,
    },
  };
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const description = getSiteDescription(locale);
  const homeTitle =
    locale === "ja"
      ? `${siteConfig.name}｜ガジェット・オーディオ・時計・暮らしのおすすめを厳選`
      : `${siteConfig.name}｜${siteConfig.tagline}`;
  const base = buildMetadata({
    title: homeTitle,
    description,
    path: "/",
    locale,
  });
  const homeOgImageUrl = `${getSiteUrl()}/images/articles/guide-editorial/refurbished-laptops-5-picks.jpg`;
  return {
    ...base,
    title: {
      absolute: homeTitle,
    },
    openGraph: {
      ...base.openGraph,
      images: [{ url: homeOgImageUrl, width: 1599, height: 900, alt: homeTitle }],
    },
    twitter: {
      ...base.twitter,
      images: [homeOgImageUrl],
    },
  };
}
