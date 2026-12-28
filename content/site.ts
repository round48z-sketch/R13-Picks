export const siteConfig = {
  name: "R13 Picks",
  logo: "R13 PICKS",
  tagline: "Selected things for everyday life.",
  description:
    "R13 Picksは、暮らしに馴染むモノを紹介するメディアです。オーディオ、ガジェット、時計、ファッション、デスク、ライフスタイルから、毎日に取り入れたいものだけを選びます。",
  email: "r13picks@gmail.com",
  locale: "ja_JP",
  defaultOgImage: "/images/articles/laptop-stand-comparison-2.jpg",
};

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.NODE_ENV !== "production") {
    return "http://localhost:3000";
  }
  return "https://r13-picks.com";
}
