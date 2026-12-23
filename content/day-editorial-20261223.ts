import type { Article, ArticleImage, RoundupPick } from "./articles";
import type { ArticleTranslation, RoundupPickTranslation } from "./i18n/article-types";
import type { Locale } from "./i18n/config";

type T = ArticleTranslation;
export const deskGuideSlug = "flexispot-e7-vs-e7h";
export const hubGuideSlug = "switchbot-hub-mini-vs-hub2";
const e7 = "flexispot-e7-frame", e7h = "flexispot-e7h-frame", mini = "switchbot-hub-mini-white", hub = "switchbot-hub2-single";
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
const deskJA=guide("ja",{
 title:"電動昇降デスクの選び方｜FlexiSpot E7とE7Hの高さ・耐荷重を比較",
 description:"FlexiSpot E7とE7Hの脚フレームを比較。最低高、耐荷重、脚の形、天板、組み立てや配線の違いから選ぶ。",
 excerpt:"座ったときの高さと、立ったときの作業位置。机を買う前に、体と部屋に合う寸法を確かめましょう。",
 intro:"デスクを座る場所だけでなく、立って作業する場所にも変えたいときに候補になる電動昇降式。見た目が似ていても、低くできる範囲や脚の位置は違います。FlexiSpot E7とE7Hの脚フレームを、2026年12月23日の公式仕様・販売情報から比較しました。天板は別に選ぶ構成です。揺れや動作音を実測した記事ではありません。冒頭画像はAI生成の使用イメージで、実物写真ではありません。",
 imageAlt:"黒基調のワークスペースに高さの異なる電動昇降デスクを並べたAI生成イメージ",
 points:["座った姿勢と立った姿勢の両方で必要な天板の高さを測る。","天板の厚みと脚を含む設置寸法を確認する。","天板、モニター、アームなどの荷重を合計する。","電源の位置、ケーブルの長さ、組立場所を確保する。"],
 comparisonTable:{title:"脚フレームの主要仕様",headers:["モデル","昇降範囲","耐荷重・速度","脚の形"],rows:[["E7","58〜123cm","125kg・38mm/s","エの字型"],["E7H","63.5〜128.5cm","160kg・40mm/s","コの字型"]]},
 sections:[sec("E7｜低い位置まで下げたいとき","脚フレームの最低高58cmは、E7Hより5.5cm低い仕様です。小柄な人に限らず、座面が低い椅子を使う場合には検討しやすい違いです。天板の厚みで実際の作業面はさらに高くなるため、普段の椅子に座り、腕を無理なく置ける位置を測ってください。メーカー記載の耐荷重は125kg、デュアルモーター仕様です。"),
 sec("E7H｜広い作業面と足元の余裕","コの字型脚フレームは支柱の位置が後方に寄った構造で、椅子を引くスペースを確かめたい人に役立つ選択肢です。メーカー仕様の耐荷重は160kg、昇降速度は40mm/s。ケーブルトレイやUSBハブ付き操作パネルも特徴です。最大荷重が大きいことは揺れないことを保証するものではありません。実際の設置条件と天板に応じて判断しましょう。"),
 sec("天板は別に選ぶ","両モデルの対応天板は幅120〜200cm、奥行き60〜80cm、厚み2cm以上。脚幅調整範囲は110〜190cmです。フレームのみの商品写真と、天板付きの完成イメージは区別してください。足元のスペース、収納、既存のモニターアームが取り付けられるかまで確認すると、買い足しを減らせます。"),
 sec("昇降する机なら配線と組立を先に考える","上下移動に必要なケーブルのたるみを確保し、壁や棚、椅子との干渉を避けます。障害物検知やロックは補助機能であり、昇降前に周囲を確認する習慣が必要です。メーカーは二人以上の組立を推奨しています。フレームと天板の合計費用、組立スペース、玄関からの搬入経路も見ておきましょう。")],
 picks:[pick("ja",e7,"FlexiSpot E7 脚フレーム（ブラック）","58cmまで下げられる","座り姿勢で天板の高さを低く調整したい人へ。",["昇降範囲58〜123cm","耐荷重125kg、38mm/s","デュアルモーター・メモリ・ロック・障害物検知"],["座面が低い椅子を使う人","天板を選んで組み立てたい人"],["脚フレームのみ。天板・キャスター等は別途確認。"]),pick("ja",e7h,"FlexiSpot E7H 脚フレーム（ホワイト）","160kg・コの字型","モニターや機材を置く作業環境に、脚の形と耐荷重から検討したいモデル。",["昇降範囲63.5〜128.5cm","耐荷重160kg、40mm/s","USBハブ付き操作パネル、メモリ4、ロック・障害物検知"],["広い天板を検討する人","足元のスペースと配線を重視する人"],["最低高はE7より高い。天板の厚み・必要な総荷重を確認。"])],
 recommendedFor:["在宅勤務のデスクを見直したい人","フレームから自分に合うデスクを組みたい人"],summary:"座ったときの低い高さを優先するならE7、コの字型脚や耐荷重、配線の機能を重視するならE7Hが候補です。天板を含めた高さ・重量・設置費用を比べてください。"
});
const deskEN=guide("en",{
 title:"FlexiSpot E7 vs E7H: How to choose an electric standing desk",
 description:"Compare the E7 and E7H frames by height range, load rating, leg layout, desktop compatibility and installation.",
 excerpt:"Choose a desk that fits your seated and standing working heights, rather than appearance alone.",
 intro:"A sit-stand desk can change the way a workspace is arranged. Similar-looking frames differ in minimum height and leg positioning. This guide compares the FlexiSpot E7 and E7H frames using Japanese manufacturer and store information checked December 23, 2026. A desktop is selected separately. Stability and noise have not been measured. The opening photo is an AI-generated concept, not an actual product photograph.",
 imageAlt:"AI concept of two height-adjustable desks in a dark workspace",
 points:["Measure comfortable seated and standing working heights.","Allow for desktop thickness and frame dimensions.","Add the weight of your desktop, screens and equipment.","Plan power outlets, cable slack and assembly space."],
 comparisonTable:{title:"Frame specifications",headers:["Model","Height range","Load / speed","Leg layout"],rows:[["E7","58–123 cm","125 kg / 38 mm/s","Centered T-style"],["E7H","63.5–128.5 cm","160 kg / 40 mm/s","Offset C-style"]]},
 sections:[sec("E7: a lower seated position","The E7 frame starts at 58 cm, 5.5 cm lower than the E7H. This is useful to compare if your chair sits low. Add the desktop thickness to find your actual work-surface height. Its manufacturer-rated load is 125 kg and it has dual motors."),sec("E7H: legroom and equipment","The offset legs offer a different arrangement beneath the desktop. Its rated load is 160 kg and speed is 40 mm/s. It includes a cable tray and a controller with USB ports. A higher rated load does not guarantee freedom from wobble; installation and desktop choice matter."),sec("Choose the desktop separately","Both frames accept desktops 120–200 cm wide, 60–80 cm deep and at least 2 cm thick, with adjustable frame width of 110–190 cm. Check whether existing monitor arms fit your top and allow adequate space for storage. The product cards show frame configurations, not a complete desk with accessories."),sec("Plan assembly and cable movement","Leave enough cable slack through the full height range and clear walls, shelves and furniture. Collision detection and locking are aids, not a substitute for checking the surroundings. FlexiSpot recommends at least two people for assembly. Consider total cost and the delivery route.")],
 picks:[pick("en",e7,"FlexiSpot E7 frame (black)","Lower minimum height","Consider if a low seated working surface matters.",["58–123 cm height range","125 kg rated load; 38 mm/s","Dual motors, height memory, lock and collision detection"],["Users with low chairs","People choosing their own desktop"],["Frame only; check desktop and accessory costs."]),pick("en",e7h,"FlexiSpot E7H frame (white)","160 kg / offset legs","A higher load rating and cable-management features for an equipment-filled desk.",["63.5–128.5 cm height range","160 kg rated load; 40 mm/s","USB controller, 4 memories, lock and collision detection"],["People considering a wide desktop","Users prioritizing cable organization and legroom"],["Higher minimum height than E7; check total load and desktop thickness."])],
 recommendedFor:["Home office users","Readers building a desk from a frame"],summary:"The E7 is worth considering for a lower seated height; the E7H for its offset leg design, load rating and cable features. Compare the entire configured desk and fitting costs."
});
const deskKO=guide("ko",{
 title:"전동 높이 조절 책상 고르기｜FlexiSpot E7과 E7H 비교",
 description:"E7과 E7H 프레임의 높이 범위, 허용 하중, 다리 구조, 상판과 설치 조건을 비교합니다.",
 excerpt:"앉아서 일할 때와 서서 일할 때의 높이, 두 가지를 먼저 확인하세요.",
 intro:"전동 높이 조절 책상은 앉은 자세와 선 자세를 오가며 작업할 수 있습니다. 2026년 12월 23일 확인한 일본 공식 사양과 판매 정보로 E7과 E7H의 프레임을 비교합니다. 상판은 별도 선택이며 흔들림이나 소음을 실측하지 않았습니다. 첫 사진은 실제 상품이 아닌 AI 생성 이미지입니다.",
 imageAlt:"어두운 작업 공간의 두 전동 책상을 표현한 AI 이미지",
 points:["앉거나 서 있을 때 필요한 작업면 높이를 측정합니다.","상판 두께와 프레임 크기를 확인합니다.","상판·모니터·장비 무게를 합산합니다.","전원 위치와 케이블 여유, 조립 공간을 확보합니다."],
 comparisonTable:{title:"프레임 주요 사양",headers:["모델","높이 범위","하중 / 속도","다리 구조"],rows:[["E7","58–123cm","125kg / 38mm/s","중앙형"],["E7H","63.5–128.5cm","160kg / 40mm/s","후방 지지형"]]},
 sections:[sec("E7｜더 낮은 작업면","최저 높이 58cm로 E7H보다 5.5cm 낮습니다. 낮은 의자를 사용할 때 특히 비교할 만한 부분입니다. 실제 상판 높이는 상판 두께를 더해 확인하세요. 제조사 허용 하중은 125kg이며 듀얼 모터입니다."),sec("E7H｜다리 공간과 장비","후방 지지형 다리, 허용 하중 160kg, 상승·하강 속도 40mm/s가 특징입니다. 케이블 트레이와 USB 단자가 있는 조작 패널을 제공합니다. 하중 수치가 높다고 흔들리지 않는다는 뜻은 아닙니다."),sec("상판과 프레임은 구분","두 모델은 폭 120–200cm, 깊이 60–80cm, 두께 2cm 이상의 상판에 대응하며 프레임 폭 조절 범위는 110–190cm입니다. 모니터암 호환성과 수납 공간도 확인하세요. 상품 사진은 프레임 구성입니다."),sec("조립과 케이블 이동","높이를 바꿀 때 케이블이 당기거나 벽·선반과 간섭하지 않도록 여유를 둡니다. 충돌 감지와 잠금 기능은 보조 기능입니다. 주변을 확인한 뒤 작동하세요. 제조사는 두 사람 이상 조립을 권장합니다.")],
 picks:[pick("ko",e7,"FlexiSpot E7 프레임 (블랙)","낮은 최저 높이","낮은 의자와 함께 쓰는 책상을 찾는 경우.",["58–123cm","125kg / 38mm/s","듀얼 모터, 높이 저장, 잠금·충돌 감지"],["낮은 의자 사용자","상판을 직접 고르는 분"],["프레임만 포함. 상판 및 액세서리 별도 확인."]),pick("ko",e7h,"FlexiSpot E7H 프레임 (화이트)","160kg · 후방 지지형","넓은 책상과 여러 장비, 배선 정리를 고려하는 경우.",["63.5–128.5cm","160kg / 40mm/s","USB 패널, 높이 저장 4개, 잠금·충돌 감지"],["넓은 상판 사용자","발밑과 배선을 정리하려는 분"],["최저 높이가 더 높으므로 상판 두께와 총하중 확인."])],
 recommendedFor:["재택근무 환경을 정리하는 분","프레임부터 책상을 구성하는 분"],summary:"낮은 작업 높이라면 E7, 후방 지지 구조와 허용 하중·배선 기능을 중시한다면 E7H를 고려하세요. 상판을 포함한 높이와 비용을 비교하세요."
});
const deskZH=guide("zh",{
 title:"电动升降桌怎么选？FlexiSpot E7 与 E7H 对比",
 description:"对比两款桌架的高度范围、承重、桌腿结构、桌板尺寸及安装条件。",
 excerpt:"先量坐姿和站姿的工作高度，再决定桌架。",
 intro:"电动升降桌可以在坐姿和站姿之间切换。本文依据2026年12月23日核实的日本官方规格和销售信息，比较 E7 与 E7H 桌架。桌板需另选，未实测晃动或噪音。首图为AI生成的场景概念图，不是实际商品照片。",
 imageAlt:"深灰色工作空间里两张升降桌的AI场景图",
 points:["测量坐姿与站姿所需的桌面高度。","计入桌板厚度及桌架尺寸。","合计桌板、显示器及设备重量。","提前规划电源、线材余量和安装空间。"],
 comparisonTable:{title:"桌架主要规格",headers:["型号","升降范围","承重／速度","桌腿布局"],rows:[["E7","58–123cm","125kg／38mm/s","居中支柱"],["E7H","63.5–128.5cm","160kg／40mm/s","后置支柱"]]},
 sections:[sec("E7：较低的坐姿桌面","桌架最低58cm，比 E7H 低5.5cm。搭配较低座面的椅子时值得考虑。实际工作面高度还要加上桌板厚度。厂商标称承重125kg，配有双电机。"),sec("E7H：腿部空间和设备","采用后置支柱布局，标称承重160kg，升降速度40mm/s，配有理线槽和带USB端口的控制器。较高承重并不代表使用中不会晃动；桌板及安装条件也很重要。"),sec("桌板需另外选择","两款均支持宽120–200cm、深60–80cm、厚度至少2cm的桌板，桌架宽度调节范围110–190cm。还应检查显示器支架的安装条件及收纳空间。商品卡展示桌架配置。"),sec("安装和理线","升降时为线材留足余量，并避免墙面、柜子和椅子干涉。防碰撞和锁定是辅助功能，操作前仍须确认周围空间。厂商建议至少两人安装。请计算完整配置与搬运成本。")],
 picks:[pick("zh",e7,"FlexiSpot E7 桌架（黑色）","较低的最低高度","适合需要较低坐姿桌面的人考虑。",["58–123cm","125kg／38mm/s","双电机、记忆高度、锁定与防碰撞"],["椅子座面较低的读者","希望自选桌板的人"],["仅桌架；桌板和配件另行确认。"]),pick("zh",e7h,"FlexiSpot E7H 桌架（白色）","160kg · 后置支柱","可从承重、腿部空间和理线角度考虑。",["63.5–128.5cm","160kg／40mm/s","USB控制器、4组高度记忆、锁定与防碰撞"],["考虑宽桌板的用户","看重腿部空间及理线的人"],["最低高度比E7高；确认桌板厚度和总重量。"])],
 recommendedFor:["希望改善居家工作环境的人","打算从桌架安装工作台的人"],summary:"需要较低坐姿工作面可考虑E7；看重后置支柱、承重及理线功能可考虑E7H。请比较包括桌板在内的实际高度和整体费用。"
});
const hubJA=guide("ja",{
 title:"SwitchBot ハブミニとハブ2、どっちが便利？ スマートリモコンの選び方",
 description:"SwitchBot ハブミニとハブ2を比較。赤外線家電、2.4GHz Wi-Fi、温湿度・照度センサー、Matter対応の違いと設置方法。",
 excerpt:"リモコンを一つにしたいだけなのか、室内環境も見ながら操作したいのか。欲しい機能から選びます。",
 intro:"テレビとエアコンのリモコンを置きっぱなしにせず、一つのアプリにまとめたいときに役立つスマートリモコン。SwitchBotのハブミニ（通常版）とハブ2を、2026年12月23日に確認した公式仕様・製品情報から比較します。Matter対応版ハブミニや上位のハブ3・4は別製品です。実機の反応速度や通信距離は試験していません。冒頭はAI生成イメージで製品実物写真ではありません。",
 imageAlt:"黒いリビングのテーブルにスマートリモコンを置いたAI生成イメージ",
 points:["今使う家電が赤外線リモコンに対応しているか確認する。","自宅の2.4GHz Wi-Fiと電源、赤外線が届く場所を確認する。","温湿度・照度の計測や本体の操作ボタンが必要か考える。","Matter連携を使う場合は対応機器と利用するスマートホーム環境を確認する。"],
 comparisonTable:{title:"通常版ハブミニとハブ2の比較",headers:["モデル","本体サイズ","温湿度・照度","Matter"],rows:[["ハブミニ（通常版）","65×65×20mm","なし","非対応"],["ハブ2","80×70×23mm","あり","対応"]]},
 sections:[sec("ハブミニ｜リモコンをシンプルにまとめる","テレビや照明、エアコンなど対応する赤外線リモコンをスマホアプリにまとめる基本機能を備えています。65×65×20mm、約36gの本体は小さく、電源付近や棚に置きやすい形です。通常版は温湿度・照度センサーやMatter連携に対応しません。温度や湿度を測るなら別売りの対応センサーも検討してください。"),
 sec("ハブ2｜計測と操作を一台に","ハブ2は赤外線リモコンに加え、温湿度センサー付きケーブル、照度センサー、本体のタッチ操作を備えます。室内環境を確認したり、よく使うシーンをボタンに割り当てたりしたい場合に便利な構成です。対応するSwitchBot機器とMatter連携が可能ですが、すべての家電がそのまま連携できるわけではありません。"),
 sec("赤外線とWi-Fiを区別する","赤外線リモコン送信は設置場所や家具の遮蔽で影響を受けます。別室の家電まで一台で操作できるとは限りません。両製品とも2.4GHz Wi-Fiが必要です。Fire TV StickなどBluetoothを主に使うリモコンは赤外線機能のみのハブではすべてのボタンを操作できない場合があります。型番ごとの対応状況を購入前に確認してください。"),
 sec("購入前に付属品と連携条件を確認する","通常版ハブミニには本体・USBケーブル・説明書が記載され、電源アダプターは付属品一覧にありません。ハブ2は5V/2Aアダプターと温湿度センサー付きケーブルが付属します。Matter版ハブミニとの混同にも注意。アプリ、Wi-Fi、対応するスマートホーム環境の要件を先に確認し、離れた場所から操作してよい家電に限定しましょう。")],
 picks:[pick("ja",mini,"SwitchBot ハブミニ（通常版・ホワイト）","基本の赤外線リモコン","対応する家電をスマホでまとめることから始めたい人へ。",["65×65×20mm、36g","2.4GHz Wi-Fi、赤外線リモコン","Matter・温湿度・照度機能なし"],["複数の赤外線リモコンを整理したい人","小型の本体を求める人"],["通常版。Matter版とは別。対応家電・電源アダプターを確認。"]),pick("ja",hub,"SwitchBot ハブ2（1個）","温湿度・照度・シーン","室内環境の確認と本体のタッチ操作をまとめたい人へ。",["80×70×23mm、63g","温湿度センサー付きケーブル・照度センサー","Matter対応、本体タッチ操作、2.4GHz Wi-Fi"],["対応機器とシーン連携したい人","温湿度・照度も確認したい人"],["Matter連携には対応機器・環境が必要。赤外線範囲は設置による。"])],
 recommendedFor:["初めてスマートリモコンを選ぶ人","リビングの家電操作を整理したい人"],summary:"対応する赤外線家電の操作をまとめるなら通常版ハブミニ、温湿度・照度の計測やMatter、本体操作まで必要ならハブ2を検討しましょう。公式日本向けページの対応機器・仕様を確認してください。"
});
const hubEN=guide("en",{
 title:"SwitchBot Hub Mini vs Hub 2: Which smart remote suits your home?",
 description:"Compare the standard Hub Mini and Hub 2 by infrared control, Wi-Fi, sensors, Matter and setup.",
 excerpt:"Do you simply want fewer remotes, or also want information about the room and physical scene controls?",
 intro:"A smart remote can bring compatible televisions, lights and air conditioners into one app. We compare the standard SwitchBot Hub Mini with Hub 2 using Japanese official product information checked December 23, 2026. Hub Mini (Matter), Hub 3 and Hub 4 are separate models. Response times and range were not tested. The opening image is an AI concept, not a product photograph.",
 imageAlt:"AI concept image of smart remotes in a dark living room",
 points:["Confirm that your appliances use compatible infrared remotes.","Check 2.4 GHz Wi-Fi, a power source and a clear infrared path.","Decide whether room sensors or physical scene controls matter.","Check device and platform compatibility if you want Matter."],
 comparisonTable:{title:"Standard Hub Mini and Hub 2",headers:["Model","Dimensions","Temperature/humidity & light","Matter"],rows:[["Hub Mini (standard)","65×65×20 mm","No","No"],["Hub 2","80×70×23 mm","Yes","Yes"]]},
 sections:[sec("Hub Mini: simplify your remotes","The 36 g standard Mini is a compact way to combine compatible infrared appliances in the SwitchBot app. It does not include temperature, humidity or light sensors or Matter support. A separate supported sensor can be considered if you also want measurements."),sec("Hub 2: sensors and physical controls","Hub 2 adds a temperature/humidity sensor in its cable, a light sensor and touch controls for scenes. Matter support allows linking compatible devices to a compatible smart-home setup; it does not mean every appliance is supported."),sec("Infrared is not the same as Wi-Fi","Infrared signals can be obstructed by furniture and usually cannot reach a different room. Both hubs require 2.4 GHz Wi-Fi. Bluetooth-based remote commands, such as many Fire TV Stick buttons, are not necessarily supported. Confirm appliance-model compatibility before ordering."),sec("Check what is included","The standard Mini lists the hub, USB cable and manual, not a power adapter. Hub 2 lists a 5V/2A adapter and a temperature/humidity sensor cable. Do not confuse the standard Mini with the Matter version. Verify app and platform requirements, and only remotely operate appliances suited to that use.")],
 picks:[pick("en",mini,"SwitchBot Hub Mini (standard, white)","Basic infrared control","Start by organizing compatible infrared remotes into one app.",["65×65×20 mm; 36 g","2.4 GHz Wi-Fi, infrared remote","No Matter, temperature/humidity or light sensors"],["Users with multiple infrared remotes","People wanting a compact hub"],["Adapter and device compatibility should be checked. Not the Matter model."]),pick("en",hub,"SwitchBot Hub 2 (single)","Room sensors & scenes","Useful if you also want room measurements and touch scene controls.",["80×70×23 mm; 63 g","Temperature/humidity sensor cable and light sensor","Matter support, touch controls, 2.4 GHz Wi-Fi"],["People expecting supported scene integration","Users wanting room measurements"],["Matter needs compatible devices and infrastructure; placement affects infrared range."])],
 recommendedFor:["First-time smart remote buyers","Readers simplifying their living-room device controls"],summary:"Choose the standard Hub Mini for basic compatible infrared control; consider Hub 2 for sensors, Matter and physical scene controls. Confirm the Japanese official device and system requirements."
});
const hubKO=guide("ko",{
 title:"SwitchBot 허브 미니와 허브 2｜스마트 리모컨 선택 가이드",
 description:"일반 허브 미니와 허브 2의 적외선 제어, Wi-Fi, 센서 및 Matter 지원을 비교합니다.",
 excerpt:"리모컨을 통합할지, 실내 환경 확인과 장면 제어까지 할지 고려합니다.",
 intro:"적외선 리모컨을 하나의 앱에 모으고 싶다면 스마트 허브를 고려할 수 있습니다. 2026년 12월 23일 일본 공식 제품 정보로 일반 허브 미니와 허브 2를 비교합니다. Matter 지원 미니와 허브 3·4는 별도 제품입니다. 반응 속도와 통신 거리를 실측하지 않았습니다. 첫 사진은 실제 제품이 아닌 AI 이미지입니다.",
 imageAlt:"어두운 거실에 스마트 리모컨을 놓은 AI 장면",
 points:["가전의 적외선 리모컨 호환성을 확인합니다.","2.4GHz Wi-Fi, 전원과 적외선 경로를 확인합니다.","온습도·조도 측정과 본체 조작이 필요한지 생각합니다.","Matter를 쓰려면 호환 기기와 환경을 확인합니다."],
 comparisonTable:{title:"일반 허브 미니와 허브 2",headers:["모델","크기","온습도·조도","Matter"],rows:[["허브 미니 일반판","65×65×20mm","없음","미지원"],["허브 2","80×70×23mm","있음","지원"]]},
 sections:[sec("허브 미니｜리모컨을 한곳에","36g의 작은 본체로 호환 적외선 가전을 앱에서 제어할 수 있습니다. 일반판에는 온습도·조도 센서와 Matter 기능이 없습니다. 측정이 필요하면 별도 호환 센서를 고려하세요."),sec("허브 2｜센서와 장면 조작","온습도 센서가 있는 케이블, 조도 센서, 터치 조작을 제공합니다. 호환되는 기기 및 스마트홈 환경에서 Matter를 사용할 수 있지만 모든 가전에 적용되는 것은 아닙니다."),sec("적외선과 Wi-Fi는 다릅니다","가구나 벽에 적외선 신호가 막힐 수 있습니다. 두 제품은 2.4GHz Wi-Fi가 필요하며 블루투스 중심 리모컨의 모든 버튼을 지원하지 않을 수 있습니다. 가전 모델별 호환성을 먼저 확인하세요."),sec("동봉품과 연동 조건 확인","일반 미니의 동봉품은 본체, USB 케이블, 설명서이며 전원 어댑터는 목록에 없습니다. 허브 2에는 5V/2A 어댑터와 온습도 센서 케이블이 포함됩니다. Matter 버전과 혼동하지 말고 원격 조작에 적합한 가전에만 활용하세요.")],
 picks:[pick("ko",mini,"SwitchBot 허브 미니 (일반판·화이트)","기본 적외선 제어","호환 리모컨을 앱에 정리하려는 분에게.",["65×65×20mm, 36g","2.4GHz Wi-Fi, 적외선","온습도·조도 및 Matter 미지원"],["적외선 리모컨이 여러 개 있는 분","작은 허브를 원하는 분"],["Matter 버전이 아닙니다. 전원과 호환 기기를 확인하세요."]),pick("ko",hub,"SwitchBot 허브 2 (1개)","센서와 장면 조작","실내 환경 측정과 터치 조작을 함께 원할 때.",["80×70×23mm, 63g","온습도 센서 케이블 및 조도 센서","Matter, 터치 조작, 2.4GHz Wi-Fi"],["호환 기기 연동을 원하는 분","실내 정보도 보고 싶은 분"],["Matter는 호환 환경이 필요하며 적외선 범위는 설치에 따라 달라집니다."])],
 recommendedFor:["스마트 리모컨을 처음 고르는 분","거실 가전의 조작을 정리하려는 분"],summary:"기본 적외선 제어라면 일반 허브 미니, 센서와 Matter 및 터치 조작까지 필요하다면 허브 2를 고려하세요. 일본 공식 제품 정보에서 호환 조건을 확인하세요."
});
const hubZH=guide("zh",{
 title:"SwitchBot Hub Mini 和 Hub 2 有何区别？智能遥控器选购指南",
 description:"比较普通版 Hub Mini 和 Hub 2 的红外控制、Wi-Fi、温湿度和光照传感器及 Matter 支持。",
 excerpt:"只想合并遥控器，还是连室内环境与场景操作也一起管理？",
 intro:"智能遥控器可以把兼容的红外家电集中到一个应用中。本文根据2026年12月23日核对的日本官方产品信息比较普通版 Hub Mini 与 Hub 2，Matter版 Mini 以及 Hub 3、4 是不同型号。未实测响应速度和通信距离。首图为AI生成的概念图，不是实际产品照片。",
 imageAlt:"黑色客厅桌面放置智能遥控器的AI场景图",
 points:["确认现有家电是否兼容红外遥控。","检查2.4GHz Wi-Fi、电源与红外传播路径。","考虑是否需要温湿度、光照测量和触控。","如需Matter，请确认设备和智能家居平台兼容性。"],
 comparisonTable:{title:"普通版 Hub Mini 与 Hub 2",headers:["型号","机身尺寸","温湿度／光照","Matter"],rows:[["Hub Mini 普通版","65×65×20mm","无","不支持"],["Hub 2","80×70×23mm","有","支持"]]},
 sections:[sec("Hub Mini：简化遥控器","普通版 Mini 重约36g，可将兼容的红外家电集中到应用中。没有温湿度或光照传感器，也不支持Matter。需要测量室内环境时可考虑另购兼容传感器。"),sec("Hub 2：传感器及场景操作","配有带温湿度传感器的线材、光照传感器和触控场景操作。可通过Matter与兼容设备和平台联动；并不意味着所有家电都能联动。"),sec("红外并非Wi-Fi","家具和墙体可能阻挡红外信号，不能保证一台覆盖多个房间。两款均需2.4GHz Wi-Fi。以蓝牙为主的遥控器并非所有按键都支持，例如 Fire TV Stick。下单前核对家电型号。"),sec("核对配件和使用条件","普通版 Mini 的配件列表为主机、USB线及说明书，没有列出电源适配器。Hub 2 随附5V/2A适配器及温湿度传感器线。勿与Matter版 Mini 混淆，确认应用和平台要求，只远程操作适宜的家电。")],
 picks:[pick("zh",mini,"SwitchBot Hub Mini（普通版·白色）","基础红外控制","适合从整理兼容红外遥控器开始。",["65×65×20mm，36g","2.4GHz Wi-Fi、红外","无温湿度或光照传感器，不支持Matter"],["拥有多个红外遥控器的人","需要小型中枢的读者"],["不是Matter版，确认电源适配器及设备兼容性。"]),pick("zh",hub,"SwitchBot Hub 2（单个）","环境测量与场景操作","希望同时查看室内环境和进行触控操作。",["80×70×23mm，63g","温湿度传感器线及光照传感器","Matter、触控、2.4GHz Wi-Fi"],["想联动兼容设备的用户","希望监测室内环境的人"],["Matter需要兼容环境，红外范围受摆放位置影响。"])],
 recommendedFor:["初次选购智能遥控器的人","希望整理客厅家电操作的人"],summary:"基础兼容红外控制可考虑普通版 Hub Mini；需要传感器、Matter 和触控功能则考虑 Hub 2。请核对日本官方销售页面及兼容要求。"
});
export const robotGuideSlug = "switchbot-k11-vs-k11-pro";
const k11="switchbot-k11-black", k11pro="switchbot-k11-pro-black";
const robotJA=guide("ja",{
 title:"SwitchBot K11+とK11+ Proの違い｜小型ロボット掃除機の選び方",
 description:"SwitchBot K11+とK11+ Proの吸引力、本体とステーションの大きさ、バッテリー、掃除の手間を公式情報から比較。",
 excerpt:"狭い部屋でも置きやすい小型ロボット掃除機。吸引力と置き場所、日常の使い方から2モデルを比べます。",
 intro:"ロボット掃除機を選ぶとき、吸引力だけでなく、家具の脚の間を通れるか、充電台を置けるか、ゴミ捨てや消耗品の手間も重要です。SwitchBot K11+とK11+ Proのブラックを、2026年12月23日の日本公式仕様・販売情報から比較しました。実機の清掃力や運転音は測定していません。冒頭画像はAI生成の使用イメージで、実物写真ではありません。",
 imageAlt:"黒基調の室内で小型ロボット掃除機を使用するAI生成イメージ",
 points:["家具の下の高さと脚の間隔を測り、通過できる余裕を確認する。","本体だけでなく充電台の設置スペースやコンセントを確保する。","吸引力の公称値だけでなく床材、ゴミの種類、ブラシの手入れを考える。","水拭き機能や交換紙パックなど、必要な消耗品と対応モデルを確認する。"],
 comparisonTable:{title:"日本向けモデルの主な仕様",headers:["モデル","最大吸引力（公称）","本体サイズ・重量","バッテリー","公式価格（確認時）"],rows:[["K11+","6,000Pa","248×248×92mm・約2.3kg","3,200mAh","59,800円"],["K11+ Pro","12,000Pa","248×248×92mm・約2.3kg","3,500mAh","59,800円"]]},
 sections:[
 sec("共通点｜置き場所を確保しやすいサイズ","両モデルとも本体は幅・奥行き約24.8cm、高さ9.2cm。ゴミ収集ステーションは24×18×25cmです。家具のすき間に置きやすい寸法ですが、ステーションの周囲にはロボットが出入りするための余裕が必要です。取扱説明書の設置条件を確認し、床に置く配線や小物を片付けるところから始めましょう。"),
 sec("K11+｜普段の床掃除をシンプルに","公称最大吸引力は6,000Pa。4Lの紙パックへゴミを集めるステーションと、部屋の地図を記憶する機能を備えています。メーカーは市販の使い捨てお掃除シートを取り付ける水拭きにも対応すると案内しています。水拭きはシートの交換を自分で行う方式なので、モップの自動洗浄が必須なら別タイプを比較しましょう。"),
 sec("K11+ Pro｜吸引力とバッテリー容量を重視する場合","公称最大吸引力は12,000Pa、本体のバッテリー容量は3,500mAhです。ペットの毛や食べこぼしが気になる部屋で、吸引力の仕様を重視するなら検討しやすい選択肢です。ただし吸引力の数値が2倍でも、実際のゴミ回収率や稼働時間、静かさが2倍良くなるわけではありません。メーカー記載の運転音約45dBは静音モード時の値です。"),
 sec("購入前に確認する費用と手間","2026年12月23日の公式商品データでは、ブラックの両モデルが税込59,800円で在庫ありでした。価格が同じなら、吸引力を重視してPro側を先に確認するのも一つの方法です。実際にはセールや同梱品、送料、消耗品の価格で総費用が変わります。水拭きや付属品の違いも販売ページで確認してから選びましょう。")],
 picks:[pick("ja",k11,"SwitchBot K11+（ブラック）","6,000Pa","小型の本体と紙パック式ステーションで日常の床掃除をまとめたい人に。",["248×248×92mm、約2.3kg","最大6,000Pa、3,200mAh","4L紙パック、自動収集ステーション","公式価格59,800円（確認時）"],["小さめの住まいで置き場所を重視する人","使い捨てシートで水拭きを補助したい人"],["家具下の高さと設置条件を事前に確認","シートと紙パックは交換が必要"]),pick("ja",k11pro,"SwitchBot K11+ Pro（ブラック）","12,000Pa","コンパクトさを維持しながら、吸引力の仕様を重視したい人に。",["248×248×92mm、約2.3kg","最大12,000Pa、3,500mAh","4L紙パック、自動収集ステーション","公式価格59,800円（確認時）"],["吸引力の公称値を重視する人","ペットの毛など日常的なゴミが多い人"],["最大吸引力と清掃結果は別","水拭き・付属品の対応は公式販売ページで確認"])],
 recommendedFor:["初めて小型ロボット掃除機を購入する人","家具が多い部屋で設置スペースと日々の掃除を見直したい人"],summary:"K11+もProも同じ本体・ステーション寸法。吸引力とバッテリー容量の公称値はProが上回るため、同価格ならProを比較の起点にしつつ、掃除モード、付属品、消耗品、設置条件を確認して選びましょう。"
});
const robotEN=guide("en",{
 title:"SwitchBot K11+ vs K11+ Pro: choosing a compact robot vacuum",
 description:"Official Japan specifications compared for suction, dimensions, battery capacity, station size and daily maintenance.",
 excerpt:"A smaller robot vacuum for a compact home. Compare two models by floor space, cleaning needs and maintenance.",
 intro:"When buying a robot vacuum, suction is only one consideration. It needs room to pass under furniture and dock safely, and dust bags or pads need replacing. We compare the black Japan-market K11+ and K11+ Pro using official specifications and store information checked December 23, 2026. We have not measured cleaning performance or noise. The opening photo is an AI-generated concept, not an actual product photo.",
 imageAlt:"AI-generated scene of a compact robot vacuum in a dark minimalist room",
 points:["Measure clearance beneath furniture and the gaps between its legs.","Reserve floor space and an outlet for the collection station, including approach clearance.","Consider floor type, debris and brush maintenance rather than relying solely on rated suction.","Check compatible consumables and mopping options before buying."],
 comparisonTable:{title:"Main Japan-market specifications",headers:["Model","Rated max suction","Robot size and weight","Battery","Official price when checked"],rows:[["K11+","6,000Pa","248×248×92mm · approx. 2.3kg","3,200mAh","¥59,800"],["K11+ Pro","12,000Pa","248×248×92mm · approx. 2.3kg","3,500mAh","¥59,800"]]},
 sections:[sec("Shared design: measure your room first","Both robots measure approximately 24.8cm across and 9.2cm high. The dust collection station measures 24×18×25cm. Its small footprint can be useful, but the robot still needs room to approach it. Follow the installation requirements in the manual and clear loose cables and objects from the floor."),sec("K11+: straightforward daily floor care","The rated maximum suction is 6,000Pa. It has a station with a 4L dust bag and mapping features. The manufacturer also describes mopping using disposable cleaning sheets. You must replace the sheet yourself; compare another type if automatic mop washing is essential."),sec("K11+ Pro: when rated suction matters","The rated maximum suction is 12,000Pa and battery capacity 3,500mAh. If pet hair or everyday crumbs are a concern, the suction specification makes this a candidate. Twice the rated suction does not establish twice the dirt pickup, runtime or quieter operation. The manufacturer's approximately 45dB figure refers to quiet mode."),sec("Check the total cost and included accessories","The official product data showed both black models in stock at ¥59,800 including tax on December 23, 2026. At the same price, it makes sense to check the Pro first if rated suction matters. Promotions, shipping, included accessories and replacement supplies can change the total. Confirm mopping support and included items on the product page.")],
 picks:[pick("en",k11,"SwitchBot K11+ (black)","6,000Pa","Compact robot and dust collection dock for regular floor cleaning.",["248×248×92mm, approx. 2.3kg","6,000Pa max, 3,200mAh","4L dust bag and collection station","¥59,800 when checked"],["Small homes with limited floor space","Disposable-sheet mopping"],["Check furniture clearance and docking conditions","Replace sheets and dust bags as needed"]),pick("en",k11pro,"SwitchBot K11+ Pro (black)","12,000Pa","A compact option with higher rated maximum suction.",["248×248×92mm, approx. 2.3kg","12,000Pa max, 3,500mAh","4L dust bag and collection station","¥59,800 when checked"],["Those prioritising rated suction","Homes with frequent debris or pet hair"],["Rated suction is not a measured cleaning result","Confirm mopping and included accessories with the seller"])],
 recommendedFor:["First-time compact robot vacuum buyers","Anyone with furniture-packed rooms and limited dock space"],summary:"Both models share the same dimensions. The Pro has higher rated suction and battery capacity; if prices match, check it first while comparing cleaning modes, supplies and installation requirements."
});
const robotKO=guide("ko",{
 title:"SwitchBot K11+와 K11+ Pro 차이｜소형 로봇청소기 선택 가이드",
 description:"일본 공식 사양을 바탕으로 흡입력, 본체와 스테이션 크기, 배터리, 일상 관리 방법을 비교합니다.",
 excerpt:"좁은 공간에도 놓기 좋은 소형 로봇청소기. 두 모델의 사양과 사용 환경을 비교합니다.",
 intro:"로봇청소기를 고를 때 흡입력뿐 아니라 가구 아래 통과 여부, 충전 스테이션 설치 공간, 먼지봉투와 패드 교체도 중요합니다. 2026년 12월 23일 확인한 일본 공식 사양과 판매 정보를 바탕으로 블랙 K11+와 K11+ Pro를 비교합니다. 청소 성능이나 소음을 직접 측정하지 않았습니다. 첫 이미지는 AI 생성 사용 예시이며 실제 제품 사진이 아닙니다.",
 imageAlt:"어두운 미니멀 실내의 소형 로봇청소기 AI 생성 이미지",
 points:["가구 아래 높이와 다리 사이 간격을 측정하세요.","스테이션 주변 이동 공간과 전원 콘센트를 확보하세요.","흡입력 수치 외에도 바닥재, 먼지 종류, 브러시 관리 방법을 고려하세요.","소모품 및 물걸레 기능 호환 여부를 확인하세요."],
 comparisonTable:{title:"일본 판매 모델 주요 사양",headers:["모델","최대 흡입력(공식 수치)","본체 크기·무게","배터리","확인 당시 공식 가격"],rows:[["K11+","6,000Pa","248×248×92mm·약 2.3kg","3,200mAh","59,800엔"],["K11+ Pro","12,000Pa","248×248×92mm·약 2.3kg","3,500mAh","59,800엔"]]},
 sections:[sec("공통점: 작은 크기와 설치 공간","두 제품 모두 본체 폭과 깊이 약 24.8cm, 높이 9.2cm입니다. 먼지 수집 스테이션은 24×18×25cm입니다. 작은 공간에 놓기 좋지만 청소기가 출입할 여유 공간도 필요합니다. 설명서의 설치 조건을 확인하고 바닥의 전선과 소품을 정리하세요."),sec("K11+: 일상적인 바닥 청소","공식 최대 흡입력은 6,000Pa입니다. 4L 먼지봉투를 사용하는 스테이션과 지도 작성 기능을 갖췄습니다. 제조사는 일회용 청소 시트를 부착해 물걸레 청소가 가능하다고 안내합니다. 시트는 직접 교체해야 하므로 자동 걸레 세척이 필수라면 다른 유형을 비교하세요."),sec("K11+ Pro: 흡입력과 배터리 사양을 중시할 때","공식 최대 흡입력은 12,000Pa, 배터리 용량은 3,500mAh입니다. 반려동물 털과 부스러기가 자주 생긴다면 흡입력 사양을 기준으로 검토할 만합니다. 수치가 두 배라고 실제 청소 성능, 사용 시간, 정숙성이 두 배로 향상되는 것은 아닙니다. 제조사가 밝힌 약 45dB는 저소음 모드에서 측정된 수치입니다."),sec("구매 전 총비용과 구성품 확인","2026년 12월 23일 일본 공식 상품 정보에서 두 블랙 모델 모두 세금 포함 59,800엔, 재고 있음으로 확인했습니다. 가격이 같다면 Pro를 먼저 살펴볼 수 있습니다. 행사, 배송비, 구성품과 소모품 가격에 따라 총비용이 달라지므로 물걸레 기능 및 구성품도 확인하세요.")],
 picks:[pick("ko",k11,"SwitchBot K11+ (블랙)","6,000Pa","작은 본체와 먼지 수집 스테이션으로 평소 바닥 청소를 관리하려는 분께.",["248×248×92mm, 약 2.3kg","최대 6,000Pa, 3,200mAh","4L 먼지봉투 및 자동 수집 스테이션","확인 당시 59,800엔"],["좁은 집에서 설치 공간이 중요한 분","일회용 시트 물걸레를 사용하려는 분"],["가구 높이와 설치 조건 확인","시트·먼지봉투 교체 필요"]),pick("ko",k11pro,"SwitchBot K11+ Pro (블랙)","12,000Pa","작은 크기를 유지하면서 높은 흡입력 사양을 원하는 분께.",["248×248×92mm, 약 2.3kg","최대 12,000Pa, 3,500mAh","4L 먼지봉투 및 자동 수집 스테이션","확인 당시 59,800엔"],["흡입력 사양을 중요하게 보는 분","반려동물 털이나 부스러기가 자주 생기는 집"],["흡입력 수치와 실제 청소 결과는 다름","물걸레 기능과 구성품은 판매 페이지 확인"])],
 recommendedFor:["처음 소형 로봇청소기를 구매하는 분","가구가 많고 설치 공간이 제한된 분"],summary:"두 모델의 본체와 스테이션 크기는 같습니다. 같은 가격이라면 흡입력과 배터리 사양이 높은 Pro를 우선 살펴보고 청소 모드, 소모품, 설치 조건을 비교하세요."
});
const robotZH=guide("zh",{
 title:"SwitchBot K11+ 与 K11+ Pro 有什么区别？小型扫地机器人选购指南",
 description:"依据日本官方规格比较吸力、机身与集尘站尺寸、电池容量和日常维护。",
 excerpt:"在小空间中摆放小型扫地机器人。根据清扫需求、摆放位置和维护方式比较两款产品。",
 intro:"选购扫地机器人时，除了吸力，还要考虑能否穿过家具下方、集尘站摆放位置以及耗材更换。本文根据2026年12月23日核对的日本官方规格与销售信息比较两款黑色型号。未实测清扫效果或噪音。首图为AI生成使用场景示意，非实物照片。",
 imageAlt:"暗色简约室内的小型扫地机器人AI示意图",
 points:["测量家具底部高度和腿间距离。","为充电集尘站及机器人进出预留空间与电源。","结合地板、灰尘类型和刷头维护，而非仅看吸力数值。","购买前核对拖地功能、兼容耗材及配件。"],
 comparisonTable:{title:"日本销售型号主要规格",headers:["型号","官方最大吸力","机身尺寸及重量","电池","核对时官方价格"],rows:[["K11+","6,000Pa","248×248×92mm·约2.3kg","3,200mAh","59,800日元"],["K11+ Pro","12,000Pa","248×248×92mm·约2.3kg","3,500mAh","59,800日元"]]},
 sections:[sec("共同点：紧凑的尺寸，仍需预留空间","两款机身尺寸均约24.8×24.8cm、高9.2cm；集尘站约24×18×25cm。适合考虑利用有限空间，但集尘站周围仍需留出进出余量。按照说明书确认安装要求，并整理地面的电线和杂物。"),sec("K11+：日常地板清洁","官方最大吸力6,000Pa，具备4L尘袋的集尘站与地图功能。厂家也说明可安装一次性清洁湿巾辅助拖地。湿巾需要手动更换；若一定需要自动洗拖布，建议比较其他类型。"),sec("K11+ Pro：关注吸力和电池规格","官方最大吸力12,000Pa，电池3,500mAh。若家中常有宠物毛发或食物碎屑，较高的吸力规格值得考虑。但吸力数值翻倍并不等于实际清洁效率、续航或静音效果翻倍。厂家标注约45dB为静音模式下的数据。"),sec("购买前核对总成本和配件","2026年12月23日，日本官网商品数据中两款黑色型号均为含税59,800日元且有库存。如价格相同，可在重视吸力时先看Pro。促销、运费、附带配件及耗材会影响总成本，请在销售页面核对拖地支持与配件。")],
 picks:[pick("zh",k11,"SwitchBot K11+（黑色）","6,000Pa","小型机身与集尘站，适合日常地板清洁。",["248×248×92mm，约2.3kg","最大6,000Pa、3,200mAh","4L尘袋和自动集尘站","核对时59,800日元"],["空间有限的家庭","希望使用一次性清洁湿巾辅助拖地的人"],["检查家具高度与安装条件","湿巾和尘袋需要更换"]),pick("zh",k11pro,"SwitchBot K11+ Pro（黑色）","12,000Pa","保持小型机身，同时关注更高的官方吸力。",["248×248×92mm，约2.3kg","最大12,000Pa、3,500mAh","4L尘袋和自动集尘站","核对时59,800日元"],["看重吸力规格的人","经常有宠物毛或食物碎屑的家庭"],["吸力数值不等同于实际清洁效果","拖地支持和配件以官方销售页面为准"])],
 recommendedFor:["首次选购小型扫地机器人","家具较多、摆放空间有限的家庭"],summary:"两款机身和集尘站尺寸相同。如果价格相同，可优先了解吸力和电池规格更高的Pro，再根据清洁模式、耗材与安装条件做出选择。"
});

const urls={
 [k11]:"https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k11?variant=45495703568559",
 [k11pro]:"https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k11-pro?variant=47404953436335",
 [e7]:"https://www.flexispot.jp/e7-set.html?value=e7b",
 [e7h]:"https://www.flexispot.jp/e7h.html",
 [mini]:"https://www.switchbot.jp/products/switchbot-hub-mini?variant=40979460391087",
 [hub]:"https://www.switchbot.jp/products/switchbot-hub2?variant=42444714016943"
};
const support="https://support.switch-bot.com/hc/ja/articles/13569889726743";
function base(slug:string,t:T,category:Article["category"],relatedSlugs:string[],sourceLinks:NonNullable<Article["sourceLinks"]>):Article {
 const image:ArticleImage={src:`/images/articles/${slug}.jpg`,alt:t.imageAlt!,width:1600,height:900};
 const {picks:_,imageAlt:__,...fields}=t;
 return {...fields,slug,category,subCategory:category==="gadget"?"other":undefined,relatedSlugs,sourceLinks,productName:t.title,productType:t.productType!,publishedAt:"2026-12-23",image,layout:"roundup",hideAffiliateCta:true,roundupUseOfficialMoshimo:true,comparisonTableFirst:true,picks:t.picks!.map((p):RoundupPick=>({...p,image}))};
}
export const dayGuides:Article[]=[
 base(robotGuideSlug,robotJA,"lifestyle",["switchbot-hub-mini-vs-hub2"],[{label:"SwitchBot K11+｜公式仕様・販売",url:urls[k11]},{label:"SwitchBot K11+ Pro｜公式仕様・販売",url:urls[k11pro]}]),
 base(deskGuideSlug,deskJA,"desk",["desk-setup-5-picks","monitor-size-24-vs-27","desk-light-clamp-vs-base-3"],[{label:"FlexiSpot E7｜公式仕様・販売",url:urls[e7]},{label:"FlexiSpot E7H｜公式仕様・販売",url:urls[e7h]}]),
 base(hubGuideSlug,hubJA,"gadget",["mini-pc-n150-vs-ryzen"],[{label:"SwitchBot ハブミニ｜公式仕様・販売",url:urls[mini]},{label:"SwitchBot ハブ2｜公式仕様・販売",url:urls[hub]},{label:"SwitchBot公式サポート｜ハブ各モデルの違い",url:support}])
];
export const dayTranslations:Record<Exclude<Locale,"ja">,Record<string,T>>={
 en:{[robotGuideSlug]:robotEN,[deskGuideSlug]:deskEN,[hubGuideSlug]:hubEN},ko:{[robotGuideSlug]:robotKO,[deskGuideSlug]:deskKO,[hubGuideSlug]:hubKO},zh:{[robotGuideSlug]:robotZH,[deskGuideSlug]:deskZH,[hubGuideSlug]:hubZH}
};
export function daySourceLabel(url:string,locale:Locale,original:string){
 if(locale==="ja")return original;
 const l={en:["Official specifications / shop","Official hub comparison"],ko:["공식 사양 및 판매","공식 허브 비교"],zh:["官方规格与销售","官方型号对比"]}[locale];
 if(url===urls[k11])return "SwitchBot K11+ | "+l[0];
 if(url===urls[k11pro])return "SwitchBot K11+ Pro | "+l[0];
 if(url===urls[e7])return "FlexiSpot E7 | "+l[0];
 if(url===urls[e7h])return "FlexiSpot E7H | "+l[0];
 if(url===urls[mini])return "SwitchBot Hub Mini | "+l[0];
 if(url===urls[hub])return "SwitchBot Hub 2 | "+l[0];
 if(url===support)return "SwitchBot | "+l[1];
 return original;
}

// Exact A8 product materials generated for R13 Picks on 2026-12-23.
export const dayImageAds:Record<string,string>={
 [k11]:"<span class=\"a8ad 4B8wrIr-g7-vEC4taT\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKO+E0A8H6+4W9U+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wrIr-g7-vEC4taT\"},\"goods\": {\"ejp\":\"h\"+\"ttps://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k11?variant=45495703568559\",\"imu\":\"h\"+\"ttps://cdn.shopify.com/s/files/1/0522/2458/9999/files/image.psd_fa8e80c3-5242-44c4-af04-44152d94381d.webp?v=1774418815\"}});</script>",
 [k11pro]:"<span class=\"a8ad 4B8wrIr-g7-vEC4xh3\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKO+E0A8H6+4W9U+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wrIr-g7-vEC4xh3\"},\"goods\": {\"ejp\":\"h\"+\"ttps://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k11-pro?variant=47404953436335\",\"imu\":\"h\"+\"ttps://cdn.shopify.com/s/files/1/0522/2458/9999/files/08_2x_1.webp?v=1787815377\"}});</script>",
 [mini]:"<span class=\"a8ad 4B8wrIr-g7-vEBrSCl\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKO+E0A8H6+4W9U+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wrIr-g7-vEBrSCl\"},\"goods\": {\"ejp\":\"h\"+\"ttps://www.switchbot.jp/products/switchbot-hub-mini?variant=40979460391087\",\"imu\":\"h\"+\"ttps://cdn.shopify.com/s/files/1/0522/2458/9999/files/JP_Hub_mini_2x_a99b0529-4ff5-4b12-a8ff-0accca1288e0.webp?v=1745810208&width=300\"}});</script>",
 [hub]:"<span class=\"a8ad 4B8wrIr-g7-vEBrZ2e\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKO+E0A8H6+4W9U+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wrIr-g7-vEBrZ2e\"},\"goods\": {\"ejp\":\"h\"+\"ttps://www.switchbot.jp/products/switchbot-hub2?variant=42444714016943\",\"imu\":\"h\"+\"ttps://cdn.shopify.com/s/files/1/0522/2458/9999/files/JP_Hub_2_2x_9a0ec3fb-beee-4124-8957-7de541b7eba2.webp?v=1745810078&width=300\"}});</script>",
 [e7]:"<span class=\"a8ad 4B8wrIp-g7-vEBs6zU\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKO+DZ3D9M+3TA8+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wrIp-g7-vEBs6zU\"},\"goods\": {\"ejp\":\"h\"+\"ttps://www.flexispot.jp/e7-set.html?value=e7b\",\"imu\":\"h\"+\"ttps://image.springbeetle.asia/cdn-cgi/image/dpr=1,format=webp,fit=pad/https://s3.springbeetle.top/prod-center-bucket/E7b-0806_20260806_UmjhgSYT.png\"}});</script>",
 [e7h]:"<span class=\"a8ad 4B8wrIp-g7-vEBscBh\"></span><script type=\"text/javascript\" src=\"//statics.a8.net/ad/ad.js\"></script><script type=\"text/javascript\">a8adscript('body').showAd({\"req\": {\"mat\":\"4BIXKO+DZ3D9M+3TA8+BWGDT\",\"alt\":\"商品リンク\",\"id\":\"4B8wrIp-g7-vEBscBh\"},\"goods\": {\"ejp\":\"h\"+\"ttps://www.flexispot.jp/e7h.html\",\"imu\":\"h\"+\"ttps://image.springbeetle.asia/cdn-cgi/image/dpr=1,format=webp,fit=pad/https://s3.springbeetle.top/prod-center-bucket/1052x800-e7hw_20261106_wYk7btpd.png\"}});</script>"
};
export const dayPurchaseAds:Record<string,Record<Locale,string>>={
 [k11]:{"ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-robot-vacuum-cleaner-k11%3Fvariant%3D45495703568559\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-robot-vacuum-cleaner-k11%3Fvariant%3D45495703568559\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www19.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-robot-vacuum-cleaner-k11%3Fvariant%3D45495703568559\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-robot-vacuum-cleaner-k11%3Fvariant%3D45495703568559\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www13.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">"},
 [k11pro]:{"ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-robot-vacuum-cleaner-k11-pro%3Fvariant%3D47404953436335\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www15.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-robot-vacuum-cleaner-k11-pro%3Fvariant%3D47404953436335\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-robot-vacuum-cleaner-k11-pro%3Fvariant%3D47404953436335\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www13.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-robot-vacuum-cleaner-k11-pro%3Fvariant%3D47404953436335\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www13.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">"},
 [mini]:{"ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-hub-mini%3Fvariant%3D40979460391087\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-hub-mini%3Fvariant%3D40979460391087\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-hub-mini%3Fvariant%3D40979460391087\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www13.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-hub-mini%3Fvariant%3D40979460391087\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">"},
 [hub]:{"ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-hub2%3Fvariant%3D42444714016943\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-hub2%3Fvariant%3D42444714016943\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-hub2%3Fvariant%3D42444714016943\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www16.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">", "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.switchbot.jp%2Fproducts%2Fswitchbot-hub2%3Fvariant%3D42444714016943\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIXKO+E0A8H6+4W9U+BW8O2\" alt=\"\">"},
 [e7]:{"ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.flexispot.jp%2Fe7-set.html%3Fvalue%3De7b\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www13.a8.net/0.gif?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2\" alt=\"\">", "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.flexispot.jp%2Fe7-set.html%3Fvalue%3De7b\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2\" alt=\"\">", "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.flexispot.jp%2Fe7-set.html%3Fvalue%3De7b\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www10.a8.net/0.gif?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2\" alt=\"\">", "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.flexispot.jp%2Fe7-set.html%3Fvalue%3De7b\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2\" alt=\"\">"},
 [e7h]:{"ja": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.flexispot.jp%2Fe7h.html\" rel=\"nofollow\">商品を見る</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2\" alt=\"\">", "en": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.flexispot.jp%2Fe7h.html\" rel=\"nofollow\">View product</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2\" alt=\"\">", "ko": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.flexispot.jp%2Fe7h.html\" rel=\"nofollow\">상품 보기</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www18.a8.net/0.gif?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2\" alt=\"\">", "zh": "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.flexispot.jp%2Fe7h.html\" rel=\"nofollow\">查看商品</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIXKO+DZ3D9M+3TA8+BW8O2\" alt=\"\">"}
};
