import type { Article, ArticleImage, RoundupPick } from "./articles";
import type { ArticleTranslation, RoundupPickTranslation } from "./i18n/article-types";
import type { Locale } from "./i18n/config";

type T = ArticleTranslation;
export const miniGuideSlug = "mini-pc-n150-vs-ryzen";
export const panGuideSlug = "greenpan-20-vs-26";
const g3 = "gmktec-g3-plus-16-512", m5 = "gmktec-m5-ultra-16-512", p20 = "greenpan-venice-pro-20", p26 = "greenpan-venice-pro-26";
const labels = {
 ja:["比較・選び方","購入前の確認ポイント","使い方から考える","掲載モデル","各モデルの特徴","特徴","こんな人におすすめ","注意点","詳しく見る","価格・在庫は販売ページでご確認ください。","この記事が役立つ人"],
 en:["Buying guide","Before buying","Choose by use","Models in this guide","Product details","Features","Good for","Considerations","Read more","Check current price and availability on the seller’s page.","Who this guide is for"],
 ko:["비교·구매 가이드","구매 전 확인할 점","사용 목적에 맞춰 선택","소개 모델","제품별 특징","특징","추천 대상","주의 사항","자세히 보기","가격과 재고는 판매 페이지에서 확인하세요.","이 글이 필요한 분"],
 zh:["对比选购指南","购买前检查","按用途选择","本文介绍的型号","各产品特点","特点","适合人群","注意事项","查看详情","实时价格和库存请以销售页面为准。","本文适合的读者"]
} as const;
function guide(l:Locale,d:Omit<T,"seoTitle"|"productType"|"pointsTitle"|"sectionsTitle"|"overviewTitle"|"picksTitle"|"pickFeaturesLabel"|"pickRecommendedLabel"|"pickCautionLabel"|"ctaLabel"|"note"|"recommendedTitle">):T {
 const v=labels[l]; return {...d, seoTitle:d.title+" | R13 Picks",productType:v[0],pointsTitle:v[1],sectionsTitle:v[2],overviewTitle:v[3],picksTitle:v[4],pickFeaturesLabel:v[5],pickRecommendedLabel:v[6],pickCautionLabel:v[7],ctaLabel:v[8],note:v[9],recommendedTitle:v[10]};
}
const sec=(title:string,body:string)=>({title,body});
function pick(l:Locale,slug:string,name:string,shortLabel:string,tagline:string,features:string[],recommendedFor:string[],cautions:string[]):RoundupPickTranslation {
 return {slug,name,shortLabel,tagline,features,recommendedFor,cautions,tags:[shortLabel],priceGuide:"",linkLabel:labels[l][8]};
}
const miniJA=guide("ja",{
 title:"ミニPCの選び方｜N150とRyzen 7、デスク作業に合う2モデル",
 description:"GMKtec G3 PlusとM5 Ultraを比較。Intel N150とRyzen 7 7730Uの違い、16GBメモリ、映像出力、ストレージ拡張を確認して用途に合うミニPCを選ぶ。",
 excerpt:"小さなデスクに置けるPCでも、CPUや端子は同じではありません。2モデルから用途に合った一台を考えます。",
 intro:"モニターとキーボードを持っているなら、ノートPCではなく小型のデスクトップを選ぶ方法もあります。机の上をすっきり保ちながら自宅の事務作業や趣味に活用できるミニPC。今回はGMKtecのG3 PlusとM5 Ultraを、同じ16GBメモリ・512GB SSD搭載構成で比較します。2026年12月23日確認のメーカー仕様・販売情報に基づく選び方で、実測性能や静音性のテストは行っていません。冒頭の写真はAI生成イメージで、紹介する実物の写真ではありません。",
 imageAlt:"黒いデスクに小型デスクトップ2台を並べたAI生成イメージ",
 points:["文書・Web閲覧中心か、複数の重いアプリを並行して使うかを分ける。","メモリとSSDを搭載した完成品か、別途組み立てるベアボーンかを選ぶ。","モニターの台数と入力端子を確かめ、ケーブルや周辺機器の費用も考える。","通風口と電源アダプターの置き場所も含めて机のスペースを確認する。"],
 comparisonTable:{title:"主な仕様（16GB／512GB構成）",headers:["モデル","CPU","映像出力","本体サイズ・拡張"],rows:[
 ["G3 Plus","Intel N150（4コア／4スレッド）","HDMI×2","114×106×42.5mm／最大32GBメモリ"],
 ["M5 Ultra","Ryzen 7 7730U（8コア／16スレッド）","HDMI・DP・USB-C","128.8×127×47.8mm／最大64GBメモリ"]]},
 sections:[
 sec("G3 Plus｜日常のデスク作業を小さな本体にまとめる","G3 PlusはN150を搭載し、16GBのメモリと512GBのSSDを選べるコンパクトなPCです。文書、メール、ブラウザーを中心に使う人の候補になります。HDMIが2つあるので、HDMI入力のあるモニター2台を使う構成を考えやすく、USB-A端子は4つ。USB-Cの映像出力が必要な場合は別の機種も検討してください。本体は114×106mm程度の底面で、付属のVESAマウントで設置場所の選択肢もあります。"),
 sec("M5 Ultra｜複数アプリと将来の拡張を重視する","M5 Ultraは8コア16スレッドのRyzen 7 7730Uを搭載しています。メモリ用のSO-DIMMスロットが2つ、M.2 SSDスロットも2つと案内されており、複数のアプリを使う作業や将来のメモリ・ストレージの増設を考える人に向きます。HDMI、DisplayPort、映像出力に対応するUSB-Cから最大3画面を接続できる設計です。性能はアプリや設定、放熱、メモリ構成によって変わり、重いゲームや専門的な動画編集の動作を保証するものではありません。"),
 sec("本体だけで予算を決めない","ミニPCには一般的に画面やキーボードが付属しません。手持ちのモニター・キーボード・マウスを活用すれば机の構成を変えずに使えますが、新規に用意する場合は合計費用で比較しましょう。M5 Ultraにはメモリ、SSD、OSを含まないベアボーンも販売されているため、価格だけで同じ構成と思い込まないことが大切です。今回は両機種とも16GB／512GBの完成構成を紹介します。"),
 sec("端子と設置場所を紙に書いてから注文する","G3 PlusはHDMI×2、M5 UltraはHDMI・DP・USB-Cによる最大3画面を案内しています。ディスプレイの入力と解像度、ケーブルの対応、周辺機器の数を確認しましょう。VESA取り付けを考えるならモニター側の穴やスタンドとの干渉、通風口の空間も重要です。プロセッサーの仕様だけから消費電力や実際の速さを断定せず、必要なソフトの推奨要件と自身の使い方を照らし合わせるのがおすすめです。")
 ],
 picks:[
 pick("ja",g3,"GMKtec G3 Plus（16GB／512GB）","N150・省スペース","文書やブラウザー中心のデスクをすっきりまとめたいときの候補。小さな本体にHDMIを2つ備えます。",["Intel N150、4コア／4スレッド","DDR4メモリ16GB・512GB SSD、最大メモリ32GB","HDMI×2、USB-A×4、Wi-Fi 6、2.5G LAN","Windows 11 Pro搭載、約361g"],["事務・Web閲覧中心の人","今あるHDMIモニターを使いたい人"],["高度な3Dゲームや重い制作業務は必要条件を確認。8GB／256GB構成と混同しない。"]),
 pick("ja",m5,"GMKtec M5 Ultra（16GB／512GB）","Ryzen 7・拡張性","複数のアプリを使うデスクや、後からメモリ・SSDの構成を見直したい人に。映像端子の種類も増えます。",["Ryzen 7 7730U、8コア／16スレッド","DDR4メモリ16GB・512GB SSD、メモリ最大64GB","HDMI・DP・USB-C映像出力、2.5G LAN×2、Wi-Fi 6E","128.8×127×47.8mm、約528g"],["複数アプリを並行する人","メモリやストレージの増設を考える人"],["ベアボーンはメモリ・SSD・OS非搭載。購入構成とOSの条件を確認。実測性能・騒音・消費電力は未検証。"])
 ],
 recommendedFor:["家庭や在宅の机に小型PCを置きたい人","手持ちの周辺機器を生かしてPCを買い替えたい人"],
 summary:"日常の文書やWeb作業が中心ならN150搭載G3 Plusから、複数アプリや拡張性を重視するならRyzen 7搭載M5 Ultraから検討しましょう。目的のソフト、端子、完成構成、周辺機器を合わせた費用を確認して、自分の机に合う一台を選びたいところです。"
});
const miniEN=guide("en",{
 title:"Mini PC buying guide: Intel N150 or Ryzen 7 for your desk?",
 description:"Compare GMKtec G3 Plus and M5 Ultra in 16 GB / 512 GB configurations, including CPU, monitor connections, size and upgrade options.",
 excerpt:"Small desktop computers can look similar while supporting very different workloads and connections.",
 intro:"If you already own a monitor and keyboard, a mini desktop may be an appealing alternative to a laptop. We compare GMKtec G3 Plus and M5 Ultra in their 16 GB RAM and 512 GB SSD configurations using manufacturer and store information checked December 23, 2026. This is a specification-based buying guide, not a benchmark or hands-on noise test. The opening image is an AI-generated concept, not a photograph of either actual model.",
 imageAlt:"AI concept of two compact desktops on a charcoal desk",
 points:["Separate document and browsing work from heavier simultaneous tasks.","Choose a complete PC or a barebones kit with components you must supply.","Check monitor inputs, number of displays, cables and peripheral costs.","Allow room for vents and power adapters as well as the PC."],
 comparisonTable:{title:"Key specifications (16 GB / 512 GB)",headers:["Model","CPU","Display outputs","Size / memory limit"],rows:[["G3 Plus","Intel N150, 4 cores / 4 threads","2 HDMI","114×106×42.5 mm / 32 GB"],["M5 Ultra","Ryzen 7 7730U, 8 cores / 16 threads","HDMI, DP, USB-C","128.8×127×47.8 mm / 64 GB"]]},
 sections:[sec("G3 Plus: a small desktop for everyday work","The N150-based G3 Plus with 16 GB RAM and a 512 GB SSD is a candidate for documents, email and browsing. Two HDMI ports suit a setup with compatible displays; four USB-A ports accommodate peripherals. If USB-C video output is essential, consider another model. At roughly 114×106 mm on the desk, it also offers an included VESA mounting option."),
 sec("M5 Ultra: multitasking and future upgrades","M5 Ultra has an eight-core, sixteen-thread Ryzen 7 7730U. Two SO-DIMM slots and two M.2 SSD slots make it worth considering for multiple applications and later upgrades. Its HDMI, DP and video-capable USB-C support up to three displays according to the manufacturer. Actual performance depends on software, settings, cooling and memory; demanding gaming or editing is not guaranteed."),
 sec("Budget for the complete setup","A mini PC generally does not include a screen, keyboard or mouse. Reusing your peripherals may be economical; otherwise compare the full setup cost. M5 Ultra is also sold as a barebones kit without RAM, SSD or OS. The configurations in this guide are complete 16 GB / 512 GB models, not the cheaper barebones option."),
 sec("Map your ports and installation before buying","Check each display input, resolution and cable specification. If you want VESA mounting behind a monitor, confirm mounting holes, stand clearance and ventilation. Compare the requirements of your actual applications rather than inferring speed or wall-power consumption from CPU specifications alone.")],
 picks:[pick("en",g3,"GMKtec G3 Plus (16 GB / 512 GB)","N150 · compact","A compact candidate for documents and browsing, with two HDMI outputs.",["Intel N150, 4 cores / 4 threads","16 GB DDR4, 512 GB SSD, up to 32 GB memory","2 HDMI, 4 USB-A, Wi-Fi 6, 2.5G LAN","Windows 11 Pro, approx. 361 g"],["Document and web users","Owners of HDMI displays"],["Check application requirements for demanding workloads; do not confuse with the 8 GB / 256 GB option."]),pick("en",m5,"GMKtec M5 Ultra (16 GB / 512 GB)","Ryzen 7 · expandable","A compact desk option for multiple applications and potential memory or storage upgrades.",["Ryzen 7 7730U, 8 cores / 16 threads","16 GB DDR4 and 512 GB SSD, up to 64 GB RAM","HDMI, DP, USB-C video; dual 2.5G LAN, Wi-Fi 6E","128.8×127×47.8 mm, approx. 528 g"],["Multitaskers","Those planning future upgrades"],["Barebones kits omit RAM, SSD and OS. Confirm the selected configuration and OS. Performance, noise and power draw were not tested."])],
 recommendedFor:["People setting up a compact home desktop","Readers replacing a PC while reusing existing peripherals"],
 summary:"Start with G3 Plus for documents and browsing; consider M5 Ultra for multiple applications or upgrade flexibility. Check software requirements, connections, the exact configuration and total setup cost before choosing."
});
const miniKO=guide("ko",{
 title:"미니 PC 고르는 법｜인텔 N150과 Ryzen 7, 데스크 작업용 두 모델",
 description:"GMKtec G3 Plus와 M5 Ultra의 16GB·512GB 구성에서 CPU, 모니터 연결, 크기, 확장성을 비교합니다.",
 excerpt:"작은 본체라고 해서 처리 성능과 연결 단자까지 같은 것은 아닙니다.",
 intro:"모니터와 키보드가 이미 있다면 노트북 대신 소형 데스크톱을 선택할 수도 있습니다. GMKtec G3 Plus와 M5 Ultra의 16GB 메모리·512GB SSD 구성을 2026년 12월 23일 확인한 제조사 및 판매 정보로 비교합니다. 실측 성능이나 소음 테스트는 하지 않았습니다. 첫 사진은 AI 생성 이미지이며 실제 제품 사진이 아닙니다.",
 imageAlt:"짙은 회색 책상에 소형 데스크톱 두 대를 놓은 AI 이미지",
 points:["문서·웹 중심인지 여러 무거운 앱을 동시에 쓰는지 구분합니다.","완제품인지 부품을 따로 준비하는 베어본인지 확인합니다.","화면 수, 입력 단자, 케이블 및 주변기기 비용을 확인합니다.","통풍구와 전원 어댑터 공간도 고려합니다."],
 comparisonTable:{title:"주요 사양 (16GB / 512GB)",headers:["모델","CPU","영상 출력","본체 크기 / 메모리 한도"],rows:[["G3 Plus","Intel N150, 4코어 / 4스레드","HDMI 2개","114×106×42.5mm / 32GB"],["M5 Ultra","Ryzen 7 7730U, 8코어 / 16스레드","HDMI·DP·USB-C","128.8×127×47.8mm / 64GB"]]},
 sections:[sec("G3 Plus｜일상 업무에 간결한 본체","N150을 탑재한 G3 Plus의 16GB·512GB 구성은 문서, 메일, 웹 탐색 위주의 후보입니다. HDMI 단자 두 개와 USB-A 네 개를 갖추고 있습니다. USB-C 영상 출력이 필요하면 다른 제품도 살펴보세요. 바닥 면적은 약 114×106mm이고 동봉된 VESA 마운트를 이용한 설치도 고려할 수 있습니다."),
 sec("M5 Ultra｜여러 앱과 확장성","8코어 16스레드 Ryzen 7 7730U, SO-DIMM 슬롯 두 개와 M.2 SSD 슬롯 두 개가 특징입니다. 여러 작업을 병행하거나 추후 업그레이드를 생각한다면 후보가 됩니다. HDMI·DP·영상 지원 USB-C로 제조사 기준 최대 3화면을 연결할 수 있습니다. 실제 성능은 소프트웨어와 냉각, 메모리 구성에 따라 달라지며 고사양 게임이나 편집 작업의 동작을 보장하지 않습니다."),
 sec("전체 구성 비용을 비교하기","일반적으로 미니 PC에 모니터, 키보드, 마우스는 포함되지 않습니다. 기존 기기를 활용하거나 필요한 제품의 비용까지 합산하세요. M5 Ultra는 메모리·SSD·OS가 없는 베어본도 판매합니다. 이 글에서는 두 제품 모두 16GB·512GB 완제품 구성을 소개합니다."),
 sec("구매 전 단자와 설치 위치 확인","모니터 입력과 해상도, 케이블 규격을 확인하세요. 모니터 뒤 VESA 설치 시 받침대와의 간섭, 통풍 공간을 살펴야 합니다. CPU 사양만으로 실제 소비전력이나 성능을 단정하지 말고 사용하는 소프트웨어의 권장 요구사항을 확인하는 편이 좋습니다.")],
 picks:[pick("ko",g3,"GMKtec G3 Plus (16GB / 512GB)","N150 · 소형","문서와 웹 위주의 책상에 적합한 후보로 HDMI 출력이 두 개입니다.",["Intel N150 4코어 / 4스레드","DDR4 16GB·512GB SSD, 최대 메모리 32GB","HDMI 2개, USB-A 4개, Wi-Fi 6, 2.5G LAN","Windows 11 Pro, 약 361g"],["기본 업무가 중심인 분","HDMI 모니터를 보유한 분"],["고사양 작업은 요구 사양 확인. 8GB·256GB 구성과 혼동하지 마세요."]),pick("ko",m5,"GMKtec M5 Ultra (16GB / 512GB)","Ryzen 7 · 확장성","여러 앱을 동시에 쓰고 추후 메모리나 저장장치를 늘리고 싶은 분에게.",["Ryzen 7 7730U 8코어 / 16스레드","DDR4 16GB·512GB SSD, 최대 64GB 메모리","HDMI·DP·USB-C 영상, 2.5G LAN 2개, Wi-Fi 6E","128.8×127×47.8mm, 약 528g"],["여러 앱을 함께 쓰는 분","확장을 고려하는 분"],["베어본은 메모리·SSD·OS 미포함. 선택 구성과 OS 확인. 실측 성능·소음·소비전력은 검증하지 않았습니다."])],
 recommendedFor:["가정용 소형 데스크톱을 찾는 분","기존 주변기기를 활용해 PC를 교체하려는 분"],summary:"일상 문서와 웹 중심이라면 G3 Plus, 여러 앱과 확장성을 중시한다면 M5 Ultra를 고려하세요. 필요한 소프트웨어, 단자, 완제품 구성 및 전체 비용을 확인하세요."
});
const miniZH=guide("zh",{
 title:"迷你电脑怎么选？Intel N150 与 Ryzen 7 的两款桌面方案",
 description:"对比 GMKtec G3 Plus 和 M5 Ultra 的16GB内存、512GB SSD版本，了解处理器、显示接口、体积和扩展性。",
 excerpt:"同样是小巧的电脑，处理器、显示输出和扩展能力也不尽相同。",
 intro:"如果已经有显示器和键盘，可以考虑用迷你台式机替代笔记本。本文依据2026年12月23日核对的厂商规格及销售信息，比较 GMKtec G3 Plus 和 M5 Ultra 的16GB内存、512GB SSD版本。并未进行实际性能、噪声或功耗测试。首图为AI生成的概念图，不是实际产品照片。",
 imageAlt:"深灰色桌面上两台迷你电脑的AI概念图",
 points:["区分文档、网页浏览与多任务重负载。","确认是整机还是需要自行配置的准系统。","按显示器数量检查接口、线材及外设费用。","为散热孔和电源适配器预留空间。"],
 comparisonTable:{title:"主要规格（16GB／512GB）",headers:["型号","CPU","视频输出","机身尺寸／最大内存"],rows:[["G3 Plus","Intel N150，4核4线程","2个HDMI","114×106×42.5mm／32GB"],["M5 Ultra","Ryzen 7 7730U，8核16线程","HDMI、DP、USB-C","128.8×127×47.8mm／64GB"]]},
 sections:[sec("G3 Plus：把日常办公放进小机身","N150版 G3 Plus 的16GB内存、512GB SSD配置适合考虑文档、邮件与网页为主的桌面需求。两个HDMI口便于接入兼容显示器，四个USB-A口连接外设。若需要USB-C视频输出，应考虑其他型号。机身底面约114×106mm，并提供VESA安装配件。"),
 sec("M5 Ultra：面向多任务和升级计划","Ryzen 7 7730U拥有8核16线程；两个SO-DIMM插槽和两个M.2 SSD插槽值得有升级需求的读者留意。厂商标称可通过HDMI、DP及支持视频的USB-C连接最多三台显示器。实际表现受软件、配置及散热影响，不保证高负载游戏或专业剪辑的性能。"),
 sec("不要只比较主机价格","迷你电脑通常不附显示器、键盘或鼠标。已有外设可以继续使用，否则应比较整套设备的预算。M5 Ultra还销售不带内存、SSD和操作系统的准系统，不能与整机价格直接比较。本文两款均介绍16GB／512GB整机版本。"),
 sec("下单前画出接口和摆放方案","确认显示器接口、分辨率及线材规格。若使用VESA背挂，检查安装孔、支架干涉与通风空间。不能只依据CPU规格推断实际速度或整机功耗；建议结合常用软件的推荐配置。")],
 picks:[pick("zh",g3,"GMKtec G3 Plus（16GB／512GB）","N150 · 小巧","面向日常文档、网页浏览的紧凑选择，拥有两个HDMI接口。",["Intel N150，4核4线程","16GB DDR4、512GB SSD，最大内存32GB","2个HDMI、4个USB-A、Wi-Fi 6、2.5G LAN","Windows 11 Pro，约361g"],["基础办公用户","已有HDMI显示器的读者"],["高负载用途请先确认软件要求。勿与8GB／256GB版本混淆。"]),pick("zh",m5,"GMKtec M5 Ultra（16GB／512GB）","Ryzen 7 · 扩展性","适合同时使用多种应用并考虑日后升级内存或存储的读者。",["Ryzen 7 7730U，8核16线程","16GB DDR4、512GB SSD，最大内存64GB","HDMI、DP、USB-C视频输出，双2.5G LAN、Wi-Fi 6E","128.8×127×47.8mm，约528g"],["多任务用户","有升级计划的读者"],["准系统不含内存、SSD及操作系统；确认所选配置和OS。未实测性能、噪声和功耗。"])],
 recommendedFor:["希望在家中布置小型桌面电脑的人","打算使用已有外设更换主机的读者"],summary:"文档和网页为主可先考虑 G3 Plus；重视多任务和扩展性可考虑 M5 Ultra。请结合软件需求、显示连接、所选配置和全套成本决定。"
});
const panJA=guide("ja",{
 title:"フライパンは20cmと26cm、どっちが使いやすい？ グリーンパンで考えるサイズ選び",
 description:"グリーンパン ヴェニス プロの20cmと26cmを、重さ、収納、調理量、IH・ガス火対応、セラミックのお手入れから比較。",
 excerpt:"毎朝の目玉焼きと夕食の炒め物。よく作る料理から、ちょうどよいフライパンを選びます。",
 intro:"キッチンに置く道具は、長く使うものだからこそ、見た目だけでなく毎日の作業に合っていることも大切です。朝食やお弁当の少量調理なら小さなフライパン、夕食や作り置きなら大きめの方が便利な場合があります。今回はクォーツグレイにステンレスの持ち手を合わせたグリーンパン ヴェニス プロの20cmと26cmを、2026年12月23日に確認した公式情報から比べます。実使用・耐久性の比較試験は行っていません。冒頭はAI生成イメージで商品実物写真ではありません。",
 imageAlt:"ダークグレーのキッチンに異なる大きさのフライパンを並べたAI生成イメージ",
 points:["よく作る料理の量と食材の大きさを考える。","直径だけではなく取っ手を含む全長、深さ、重さを確認する。","コンロの種類と加熱できる鍋底の範囲、収納スペースを測る。","コーティングに適した温度、油、調理器具、洗い方を確認する。"],
 comparisonTable:{title:"ヴェニス プロのサイズ比較",headers:["サイズ","全長／幅","深さ／重量","熱源"],rows:[["20cm","37.8／20.7cm","4.3cm／560g","ガス火・100V／200V IH"],["26cm","46／26.7cm","4.8cm／880g","ガス火・100V／200V IH"]]},
 sections:[sec("20cm｜朝ごはんやもう一品に","目玉焼きや小さなおかず、ソーセージなど、少量を手早く調理したい朝に候補になる20cm。ヴェニス プロ20cmは重量560gで取っ手を含む全長37.8cmです。コンパクトな調理スペースに置きやすく、洗い物も小さく済みます。ただし、幅20.7cmは外寸です。底面の実際の調理スペースはより小さいため、大きな肉や食材を何枚も並べたい場合には向かないことがあります。"),
 sec("26cm｜主菜を一度に仕上げたい日に","野菜炒めや鶏肉など、具材を横に広げて調理したい日には26cmを検討しましょう。全長46cm、幅26.7cm、深さ4.8cm、重量880g。20cmより320g重い代わりに広いスペースを確保できます。食材や油を入れるとさらに重くなるため、コンロの周りで持ち上げたり洗ったりする負担も考えておきたいところです。"),
 sec("二つのサイズに共通する、素材と日々の使い方","両サイズはアルミニウム本体とステンレスハンドル、内外面セラミックコーティングの構成で、ガス火・IHに対応します。メーカーはヴェニス プロで金属ツールも利用可能と案内していますが、コーティングを長持ちさせるため木製や樹脂製を勧めています。セラミック加工でも油なしで万能というわけではありません。メーカーの案内に従い、中火で短時間予熱してから少量の油またはバターを入れ、弱火〜中火を基本に調理しましょう。"),
 sec("収納・洗いやすさまで確認しておく","食器洗浄機対応とされる両サイズも、メーカーはコーティングを保つため手洗いを推奨しています。柔らかいスポンジで汚れを落とし、急冷や過熱については取扱説明書の注意に従いましょう。購入前に引き出しの奥行き、コンロの有効直径、シンクの広さを測っておけば、見た目は好みでも毎日使いづらいという失敗を減らせます。")],
 picks:[pick("ja",p20,"GreenPan ヴェニス プロ 20cm","少量調理・コンパクト","卵料理やお弁当の副菜など、少しだけ作りたい朝に使いやすい大きさ。",["全長37.8×幅20.7×高さ7.8cm、深さ4.3cm、560g","アルミ本体、ステンレスハンドル、セラミックコーティング","ガス火・100V／200V IH対応"],["少量の料理を頻繁に作る人","収納や洗い物をコンパクトにしたい人"],["大きな食材を並べるには不向きな場合があります。取っ手込みの収納寸法を確認。"]),pick("ja",p26,"GreenPan ヴェニス プロ 26cm","主菜・広い調理面","食材を重ねずに調理したい夕食や作り置きに。落ち着いたグレーの本体と金属ハンドルが魅力です。",["全長46×幅26.7×高さ9cm、深さ4.8cm、880g","アルミ本体、ステンレスハンドル、セラミックコーティング","ガス火・100V／200V IH対応"],["炒め物や主菜をよく作る人","一度に調理する食材が多い人"],["20cmより320g重い仕様。食材を入れたときの重量、熱源、収納を確認。"])],
 recommendedFor:["一人暮らしや二人暮らしで調理器具を買い替える人","キッチンを整えて普段の料理量に合うフライパンを選びたい人"],
 summary:"20cmは少量調理、26cmは主菜や作り置きのしやすさを重視する場合の候補です。どちらも同じシリーズでも重さ・収納の負担は異なります。よく作る料理を思い浮かべ、熱源と置き場所、メーカー推奨のお手入れ方法を確認して選びましょう。"
});
const panEN=guide("en",{
 title:"20 cm or 26 cm frying pan? Choosing the right GreenPan Venice Pro size",
 description:"Compare GreenPan Venice Pro 20 cm and 26 cm by weight, dimensions, cooking volume, induction compatibility and ceramic-coating care.",
 excerpt:"Choose a pan for the food you cook most, from a small breakfast to an evening main dish.",
 intro:"A kitchen tool should suit your everyday cooking as well as your taste. A small pan can be useful for breakfast and side dishes; a larger one can help when preparing a main dish or leftovers. Here we compare two quartz-grey GreenPan Venice Pro pans with stainless-steel handles using official specifications checked December 23, 2026. We have not personally used them or tested durability. The opening photo is an AI-generated concept, not a photo of the actual products.",
 imageAlt:"AI concept of two frying pans on a dark grey kitchen counter",
 points:["Consider food dimensions and the amount you usually cook.","Check total length including the handle, depth and weight, not diameter alone.","Measure your hob, suitable base diameter, sink and storage.","Check recommended heat, oil, utensils and cleaning for the coating."],
 comparisonTable:{title:"Venice Pro size comparison",headers:["Size","Total length / width","Depth / weight","Hob"],rows:[["20 cm","37.8 / 20.7 cm","4.3 cm / 560 g","Gas, 100 V / 200 V IH"],["26 cm","46 / 26.7 cm","4.8 cm / 880 g","Gas, 100 V / 200 V IH"]]},
 sections:[sec("20 cm: breakfast and small sides","The 20 cm Venice Pro weighs 560 g and measures 37.8 cm in total length. It is a practical candidate for a fried egg or a small portion of vegetables. Its listed 20.7 cm width is an outer measurement, so the cooking base is smaller. It may be less suitable for laying out several large ingredients."),
 sec("26 cm: room for a main dish","If you want to spread meat or vegetables over the cooking surface, consider 26 cm. At 46 cm long, 26.7 cm wide and 4.8 cm deep, it weighs 880 g: 320 g more than the smaller model. Food and oil add weight, so consider handling the loaded pan and washing it afterward."),
 sec("The shared materials and cooking routine","Both have aluminium bodies, stainless-steel handles and inner and outer ceramic coatings, and support gas and induction hobs. Venice Pro permits metal utensils according to the maker, but wood or resin tools are recommended to preserve the coating. Ceramic does not mean oil-free cooking in every situation. Follow the maker’s instructions: brief medium-heat preheating, then a little suitable oil or butter, and generally low to medium heat."),
 sec("Storage and care matter too","Both are listed as dishwasher-compatible, but handwashing is recommended to help maintain the coating. Use a soft sponge, and consult the manual about overheating and sudden temperature changes. Measuring the drawer, sink and hob before buying can prevent choosing a pan that looks appealing but is awkward every day.")],
 picks:[pick("en",p20,"GreenPan Venice Pro 20 cm","Compact · small portions","A size to consider for eggs and a small breakfast or side dish.",["37.8×20.7×7.8 cm, depth 4.3 cm, weight 560 g","Aluminium, stainless-steel handle, ceramic coating","Gas and 100 V / 200 V IH"],["People cooking small portions","Compact kitchens"],["Check the actual cooking area and total handle length; may be too small for several large ingredients."]),pick("en",p26,"GreenPan Venice Pro 26 cm","Main dishes · wider area","A larger surface for keeping ingredients spread out, with a refined grey body and metal handle.",["46×26.7×9 cm, depth 4.8 cm, weight 880 g","Aluminium, stainless-steel handle, ceramic coating","Gas and 100 V / 200 V IH"],["People who often cook mains or stir-fries","Readers who cook several portions at once"],["It weighs 320 g more than the 20 cm model. Check loaded weight, hob and storage."])],
 recommendedFor:["One- or two-person households replacing cookware","Readers choosing cookware for their typical meals and kitchen space"],
 summary:"Consider 20 cm for smaller portions and 26 cm for main dishes or batch cooking. The same range offers different handling weights and storage requirements. Match size to your actual meals, hob and care routine."
});
const panKO=guide("ko",{
 title:"프라이팬 20cm와 26cm, 어떤 크기가 좋을까요? GreenPan Venice Pro 비교",
 description:"GreenPan Venice Pro 20cm·26cm의 무게, 치수, 조리량, 가스·IH 호환 및 세라믹 코팅 관리법을 비교합니다.",
 excerpt:"아침 달걀 요리와 저녁 볶음 요리, 자주 만드는 음식으로 크기를 선택해 보세요.",
 intro:"주방용품은 디자인뿐 아니라 실제 요리 습관에도 맞아야 합니다. 적은 양의 아침 식사나 반찬에는 작은 팬, 여러 재료를 함께 조리할 때는 큰 팬을 고려할 수 있습니다. 2026년 12월 23일 확인한 공식 정보를 기준으로 그레이 색상과 스테인리스 손잡이의 GreenPan Venice Pro 20cm와 26cm를 비교합니다. 실사용이나 내구성 시험은 하지 않았습니다. 첫 사진은 AI 이미지이며 실제 제품 사진이 아닙니다.",
 imageAlt:"짙은 회색 주방에 서로 다른 크기의 프라이팬을 놓은 AI 이미지",
 points:["자주 조리하는 식재료 크기와 양을 확인합니다.","지름 외에 손잡이 포함 길이, 깊이, 무게를 확인합니다.","열원, 사용 가능한 바닥 지름, 수납과 싱크 공간을 측정합니다.","코팅에 맞는 불 조절, 기름, 조리 도구, 세척법을 확인합니다."],
 comparisonTable:{title:"Venice Pro 크기별 사양",headers:["크기","전체 길이 / 폭","깊이 / 무게","열원"],rows:[["20cm","37.8 / 20.7cm","4.3cm / 560g","가스·100V/200V IH"],["26cm","46 / 26.7cm","4.8cm / 880g","가스·100V/200V IH"]]},
 sections:[sec("20cm｜아침 식사와 작은 반찬","20cm 모델은 무게 560g, 손잡이 포함 길이가 37.8cm입니다. 달걀이나 적은 양의 반찬을 만들 때 고려할 만합니다. 폭 20.7cm는 외부 치수이므로 실제 조리 바닥은 더 좁습니다. 큰 재료를 여러 개 나란히 놓기에는 부족할 수 있습니다."),
 sec("26cm｜메인 요리에 넉넉한 면적","고기나 채소를 넓게 펼쳐 익히고 싶다면 26cm를 고려하세요. 전체 길이 46cm, 폭 26.7cm, 깊이 4.8cm, 무게 880g입니다. 20cm보다 320g 무겁고 재료를 넣으면 더 무거워집니다. 이동하거나 세척할 때의 부담도 고려하세요."),
 sec("공통 소재와 사용법","두 모델은 알루미늄 본체, 스테인리스 손잡이, 내외부 세라믹 코팅으로 가스와 IH에 대응합니다. 제조사는 금속 도구 사용이 가능하다고 안내하지만 코팅 보호를 위해 나무나 수지 도구를 권장합니다. 중불에서 짧게 예열한 뒤 소량의 적합한 기름이나 버터를 넣고 약불~중불을 기본으로 사용하는 제조사 안내를 따르세요."),
 sec("수납과 세척도 확인","두 모델은 식기세척기 사용 가능 제품이지만 제조사는 코팅 보호를 위해 손세척을 권장합니다. 부드러운 스펀지를 사용하고 과열과 급격한 온도 변화는 설명서의 주의 사항을 확인하세요. 서랍, 싱크대, 열원 크기를 미리 재면 매일 쓰기 불편한 크기를 피할 수 있습니다.")],
 picks:[pick("ko",p20,"GreenPan Venice Pro 20cm","소량 조리 · 컴팩트","달걀이나 도시락 반찬처럼 조금씩 조리할 때 고려할 크기입니다.",["37.8×20.7×7.8cm, 깊이 4.3cm, 560g","알루미늄, 스테인리스 손잡이, 세라믹 코팅","가스·100V/200V IH 대응"],["소량 조리를 자주 하는 분","수납과 설거지 부담을 줄이고 싶은 분"],["큰 재료를 여러 개 배치하기에는 작을 수 있습니다. 손잡이 포함 수납 치수를 확인하세요."]),pick("ko",p26,"GreenPan Venice Pro 26cm","메인 요리 · 넓은 면적","재료를 넓게 펼쳐 조리하고 싶을 때 고려할 수 있습니다.",["46×26.7×9cm, 깊이 4.8cm, 880g","알루미늄, 스테인리스 손잡이, 세라믹 코팅","가스·100V/200V IH 대응"],["볶음이나 메인 요리를 자주 만드는 분","한 번에 많은 재료를 조리하는 분"],["20cm보다 320g 무겁습니다. 재료 추가 시 무게와 열원, 수납을 확인하세요."])],
 recommendedFor:["1~2인 가구에서 조리 도구를 교체하는 분","요리 습관과 주방 공간에 맞는 팬을 찾는 분"],summary:"소량 조리는 20cm, 메인 요리와 여러 재료를 조리하려면 26cm를 고려하세요. 열원, 수납, 무게와 제조사의 관리 지침을 확인해 선택하세요."
});
const panZH=guide("zh",{
 title:"20cm还是26cm？用 GreenPan Venice Pro 选择合适的煎锅尺寸",
 description:"对比 GreenPan Venice Pro 20cm与26cm的尺寸、重量、烹饪量、电磁炉兼容性及陶瓷涂层护理。",
 excerpt:"从早餐的煎蛋到晚餐的炒菜，按常做的料理挑选锅具。",
 intro:"厨房用具不仅要好看，更要适合日常烹饪习惯。早餐或小份配菜可以考虑小锅，主菜和多份料理则可能需要较大的锅。本文依据2026年12月23日核对的官方规格，比较石英灰外观和不锈钢手柄的 GreenPan Venice Pro 20cm、26cm。未进行实用或耐久性测试。首图是AI生成概念图，不是实际商品照片。",
 imageAlt:"深灰厨房台面上两种尺寸煎锅的AI概念图",
 points:["先考虑常用食材的大小和分量。","除直径外，还要核对含手柄的长度、锅深和重量。","测量炉具适配锅底的范围、收纳与水槽尺寸。","了解涂层适用火力、油脂、厨具及清洗方法。"],
 comparisonTable:{title:"Venice Pro 尺寸对比",headers:["尺寸","全长／外宽","深度／重量","热源"],rows:[["20cm","37.8／20.7cm","4.3cm／560g","燃气、100V／200V IH"],["26cm","46／26.7cm","4.8cm／880g","燃气、100V／200V IH"]]},
 sections:[sec("20cm：早餐和少量配菜","20cm款重560g，含手柄全长37.8cm。煎蛋或少量配菜是值得考虑的使用场景。20.7cm为外宽，实际锅底烹饪区域更小，未必适合同时铺开多块较大食材。"),
 sec("26cm：为主菜留出更大的空间","需要将肉类和蔬菜铺开时，可考虑26cm款。全长46cm、外宽26.7cm、深4.8cm、重880g，比20cm款重320g。装入食材和油后还会更重，移动及洗锅时也应考虑。"),
 sec("两款共有的材料与操作习惯","两款均为铝制锅体、不锈钢手柄、内外陶瓷涂层，支持燃气和电磁炉。厂商说明 Venice Pro 可使用金属工具，但为保护涂层推荐木质或树脂工具。陶瓷涂层并不意味着任何时候都无需油。按厂商指导，用中火短暂预热后加入少量适合的油或黄油，并以小火至中火烹调。"),
 sec("也要考虑清洗和收纳","两款可用洗碗机，但为维护涂层厂商推荐手洗。使用柔软海绵，避免过热及骤冷时应遵照说明书。提前测量抽屉深度、水槽和炉具的适用尺寸，可以避免选到外观喜欢却不便日常使用的锅具。")],
 picks:[pick("zh",p20,"GreenPan Venice Pro 20cm","小份烹饪 · 紧凑","煎蛋、便当配菜等少量料理可考虑这款尺寸。",["37.8×20.7×7.8cm，深4.3cm，560g","铝锅体、不锈钢手柄、陶瓷涂层","燃气、100V／200V IH"],["经常做小份料理的人","希望减少收纳与清洗负担的人"],["大块食材同时铺放可能不够；确认含手柄的收纳尺寸。"]),pick("zh",p26,"GreenPan Venice Pro 26cm","主菜 · 较宽锅面","需要把食材铺开烹饪时的较大尺寸选择。",["46×26.7×9cm，深4.8cm，880g","铝锅体、不锈钢手柄、陶瓷涂层","燃气、100V／200V IH"],["经常做炒菜和主菜的人","想一次烹饪多份食物的人"],["比20cm款重320g。请确认装入食材后重量、热源和收纳空间。"])],
 recommendedFor:["准备更换锅具的一至两人家庭","想根据常做的料理和厨房空间选锅的人"],summary:"少量料理可考虑20cm，主菜或多份料理则考虑26cm。即使是同系列，重量和收纳需求也不同。按照实际烹饪习惯、热源以及厂商护理建议选择。"
});
const urls={
 [g3]:"https://jp.gmktec.com/products/gmktec-nucbox-g3-plus-mini-pc-intel-twin-lake-n150?variant=46978801008692",
 [m5]:"https://jp.gmktec.com/products/gmktec-m5-ultra-amd-ryzen-7-7730u-%E3%83%9F%E3%83%8Bpc?variant=47120362274868",
 [p20]:"https://greenpan.store/products/4895156644323?variant=38147953721527",
 [p26]:"https://greenpan.store/products/4895156644347?variant=38147953787063"
};
function base(slug:string,t:T,category:Article["category"],relatedSlugs:string[],sourceLinks:NonNullable<Article["sourceLinks"]>):Article {
 const image:ArticleImage={src:`/images/articles/${slug}.jpg`,alt:t.imageAlt!,width:1600,height:900};
 const {picks:_,imageAlt:__,...fields}=t;
 return {...fields,slug,category,subCategory:category==="gadget"?"other":undefined,relatedSlugs,sourceLinks,productName:t.title,productType:t.productType!,publishedAt:"2026-12-23",image,layout:"roundup",hideAffiliateCta:true,roundupUseOfficialMoshimo:true,comparisonTableFirst:true,picks:t.picks!.map((p):RoundupPick=>({...p,image}))};
}
export const discoveryGuides:Article[]=[
 base(miniGuideSlug,miniJA,"gadget",["monitor-size-24-vs-27","work-gadgets-recommendations-10","desk-setup-5-picks"],[{label:"GMKtec G3 Plus｜公式仕様・販売",url:urls[g3]},{label:"GMKtec M5 Ultra｜公式仕様・販売",url:urls[m5]}]),
 base(panGuideSlug,panJA,"lifestyle",["beauty-appliances-5-picks"],[{label:"GreenPan ヴェニス プロ 20cm｜公式仕様・販売",url:urls[p20]},{label:"GreenPan ヴェニス プロ 26cm｜公式仕様・販売",url:urls[p26]},{label:"GreenPan｜使い方・お手入れ",url:"https://greenpan.store/pages/how-to-use"}])
];
export const discoveryTranslations:Record<Exclude<Locale,"ja">,Record<string,T>>={
 en:{[miniGuideSlug]:miniEN,[panGuideSlug]:panEN},ko:{[miniGuideSlug]:miniKO,[panGuideSlug]:panKO},zh:{[miniGuideSlug]:miniZH,[panGuideSlug]:panZH}
};
export function discoverySourceLabel(url:string,locale:Locale,original:string){
 if(locale==="ja")return original;
 const l={en:["Official specifications / shop","Use and care"],ko:["공식 사양 및 판매","사용법과 관리"],zh:["官方规格与销售","使用及护理"]}[locale];
 if(url===urls[g3])return "GMKtec G3 Plus | "+l[0];
 if(url===urls[m5])return "GMKtec M5 Ultra | "+l[0];
 if(url===urls[p20])return "GreenPan Venice Pro 20cm | "+l[0];
 if(url===urls[p26])return "GreenPan Venice Pro 26cm | "+l[0];
 if(url.includes("greenpan.store/pages/how-to-use"))return "GreenPan | "+l[1];
 return original;
}

// Official A8 HTML retrieved for R13 Picks on 2026-12-23; preserve all markup.
export const discoveryImageAds:Record<string,string> = {
  "gmktec-g3-plus-16-512": "<span class=\"a8ad 4B8wpSv-g7-vEyKysV\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKH+CY6HRE+5W12+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wpSv-g7-vEyKysV\"},\"goods\": {\"ejp\":\"h\"+\"ttps://jp.gmktec.com/products/gmktec-nucbox-g3-plus-mini-pc-intel-twin-lake-n150?variant=46978801008692\",\"imu\":\"h\"+\"ttps://cdn.shopify.com/s/files/1/0718/4518/3540/files/f66d3088713fe6b52e0fac961fa93be2_ba19e55f-cc42-4de2-8393-ea2847dc44c7.png?v=1778582784&width=300\"}});</script>",
  "gmktec-m5-ultra-16-512": "<span class=\"a8ad 4B8wpSv-g7-vEyKzN0\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKH+CY6HRE+5W12+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wpSv-g7-vEyKzN0\"},\"goods\": {\"ejp\":\"h\"+\"ttps://jp.gmktec.com/products/gmktec-m5-ultra-amd-ryzen-7-7730u-%E3%83%9F%E3%83%8Bpc?variant=47120362274868\",\"imu\":\"h\"+\"ttps://cdn.shopify.com/s/files/1/0718/4518/3540/files/a_0fc91b15-6ed7-4ad1-a24b-7b0c1ff0ccc0.jpg?v=1778582349&width=300\"}});</script>",
  "greenpan-venice-pro-20": "<span class=\"a8ad 4B8wpRN-g7-vEyJmup\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKH+C7ZF56+4SVM+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wpRN-g7-vEyJmup\"},\"goods\": {\"ejp\":\"h\"+\"ttps://greenpan.store/products/4895156644323?variant=38147953721527\",\"imu\":\"h\"+\"ttps://cdn.shopify.com/s/files/1/0521/4732/3063/products/4895156644323_1.jpg?v=1776351722&width=300\"}});</script>",
  "greenpan-venice-pro-26": "<span class=\"a8ad 4B8wpRN-g7-vEyJtHn\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKH+C7ZF56+4SVM+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wpRN-g7-vEyJtHn\"},\"goods\": {\"ejp\":\"h\"+\"ttps://greenpan.store/products/4895156644347?variant=38147953787063\",\"imu\":\"h\"+\"ttps://cdn.shopify.com/s/files/1/0521/4732/3063/products/4895156644347_2.jpg?v=1776351723&width=300\"}});</script>"
};
export const discoveryPurchaseAds:Record<string,Record<Locale,string>> = {
  "gmktec-g3-plus-16-512": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+CY6HRE+5W12+BW8O2&a8ejpredirect=https%3A%2F%2Fjp.gmktec.com%2Fproducts%2Fgmktec-nucbox-g3-plus-mini-pc-intel-twin-lake-n150%3Fvariant%3D46978801008692\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BIXKH+CY6HRE+5W12+BW8O2\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+CY6HRE+5W12+BW8O2&a8ejpredirect=https%3A%2F%2Fjp.gmktec.com%2Fproducts%2Fgmktec-nucbox-g3-plus-mini-pc-intel-twin-lake-n150%3Fvariant%3D46978801008692\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIXKH+CY6HRE+5W12+BW8O2\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+CY6HRE+5W12+BW8O2&a8ejpredirect=https%3A%2F%2Fjp.gmktec.com%2Fproducts%2Fgmktec-nucbox-g3-plus-mini-pc-intel-twin-lake-n150%3Fvariant%3D46978801008692\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BIXKH+CY6HRE+5W12+BW8O2\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+CY6HRE+5W12+BW8O2&a8ejpredirect=https%3A%2F%2Fjp.gmktec.com%2Fproducts%2Fgmktec-nucbox-g3-plus-mini-pc-intel-twin-lake-n150%3Fvariant%3D46978801008692\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIXKH+CY6HRE+5W12+BW8O2\" alt=\"\">"
  },
  "gmktec-m5-ultra-16-512": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+CY6HRE+5W12+BW8O2&a8ejpredirect=https%3A%2F%2Fjp.gmktec.com%2Fproducts%2Fgmktec-m5-ultra-amd-ryzen-7-7730u-%25E3%2583%259F%25E3%2583%258Bpc%3Fvariant%3D47120362274868\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BIXKH+CY6HRE+5W12+BW8O2\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+CY6HRE+5W12+BW8O2&a8ejpredirect=https%3A%2F%2Fjp.gmktec.com%2Fproducts%2Fgmktec-m5-ultra-amd-ryzen-7-7730u-%25E3%2583%259F%25E3%2583%258Bpc%3Fvariant%3D47120362274868\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIXKH+CY6HRE+5W12+BW8O2\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+CY6HRE+5W12+BW8O2&a8ejpredirect=https%3A%2F%2Fjp.gmktec.com%2Fproducts%2Fgmktec-m5-ultra-amd-ryzen-7-7730u-%25E3%2583%259F%25E3%2583%258Bpc%3Fvariant%3D47120362274868\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www18.a8.net/0.gif?a8mat=4BIXKH+CY6HRE+5W12+BW8O2\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+CY6HRE+5W12+BW8O2&a8ejpredirect=https%3A%2F%2Fjp.gmktec.com%2Fproducts%2Fgmktec-m5-ultra-amd-ryzen-7-7730u-%25E3%2583%259F%25E3%2583%258Bpc%3Fvariant%3D47120362274868\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www12.a8.net/0.gif?a8mat=4BIXKH+CY6HRE+5W12+BW8O2\" alt=\"\">"
  },
  "greenpan-venice-pro-20": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2&a8ejpredirect=https%3A%2F%2Fgreenpan.store%2Fproducts%2F4895156644323%3Fvariant%3D38147953721527\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2&a8ejpredirect=https%3A%2F%2Fgreenpan.store%2Fproducts%2F4895156644323%3Fvariant%3D38147953721527\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2&a8ejpredirect=https%3A%2F%2Fgreenpan.store%2Fproducts%2F4895156644323%3Fvariant%3D38147953721527\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www13.a8.net/0.gif?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2&a8ejpredirect=https%3A%2F%2Fgreenpan.store%2Fproducts%2F4895156644323%3Fvariant%3D38147953721527\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www19.a8.net/0.gif?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2\" alt=\"\">"
  },
  "greenpan-venice-pro-26": {
    "ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2&a8ejpredirect=https%3A%2F%2Fgreenpan.store%2Fproducts%2F4895156644347%3Fvariant%3D38147953787063\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www12.a8.net/0.gif?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2\" alt=\"\">",
    "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2&a8ejpredirect=https%3A%2F%2Fgreenpan.store%2Fproducts%2F4895156644347%3Fvariant%3D38147953787063\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www18.a8.net/0.gif?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2\" alt=\"\">",
    "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2&a8ejpredirect=https%3A%2F%2Fgreenpan.store%2Fproducts%2F4895156644347%3Fvariant%3D38147953787063\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2\" alt=\"\">",
    "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2&a8ejpredirect=https%3A%2F%2Fgreenpan.store%2Fproducts%2F4895156644347%3Fvariant%3D38147953787063\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIXKH+C7ZF56+4SVM+BW8O2\" alt=\"\">"
  }
};
