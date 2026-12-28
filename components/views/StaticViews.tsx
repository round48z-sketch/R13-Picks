import type { Locale } from "@/content/i18n/config";
import {
  aboutPages,
  affiliatePages,
  contactPages,
  privacyPages,
  type StaticPageCopy,
} from "@/content/i18n/pages";
import { ContactForm } from "@/components/ContactForm";

function StaticProse({ page }: { page: StaticPageCopy }) {
  return (
    <div className="narrow prose">
      <header className="page-head">
        <p className="section-label">{page.label}</p>
        <h1>{page.heading}</h1>
      </header>
      {page.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {page.sections?.map((section) => (
        <div key={section.title}>
          <h2>{section.title}</h2>
          {(Array.isArray(section.body) ? section.body : [section.body]).map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      ))}
      {page.resourceLinks?.length ? <ul>{page.resourceLinks.map(link => <li key={link.url}><a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a></li>)}</ul> : null}
    </div>
  );
}

export function AboutView({ locale }: { locale: Locale }) {
  return <StaticProse page={aboutPages[locale]} />;
}

export function AffiliateView({ locale }: { locale: Locale }) {
  return <StaticProse page={affiliatePages[locale]} />;
}

export function PrivacyView({ locale }: { locale: Locale }) {
  return <StaticProse page={privacyPages[locale]} />;
}

export function ContactView({ locale }: { locale: Locale }) {
  const page = contactPages[locale];
  return (
    <div className="narrow prose">
      <header className="page-head">
        <p className="section-label">{page.label}</p>
        <h1>{page.heading}</h1>
      </header>
      {page.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <ContactForm />
    </div>
  );
}
