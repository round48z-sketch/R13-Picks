import Link from "next/link";
import type { Locale } from "@/content/i18n/config";
import { localizePath } from "@/lib/i18n/path";

const copy: Record<Locale, { notice: string; details: string }> = {
  ja: { notice: "記事の制作には生成AIを活用しています。", details: "編集方針と確認方法" },
  en: { notice: "Generative AI assists our editorial workflow.", details: "Editorial policy and verification" },
  ko: { notice: "기사 제작 과정에 생성형 AI를 활용합니다.", details: "편집 방침 및 확인 방법" },
  zh: { notice: "本站在内容制作中使用生成式 AI 辅助。", details: "编辑方针与核实方法" },
};

export function EditorialDisclosure({ locale }: { locale: Locale }) {
  const text = copy[locale];
  return (
    <p className="pr-note editorial-disclosure">
      {text.notice}{" "}
      <Link href={localizePath("/about", locale)} style={{ textDecoration: "underline", textUnderlineOffset: "0.2em" }}>
        {text.details}
      </Link>
    </p>
  );
}
