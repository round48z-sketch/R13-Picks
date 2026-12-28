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

## Commerce completion candidate (2026-12-28, owner-approved visual design; publication not approved)

Branch `prototype/editorial-media-commerce-1228` builds on the approved editorial prototype. Image/affiliate presentation changes:
- Preserve 47 existing single article formal image-ad placements (35 A8 and 12 Moshimo), plus the existing independently permitted GLUCK photo. No AI image represents a named product. Continue using natural editorial copy without an image when genuine independent reuse or applicable formal image ad is unavailable.
- Preserve 53 existing guide image-ad placements, add 13 guide placements for six prior-reviewed Moshimo image materials on the same registered site. Reuse only the intact exact image-ad HTML for those specific non-official-guide slots. Do not reactivate individually held materials, paused purchases, or override guide-specific ads. Verify program/placement eligibility again before publication, not by clicking the ads. The existing cable material shows a second-item promotional claim; no new placement added and its condition is flagged for pre-publication review.
- 66 guide image-ad placements + 47 single image-ad placements = 113 placements / 452 language placements. The separate existing GLUCK genuine photo is not counted as an ad. 72 exact image-source variants were fetched directly from the static image resource in issued code for the private offline visual preview; all decoded and inspected. No tracking domain, tracking link, impression pixel or seller redirect was requested. Private image fixtures are not deployed nor stored in Git. Commercial origin guard unchanged.
- Comparison tables link to exact product detail anchors, not extra duplicate tracking ads. Existing "read details" routes remain. One existing purchase button per single article is placed prominently by the photo/intro; bottom internal jump returns to it. Gold primary button, secondary outline, clear destination text based on the already-issued URL; raw issued anchors and original label are untouched (separate store label). No fabricated URLs, no duplicate impressions. 660 existing purchase-button language placements preserved exactly.
- On official image-only ads, a direct text purchase CTA is not invented when an approved text link is absent/held. Independent manufacturer images require actual placement permission. A8 placement-level review and outstanding advertising-image conditions must be cleared before publication, while maintaining existing affiliate and GA4 code.
- Build 642 routes; offline preview 636 routes, 588 article pages, 4 languages; 27 protected content/SEO/advertising/analytics files byte-identical to production base, official comparison purchase-material object exactly identical. All H1s, PR notes, internal route targets retained. Production branch/AdSense remain unmodified. Review the private HTML on desktop and mobile before authorizing main merge.

## 継続運営基準（オーナー指示 2026-12-28 21:31 JST）
- まとめ・比較・特集を中心に、検索需要、読者の購入判断への価値、商品の魅力、情報の正確性、報酬条件・収益性を総合して選定する。
- 企画段階で型番・色・日本向け仕様、現行販売状況、提携と報酬条件、商品写真の利用範囲、正式画像広告コードと媒体IDを確認。A8・もしもで正式画像広告が取得可能な商品を優先するが、写真の有無だけでは決めない。
- 公開商品の写真は正式ASP画像広告の原本を優先し、独立利用可能なメーカー公式写真は許諾の対象・配置に従う。AI画像を実在商品の代わりに掲載しない。AIは特集・記事テーマ・世界観の表現に限定する。
- 写真が得られない商品は文章主体で自然に構成。既存記事に正式商品写真が見つかったら、型番・広告条件・旧保留理由を確認して段階追加する。
- 原本HTML・計測ID・購入先・既存の購入ボタンを維持。広告のテストクリック/購入は禁止。非本番の広告と解析は無効。画面確認ではASP原本の静的写真だけをオフライン確認用に使用し、公開に転用しない。公開とAdSense再申請は個別承認。

## 正式画像追加候補（第49回）
- A8 GLUCK 3商品（12%）とPC next 4商品（税抜8%）、もしも楽天11商品を商品リンク発行機能から正式原本取得。全18素材の静的画像を直接確認し、16商品へ追加（A8 7、もしも9）。GLUCKは人物写真NGにつき、本人が写っていない公式商品のみ。PC nextは販売元の掲載画像であり、再生品の実発送個体の状態を保証するものではない。
- 旧商品停止・不一致の理由を維持：EC-AC8565WH（掲載中の販売先との不一致・停止注記の整合要確認）、UGREEN 35530（仕様の不一致）は新原本を得ても追加しない。
- 未掲載枠だけに追加。以前の原本・計測ID、購入ボタン、記事の本文（GLUCK3記事×4言語の古い写真保留注記のみ削除）、PR、SEO、4言語、URLを維持。A8画像広告の必要な掲載URL登録・広告主条件再確認は本番反映承認時に実施。既存の広告停止条件も維持する。
- 16単品・16比較商品枠追加、4言語128掲載枠。正式画像は合計単品63・比較82。独立許諾画像を含む実物写真は単品64/112、比較82/155（写真未表示の広告枠4は含めない）。残り48単品・73比較商品枠、重複を除く54商品（今回原本は得たが個別保留2、その他52は未解決）。これらを取得不能と断定しない。
- もしも管理画面の検索中に予期せず楽天販売ページ（広告由来パラメータ付き）への遷移を観測。その時点で操作停止。意図したテストクリックはしていないが、計測の有無は不明。確認用HTMLは外部通信ゼロ。
