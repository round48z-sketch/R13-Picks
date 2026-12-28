# R13 Picks editorial media design prototype (2026-12-28)

Branch: `prototype/editorial-media-gold-1228`. Base production main: `9dc4157100241d86c440b1f4933f06f49992e113`. Review-only until the owner approves production.

## Editorial presentation
- Black, charcoal and restrained gold; feature-led homepage, six existing category URLs, guide-first article index, comparison and product article layouts.
- Existing 147 articles, localized content, article URLs, editorial sources, SEO metadata/canonical/hreflang, affiliate data and commercial-origin policy are retained. A single-product share image without an independently licensed photo uses the generic brand editorial image, not an image representing the named product.
- New homepage concept photograph is AI-generated and labeled. Existing Grok assets remain stored; they are not reused in the prototype hero. Existing guide covers communicate editorial themes, not the listed physical products.
- Use `lib/media-presentation.ts` as the independent listing/product photo registry. Add only an exact genuine product photo with evidence of permission for the intended placement. Current independent approved photo: GLUCK Sonne Coin necklace. Do not copy image URLs out of affiliate codes into public article or listing images. When no independent photo is available, show a natural compact text card.
- Official A8 and Moshimo ad components and source materials remain intact and are prioritized in article and comparison product placements. Ad and analytics execution remains limited to the exact approved production origin. In preview/local, no real commercial requests are issued.
- The separately delivered private offline review HTML includes seven example static visual fixtures from the original official ad-associated image resources (48 placements across locales). They are review-only, not tracked, not in this branch and not permitted as independent public image replacements. For all other commercial elements, the private preview displays inactive placeholders.
- No fake purchase experience, fabricated ranking or measured popularity. The sidebar says editor selection, not analytics rankings.

## Verification
- Ordinary Next.js build generated 642 routes. The local environment used cached official font assets; no production configuration was modified.
- 588/588 detail pages matched H1, title, description, canonical, hreflang and existing source links against production-base build. PR note present and commercial execution disabled on all. 25 protected content/ad/measurement/configuration files were byte-identical. Image-display changes do not alter official affiliate materials or tracking IDs.
- 32 rendered screenshot checks (PC 1440px and mobile 390px) across home, categories, comparison, products and languages: no missing rendered image or horizontal overflow; zero external traffic. Full original commercial code must be rechecked at production approval, without unnecessary ad clicks / test purchase / tracking.
- Preview artifact is separate from deployment; production and AdSense review were not changed. Any future merge requires owner approval and a fresh main comparison, production build and verification.
