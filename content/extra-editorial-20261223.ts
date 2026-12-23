import type { Article, ArticleImage, RoundupPick } from "./articles";
import type { ArticleTranslation, RoundupPickTranslation } from "./i18n/article-types";
import type { Locale } from "./i18n/config";

export const walletGuideSlug = "slim-wallet-vs-sacoche";
export const dryerGuideSlug = "hair-dryer-travel-vs-home";
const slim = "life-pocket-slim-wallet", bag = "life-pocket-sacoche-wallet", rede = "rede-hairdry-plus", silk = "kinujo-silk-premium-dryer-pro";
type T = ArticleTranslation;
const labels = {
 ja:["購入前のチェックリスト","使い方から選ぶ","掲載モデル","各モデルの特徴","特徴","こんな人におすすめ","注意点","詳しく見る","価格・在庫は販売ページでご確認ください。","比較・選び方"],
 en:["Before buying","Choose by your routine","Models in this guide","A closer look","Features","Good for","Considerations","Read more","Check current price and availability on the seller’s page.","Comparison guide"],
 ko:["구매 전 체크리스트","사용 환경에 맞춰 고르기","소개 모델","모델별 특징","특징","추천 대상","주의 사항","자세히 보기","가격과 재고는 판매 페이지에서 확인하세요.","비교·구매 가이드"],
 zh:["购买前检查清单","按使用场景挑选","本文介绍的型号","各型号的特点","特点","适合人群","注意事项","查看详情","实时价格和库存请以销售页面为准。","对比选购指南"]
} as const;
function guide(locale:Locale,data:Omit<T,"seoTitle"|"productType"|"pointsTitle"|"sectionsTitle"|"overviewTitle"|"picksTitle"|"pickFeaturesLabel"|"pickRecommendedLabel"|"pickCautionLabel"|"ctaLabel"|"note">):T {
 const l=labels[locale];return {...data,seoTitle:data.title+" | R13 Picks",productType:l[9],pointsTitle:l[0],sectionsTitle:l[1],overviewTitle:l[2],picksTitle:l[3],pickFeaturesLabel:l[4],pickRecommendedLabel:l[5],pickCautionLabel:l[6],ctaLabel:l[7],note:l[8]};
}
const sec=(title:string,body:string)=>({title,body});
function pick(locale:Locale,slug:string,name:string,shortLabel:string,tagline:string,features:string[],recommendedFor:string[],cautions:string[]):RoundupPickTranslation{
 return {slug,name,shortLabel,tagline,features,recommendedFor,cautions,tags:[shortLabel],priceGuide:"",linkLabel:labels[locale][7]};
}
const wJA=guide("ja",{
 title:"薄い財布とサコッシュウォレット、どっちが便利？ 身軽な外出のための2モデル比較",
 description:"LIFE POCKETのSlim WalletとSacoche Walletを比較。7mmの薄型財布と財布一体型の小さなバッグを、持ち物、収納方法、重さ、本革の質感で選ぶ。",
 excerpt:"ポケットだけで出かけるか、スマホもまとめて斜め掛けにするか。黒い革小物で身軽な外出を考えます。",
 intro:"【2026年12月23日確認】Slim Walletのブラック単品（MAMORIO CARD別売）は公式ストアで6,050円・在庫ありでした。一方、財布とMAMORIO CARDのセットは売り切れでした。対応していることと、タグが付属することは別です。最新の価格・在庫・セット内容を購入前にご確認ください。 買い物や散歩、カフェに出かけるとき、いつものバッグを持たなくても十分な日があります。そんなときに便利なのが、現金とカードを小さくまとめる薄型財布や、必要な小物まで肩に掛けられる財布一体型のサコッシュです。今回はLIFE POCKETのSlim WalletとSacoche Walletを、2026年12月23日に確認した公式仕様・販売情報から比較。黒いレザーを暮らしに取り入れながら、外出時の荷物をどう減らすか考えます。実測・実使用によるレビューではありません。冒頭の写真はAI生成のイメージで、実物写真ではありません。",
 imageAlt:"黒い薄型財布と小さなショルダーポーチ、スマートフォンを配置したAI生成イメージ",
 points:["毎日使うカード・紙幣・硬貨と、スマートフォンや鍵を机に出して確認する。","財布をポケットに入れたいか、肩に掛けて手を空けたいかを考える。","製品の外寸と収納部分の内寸は同じではない。スマホはケース込みで入るか確認する。","紛失防止タグは対応・付属・在庫を区別し、別売品やスマートフォン側の条件も確認する。"],
 comparisonTable:{title:"持ち方と基本仕様の違い",headers:["モデル","外寸／重量","素材","収納の考え方"],rows:[
 ["Slim Wallet","約10.8×9.3×0.7cm／57g","サフィアーノレザー（牛革）","普段の財布を薄く・小さくする"],["Sacoche Wallet","約23×15×2cm／183g","ベジタブルタンニンレザー（牛革）","ストラップで小物と財布をまとめる"]]},
 sections:[
 sec("ポケットの中を軽くするなら、まず財布の厚みから","支払いの多くがスマートフォンでも、予備の現金や身分証を持つ場面は残ります。Slim Walletの本体厚さは約7mm。薄く仕上げられる理由は、財布の中に入れるものを絞りやすいことです。カードを何枚も重ねたり硬貨を多く入れたりすれば当然厚みは増します。よく使うカードと予備の現金を選び、残りは必要な日のみ持つという整理から始めると、薄型財布の良さが生きます。"),
 sec("ポケットを空けたい日は、サコッシュという選択肢","スマートフォンや小物を一緒に持ち歩くなら、23×15cmの薄型サコッシュは財布とは異なる使い方ができます。ストラップの長さを調節でき、紙幣と硬貨を一緒に入れたときに硬貨が下のコインポケットへ落ちる仕組みも公式ページに案内されています。ただし外寸は23×15×2cmなので、厚みのある物や大きなスマートフォンが必ず収まるわけではありません。収納する物を先に決め、内寸や開口部を確認して選ぶのがおすすめです。"),
 sec("黒を揃えても、革の表情は同じではない","Slim Walletは細かな型押しのサフィアーノレザー、Sacoche Walletは植物由来のタンニンで鞣した牛革。革の種類が異なるため、表情や手触りを好みに合わせて選べます。財布をバッグの中から出す日常では表面の状態やファスナーの扱いやすさ、肩に掛けるならストラップの長さと服に対するバランスを確かめたいところです。天然皮革なので個体差や使用に伴う変化があります。"),
 sec("実際の荷物でシミュレーションする","近所の買い物なら現金・カードを薄型財布に入れ、スマホはいつものポケットへ。散歩や旅先では、身の回りの小物をサコッシュに集めると手が空きます。Slim WalletはMAMORIO CARDに対応しますが、財布単品にタグが付属するわけではありません。また、紛失を必ず防げる機能ではありません。必要な場合はタグの販売状況、対応アプリや使用環境を確認してください。")
 ],
 picks:[
 pick("ja",slim,"LIFE POCKET Slim Wallet","薄さ7mm・ポケット向き","服のシルエットを崩さず、小さなバッグにも収めたい日に。カードと現金を必要な分だけ持つスタイルに合わせやすい、黒の薄型財布です。",["約10.8×9.3×0.7cm、約57g","サフィアーノレザー（牛革）","YKKファスナー、MAMORIO CARD対応"],["現金とカードを少量持ち歩く人","財布の厚みや重量を減らしたい人"],["紹介リンクは黒・財布単品。MAMORIO CARDは別途必要で、セットの在庫は別。荷物を入れると厚みは増します。"]),
 pick("ja",bag,"LIFE POCKET Sacoche Wallet","斜め掛け・小物も一緒に","財布をバッグから出し入れする動作を減らしたい日に。ストラップ付きの革小物に、紙幣、硬貨、必要最小限の荷物をまとめる考え方です。",["外寸約23×15×2cm、約183g","ストラップ約75～135cm","ベジタブルタンニンレザー（牛革）、YKKファスナー","紙幣と硬貨を分ける構造、RFIDブロックスリーブ付属"],["バッグを別に持たず身軽に出かけたい人","小銭の出し入れと両手の自由さを大切にする人"],["収納部は外寸より小さくなります。ケース込みのスマホ、鍵、充電器などが入るかは購入前に確認。"])
 ],
 recommendedTitle:"こんな人に役立つ比較",recommendedFor:["小さめの黒いレザー財布を探している人","普段の外出時にバッグやポケットの荷物を減らしたい人"],
 summary:"財布だけを小さくしたいならSlim Wallet、スマホや小物も一緒に肩に掛けたいならSacoche Walletを検討しましょう。持ち物を減らすための一品なので、先に普段の荷物を見直してから選ぶと無駄がありません。"
});
const wEN=guide("en",{
 title:"Slim wallet or crossbody wallet? Two ways to carry less on short outings",
 description:"Compare LIFE POCKET Slim Wallet and Sacoche Wallet by dimensions, weight, leather, and how you carry cards, cash and small essentials.",
 excerpt:"A slim wallet for your pocket, or a small crossbody to free your hands? Start with the items you actually carry.",
 intro:"Stock check (December 23, 2026): The black Slim Wallet-only variant was available for ¥6,050 at the official store. The wallet-and-MAMORIO CARD bundle was sold out. Compatibility does not mean a tracker is included. Confirm current price, stock and bundle details before ordering. A short trip to the café or shops may not justify bringing your usual bag. A slim wallet can keep cash and cards compact, while a wallet with a shoulder strap makes room for a few other essentials. This guide compares LIFE POCKET Slim Wallet and Sacoche Wallet using official specifications and seller information checked on December 23, 2026. Both fit a refined black-accessory wardrobe, but support different routines. We did not measure or personally test the products. The opening photograph is an AI-generated concept, not a photo of the actual models.",
 imageAlt:"AI-generated concept of a black slim wallet, small crossbody pouch and smartphone",
 points:["Lay out your daily cards, notes, coins, phone and keys.","Decide whether you prefer a wallet in a pocket or a strap that leaves your hands free.","Outer dimensions are not interior dimensions. Check the opening and phone size including its case.","Distinguish tracker compatibility from inclusion; check stock, compatible devices and app requirements."],
 comparisonTable:{title:"Carry style and specifications",headers:["Model","Outer size / weight","Leather","Carry style"],rows:[["Slim Wallet","Approx. 10.8×9.3×0.7 cm / 57 g","Saffiano cowhide","Compact pocket wallet"],["Sacoche Wallet","Approx. 23×15×2 cm / 183 g","Vegetable-tanned cowhide","Wallet and small shoulder pouch"]]},
 sections:[
 sec("For a lighter pocket, start with thickness","Even if most payments are made by phone, an ID card and backup cash may still be useful. Slim Wallet is about 7 mm thick before filling. Keeping the contents deliberately limited is the point: several cards or a pile of coins will add bulk. Sort out the cards and cash you truly need before choosing a slim design."),
 sec("Free your pockets with a small crossbody","Sacoche Wallet has a different role. Its strap can be adjusted, and LIFE POCKET describes an arrangement that lets coins drop into a lower coin pocket when notes and coins are placed in the bill compartment together. The outer body measures 23×15×2 cm; a bulky phone or accessory will not necessarily fit. Check the interior and opening against the items you intend to carry."),
 sec("Different leather, even in the same black color","Slim Wallet uses finely embossed Saffiano cowhide. Sacoche Wallet uses vegetable-tanned cowhide. The surface, feel and way the leather changes with use can differ. Consider zipper access, the strap length and how the bag sits against your clothing. Natural leather varies from piece to piece."),
 sec("Try a packing list before buying","For nearby errands, take a few cards and some backup cash in a slim wallet and keep the phone in your usual pocket. On a walk or while travelling, the strap option consolidates small items. Slim Wallet supports MAMORIO CARD, but the wallet-only listing does not include a tracker. No tracker guarantees prevention of loss; check the app, availability and operating conditions separately.")
 ],
 picks:[pick("en",slim,"LIFE POCKET Slim Wallet","7 mm / pocket carry","A slim black wallet for days when you want less bulk in a pocket or small bag, keeping cards and cash to the essentials.",["Approx. 10.8×9.3×0.7 cm, 57 g","Saffiano cowhide","YKK zipper; compatible with MAMORIO CARD"],["People who carry a small amount of cash and cards","Anyone who wants a thinner, lighter wallet"],["The linked item is black, wallet only. The tracker is separate; bundle stock can differ. Contents increase thickness."]),pick("en",bag,"LIFE POCKET Sacoche Wallet","Hands-free carry","A leather shoulder pouch that combines a wallet with space for small daily items, reducing the need to take a wallet out of another bag.",["Outer size approx. 23×15×2 cm, 183 g","Strap approx. 75–135 cm","Vegetable-tanned cowhide; YKK zipper","Coin separation structure; RFID blocking sleeve included"],["People who want to walk without a separate bag","Anyone who values access to coins and free hands"],["Interior space is smaller than outer measurements. Check fit for a cased phone, keys or other bulky items."])],
 recommendedTitle:"Who this guide is for",recommendedFor:["Readers looking for compact black leather accessories","People who want to carry fewer items on everyday outings"],summary:"Choose Slim Wallet if reducing wallet thickness is the priority. Consider Sacoche Wallet if you want to carry a few other essentials over your shoulder. The best choice starts with the contents, not the size of the product alone."
});
const wKO=guide("ko",{
 title:"슬림 지갑과 사코슈 지갑, 어느 쪽이 편할까? 가벼운 외출을 위한 두 모델 비교",
 description:"LIFE POCKET Slim Wallet과 Sacoche Wallet을 크기·무게·가죽·수납 방식으로 비교합니다. 카드와 현금만 들고 다니거나 작은 소지품까지 함께 휴대하는 방법을 알아봅니다.",
 excerpt:"주머니를 가볍게 할지, 작은 가방으로 손을 자유롭게 할지. 평소 들고 다니는 물건부터 살펴봅니다.",
 intro:"재고 확인(2026년 12월 23일): 공식 스토어에서 블랙 Slim Wallet 단품은 6,050엔으로 재고가 있었고, 지갑과 MAMORIO CARD 세트는 품절 상태였습니다. 호환된다는 것과 추적 태그가 포함된다는 것은 다릅니다. 구매 전 가격, 재고, 세트 구성을 다시 확인하세요. 카페나 가까운 가게에 갈 때 평소의 큰 가방까지 필요하지 않은 날이 있습니다. 현금과 카드를 얇게 정리하는 지갑과 작은 소지품을 어깨에 걸고 다니는 지갑형 사코슈는 서로 다른 외출 방식에 어울립니다. 2026년 12월 23일 확인한 공식 사양과 판매 정보를 바탕으로 LIFE POCKET의 두 모델을 비교합니다. 실제 사용·측정에 의한 리뷰는 아닙니다. 첫 사진은 AI로 만든 이미지이며 실제 제품 사진이 아닙니다.",
 imageAlt:"검은 슬림 지갑, 작은 크로스백, 스마트폰을 배치한 AI 생성 이미지",
 points:["매일 쓰는 카드, 지폐, 동전, 스마트폰과 열쇠를 먼저 꺼내 확인합니다.","지갑을 주머니에 넣을지, 스트랩을 걸어 두 손을 자유롭게 할지 정합니다.","외부 크기는 내부 수납 공간과 다릅니다. 케이스를 씌운 스마트폰의 크기와 입구를 확인하세요.","분실 방지 태그 호환 여부와 기본 구성 여부는 다릅니다. 별도 판매, 재고, 앱 조건을 확인하세요."],
 comparisonTable:{title:"휴대 방식과 기본 사양",headers:["모델","외부 크기 / 무게","소재","휴대 방식"],rows:[["Slim Wallet","약 10.8×9.3×0.7 cm / 57g","사피아노 소가죽","주머니에 넣는 슬림 지갑"],["Sacoche Wallet","약 23×15×2 cm / 183g","베지터블 태닝 소가죽","지갑과 작은 숄더백을 하나로"]]},
 sections:[sec("주머니를 가볍게 하려면 두께부터","주로 스마트폰으로 결제하더라도 신분증과 예비 현금이 필요한 경우가 있습니다. Slim Wallet은 내용물을 넣기 전 두께가 약 7mm입니다. 카드나 동전을 많이 넣으면 두께가 늘어나므로, 꼭 필요한 물건만 추려 담는 것이 중요합니다."),sec("주머니를 비우고 싶다면 작은 크로스백","Sacoche Wallet은 스트랩 길이를 조절할 수 있고, 공식 안내에 따르면 지폐 수납부에 함께 넣은 동전이 아래 코인 포켓으로 떨어지는 구조입니다. 외부 크기는 23×15×2cm이므로 두꺼운 물건이나 큰 스마트폰이 반드시 들어가는 것은 아닙니다. 수납부의 실제 크기와 입구를 비교하세요."),sec("같은 검은색이라도 가죽의 표정은 다릅니다","Slim Wallet은 잔잔한 무늬의 사피아노 소가죽, Sacoche Wallet은 식물성 탄닌으로 무두질한 소가죽입니다. 표면과 촉감, 사용에 따른 변화가 다를 수 있습니다. 지퍼의 접근성, 스트랩 길이, 옷과 어울리는 비율도 살펴보세요. 천연 가죽은 개체별 차이가 있습니다."),sec("평소 소지품으로 미리 확인하기","가까운 외출에는 카드와 예비 현금을 슬림 지갑에 넣고 폰은 평소 주머니에 넣는 방법이 있습니다. 산책이나 여행에서는 스트랩으로 작은 소지품을 모아 두 손을 자유롭게 할 수 있습니다. Slim Wallet은 MAMORIO CARD와 호환되지만 지갑 단품에는 태그가 포함되지 않습니다. 분실 방지를 보장하지 않으므로 재고와 앱, 사용 환경을 확인하세요.")],
 picks:[pick("ko",slim,"LIFE POCKET Slim Wallet","7mm · 주머니 휴대","주머니나 작은 가방에서 부피를 줄이고 싶은 날, 카드와 현금을 필요한 만큼만 담기 좋은 검은 지갑입니다.",["약 10.8×9.3×0.7cm, 57g","사피아노 소가죽","YKK 지퍼, MAMORIO CARD 호환"],["소량의 현금과 카드를 휴대하는 사람","지갑 두께와 무게를 줄이고 싶은 사람"],["링크는 검은색 지갑 단품입니다. 태그는 별도이며 세트 재고는 다를 수 있습니다. 내용물을 넣으면 두꺼워집니다."]),pick("ko",bag,"LIFE POCKET Sacoche Wallet","크로스 휴대 · 작은 소지품","다른 가방에서 지갑을 꺼내는 동작을 줄이고, 필요한 물건을 하나로 모을 수 있는 가죽 숄더백형 지갑입니다.",["외부 약 23×15×2cm, 183g","스트랩 약 75~135cm","베지터블 태닝 소가죽, YKK 지퍼","동전 분리 구조, RFID 차단 슬리브 포함"],["별도 가방 없이 가볍게 외출하는 사람","동전 사용과 두 손의 자유를 중요하게 생각하는 사람"],["내부 공간은 외부 크기보다 작으므로 케이스를 씌운 스마트폰이나 열쇠가 들어가는지 확인하세요."])],
 recommendedTitle:"이런 독자에게 도움이 됩니다",recommendedFor:["작은 검은 가죽 소품을 찾는 사람","일상 외출 시 소지품을 줄이고 싶은 사람"],summary:"지갑을 얇게 만들고 싶다면 Slim Wallet, 작은 소지품까지 어깨에 걸고 싶다면 Sacoche Wallet을 검토하세요. 제품 크기만 보기보다 매일 휴대하는 물건부터 정리하는 것이 좋습니다."
});
const wZH=guide("zh",{
 title:"超薄钱包还是斜挎钱包？轻装出门的两款选择",
 description:"从尺寸、重量、皮革材质和收纳方式比较 LIFE POCKET Slim Wallet 与 Sacoche Wallet，看看如何携带少量卡片、现金与随身小物。",
 excerpt:"是让口袋更轻薄，还是把随身小物装进斜挎钱包？先看看每天真正需要带什么。",
 intro:"库存确认（2026年12月23日）：官方商城的黑色 Slim Wallet 单品为6,050日元，有货；钱包与 MAMORIO CARD 套装已售罄。兼容不代表随附防丢标签。购买前请重新确认价格、库存及套装内容。 去咖啡馆、散步或在附近购物时，有些日子并不需要带平时的大包。薄型钱包适合精简现金与卡片，钱包式斜挎包则可以同时携带一些小物。本篇根据2026年12月23日核对的官方规格与销售信息，比较 LIFE POCKET 的两款产品。它们都可以融入黑色皮具搭配，但使用场景不同。本文未进行实测或实际使用评测。开篇照片为AI生成的概念图，并非实际商品照片。",
 imageAlt:"黑色薄型钱包、小型斜挎包与手机的AI生成概念图",
 points:["先整理出平日使用的卡片、纸币、零钱、手机和钥匙。","考虑钱包是放进口袋，还是用肩带腾出双手。","外部尺寸不等于内部可用空间，确认开口与带壳手机的尺寸。","防丢标签是否兼容、是否随附是两回事，需确认另购、库存及应用要求。"],
 comparisonTable:{title:"携带方式与基本规格",headers:["型号","外部尺寸 / 重量","材质","适合的携带方式"],rows:[["Slim Wallet","约10.8×9.3×0.7cm / 57g","十字纹牛皮（Saffiano）","放入口袋的薄型钱包"],["Sacoche Wallet","约23×15×2cm / 183g","植鞣牛皮","钱包与小型斜挎包合一"]]},
 sections:[sec("想让口袋更轻便，先看钱包厚度","即使多数时候使用手机支付，仍可能需要随身携带证件和备用现金。Slim Wallet 空置时厚约7mm；放入大量卡片或零钱后自然会变厚。先挑出真正经常使用的卡片和必要现金，才能发挥薄型设计的优势。"),sec("想腾空口袋，可考虑小型斜挎钱包","Sacoche Wallet 的肩带长度可调。官方介绍其结构可让一起放入纸币夹层的硬币落入下方零钱袋。外部尺寸为23×15×2cm，不代表较厚的物品或大手机一定可以放进去。选购前请核对内部空间和开口。"),sec("同样是黑色，皮革质感并不相同","Slim Wallet 使用细密压纹的 Saffiano 牛皮，Sacoche Wallet 使用植鞣牛皮。两者表面、触感以及随使用产生的变化可能不同。可以同时关注拉链是否顺手、肩带长度，以及搭配衣服时的比例。天然皮革存在个体差异。"),sec("买之前用自己的随身物品模拟","附近购物时，可把几张卡和少量现金装进薄型钱包，手机仍放在惯用口袋里。散步或旅行时，斜挎方式则便于整合小物。Slim Wallet 兼容 MAMORIO CARD，但钱包单品不附带标签，也无法保证不丢失。请另外核对库存、应用程序和使用环境。")],
 picks:[pick("zh",slim,"LIFE POCKET Slim Wallet","7mm · 适合口袋","希望口袋或小包少一点厚重感时，可以用这款黑色薄型钱包，只携带必要的卡片和现金。",["约10.8×9.3×0.7cm，57g","Saffiano 压纹牛皮","YKK 拉链，兼容 MAMORIO CARD"],["只携带少量现金和卡片的人","想减少钱包厚度与重量的人"],["链接为黑色钱包单品，标签需另购，套装库存可能不同。装入物品后会变厚。"]),pick("zh",bag,"LIFE POCKET Sacoche Wallet","斜挎 · 随身小物","不想反复从包中取钱包时，可以用带肩带的皮革小包把少量必需品、纸币和零钱集中起来。",["外部尺寸约23×15×2cm，183g","肩带约75～135cm","植鞣牛皮，YKK 拉链","硬币分隔结构，附 RFID 防护卡套"],["想减少另带一个包的人","重视零钱取用及腾出双手的人"],["内部空间小于外部尺寸，请确认带壳手机、钥匙等物品能否容纳。"])],
 recommendedTitle:"适合哪些读者",recommendedFor:["正在寻找小巧黑色皮革配件的人","想精简日常外出物品的人"],summary:"如果主要目标是让钱包更薄，可以考虑 Slim Wallet；如果希望把少量小物也一起斜挎携带，可以考虑 Sacoche Wallet。先整理实际需要带的东西，再选择收纳方式。"
});
const dJA=guide("ja",{
 title:"ドライヤーは軽さだけで選ばない｜持ち運びと自宅用、2モデルで考える選び方",
 description:"Re・De Hairdry+とKINUJO Silk Premium Dryer PROを比較。重さ、電圧、コード、温度と風量、付属品から、旅行・自宅で使うドライヤーを選ぶ。",
 excerpt:"本体の重さ、収納、電圧、ノズル。いつ・どこで髪を乾かすかで、欲しい仕様が変わります。",
 intro:"朝の支度やお風呂上がりに必ず使うドライヤー。軽さは魅力的ですが、旅先に持っていく場合と、自宅の洗面台でじっくりスタイリングする場合では、欲しい仕様が少し違います。Re・De Hairdry+（DR02A）と黒のKINUJO Silk Premium Dryer PRO（KP601）を、2026年12月23日に確認したメーカー仕様と販売情報から比較します。速乾性や髪への効果の実測・実使用による評価は行っていません。冒頭の写真はAI生成のイメージで、実物写真ではありません。",
 imageAlt:"黒い洗面台にコンパクトなドライヤーと大きめのドライヤーを置いたAI生成イメージ",
 points:["自宅専用か、旅行・海外出張にも持っていくかを考える。","重さは本体・コード・ノズルのどこまで含むかを揃えて比較する。","洗面台のコンセント位置、定格電力、コードの長さを確認する。","温度・風量の切替方法、ノズルの用途、収納場所を確認する。"],
 comparisonTable:{title:"持ち運びと自宅使用で異なる基本仕様",headers:["モデル","本体重量／コード","定格電圧・消費電力","調節・付属品"],rows:[
 ["Re・De Hairdry+ DR02A","約280g／約1.8m（本体・コード別）","AC100–240V、1000–900W","5モード／ノズル・スタンド・トラベルポーチ"],
 ["KINUJO Silk Premium Dryer PRO KP601","約392g／約3m（本体・コード別）","AC100V（国内専用）、1250W","温度3段階・風量3段階／ノズル3種・スタンド"]
 ]},
 sections:[
 sec("本体の軽さと、荷物全体の重さは別","Re・De Hairdry+はメーカー公称で約280g（本体のみ、ノズル・コード除く）。KINUJOのPROは約392g（本体のみ）で、数値上の差は約112gです。日常の取り回しをイメージしやすい差ですが、長時間使ったときの負担は重心や握り方によっても変わります。旅行ではポーチ、ノズル、電源コードを含む荷物全体を考えましょう。"),
 sec("旅行用なら、型番と電圧の確認が先","Re・De Hairdry+のDR02AはAC100–240V対応です。似た名前の旧DR01Aはメーカーのサポートページで100V専用と案内されているため、購入時に型番を取り違えないようにしましょう。対応電圧でも渡航先によっては変換プラグが必要です。KINUJO KP601はAC100V国内専用で、海外利用を目的に選ぶ機種ではありません。電圧、電源設備、使用条件は製品の取扱説明書に従ってください。"),
 sec("自宅ではコードとノズルが日常の使いやすさを変える","KINUJO KP601の約3mのコードは、サロン向けに設計された長さ。コンセントと鏡の位置が離れている場合には扱いを検討する価値がありますが、狭い洗面台では余ったコードを収納する手間もあります。ブロー・エアリー・ボリューム用の3種類のノズル、温度と風量の3段階切替を使い分けられるのも特徴。Re・Deは約1.8mのコードと5つのモードを備え、トラベルポーチとスタンドが付属します。"),
 sec("風量・速乾・美髪の数値は読み方に注意","風や熱に関するメーカー独自の試験条件が異なると、カタログ数値だけで乾燥時間や仕上がりの優劣は判断できません。髪の量や長さ、使用モード、距離などでも結果は変わります。本記事では確認できた定格、重さ、調節、付属品を比較し、効果を約束する表現や順位付けはしていません。洗面所のコンセントの定格も確認し、取扱説明書の安全上の注意を守って使いましょう。")
 ],
 picks:[
 pick("ja",rede,"Re・De Hairdry+（DR02A）","軽量・海外対応","旅行にも日常にも同じドライヤーを持ち歩きたい人へ。コンパクトな本体とトラベルポーチ、100–240V対応が特徴です。",["本体約280g（ノズル・コード除く）","AC100–240V、1000–900W","5モード、約1.8mコード","ノズル、スタンド、トラベルポーチ付属"],["荷物を軽くしたい人","旅行先でも使える電圧対応を重視する人"],["旧DR01Aは100V専用。海外での使用は型番・電圧・プラグ形状を確認してください。"]),
 pick("ja",silk,"KINUJO Silk Premium Dryer PRO（KP601）","国内専用・スタイリング重視","自宅で乾かし方やブローの道具を使い分けたい日に。3種類のノズルと温度・風量調節、長いコードを備えるサロン向けモデルです。",["本体約392g、約3mコード","AC100V・1250W（国内専用）","温度3段階・風量3段階","折りたたみ設計、3種ノズル・スタンド付属"],["自宅の鏡とコンセントの位置に合わせたい人","ノズルや温度・風量を使い分けたい人"],["サロン専売のPROモデルです。海外利用不可。メーカー保証は家庭使用で購入日から1年間、サロン使用は6か月。購入履歴を保管しましょう。"])
 ],
 recommendedTitle:"こんな人に役立つ比較",recommendedFor:["旅行にも持参できる軽いドライヤーを探している人","自宅で設定や付属品を使い分けたい人"],
 summary:"携帯性と海外対応を優先するならRe・De Hairdry+ DR02A、国内でスタイリングの選択肢や3mコードを活用したいならKINUJO KP601を検討しましょう。重さだけでなく、使う場所の電源・収納・付属品を揃えて比べることが失敗を減らすポイントです。"
});
const dEN=guide("en",{
 title:"How to choose a hair dryer: two models for travel and home styling",
 description:"Compare Re・De Hairdry+ DR02A and KINUJO Silk Premium Dryer PRO KP601 by body weight, voltage, cord length, controls and attachments.",
 excerpt:"Weight, storage, voltage and nozzles matter differently at home and away. Match the dryer to your routine.",
 intro:"A dryer is part of everyday grooming, but the requirements of a portable model and a dryer used at a home vanity are not identical. We compare Re・De Hairdry+ (DR02A) and KINUJO Silk Premium Dryer PRO (KP601) in black, using manufacturer specifications and seller information checked December 23, 2026. We have not conducted hands-on or measured drying-time or hair-effect tests. The opening photograph is an AI-generated concept rather than an image of the actual products.",
 imageAlt:"AI concept photograph of two black hair dryers on a charcoal vanity",
 points:["Decide whether you need the dryer only at home or also on overseas trips.","Compare the same definition of weight: body, cord and nozzle may be measured separately.","Check socket location, electrical ratings and cord length.","Consider the control modes, nozzle functions and storage space."],
 comparisonTable:{title:"Specifications for home and travel",headers:["Model","Body weight / cord","Voltage / power","Controls / accessories"],rows:[["Re・De Hairdry+ DR02A","Approx. 280 g / 1.8 m (cord separate)","AC 100–240 V, 1000–900 W","5 modes; nozzle, stand and travel pouch"],["KINUJO Silk Premium Dryer PRO KP601","Approx. 392 g / 3 m (cord separate)","AC 100 V, Japan only; 1250 W","3 heat and 3 airflow levels; 3 nozzles and stand"]]},
 sections:[sec("Body weight and the weight of your luggage are different","Re・De specifies about 280 g for the body, excluding the nozzle and cord. KINUJO specifies about 392 g for the body only, a nominal difference of 112 g. Balance and grip also influence how a dryer feels in use; for a trip, include the cord, pouch and nozzle when budgeting luggage weight."),sec("For travel, check the model number and voltage first","Re・De Hairdry+ DR02A supports AC 100–240 V. The manufacturer notes that the earlier DR01A is 100 V only, so check the model number when buying. An appropriate plug adapter may still be required at your destination. KINUJO KP601 is an AC 100 V model for Japan only, not a choice for international use. Follow the product manual and local electrical requirements."),sec("At home, cord length and accessories matter","KINUJO’s approximately 3 m cord is designed for salon use, offering extra reach when the mirror and outlet are separated. In a small bathroom, that length can instead mean extra cable to store. Its three nozzles and separate three-level heat and airflow settings provide styling options. Re・De has a roughly 1.8 m cord, five modes, a travel pouch and stand."),sec("Be careful with drying and hair-effect claims","Different brands may measure airflow and drying time under different conditions. Hair length, volume, selected mode and distance also matter. Rather than ranking drying speed or promising a result, we compare confirmed ratings, weight, controls and accessories. Check electrical ratings at the intended outlet and observe the safety precautions in the manual.")],
 picks:[pick("en",rede,"Re・De Hairdry+ (DR02A)","Lightweight / international voltage","A compact option for people who want to carry the same dryer away from home, with a travel pouch and 100–240 V compatibility.",["Body approx. 280 g (excluding nozzle and cord)","AC 100–240 V, 1000–900 W","5 modes, approx. 1.8 m cord","Nozzle, stand and travel pouch included"],["Travellers who want to reduce luggage weight","People who value broad voltage compatibility"],["Earlier DR01A supports 100 V only. Verify the actual model, voltage and plug requirements before travelling."]),pick("en",silk,"KINUJO Silk Premium Dryer PRO (KP601)","Japan only / styling controls","A salon-oriented option for using different nozzles and settings at home, with a long cord and separate heat and airflow adjustments.",["Body approx. 392 g, cord approx. 3 m","AC 100 V / 1250 W (Japan only)","3 heat levels and 3 airflow levels","Foldable design; three nozzles and stand"],["People with a mirror and socket farther apart","People who want to vary the nozzle, heat and airflow"],["Salon-exclusive PRO model; not for overseas use. Manufacturer warranty: one year for household use, six months for salon use. Keep the purchase record."])],
 recommendedTitle:"Who this guide is for",recommendedFor:["Readers seeking a lighter dryer for travel","People who want separate styling settings and accessories at home"],summary:"If portability and voltage compatibility are priorities, consider Re・De Hairdry+ DR02A. If you want more styling options and a 3 m cord for use in Japan, consider KINUJO KP601. Look beyond the body weight and compare power requirements, storage and attachments for the place you will actually use it."
});
const dKO=guide("ko",{
 title:"헤어드라이어는 무게만으로 고르지 마세요｜여행용과 가정용 두 모델 비교",
 description:"Re・De Hairdry+ DR02A와 KINUJO Silk Premium Dryer PRO KP601을 본체 무게, 전압, 코드 길이, 온도·풍량, 구성품으로 비교합니다.",
 excerpt:"무게, 수납, 전압, 노즐. 어디에서 어떻게 머리를 말릴지에 따라 필요한 사양이 달라집니다.",
 intro:"아침 준비나 샤워 후에 사용하는 드라이어는 일상 필수품이지만 여행지에서 쓰는 제품과 집에서 스타일링하는 제품에 원하는 사양은 조금 다릅니다. 2026년 12월 23일 확인한 제조사 사양과 판매 정보를 기준으로 Re・De Hairdry+ DR02A와 검은색 KINUJO Silk Premium Dryer PRO KP601을 비교합니다. 건조 시간이나 모발 효과의 실제 사용·측정 테스트는 하지 않았습니다. 첫 사진은 AI 생성 이미지로 실제 제품 사진이 아닙니다.",
 imageAlt:"검은 세면대에 두 개의 헤어드라이어를 놓은 AI 생성 이미지",
 points:["집에서만 쓸 것인지 해외여행에도 휴대할 것인지 생각합니다.","본체, 코드, 노즐 포함 여부를 맞춰 무게를 비교합니다.","콘센트 위치, 정격 소비전력, 코드 길이를 확인하세요.","온도·풍량 조절, 노즐 용도와 수납 공간도 확인합니다."],
 comparisonTable:{title:"여행과 가정에서 확인할 기본 사양",headers:["모델","본체 무게 / 코드","정격 전압·전력","조절·구성품"],rows:[["Re・De Hairdry+ DR02A","약 280g / 약 1.8m (코드 별도)","AC 100~240V, 1000~900W","5 모드, 노즐·스탠드·여행 파우치"],["KINUJO Silk Premium Dryer PRO KP601","약 392g / 약 3m (코드 별도)","AC 100V 일본 국내 전용, 1250W","온도 3단계·풍량 3단계, 노즐 3종·스탠드"]]},
 sections:[sec("본체 무게와 총 휴대 무게는 다릅니다","Re・De Hairdry+는 노즐과 코드를 제외한 본체가 약 280g, KINUJO PRO는 본체만 약 392g으로 사양상 약 112g 차이가 납니다. 실제 사용 시 부담은 무게중심이나 잡는 방법에 따라서도 달라집니다. 여행을 준비할 때는 파우치, 노즐, 코드까지 포함한 짐의 무게를 고려하세요."),sec("여행용은 모델 번호와 전압부터 확인","DR02A는 AC 100~240V를 지원합니다. 제조사는 이전 모델 DR01A가 100V 전용이라고 안내하므로 제품 이름이 비슷해도 모델 번호를 확인해야 합니다. 목적지에 따라 적합한 플러그 어댑터가 필요할 수 있습니다. KP601은 AC 100V 일본 국내 전용이며 해외 사용을 위한 제품이 아닙니다. 사용 설명서와 현지 전기 조건을 따르세요."),sec("집에서는 코드와 노즐도 중요","KP601의 약 3m 코드는 살롱 사용을 고려한 길이입니다. 콘센트와 거울이 멀면 여유가 있지만 좁은 세면대에서는 남는 선을 정리해야 할 수 있습니다. 세 가지 노즐과 온도·풍량 각 3단계 조절은 다양한 스타일링에 사용할 수 있습니다. Re・De는 약 1.8m 코드와 5가지 모드, 여행 파우치 및 스탠드를 제공합니다."),sec("건조 시간과 모발 효과를 해석할 때","브랜드마다 풍량이나 건조 시험의 조건이 다를 수 있습니다. 모발 길이와 양, 사용 모드, 거리 등도 결과에 영향을 줍니다. 이 글은 성능 순위를 매기거나 효과를 보장하지 않고 확인한 정격, 무게, 조절 방식과 구성품을 비교합니다. 콘센트의 정격과 설명서의 안전 주의사항도 확인하세요.")],
 picks:[pick("ko",rede,"Re・De Hairdry+ (DR02A)","가벼움 · 해외 전압 대응","일상과 여행에서 같은 드라이어를 휴대하고 싶은 사람에게, 작은 본체와 파우치, 100~240V 대응이 특징입니다.",["노즐과 코드를 제외한 본체 약 280g","AC 100~240V, 1000~900W","5가지 모드, 약 1.8m 코드","노즐·스탠드·여행 파우치 포함"],["여행 짐을 가볍게 하고 싶은 사람","폭넓은 전압 대응을 중시하는 사람"],["이전 모델 DR01A는 100V 전용입니다. 여행 전 모델 번호, 전압, 플러그 조건을 확인하세요."]),pick("ko",silk,"KINUJO Silk Premium Dryer PRO (KP601)","일본 국내 전용 · 스타일링","집에서 노즐과 조절 기능을 구분해 사용하고 싶은 사람에게, 길게 설계된 코드와 세 가지 노즐이 특징인 살롱용 모델입니다.",["본체 약 392g, 코드 약 3m","AC 100V, 1250W 일본 국내 전용","온도 3단계·풍량 3단계","접이식 디자인, 3종 노즐과 스탠드"],["거울과 콘센트의 위치가 떨어진 사람","노즐과 온도·풍량을 구분해 쓰고 싶은 사람"],["살롱 전용 PRO 모델이며 해외 사용 불가. 제조사 보증은 가정 사용 1년, 살롱 사용 6개월입니다. 구매 기록을 보관하세요."])],
 recommendedTitle:"이런 독자에게 도움이 됩니다",recommendedFor:["여행에 가져갈 가벼운 드라이어를 찾는 사람","집에서 조절 기능과 부속품을 사용하고 싶은 사람"],summary:"휴대성과 해외 전압 대응이 우선이면 Re・De Hairdry+ DR02A, 일본 국내에서 스타일링 옵션과 3m 코드를 활용하려면 KP601을 검토하세요. 무게뿐 아니라 사용하는 장소의 전원, 수납, 부속품도 함께 비교하는 것이 좋습니다."
});
const dZH=guide("zh",{
 title:"吹风机别只看重量｜旅行携带与居家造型的两款选购对比",
 description:"从机身重量、电压、电源线长度、温度与风量调节及配件，比较 Re・De Hairdry+ DR02A 和 KINUJO Silk Premium Dryer PRO KP601。",
 excerpt:"重量、收纳、电压和风嘴同样重要。根据实际使用地点和习惯来选择。",
 intro:"吹风机是晨间准备与洗浴后的日常用品。不过旅行途中携带使用与在家中仔细造型，需要的规格有所不同。本篇根据2026年12月23日核对的厂家规格及销售信息，比较 Re・De Hairdry+（DR02A）与黑色 KINUJO Silk Premium Dryer PRO（KP601）。本文没有进行实际使用、干发时间或护发效果测定。开篇照片是AI生成的概念图，并非实际商品照片。",
 imageAlt:"深灰洗漱台上摆放两台黑色吹风机的AI概念图",
 points:["确定仅在家中使用，还是旅行与海外出差也需要携带。","比较重量时区分是否包含电源线、风嘴。","确认插座位置、额定功率和电源线长度。","检查温度和风量调节、风嘴用途及收纳空间。"],
 comparisonTable:{title:"旅行与居家主要规格对照",headers:["型号","机身重量 / 电源线","额定电压与功率","调节及配件"],rows:[["Re・De Hairdry+ DR02A","约280g / 约1.8m（线材另计）","AC 100–240V，1000–900W","5种模式，风嘴、支架、旅行收纳袋"],["KINUJO Silk Premium Dryer PRO KP601","约392g / 约3m（线材另计）","AC 100V（仅限日本国内使用），1250W","3档温度与3档风量，3种风嘴及支架"]]},
 sections:[sec("机身轻，不等于行李总重量轻","Re・De Hairdry+ 的厂家标称机身重量约280g，不含风嘴和电源线。KINUJO PRO 标称机身重量约392g，相差约112g。实际握持体验还取决于重心和握法。旅行出发前，将风嘴、电源线和收纳袋也计入行李重量。"),sec("旅行用先核对型号和电压","DR02A 支持 AC 100–240V；厂家说明旧型号 DR01A 仅支持100V，产品名相似也不能混淆。到访地区可能仍需合适的插头转换器。KP601 是 AC 100V 日本国内专用产品，不适合海外使用。遵照说明书及当地供电条件使用。"),sec("居家使用同样需要关注线长与风嘴","KP601 的约3m电源线与沙龙使用场景相关，当镜子与插座距离较远时可能有帮助；在狭小空间则可能需要收纳多余线材。三个风嘴以及各3档温度、风量可供造型选择。Re・De 配备约1.8m电源线、5种模式，并附旅行收纳袋及支架。"),sec("不要只凭风量数字判断干发与护发效果","不同厂家的风量、干发等测试条件并不一定一致，发量、长度、使用模式与距离也会影响结果。本篇比较已核实的额定参数、重量、控制和配件，不进行干发速度排名、不承诺护发效果。请核对使用地点插座的额定值并遵守说明书的安全注意事项。")],
 picks:[pick("zh",rede,"Re・De Hairdry+（DR02A）","轻巧 · 支持宽电压","想在旅行与日常都使用同一台吹风机，可关注轻巧机身、旅行袋及100–240V电压范围。",["机身约280g，不含风嘴和电源线","AC 100–240V，1000–900W","5种模式、约1.8m电源线","附风嘴、支架及旅行袋"],["希望减轻旅行行李重量的人","重视海外使用电压范围的人"],["旧型号 DR01A 仅支持100V。旅行前务必检查实际型号、电压与插头条件。"]),pick("zh",silk,"KINUJO Silk Premium Dryer PRO（KP601）","日本国内专用 · 造型调节","面向沙龙的型号，在家中想按需求使用不同风嘴、温度和风量时，可关注其长电源线及丰富配件。",["机身约392g，约3m电源线","AC 100V、1250W（日本国内专用）","温度3档、风量3档","可折叠设计，3种风嘴和支架"],["家中镜子与插座距离较远的人","希望选择不同风嘴和温度、风量的人"],["沙龙专售PRO型号，不可海外使用。厂家保修：家庭使用购买日起1年，沙龙使用6个月。请保留购买记录。"])],
 recommendedTitle:"适合哪些读者",recommendedFor:["寻找旅行时可携带的轻量吹风机的人","希望在家中灵活使用设置和配件的人"],summary:"优先考虑便携与海外电压兼容，可了解 Re・De Hairdry+ DR02A；如在日本国内重视造型调节和3m电源线，可了解 KP601。除了机身重量，还应结合实际使用地点的供电、收纳与配件需求进行选择。"
});

const photo=(slug:string,alt:string):ArticleImage=>({src:"/images/articles/"+slug+".jpg",alt,width:1600,height:900});
function base(slug:string,t:T,category:Article["category"],relatedSlugs:string[],sourceLinks:Article["sourceLinks"]):Article{
 const image=photo(slug,t.imageAlt);const {imageAlt:_alt,...fields}=t;
 return {...fields,slug,category,relatedSlugs,sourceLinks,productName:t.title,productType:t.productType!,publishedAt:"2026-12-23",image,
 layout:"roundup",hideAffiliateCta:true,roundupUseOfficialMoshimo:true,comparisonTableFirst:true,
 picks:t.picks!.map((p):RoundupPick=>({...p,image}))};
}
export const extraGuides:Article[]=[
 base(walletGuideSlug,wJA,"fashion",[slim,bag,"life-pocket-digital-case"],[
 {label:"LIFE POCKET｜Slim Wallet 公式仕様・販売",url:"https://store.life-pocket.jp/products/wl005"},
 {label:"LIFE POCKET｜Sacoche Wallet 公式仕様・販売",url:"https://store.life-pocket.jp/products/bg001"}]),
 base(dryerGuideSlug,dJA,"lifestyle",[rede,silk,"beauty-appliances-5-picks","rede-hairstraight"],[
 {label:"Re・De｜Hairdry+ 公式製品仕様",url:"https://re-de.jp/hairdry/spec.html"},
 {label:"Re・De｜Hairdry 製品サポート（旧DR01Aの電圧対応）",url:"https://re-de.jp/support/hairdry/"},
 {label:"KINUJO｜Silk Premium Dryer PRO 公式仕様・保証",url:"https://kinujo.jp/pages/prodry_premium"},
 {label:"CHOUCHOU｜Re・De Hairdry+",url:"https://chouchou-shop.jp/products/rede-hairdry"},
 {label:"ALBUM｜KINUJO Silk Premium Dryer PRO",url:"https://store.album-hair.com/products/4589946771176"}])
];
export const extraTranslations:Record<Exclude<Locale,"ja">,Record<string,T>>={
 en:{[walletGuideSlug]:wEN,[dryerGuideSlug]:dEN},
 ko:{[walletGuideSlug]:wKO,[dryerGuideSlug]:dKO},
 zh:{[walletGuideSlug]:wZH,[dryerGuideSlug]:dZH}
};
export function extraSourceLabel(url:string,locale:Locale,original:string){
 if(locale==="ja")return original;
 const l={en:{official:"official specifications / store",seller:"seller listing",support:"support / older model voltage",warranty:"official specifications and warranty"},ko:{official:"공식 사양 및 판매",seller:"판매 페이지",support:"제품 지원 / 이전 모델 전압",warranty:"공식 사양 및 보증"},zh:{official:"官方规格与销售",seller:"销售页面",support:"产品支持与旧款电压",warranty:"官方规格及保修"}}[locale];
 if(url.includes("life-pocket"))return "LIFE POCKET · "+(url.endsWith("wl005")?"Slim Wallet":"Sacoche Wallet")+" | "+l.official;
 if(url.includes("re-de.jp/support"))return "Re・De | "+l.support;
 if(url.includes("re-de.jp"))return "Re・De Hairdry+ | "+l.official;
 if(url.includes("kinujo.jp"))return "KINUJO Silk Premium Dryer PRO | "+l.warranty;
 if(url.includes("chouchou-shop.jp"))return "CHOUCHOU · Re・De Hairdry+ | "+l.seller;
 if(url.includes("album-hair.com"))return "ALBUM · KINUJO Silk Premium Dryer PRO | "+l.seller;
 return original;
}

// Official A8 image and text ad materials issued for the R13 Picks website on 2026-12-23.
export const extraImageAds:Record<string,string> = {
  "life-pocket-slim-wallet": "<span class=\"a8ad 4AHyHkw-g7-vEypWLh\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BAE5C+7H40IY+4Q2I+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4AHyHkw-g7-vEypWLh\"},\"goods\": {\"ejp\":\"h\"+\"ttps://store.life-pocket.jp/products/wl005?variant=41584058630296\",\"imu\":\"h\"+\"ttps://store.life-pocket.jp/cdn/shop/products/2d9c4804812069d1138604546f3593c3_9d71d6b4-8e13-4638-92dd-640ab89088db_300x.jpg?v=1701283122\"}});</script>",
  "life-pocket-sacoche-wallet": "<span class=\"a8ad 4AHyHkw-g7-vEyq0oN\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BAE5C+7H40IY+4Q2I+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4AHyHkw-g7-vEyq0oN\"},\"goods\": {\"ejp\":\"h\"+\"ttps://store.life-pocket.jp/products/bg001?variant=41343573885080\",\"imu\":\"h\"+\"ttps://store.life-pocket.jp/cdn/shop/products/2d9c4804812069d1138604546f3593c3_84134d41-4608-454b-9f37-3f1e02ebb4d6_300x.jpg?v=1679455360\"}});</script>",
  "rede-hairdry-plus": "<span class=\"a8ad 4ANNI1T-g7-vEyqp0p\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BCDBG+19UGOA+4KJC+NT4HD\",\"alt\":\"商品リンク\",\"id\":\"4ANNI1T-g7-vEyqp0p\"},\"goods\": {\"ejp\":\"h\"+\"ttps://chouchou-shop.jp/products/rede-hairdry?variant=44137919316154\",\"imu\":\"h\"+\"ttps://chouchou-shop.jp/cdn/shop/files/rede-hairdry-plus-bk.webp?v=1779946175&width=360\"}});</script>",
  "kinujo-silk-premium-dryer-pro": "<span class=\"a8ad 4AH9kbM-g7-vEyqvd5\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BA9HD+4XF9D6+5TJC+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4AH9kbM-g7-vEyqvd5\"},\"goods\": {\"ejp\":\"h\"+\"ttps://store.album-hair.com/products/4589946771176?variant=42277214388279\",\"imu\":\"h\"+\"ttps://store.album-hair.com/cdn/shop/files/7470827634743_26693398003767_A_caf6f650-24b2-492a-bc72-fd9bed4ed2a3.jpg?v=1792460933&width=300\"}});</script>"
};
export const extraPurchaseAds:Record<string,Record<Locale,string>> = {
  "life-pocket-slim-wallet": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.life-pocket.jp%2Fproducts%2Fwl005%3Fvariant%3D41584058630296\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www15.a8.net/0.gif?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.life-pocket.jp%2Fproducts%2Fwl005%3Fvariant%3D41584058630296\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.life-pocket.jp%2Fproducts%2Fwl005%3Fvariant%3D41584058630296\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www12.a8.net/0.gif?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.life-pocket.jp%2Fproducts%2Fwl005%3Fvariant%3D41584058630296\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2\" alt=\"\">"
  },
  "life-pocket-sacoche-wallet": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.life-pocket.jp%2Fproducts%2Fbg001%3Fvariant%3D41343573885080\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.life-pocket.jp%2Fproducts%2Fbg001%3Fvariant%3D41343573885080\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.life-pocket.jp%2Fproducts%2Fbg001%3Fvariant%3D41343573885080\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.life-pocket.jp%2Fproducts%2Fbg001%3Fvariant%3D41343573885080\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www12.a8.net/0.gif?a8mat=4BAE5C+7H40IY+4Q2I+BW8O2\" alt=\"\">"
  },
  "rede-hairdry-plus": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BCDBG+19UGOA+4KJC+NSWRM&a8ejpredirect=https%3A%2F%2Fchouchou-shop.jp%2Fproducts%2Frede-hairdry%3Fvariant%3D44137919316154\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BCDBG+19UGOA+4KJC+NSWRM\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BCDBG+19UGOA+4KJC+NSWRM&a8ejpredirect=https%3A%2F%2Fchouchou-shop.jp%2Fproducts%2Frede-hairdry%3Fvariant%3D44137919316154\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www15.a8.net/0.gif?a8mat=4BCDBG+19UGOA+4KJC+NSWRM\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BCDBG+19UGOA+4KJC+NSWRM&a8ejpredirect=https%3A%2F%2Fchouchou-shop.jp%2Fproducts%2Frede-hairdry%3Fvariant%3D44137919316154\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www15.a8.net/0.gif?a8mat=4BCDBG+19UGOA+4KJC+NSWRM\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BCDBG+19UGOA+4KJC+NSWRM&a8ejpredirect=https%3A%2F%2Fchouchou-shop.jp%2Fproducts%2Frede-hairdry%3Fvariant%3D44137919316154\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BCDBG+19UGOA+4KJC+NSWRM\" alt=\"\">"
  },
  "kinujo-silk-premium-dryer-pro": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA9HD+4XF9D6+5TJC+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.album-hair.com%2Fproducts%2F4589946771176%3Fvariant%3D42277214388279\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BA9HD+4XF9D6+5TJC+BW8O2\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA9HD+4XF9D6+5TJC+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.album-hair.com%2Fproducts%2F4589946771176%3Fvariant%3D42277214388279\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www12.a8.net/0.gif?a8mat=4BA9HD+4XF9D6+5TJC+BW8O2\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA9HD+4XF9D6+5TJC+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.album-hair.com%2Fproducts%2F4589946771176%3Fvariant%3D42277214388279\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BA9HD+4XF9D6+5TJC+BW8O2\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA9HD+4XF9D6+5TJC+BW8O2&a8ejpredirect=https%3A%2F%2Fstore.album-hair.com%2Fproducts%2F4589946771176%3Fvariant%3D42277214388279\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www19.a8.net/0.gif?a8mat=4BA9HD+4XF9D6+5TJC+BW8O2\" alt=\"\">"
  }
};
