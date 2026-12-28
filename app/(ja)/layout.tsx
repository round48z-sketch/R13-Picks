import { SiteRootLayout } from "@/components/SiteRootLayout";
export { metadata } from "@/components/SiteRootLayout";
export default function JapaneseRoot({children}: {children: React.ReactNode}) {
  return <SiteRootLayout locale="ja">{children}</SiteRootLayout>;
}
