import { dayGuides, dayTranslations, dayImageAds, dayPurchaseAds, daySourceLabel } from "./day-editorial-20261223";
import { discoveryGuides, discoveryTranslations, discoveryImageAds, discoveryPurchaseAds, discoverySourceLabel } from "./discovery-editorial-20261223";
import { extraGuides, extraTranslations, extraImageAds, extraPurchaseAds, extraSourceLabel } from "./extra-editorial-20261223";
import type { Article, ArticleImage, RoundupPick } from "./articles";
import type { ArticleTranslation, RoundupPickTranslation } from "./i18n/article-types";
import type { Locale } from "./i18n/config";

export const monitorGuideSlug = "monitor-size-24-vs-27";
export const headphoneGuideSlug = "noise-cancelling-headphones-travel-2";
const m24 = "acer-ek241ygbmix", m27 = "acer-ek271p6bi", space = "anker-soundcore-space-2", ult = "sony-ult-wear";
type T = ArticleTranslation;
const labels = {
  ja: ["購入前のチェックリスト", "使い方から選ぶ", "掲載モデル", "スペック比較", "各モデルの特徴", "特徴", "こんな人におすすめ", "注意点", "詳しく見る", "価格・在庫は販売ページでご確認ください。"],
  en: ["Before buying", "Choose by your routine", "Models in this guide", "Specifications compared", "A closer look", "Features", "Good for", "Considerations", "Read more", "Check current price and availability on the seller’s page."],
  ko: ["구매 전 체크리스트", "사용 환경에 맞춰 고르기", "소개 모델", "사양 비교", "모델별 특징", "특징", "추천 대상", "주의 사항", "자세히 보기", "가격과 재고는 판매 페이지에서 확인하세요."],
  zh: ["购买前检查清单", "按使用场景挑选", "本文介绍的型号", "规格对照", "各型号的特点", "特点", "适合人群", "注意事项", "查看详情", "实时价格和库存请以销售页面为准。"],
} as const;
const makePick = (slug: string, name: string, shortLabel: string, tagline: string, features: string[], recommendedFor: string[], cautions: string[], locale: Locale): RoundupPickTranslation => ({
  slug, name, shortLabel, tagline, features, recommendedFor, cautions, tags: [shortLabel], priceGuide: "", linkLabel: labels[locale][8],
});
const section = (title: string, body: string) => ({title, body});
function makeGuide(locale: Locale, data: Omit<T,"seoTitle"|"productType"|"pointsTitle"|"sectionsTitle"|"overviewTitle"|"picksTitle"|"pickFeaturesLabel"|"pickRecommendedLabel"|"pickCautionLabel"|"ctaLabel"|"note">): T {
  const l = labels[locale];
  return {...data, seoTitle: data.title + " | R13 Picks", productType: {ja:"比較・選び方",en:"Comparison guide",ko:"비교·구매 가이드",zh:"对比选购指南"}[locale],
    pointsTitle:l[0],sectionsTitle:l[1],overviewTitle:l[2],picksTitle:l[4],pickFeaturesLabel:l[5],pickRecommendedLabel:l[6],pickCautionLabel:l[7],ctaLabel:l[8],note:l[9]};
}
const monJA=makeGuide("ja", {
  title:"24インチと27インチ、どっちを選ぶ？ フルHDモニター2台で考えるデスクの作り方",
  description:"23.8型と27型のフルHDモニターをAcer EK241YGbmix・EK271P6biで比較。画面の大きさ、解像度、机の幅、スピーカー、接続端子の違いを解説。",
  excerpt:"同じフルHDでも、文字の見え方や机に残る余白は違う。23.8型と27型を比べます。",
  intro:"仕事の机にモニターを一台置くとき、24インチ級か27インチかで迷うことがあります。大きい画面なら情報をたくさん並べられると思いがちですが、同じフルHDでは表示できる画素数は同じです。今回はAcerの23.8型 EK241YGbmixと27型 EK271P6biを、2026年12月23日に確認したメーカー仕様をもとに比較。机の余白や音の出し方も含めて選びます。実機の測定や順位付けはしていません。冒頭の写真はAI生成のイメージで、実物の写真ではありません。",
  imageAlt:"黒いデスクに大小2台のモニターを並べたAI生成イメージ",
  points:["天板の横幅と奥行きに加え、モニターの背面ケーブルの余裕も測る。","同じフルHDなら、画面のインチ数が増えても画素数は増えない。","イヤホンや外部スピーカーを使うか、音声出力の有無を確認する。","HDMIの出力仕様とPCの設定を確認。USB-Cだけの端末では変換アダプター等が必要な場合がある。"],
  comparisonTable:{title:"2台の違いを確認",headers:["モデル","画面／更新頻度（HDMI）","本体 幅×高さ×奥行（台座あり）","音声"],rows:[
    ["EK241YGbmix","23.8型 IPS／FHD・最大120Hz","約539×401×192mm","2W×2スピーカー、ヘッドホン端子"],
    ["EK271P6bi","27型 IPS／FHD・最大144Hz","約612×447×205mm","内蔵スピーカー・ヘッドホン端子なし"]]},
  sections:[
    section("同じフルHDでも、画面の大きさで何が変わる？","両モデルは1920×1080画素のIPS・非光沢パネル。23.8型で約93ppi、27型で約82ppi（対角サイズから計算）です。同じ表示倍率なら27型の文字や図は物理的に大きくなりますが、開けるウィンドウの情報量は基本的には増えません。小さな文字の細かさや作業領域の広さを重視するなら、WQHDなどの高解像度も検討しましょう。"),
    section("机の幅だけでなく、奥行きと視線の位置を","23.8型は本体幅約539mm、27型は約612mm。幅の差は約73mmです。机の横に照明やノートを置く人には見逃せない余白になります。モニターが前に出すぎないか、画面をのぞき込まずに作業できる距離か、厚紙などで本体の大きさを再現してみると判断しやすくなります。"),
    section("動画やゲームも楽しむなら、接続条件まで見る","HDMI接続の公称最大は23.8型が120Hz、27型が144Hz。高い更新頻度は対応するPC・映像出力・設定があって生きる仕様です。ゲームの快適さを数値だけで保証できるわけではありません。いずれもHDMI 1.4とミニD-Sub端子を備え、USB-C映像入力はありません。"),
    section("音と設置方法は、買ってから困りやすいところ","23.8型には内蔵ステレオスピーカーとヘッドホン端子があり、外部機器を増やしたくないときに便利な構成。27型にはそれらがないため、PC側などで音を出せる準備が必要です。両方ともVESA 100×100mmに対応するので、アームを使うなら耐荷重と取付条件を別途確認しましょう。")
  ],
  picks:[
    makePick(m24,"Acer EK241YGbmix","省スペース・内蔵音声","モニター以外にも照明や小物が並ぶ机なら、23.8型で余白を残す選択肢。音を気軽に出せる内蔵スピーカーも備えます。",["23.8型／1920×1080、非光沢IPS","HDMIで最大120Hz","本体約2.7kg（台座あり）、VESA 100×100mm","2W×2スピーカー・ヘッドホン端子"],["ノートPCの外部画面として使いたい人","音声出力をモニターで済ませたい人"],["USB-C入力は非搭載。高さ調整はありません。保証3年（パネル・バックライトは1年）。"],"ja"),
    makePick(m27,"Acer EK271P6bi","大きな画面・144Hz","27型の物理的な画面サイズを活かし、資料や動画を大きく表示したい人向け。HDMIでは最大144Hzに対応します。",["27型／1920×1080、非光沢IPS","HDMIで最大144Hz、AMD FreeSync対応","本体約3.4kg（台座あり）、VESA 100×100mm"],["デスクの幅・奥行きに余裕がある人","PCの音声出力や外部スピーカーを使う人"],["内蔵スピーカー・ヘッドホン端子なし。同じFHDでは表示画素数は増えません。保証3年（パネル・バックライトは1年）。"],"ja")
  ],recommendedTitle:"この比較が役立つ人",recommendedFor:["ノートPCから外部モニターへの移行を考えている人","机の余白と画面の物理サイズ、音声出力を比べたい人"],
  summary:"コンパクトな机やスピーカー内蔵を優先するなら23.8型、大きな文字・映像と144Hz対応に魅力を感じるなら27型を検討しましょう。作業領域を広げる目的なら画面サイズだけでなく、解像度と表示倍率も見比べることが大切です。"
});
const monEN=makeGuide("en",{
  title:"24 or 27 inches? Choosing the right Full HD monitor for your desk",
  description:"Compare the Acer EK241YGbmix and EK271P6bi by screen size, Full HD pixel density, desk footprint, refresh rate and audio connections.",
  excerpt:"The same Full HD resolution looks different on two sizes. Compare desk space and practical connections.",
  intro:"When choosing a monitor for a work desk, a 24-inch-class display and a 27-inch display often look equally tempting. A physically larger Full HD panel does not add pixels. We compare the 23.8-inch Acer EK241YGbmix and 27-inch EK271P6bi using manufacturer specifications checked on December 23, 2026. This is a specification-based guide, not a hands-on test or ranking. The header is AI-generated concept imagery, not an actual product photograph.",
  imageAlt:"AI-generated concept image of two differently sized monitors on a black desk",
  points:["Measure desk width, depth and rear cable clearance.","With the same Full HD resolution, a larger panel does not increase pixel count.","Check whether you need monitor speakers, headphones or an external audio system.","Check your computer’s HDMI output and settings; USB-C-only hosts may need a compatible adapter."],
  comparisonTable:{title:"Two models at a glance",headers:["Model","Screen / HDMI refresh","Body W×H×D with stand","Audio"],rows:[["EK241YGbmix","23.8 in IPS / FHD, up to 120 Hz","Approx. 539×401×192 mm","2×2 W speakers; headphone jack"],["EK271P6bi","27 in IPS / FHD, up to 144 Hz","Approx. 612×447×205 mm","No built-in speakers or headphone jack"]]},
  sections:[section("What changes at the same resolution?","Both use matte 1920×1080 IPS panels. Pixel density is approximately 93 ppi at 23.8 inches and 82 ppi at 27 inches, calculated from the diagonal. At equal scaling, text and graphics are physically larger on the 27-inch screen, but the available pixel workspace remains the same. Consider a higher resolution such as WQHD if fine detail or more working space matters."),section("Leave space for the rest of your desk","The smaller monitor is approximately 539 mm wide, the larger one 612 mm: about 73 mm difference. That space can matter if a lamp or notebook sits beside the display. Mock up the listed footprint with cardboard, and check viewing distance and cable clearance."),section("Check the connection before chasing higher refresh rates","The HDMI maximums are 120 Hz and 144 Hz respectively. Matching computer output and settings are required; specifications alone do not establish gaming performance. Both have HDMI 1.4 and VGA, but no USB-C video input."),section("Audio and monitor arms","The 23.8-inch model includes stereo speakers and a headphone jack. The 27-inch model lacks both, so use the computer’s audio output or external speakers. Both support 100×100 mm VESA mounting; check the arm’s capacity and fitting requirements.")],
  picks:[makePick(m24,"Acer EK241YGbmix","Compact with audio","Preserve space for your desk essentials and use the built-in speakers when you do not want extra equipment.",["23.8-inch matte IPS, 1920×1080","Up to 120 Hz via HDMI","Approx. 2.7 kg with stand; VESA 100×100 mm","2×2 W speakers and headphone jack"],["Laptop users adding a display","Anyone wanting integrated audio"],["No USB-C input or height adjustment. Three-year warranty (panel and backlight: one year)."],"en"),makePick(m27,"Acer EK271P6bi","Larger screen, 144 Hz","A physically larger panel for viewing documents and video, with up to 144 Hz via HDMI.",["27-inch matte IPS, 1920×1080","Up to 144 Hz via HDMI; AMD FreeSync","Approx. 3.4 kg with stand; VESA 100×100 mm"],["Desks with room to spare","People using PC or external audio"],["No built-in speakers or headphone jack. Full HD has the same pixel count. Three-year warranty (panel and backlight: one year)."],"en")],
  recommendedTitle:"Who this guide helps",recommendedFor:["Laptop users considering an external monitor","Readers weighing desk space, size and audio connectivity"],summary:"Choose the 23.8-inch model for compact spaces and integrated audio, or the 27-inch for a physically larger image and 144 Hz support. To increase the usable workspace, compare resolution and scaling as well as panel size."
});
const monKO=makeGuide("ko",{
  title:"24인치와 27인치, 어떤 화면이 좋을까? 풀HD 모니터 2종 비교",
  description:"Acer EK241YGbmix와 EK271P6bi의 화면 크기, 풀HD 화소 밀도, 설치 공간, 주사율, 음성 출력을 비교합니다.",
  excerpt:"같은 풀HD라도 글자의 크기와 책상 여유 공간은 다릅니다. 23.8형과 27형을 비교합니다.",
  intro:"업무용 책상에 모니터를 놓을 때 24인치급과 27인치 사이에서 고민하게 됩니다. 화면이 커져도 같은 풀HD라면 화소 수는 늘어나지 않습니다. 2026년 12월 23일 확인한 제조사 사양을 기준으로 Acer 23.8형 EK241YGbmix와 27형 EK271P6bi를 비교합니다. 실측이나 순위 평가가 아닌 사양 비교이며, 첫 사진은 실제 상품 사진이 아닌 AI 생성 콘셉트 이미지입니다.",
  imageAlt:"검은 책상에 크기가 다른 모니터 두 대를 배치한 AI 생성 이미지",
  points:["책상의 가로 길이와 깊이, 뒷면 케이블 공간을 확인하세요.","같은 풀HD라면 화면 크기가 커져도 화소 수는 같습니다.","내장 스피커나 헤드폰 단자가 필요한지 확인하세요.","PC의 HDMI 출력 사양과 설정을 확인하세요. USB-C만 있다면 호환 어댑터가 필요할 수 있습니다."],
  comparisonTable:{title:"두 모델 사양 비교",headers:["모델","화면 / HDMI 주사율","본체 가로×높이×깊이(스탠드 포함)","음성"],rows:[["EK241YGbmix","23.8형 IPS / FHD, 최대 120Hz","약 539×401×192mm","2W×2 스피커·헤드폰 단자"],["EK271P6bi","27형 IPS / FHD, 최대 144Hz","약 612×447×205mm","내장 스피커·헤드폰 단자 없음"]]},
  sections:[section("같은 해상도에서 화면 크기의 차이","두 모델 모두 1920×1080 비광택 IPS 패널입니다. 대각선 길이 기준으로 23.8형은 약 93ppi, 27형은 약 82ppi입니다. 같은 배율에서 27형의 글자와 그림은 물리적으로 커지지만 표시할 수 있는 픽셀은 그대로입니다. 더 세밀한 화면이나 넓은 작업 영역을 원한다면 WQHD 등 높은 해상도도 고려하세요."),section("책상에 여유 공간 남기기","본체 너비는 각각 약 539mm, 612mm로 차이는 약 73mm입니다. 옆에 조명이나 노트를 놓고 싶다면 중요한 차이입니다. 종이판 등으로 실제 크기를 가늠해 보고 시청 거리와 케이블 여유를 확인하세요."),section("주사율보다 먼저 연결 환경 확인","HDMI 기준 최대 주사율은 각각 120Hz, 144Hz입니다. 호환되는 PC 출력과 설정이 필요하며 숫자만으로 게임 성능을 보장할 수 없습니다. 모두 HDMI 1.4와 VGA 단자가 있지만 USB-C 영상 입력은 없습니다."),section("음성 출력과 모니터 암","23.8형은 스테레오 스피커와 헤드폰 단자가 있으며, 27형은 둘 다 없습니다. 후자는 PC나 외부 스피커로 소리를 출력해야 합니다. 두 모델 모두 VESA 100×100mm 규격을 지원하므로 암의 허용 하중과 장착 조건을 확인하세요.")],
  picks:[makePick(m24,"Acer EK241YGbmix","작은 공간·내장 스피커","책상에 조명이나 소품을 둘 여유를 확보하고, 별도 음성 기기 없이 소리를 듣고 싶은 사람에게 적합합니다.",["23.8형 비광택 IPS, 1920×1080","HDMI 최대 120Hz","스탠드 포함 약 2.7kg, VESA 100×100mm","2W×2 스피커와 헤드폰 단자"],["노트북에 보조 화면을 추가하려는 사람","내장 음성 출력이 필요한 사람"],["USB-C 입력과 높이 조절은 지원하지 않습니다. 보증 3년(패널·백라이트는 1년)."],"ko"),makePick(m27,"Acer EK271P6bi","큰 화면·144Hz","자료와 영상을 물리적으로 크게 보고 싶을 때 선택할 수 있는 27형입니다. HDMI 최대 144Hz를 지원합니다.",["27형 비광택 IPS, 1920×1080","HDMI 최대 144Hz, AMD FreeSync","스탠드 포함 약 3.4kg, VESA 100×100mm"],["책상 공간이 넉넉한 사람","PC나 외부 스피커로 음성을 출력하는 사람"],["내장 스피커와 헤드폰 단자가 없으며 풀HD의 화소 수는 동일합니다. 보증 3년(패널·백라이트는 1년)."],"ko")],
  recommendedTitle:"이런 분에게 유용합니다",recommendedFor:["노트북에 외부 모니터를 연결하려는 사람","책상 공간, 화면 크기, 음성 출력을 비교하고 싶은 사람"],summary:"작은 책상이나 내장 음성이 중요하다면 23.8형, 보다 큰 글자와 영상 및 144Hz 지원이 필요하다면 27형을 고려하세요. 작업 공간을 넓히려면 화면 크기와 함께 해상도와 배율도 비교해야 합니다."
});
const monZH=makeGuide("zh",{
  title:"24英寸还是27英寸？两款全高清显示器的桌面选购指南",
  description:"对比 Acer EK241YGbmix 与 EK271P6bi 的尺寸、全高清像素密度、桌面占用、刷新率和音频接口。",
  excerpt:"同为全高清，文字大小与桌面剩余空间却不同。对比23.8英寸和27英寸。",
  intro:"为办公桌添置显示器时，24英寸级与27英寸往往让人犹豫。屏幕变大并不代表同样的全高清分辨率增加了像素。本文根据2026年12月23日核对的厂家规格，对比23.8英寸 Acer EK241YGbmix 与27英寸 EK271P6bi，重点考虑桌面空间及音频连接。本文并非实测或排名；首图是AI生成的概念图，而非实物照片。",
  imageAlt:"黑色桌面上放着大小不同的两台显示器，AI生成概念图",
  points:["测量桌面宽度、深度及背部线缆空间。","同样的全高清分辨率下，尺寸增大不等于像素增加。","确认是否需要内置扬声器、耳机接口或外接音响。","检查电脑的HDMI输出和设置；仅有USB-C的设备可能需要兼容的转接器。"],
  comparisonTable:{title:"两款型号规格对照",headers:["型号","屏幕 / HDMI刷新率","机身宽×高×深（含底座）","音频"],rows:[["EK241YGbmix","23.8英寸 IPS / FHD，最高120Hz","约539×401×192mm","2W×2扬声器，耳机接口"],["EK271P6bi","27英寸 IPS / FHD，最高144Hz","约612×447×205mm","无内置扬声器及耳机接口"]]},
  sections:[section("分辨率相同，尺寸带来哪些区别？","两款均为1920×1080防眩光IPS面板。按对角线计算，23.8英寸约93ppi，27英寸约82ppi。在相同缩放比例下，27英寸显示的文字和图像物理尺寸较大，但可用像素数不变。若重视细节或更大的工作区域，可以考虑WQHD等更高分辨率。"),section("为桌面其他物品留出空间","两款机身宽度约539mm与612mm，相差约73mm。若桌面还需要台灯和笔记本，这段空间不容忽视。可用纸板模拟尺寸，确认观看距离以及后方线缆空间。"),section("先确认接口再比较刷新率","通过HDMI的最高刷新率分别为120Hz和144Hz，需要电脑输出和设置相匹配，并不能仅凭规格保证游戏表现。两款均提供HDMI 1.4及VGA接口，但不支持USB-C视频输入。"),section("声音与显示器支架","23.8英寸机型配备立体声扬声器和耳机接口，27英寸机型均未配备，因此后者需要电脑音频输出或外置音响。两款均支持VESA 100×100mm；使用机械臂前还需核对承重及安装条件。")],
  picks:[makePick(m24,"Acer EK241YGbmix","省空间·内置音频","适合想为台灯等用品保留空间、不希望额外增加音频设备的桌面。",["23.8英寸防眩光IPS，1920×1080","HDMI最高120Hz","含底座约2.7kg，VESA 100×100mm","2W×2扬声器，耳机接口"],["希望给笔记本电脑增加外接屏幕的人","需要显示器内置音频的人"],["无USB-C输入，不支持高度调节。保修3年（面板和背光为1年）。"],"zh"),makePick(m27,"Acer EK271P6bi","大屏·144Hz","适合在物理尺寸更大的屏幕上查看文档和视频，通过HDMI最高支持144Hz。",["27英寸防眩光IPS，1920×1080","HDMI最高144Hz，AMD FreeSync","含底座约3.4kg，VESA 100×100mm"],["桌面空间较充裕的人","使用电脑音频或外接音响的人"],["无内置扬声器和耳机接口；全高清的像素数量不变。保修3年（面板和背光为1年）。"],"zh")],
  recommendedTitle:"适合参考本文的人",recommendedFor:["考虑为笔记本电脑增配外接显示器的人","需要权衡桌面空间、屏幕大小及音频连接的人"],summary:"紧凑桌面和内置音频优先考虑23.8英寸，喜欢更大的画面和144Hz支持可考虑27英寸。希望扩大工作区域时，还应比较分辨率与缩放比例，而不只是屏幕尺寸。"
});
const hpJA=makeGuide("ja",{
  title:"ワイヤレスヘッドホンの選び方｜通勤・旅行に使う2製品を比較",
  description:"Soundcore Space 2とSony ULT WEARをノイズキャンセリング使用時の再生時間、携帯性、低音調整で比較。購入前の注意点も紹介。",
  excerpt:"長時間再生を取るか、重低音の調整を楽しむか。移動の多い日に使いたい2製品。",
  intro:"通勤の電車や旅行で、音楽を聴く時間を楽しむためのワイヤレスヘッドホン。ノイズキャンセリングの名称だけでは選びきれないので、充電頻度、音の好み、荷物への入れやすさに着目します。Anker Soundcore Space 2とSony ULT WEARを、2026年12月23日に確認したメーカーの仕様と販売情報から比較します。実機での音質・遮音試験は行っていません。Sonyは対象製造番号の無償修理案内があるため、購入前に後述の注意点も確認してください。冒頭写真はAI生成のイメージで、実物写真ではありません。",
  imageAlt:"無地の黒いワイヤレスヘッドホンとポーチのAI生成イメージ",
  points:["ノイズキャンセリング（ANC）を使う場合の公称再生時間で比較する。","装着感、眼鏡との相性、ケースを含む携帯方法を確認する。","スマートフォンとPCの切り替え、外音取り込み、対応コーデックを確認する。","Sony ULT WEARはメーカーの対象製造番号・無償修理案内を購入前に確認する。"],
  comparisonTable:{title:"メーカー仕様を見比べる",headers:["モデル","最大再生時間 ANC ON／OFF","本体重量","主な特徴"],rows:[["Soundcore Space 2","50／70時間","約260g","ANC・アプリ調整・トラベルポーチ"],["Sony ULT WEAR","30／50時間","約255g","ULT低音調整・ANC・キャリングケース"]]},
  sections:[
    section("充電する時間が少ない日には","ANCを有効にした公称最大時間はSpace 2で50時間、ULT WEARで30時間。充電機会が少ない移動に備えるなら、まずこの数値で比較するのが一つの手です。実際の持続時間は音量、コーデック、設定、通話時間などに左右されます。メーカーごとの測定条件も同一とは限りません。"),
    section("音の好みを調整して楽しむ","Space 2はSoundcoreアプリでイコライザーを調整できます。ULT WEARは重低音の強調を切り替えるULTボタンが特徴。低音の量感を変えたい人には面白い選択肢です。どちらが高音質かは仕様だけでは判定できないため、可能なら試聴し、好みの曲で確認しましょう。"),
    section("カバンに入れたときまで想像する","公称重量は約260gと約255gで大きな差はありません。装着感はイヤーパッドの形、圧力、眼鏡の有無でも変わるため、数グラムの違いだけで選ばないのがおすすめ。Space 2にはポーチ、ULT WEARにはキャリングケースが付属します。"),
    section("スマートフォン・PCと使うための設定","両モデルはSBC／AAC／LDACとマルチポイント接続に対応。LDAC使用には対応する端末と設定が必要で、iPhone・iPadでは利用できません。Space 2は公式案内に従ってアプリ・ファームウェアを更新しましょう。駅のホームや道路などでは周囲の安全を優先し、必要なら外音取り込みや電源オフを使い分け、音量を上げすぎないようにしてください。"),
    section("ULT WEAR購入前に確認したい公式のお知らせ","ソニーは一部製造番号のヘッドバンド回転軸に割れが生じることがあると案内しており、該当する不具合が生じた対象品の無償修理受付は2028年1月31日まで延長されています（2026年12月8日更新）。ブラックの対象製造番号は1000001〜1014240。購入前に販売元へ確認し、詳細は末尾のメーカーお知らせを参照してください。")
  ],
  picks:[
    makePick(space,"Anker Soundcore Space 2","長時間の再生","ANCを使った日でも充電回数を抑えたい人の候補。アプリで好みの音に調整し、移動からデスクまで使い分けることができます。",["ANC ON最大50時間／OFF最大70時間","約260g・Bluetooth 6.1","SBC／AAC／LDAC、マルチポイント","トラベルポーチと3.5mm AUXケーブル付属"],["充電機会が少ない旅行や移動に使いたい人","スマホとPCを切り替えて利用する人"],["LDACは対応端末・アプリとファームウェアの更新が必要。AUX接続時は内蔵マイクが使えません。"],"ja"),
    makePick(ult,"Sony ULT WEAR","重低音の調整","ULTボタンで低音の強調を切り替えられるモデル。音楽の好みに合わせた設定を楽しめる一方、購入前に対象製造番号の案内を確認してください。",["ANC ON最大30時間／OFF最大50時間","約255g・Bluetooth 5.2","SBC／AAC／LDAC、マルチポイント","キャリングケースと接続ケーブル付属"],["低音を曲や気分に合わせて調整したい人","ケース付きのヘッドホンを探している人"],["一部製造番号の回転軸不具合についてメーカーの無償修理案内あり。購入前に販売元と公式のお知らせを確認。"],"ja")
  ],recommendedTitle:"この比較が役立つ人",recommendedFor:["通勤・旅行用にオーバーイヤー型を探している人","ANC使用時の再生時間と音の好みで迷っている人"],
  summary:"充電の間隔を長くしたいなら、Space 2の公称再生時間は有力な比較材料。低音の調整や付属ケースを重視するならULT WEARも選択肢ですが、購入前にメーカーの無償修理対象を確認しましょう。遮音性能や好みの音を実際に試聴できると、さらに納得して選べます。"
});
const hpEN=makeGuide("en",{
  title:"Wireless noise-cancelling headphones: two models for commuting and travel",
  description:"Compare Anker Soundcore Space 2 and Sony ULT WEAR for ANC battery life, portability and bass adjustment, with buying considerations.",
  excerpt:"Long playback or adjustable bass? Two headphones to consider for days on the move.",
  intro:"A pair of wireless headphones can make commutes and travel time more enjoyable. Instead of choosing by the names of their noise-cancellation modes alone, consider charging frequency, sound preferences and packing. We compare Anker Soundcore Space 2 and Sony ULT WEAR using manufacturer and seller information checked December 23, 2026. No listening or isolation tests were performed. Sony has a repair notice for certain serial numbers, discussed below. The header is AI-generated concept imagery, not an actual product photo.",
  imageAlt:"AI-generated concept image of unbranded black wireless headphones and a pouch",
  points:["Compare published battery life with active noise cancellation (ANC) on.","Check fit, glasses compatibility and portability with the case or pouch.","Check phone and computer switching, ambient mode and codec support.","Before buying Sony ULT WEAR, consult the manufacturer's repair notice and affected serial numbers."],
  comparisonTable:{title:"Manufacturer specifications",headers:["Model","Max playback ANC on/off","Weight","Main features"],rows:[["Soundcore Space 2","50 / 70 hours","Approx. 260 g","ANC, app EQ, travel pouch"],["Sony ULT WEAR","30 / 50 hours","Approx. 255 g","ULT bass adjustment, ANC, carrying case"]]},
  sections:[section("Charging between journeys","The specified maximum ANC-on playback is 50 hours for Space 2 and 30 for ULT WEAR. Those are useful starting points when charging opportunities are limited. Actual life varies with volume, codecs, settings and calls, and manufacturer test conditions may differ."),section("Adjust sound to taste","Space 2 includes app-based equalizer settings. ULT WEAR has a dedicated ULT button to switch bass emphasis. Specifications do not establish which sounds better; listen with familiar music if you can."),section("Think about packing and fit","Listed weights are about 260 and 255 g. Fit also depends on cushions, pressure and glasses, so do not judge comfort by a few grams. Space 2 comes with a travel pouch; ULT WEAR includes a carrying case."),section("Phone and computer connectivity","Both support SBC, AAC, LDAC and multipoint. LDAC needs a compatible device and configuration and is not available on iPhone or iPad. Follow Anker’s app and firmware update instructions for Space 2. On roads or platforms, prioritize surroundings and use ambient mode or remove the headphones when needed; avoid excessive volume."),section("Important Sony repair notice","Sony reports rare cracking in the headband swivel of certain units. Its free repair reception period for affected units experiencing the defect is extended through January 31, 2028 (updated December 8, 2026). The black variant's affected serial range is 1000001–1014240. Check with the seller before buying and see the official notice among the sources below.")],
  picks:[makePick(space,"Anker Soundcore Space 2","Long playback","A candidate if charging opportunities are limited; app EQ and multipoint help adapt it to travel and the desk.",["ANC on up to 50 h / off up to 70 h","Approx. 260 g; Bluetooth 6.1","SBC/AAC/LDAC; multipoint","Travel pouch and 3.5 mm AUX cable included"],["Frequent travelers with limited charging opportunities","People switching between phone and computer"],["LDAC requires compatible hardware and app/firmware updates; the built-in mic does not work with an AUX cable."],"en"),makePick(ult,"Sony ULT WEAR","Adjustable bass","Switch bass emphasis with the ULT button; check the manufacturer's affected serial numbers before purchase.",["ANC on up to 30 h / off up to 50 h","Approx. 255 g; Bluetooth 5.2","SBC/AAC/LDAC; multipoint","Carrying case and connection cable included"],["Listeners who like to adjust bass emphasis","People looking for an included carrying case"],["Sony has a free repair notice concerning specific serial numbers. Check with the seller and read the official notice before buying."],"en")],
  recommendedTitle:"Who this guide helps",recommendedFor:["Commuters and travelers seeking over-ear headphones","Readers comparing ANC playback time and sound preferences"],summary:"Consider Space 2 if charging intervals are a priority. ULT WEAR has dedicated bass adjustment and a case, but check the repair notice before buying. Listening and fit tests are helpful whenever possible."
});
const hpKO=makeGuide("ko",{
  title:"무선 노이즈 캔슬링 헤드폰 고르기｜통근·여행용 2종 비교",
  description:"Soundcore Space 2와 Sony ULT WEAR의 ANC 재생 시간, 휴대 방식과 저음 조절 기능을 비교하고 구매 전 확인할 사항을 소개합니다.",
  excerpt:"긴 재생 시간과 저음 조절 중 무엇을 우선할까요? 이동할 때 고려할 만한 두 모델입니다.",
  intro:"출퇴근길이나 여행에서 음악을 즐기는 데 무선 헤드폰은 좋은 동반자가 될 수 있습니다. 노이즈 캔슬링 기능 이름만 보고 고르기보다는 충전 빈도, 원하는 음색, 휴대 방법을 비교하세요. 2026년 12월 23일 확인한 제조사 사양 및 판매 정보를 토대로 Anker Soundcore Space 2와 Sony ULT WEAR를 비교합니다. 음질·차음 성능을 직접 측정하지 않았습니다. Sony는 일부 제조 번호에 대한 무상 수리 공지가 있으므로 아래 내용을 확인하세요. 첫 사진은 실제 상품 사진이 아닌 AI 생성 이미지입니다.",
  imageAlt:"검은 무선 헤드폰과 파우치를 담은 AI 생성 콘셉트 이미지",
  points:["ANC를 켰을 때 제조사가 발표한 최대 재생 시간을 비교하세요.","착용감, 안경과의 궁합, 케이스를 포함한 휴대 방법을 확인하세요.","휴대폰과 PC 전환, 주변음 듣기와 지원 코덱을 확인하세요.","Sony ULT WEAR 구매 전 제조사의 대상 제조 번호 및 무상 수리 공지를 확인하세요."],
  comparisonTable:{title:"제조사 사양 비교",headers:["모델","ANC 켬/끔 최대 재생","본체 무게","주요 특징"],rows:[["Soundcore Space 2","50 / 70시간","약 260g","ANC, 앱 EQ, 여행용 파우치"],["Sony ULT WEAR","30 / 50시간","약 255g","ULT 저음 조절, ANC, 캐링 케이스"]]},
  sections:[section("충전 기회가 적은 이동 환경","ANC를 켰을 때 제조사 기준 최대 재생 시간은 Space 2가 50시간, ULT WEAR가 30시간입니다. 충전이 어려운 여행의 비교 기준이 됩니다. 실제 시간은 음량, 코덱, 설정, 통화에 따라 달라지고 제조사별 측정 조건도 같지 않을 수 있습니다."),section("음악 취향에 맞춰 조절하기","Space 2는 앱 이퀄라이저 조절, ULT WEAR는 ULT 버튼으로 저음 강조를 전환하는 것이 특징입니다. 사양만으로 어느 쪽 음질이 뛰어난지 판단할 수 없으므로 익숙한 음악으로 청음해 보세요."),section("가방에 넣는 순간까지 고려","공식 무게는 약 260g과 255g으로 큰 차이가 없습니다. 착용감은 쿠션, 압력, 안경 착용 여부에 따라서도 달라집니다. Space 2에 여행용 파우치, ULT WEAR에는 캐링 케이스가 제공됩니다."),section("휴대폰과 PC 연결","두 모델 모두 SBC, AAC, LDAC 및 멀티포인트를 지원합니다. LDAC는 호환 기기와 설정이 필요하며 iPhone·iPad에서는 사용할 수 없습니다. Space 2는 제조사 안내대로 앱과 펌웨어를 업데이트하세요. 도로나 승강장에서는 주변 안전을 우선하고 필요 시 주변음 모드나 헤드폰을 벗는 방법을 사용하며 지나치게 큰 음량을 피하세요."),section("Sony ULT WEAR 무상 수리 공지","Sony는 일부 제조 번호 제품에서 헤드밴드 회전축에 균열이 발생할 수 있다고 공지했습니다. 대상 제품에 해당 증상이 나타나면 2028년 1월 31일까지 무상 수리 접수가 가능합니다(2026년 12월 8일 갱신). 블랙의 대상 번호는 1000001~1014240입니다. 구매 전 판매처에 확인하고 아래 제조사 공지를 참조하세요.")],
  picks:[makePick(space,"Anker Soundcore Space 2","긴 재생 시간","충전할 기회가 적은 날에 고려할 만한 모델입니다. 앱 EQ와 멀티포인트로 이동 중과 책상에서 활용하기 편리한 기능을 제공합니다.",["ANC 켬 최대 50시간 / 끔 최대 70시간","약 260g, Bluetooth 6.1","SBC/AAC/LDAC, 멀티포인트","여행용 파우치, 3.5mm AUX 케이블 포함"],["충전 기회가 적은 여행용으로 찾는 사람","휴대폰과 PC를 전환해 사용하는 사람"],["LDAC는 호환 기기와 앱·펌웨어 업데이트가 필요합니다. AUX 연결 시 내장 마이크를 사용할 수 없습니다."],"ko"),makePick(ult,"Sony ULT WEAR","저음 조절","ULT 버튼으로 저음 강조를 전환할 수 있습니다. 구매 전에 대상 제조 번호를 확인하세요.",["ANC 켬 최대 30시간 / 끔 최대 50시간","약 255g, Bluetooth 5.2","SBC/AAC/LDAC, 멀티포인트","캐링 케이스 및 연결 케이블 포함"],["곡에 따라 저음 강조를 바꾸고 싶은 사람","케이스가 포함된 헤드폰이 필요한 사람"],["일부 제조 번호 회전축 균열 무상 수리 공지가 있습니다. 구매 전에 판매처와 제조사 공지를 확인하세요."],"ko")],
  recommendedTitle:"이런 분에게 유용합니다",recommendedFor:["통근·여행용 오버이어 헤드폰을 찾는 사람","ANC 재생 시간과 음색 취향을 비교하고 싶은 사람"],summary:"충전 간격이 중요하다면 Space 2, 저음 조절 버튼과 케이스를 중요하게 생각한다면 ULT WEAR를 고려할 수 있습니다. ULT WEAR는 무상 수리 대상 공지를 먼저 확인하세요. 가능하면 청음과 착용 테스트를 권합니다."
});
const hpZH=makeGuide("zh",{
  title:"无线降噪头戴式耳机怎么选？通勤与旅行的两款对比",
  description:"对比 Anker Soundcore Space 2 与 Sony ULT WEAR 的ANC续航、便携方式及低音调节，还介绍购买前的注意事项。",
  excerpt:"更长续航还是可调低音？为经常出行的人对比两款头戴式耳机。",
  intro:"在通勤电车或旅途中，一副无线头戴式耳机可以陪伴音乐时光。不要只看降噪模式的名称，也要考虑充电频率、声音偏好与收纳方式。本文依据2026年12月23日核对的厂家规格及销售信息，对比 Anker Soundcore Space 2 与 Sony ULT WEAR。我们没有进行音质或隔音实测。Sony针对部分序列号发布了免费维修公告，请查看下文。首图为AI生成概念图，而非实物照片。",
  imageAlt:"黑色无品牌头戴式耳机与收纳袋的AI生成概念图",
  points:["对比开启主动降噪（ANC）时厂家标称的最长续航。","确认佩戴感、与眼镜的兼容性及携带收纳方式。","确认手机和电脑的切换、环境声模式及支持的编解码器。","购买Sony ULT WEAR前查看厂家免费维修公告和涉及序列号。"],
  comparisonTable:{title:"厂家规格对照",headers:["型号","最长续航 ANC开启/关闭","重量","主要特点"],rows:[["Soundcore Space 2","50 / 70小时","约260g","ANC、应用EQ、旅行收纳袋"],["Sony ULT WEAR","30 / 50小时","约255g","ULT低音调节、ANC、便携收纳盒"]]},
  sections:[section("充电机会较少时","开启ANC的标称最长续航分别为Space 2的50小时和ULT WEAR的30小时，便于在充电不方便的旅行中进行初步比较。实际续航取决于音量、编解码器、设置和通话时间，不同厂家的测试条件也未必相同。"),section("按照音乐偏好调节声音","Space 2可在应用中调节均衡器，ULT WEAR则有切换低音增强的ULT按键。仅凭规格无法判断哪款音质更好，建议用熟悉的歌曲试听。"),section("考虑放进包里的体验","两款标称重量约260g和255g，差异不大。耳垫、夹力以及是否佩戴眼镜也会影响舒适度。Space 2附旅行收纳袋，ULT WEAR附便携收纳盒。"),section("连接手机和电脑","两款均支持SBC、AAC、LDAC及多点连接。LDAC需要兼容设备及相应设置，iPhone和iPad不支持。Space 2请按厂家指引更新应用与固件。在道路和站台等场所应优先关注环境安全，必要时使用环境声模式或摘下耳机，避免音量过大。"),section("Sony ULT WEAR重要维修公告","Sony公布部分序列号产品的头梁转轴可能出现开裂。出现该故障的适用产品，免费维修受理期已延长至2028年1月31日（2026年12月8日更新）。黑色版本涉及序列号1000001至1014240。购买前向销售方确认，并阅读下方官方公告。")],
  picks:[makePick(space,"Anker Soundcore Space 2","长续航","适合充电机会较少的出行场景，应用EQ和多点连接方便在旅途与桌面之间切换。",["ANC开启最长50小时，关闭最长70小时","约260g，Bluetooth 6.1","SBC/AAC/LDAC，多点连接","附旅行收纳袋及3.5mm AUX线"],["希望旅行时减少充电次数的人","在手机与电脑间切换使用的人"],["LDAC需兼容设备及更新应用与固件；AUX连接时内置麦克风不可用。"],"zh"),makePick(ult,"Sony ULT WEAR","低音调节","通过ULT按键切换低音增强；购买前请核对厂家公告中的适用序列号。",["ANC开启最长30小时，关闭最长50小时","约255g，Bluetooth 5.2","SBC/AAC/LDAC，多点连接","附便携收纳盒及连接线"],["希望按音乐风格调节低音的人","重视便携收纳盒的人"],["部分序列号转轴开裂问题有免费维修公告，购买前请向销售方确认并阅读官方公告。"],"zh")],
  recommendedTitle:"本文适合哪些读者",recommendedFor:["考虑购买通勤或旅行用头戴式耳机的人","希望比较ANC续航和声音偏好的人"],summary:"如果重视充电间隔，可以优先考虑Space 2的标称续航；喜欢专用低音调节按键和收纳盒，可以考虑ULT WEAR，但先确认维修公告。条件允许时，试听和试戴有助于做出选择。"
});

const photo = (slug:string, alt:string):ArticleImage => ({src:`/images/articles/${slug}.jpg`,alt,width:1600,height:900});
function articleBase(slug:string, tr:T, category:Article["category"], relatedSlugs:string[], sourceLinks:Article["sourceLinks"], subCategory?:Article["subCategory"]):Article{
 const image=photo(slug,tr.imageAlt);
 const {imageAlt: _imageAlt,...fields}=tr;
 return {...fields, slug, category, subCategory, relatedSlugs, sourceLinks, productName:tr.title, productType:tr.productType!, publishedAt:"2026-12-23", image,
 layout:"roundup", hideAffiliateCta:true, roundupUseOfficialMoshimo:true, comparisonTableFirst:true,
 picks:tr.picks!.map((p):RoundupPick=>({...p,image}))};
}
export const nightGuides:Article[]=[
 ...dayGuides,
 ...discoveryGuides,
 ...extraGuides,
 articleBase(monitorGuideSlug,monJA,"gadget",[m24,m27,"work-gadgets-recommendations-10","laptop-stand-comparison-2"],[
  {label:"Acer EK241YGbmix｜公式仕様・販売",url:"https://store.acer.com/ja-jp/acer-23-8-ek241ygbmix"},{label:"Acer EK271P6bi｜公式仕様・販売",url:"https://store.acer.com/ja-jp/acer-ek271p6bi"},
  {label:"Acer Direct EK241YGbmix｜楽天市場",url:"https://item.rakuten.co.jp/acer-direct/ek241ygbmix/"},{label:"Acer Direct EK271P6bi｜楽天市場",url:"https://item.rakuten.co.jp/acer-direct/ek271p6bi/"}],"pc-monitor"),
 articleBase(headphoneGuideSlug,hpJA,"audio",[space,ult,"black-wireless-earbuds","wireless-earbuds-under-10000"],[
  {label:"Anker Japan｜Soundcore Space 2",url:"https://www.ankerjapan.com/products/d1402"},
  {label:"Sony｜ULT WEAR 仕様",url:"https://www.sony.jp/headphone/products/ULT_WEAR/spec.html"},
  {label:"Sony｜ULT WEAR 機能",url:"https://www.sony.jp/headphone/products/ULT_WEAR/feature_5.html"},
  {label:"Sony｜ULT WEAR 無償修理のお知らせ（2026-12-08更新）",url:"https://www.sony.jp/headphone/info/20250123.html"},
  {label:"e☆イヤホン｜Soundcore Space 2",url:"https://www.e-earphone.jp/products/723108?variant=48080792355057"},
  {label:"e☆イヤホン｜ULT WEAR",url:"https://www.e-earphone.jp/products/448872?variant=45983369658609"}])
];
export const nightTranslations:Record<Exclude<Locale,"ja">,Record<string,T>>={
 en:{...dayTranslations.en,...discoveryTranslations.en,...extraTranslations.en, [monitorGuideSlug]:monEN,[headphoneGuideSlug]:hpEN},
 ko:{...dayTranslations.ko,...discoveryTranslations.ko,...extraTranslations.ko, [monitorGuideSlug]:monKO,[headphoneGuideSlug]:hpKO},
 zh:{...dayTranslations.zh,...discoveryTranslations.zh,...extraTranslations.zh, [monitorGuideSlug]:monZH,[headphoneGuideSlug]:hpZH}
};

// Exact affiliate materials issued on 2026-12-23, for the R13 Picks website.
// The official HTML (including impression tags) must not be edited.
export const nightImageAds:Record<string,string> = {
 ...dayImageAds,
 ...discoveryImageAds,
 ...extraImageAds,
 [m24]: `<a href="//af.moshimo.com/af/c/click?a_id=5804358&amp;p_id=54&amp;pc_id=54&amp;pl_id=616&amp;url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek241ygbmix%2F&amp;m=http%3A%2F%2Fm.rakuten.co.jp%2Facer-direct%2Fi%2F10001393%2F" rel="nofollow" referrerpolicy="no-referrer-when-downgrade"><img src="//thumbnail.image.rakuten.co.jp/@0_mall/acer-direct/cabinet/hb/thum/fixed/4515777611190.jpg?_ex=300x300" alt="" style="border: none;" /></a><img src="//i.moshimo.com/af/i/impression?a_id=5804358&amp;p_id=54&amp;pc_id=54&amp;pl_id=616" alt="" loading="lazy" width="1" height="1" style="border: 0px;">`,
 [m27]: `<a href="//af.moshimo.com/af/c/click?a_id=5804358&amp;p_id=54&amp;pc_id=54&amp;pl_id=616&amp;url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek271p6bi%2F&amp;m=http%3A%2F%2Fm.rakuten.co.jp%2Facer-direct%2Fi%2F10001594%2F" rel="nofollow" referrerpolicy="no-referrer-when-downgrade"><img src="//thumbnail.image.rakuten.co.jp/@0_mall/acer-direct/cabinet/hb/thum/4515777636155.jpg?_ex=300x300" alt="" style="border: none;" /></a><img src="//i.moshimo.com/af/i/impression?a_id=5804358&amp;p_id=54&amp;pc_id=54&amp;pl_id=616" alt="" loading="lazy" width="1" height="1" style="border: 0px;">`,
 [space]: `<span class="a8ad 4AGxfGC-g7-vEyhwp4"></span><script type="text/javascript" src="//statics.a8.net/ad/ad.js"></script><script type="text/javascript">a8adscript('body').showAd({"req": {"mat":"4BA2HB+8P63AI+55QO+BWGDT","alt":"商品リンク","id":"4AGxfGC-g7-vEyhwp4"},"goods": {"ejp":"h"+"ttps://www.e-earphone.jp/products/723108?variant=48080792355057","imu":"h"+"ttps://www.e-earphone.jp/cdn/shop/files/948283_2972534_360x.jpg?v=1777007962"}});</script>`,
 [ult]: `<span class="a8ad 4AGxfGC-g7-vEyhxu1"></span><script type="text/javascript" src="//statics.a8.net/ad/ad.js"></script><script type="text/javascript">a8adscript('body').showAd({"req": {"mat":"4BA2HB+8P63AI+55QO+BWGDT","alt":"商品リンク","id":"4AGxfGC-g7-vEyhxu1"},"goods": {"ejp":"h"+"ttps://www.e-earphone.jp/products/448872?variant=45983369658609","imu":"h"+"ttps://www.e-earphone.jp/cdn/shop/files/669294_2380542_360x.jpg?v=1749781752"}});</script>`
};
export const nightLegacyImageAds:Record<string,string> = {
 [space]: `<a href="https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F723108%3Fvariant%3D48080792355057" rel="nofollow">
<img border="0" alt="" src="https://www.e-earphone.jp/cdn/shop/files/948283_2972534_360x.jpg?v=1777007962"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BWGDT" alt="">`,
 [ult]: `<a href="https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F448872%3Fvariant%3D45983369658609" rel="nofollow">
<img border="0" alt="" src="https://www.e-earphone.jp/cdn/shop/files/669294_2380542_360x.jpg?v=1749781752"></a>
<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BWGDT" alt="">`
};

export const nightPurchaseAds: Record<string,Record<Locale,string>> = {
 ...dayPurchaseAds,
 ...discoveryPurchaseAds,
 ...extraPurchaseAds,
  "acer-ek241ygbmix": {
    "ja": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek241ygbmix%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>商品を見る</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "en": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek241ygbmix%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>View product</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "ko": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek241ygbmix%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>상품 보기</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "zh": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek241ygbmix%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>查看商品</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">"
  },
  "acer-ek271p6bi": {
    "ja": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek271p6bi%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>商品を見る</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "en": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek271p6bi%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>View product</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "ko": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek271p6bi%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>상품 보기</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">",
    "zh": "<a href=\"//af.moshimo.com/af/c/click?a_id=5804358&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Facer-direct%2Fek271p6bi%2F\" rel=\"nofollow\" referrerpolicy=\"no-referrer-when-downgrade\" attributionsrc>查看商品</a><img src=\"//i.moshimo.com/af/i/impression?a_id=5804358&p_id=54&pc_id=54&pl_id=616\" width=\"1\" height=\"1\" style=\"border:none;\" alt=\"\" loading=\"lazy\">"
  },
  "anker-soundcore-space-2": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F723108%3Fvariant%3D48080792355057\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www13.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BW8O2\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F723108%3Fvariant%3D48080792355057\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www12.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BW8O2\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F723108%3Fvariant%3D48080792355057\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BW8O2\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F723108%3Fvariant%3D48080792355057\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www18.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BW8O2\" alt=\"\">"
  },
  "sony-ult-wear": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F448872%3Fvariant%3D45983369658609\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BW8O2\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F448872%3Fvariant%3D45983369658609\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BW8O2\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F448872%3Fvariant%3D45983369658609\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www18.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BW8O2\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BA2HB+8P63AI+55QO+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.e-earphone.jp%2Fproducts%2F448872%3Fvariant%3D45983369658609\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BA2HB+8P63AI+55QO+BW8O2\" alt=\"\">"
  }
};

export function nightSourceLabel(url:string, locale:Locale, original:string) {
 if (locale === "ja") return original;
 const l = {
  en:{official:"official specifications",seller:"seller listing",repair:"free repair notice (updated Dec 8, 2026)",features:"features"},
  ko:{official:"공식 사양",seller:"판매 페이지",repair:"무상 수리 공지(2026-12-08 갱신)",features:"기능"},
  zh:{official:"官方规格",seller:"销售页面",repair:"免费维修公告（2026-12-08更新）",features:"功能"}
 }[locale];
 if (url.includes("sony.jp/headphone/info/")) return "Sony ULT WEAR | " + l.repair;
 if (url.includes("sony.jp/headphone/products/ULT_WEAR/feature")) return "Sony ULT WEAR | "+l.features;
 if (url.includes("sony.jp")) return "Sony ULT WEAR | "+l.official;
 if (url.includes("ankerjapan.com")) return "Anker Soundcore Space 2 | "+l.official;
 if (url.includes("e-earphone.jp")) return (url.includes("723108")?"Soundcore Space 2":"ULT WEAR")+" · e☆earphone | "+l.seller;
 if (url.includes("acer")) return (url.toLowerCase().includes("ek241ygbmix")?"Acer EK241YGbmix":"Acer EK271P6bi")+" | "+(url.includes("rakuten.co.jp")?"Rakuten · "+l.seller:l.official);
 return daySourceLabel(url,locale,discoverySourceLabel(url,locale,extraSourceLabel(url,locale,original)));
}
