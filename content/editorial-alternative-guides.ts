// 2026-12-27: editorial cross-references for products with advertising under review.
// These are not advertising links, availability claims, or product substitutions.
// Destination must still have a permitted direct purchase route in the current candidate.
import type { Locale } from "@/content/i18n/config";
type LocalizedReason = Record<Locale, string>;
type RelatedGuide = { slug: string; reason: LocalizedReason };
export const editorialAlternativeGuides: Record<string, RelatedGuide[]> = {
  "elecom-m-k6urbk-rs": [
    {slug:"elecom-m-y8ubbk", reason:{
      ja:"同じUSB-A接続・3ボタンのMサイズで、BlueLEDと1600dpiを使いたい場合の比較候補です。",
      en:"Compare this M-size, three-button USB-A mouse if you prefer BlueLED sensing and 1600 dpi.",
      ko:"같은 USB-A 연결·3버튼 M사이즈에서 BlueLED와 1600dpi를 원할 때 비교할 후보입니다.",
      zh:"同为USB-A连接、3键的M号鼠标；如果更看重BlueLED和1600dpi，可比较此款。"
    }},
    {slug:"elecom-m-xgl30ubskabk", reason:{
      ja:"静音と戻る・進むボタンを重視するなら、5ボタンのLサイズも確認できます。Mサイズとは持ち心地が異なります。",
      en:"If quieter clicks and back/forward buttons matter, compare this five-button L-size model; the fit differs from an M-size mouse.",
      ko:"정숙한 클릭과 뒤로·앞으로 버튼을 중시한다면 5버튼 L사이즈도 비교해 보세요. M사이즈와 손에 맞는 느낌은 다릅니다.",
      zh:"若更重视静音点击和前进、后退键，可比较5键L号款；握持感不同于M号鼠标。"
    }}
  ],
  "sanwa-400-ma096": [
    {slug:"elecom-m-xgl30ubskabk", reason:{
      ja:"5ボタンの有線接続を保ちつつ静音を優先する場合の比較候補。ただし本体サイズや感度の切替条件は異なります。",
      en:"Keep wired connectivity and five buttons while prioritizing quieter clicks; note the different size and sensitivity controls.",
      ko:"유선 5버튼을 유지하면서 정숙한 클릭을 우선할 때 비교할 수 있습니다. 크기와 감도 조절 조건은 다릅니다.",
      zh:"若想保留有线5键并更重视静音点击，可比较此款。尺寸与灵敏度切换条件不同。"
    }}
  ],
  "logicool-m650mgr": [
    {slug:"sanwa-400-mawbt207", reason:{
      ja:"長い資料に加え横スクロールを使うなら、サイドホイール付きモデルも比較できます。電源は内蔵充電池です。",
      en:"For wide spreadsheets as well as long documents, compare a model with a side scroll wheel. It uses a rechargeable battery.",
      ko:"긴 문서뿐 아니라 가로로 넓은 표를 자주 다룬다면 사이드 휠 탑재 모델도 비교해 보세요. 내장 충전식 배터리를 사용합니다.",
      zh:"除了长文档，如果还常处理横向宽表格，可比较带侧滚轮的款式。此款使用内置充电电池。"
    }}
  ],
  "ugreen-65w-gan-charger-10334": [
    {slug:"anker-powerport-iii-3-port-65w-pod-a2667", reason:{
      ja:"同じ65W・USB-C×2とUSB-A×1の構成を比べたい場合に。複数端末をつないだときの出力配分や寸法を確認しましょう。",
      en:"Compare another 65W charger with two USB-C ports and one USB-A port. Check power allocation with multiple devices and physical dimensions.",
      ko:"같은 65W·USB-C 2개와 USB-A 1개 구성의 충전기를 비교할 때 참고하세요. 여러 기기 연결 시 출력 배분과 크기를 확인해 보세요.",
      zh:"若想比较同为65W、2个USB-C与1个USB-A接口的充电器，请查看多设备连接时的功率分配和机身尺寸。"
    }}
  ],
  "ugreen-55897-65w-retractable-charger": [
    {slug:"anker-powerport-iii-3-port-65w-pod-a2667", reason:{
      ja:"巻き取り式ケーブルの内蔵が必須でなければ、別売・手持ちのケーブルを使う3ポート充電器も比較できます。",
      en:"If a built-in retractable cable is not essential, compare a three-port charger that uses your own or separately purchased cables.",
      ko:"내장형 릴 케이블이 꼭 필요하지 않다면 보유한 케이블이나 별도 구매 케이블을 사용하는 3포트 충전기도 비교할 수 있습니다.",
      zh:"如果内置伸缩线并非必需，也可比较使用自备或另购线缆的3接口充电器。"
    }}
  ],
  "desk-setup-5-picks": [
    {slug:"acer-ek241ygbmix", reason:{
      ja:"机の幅と奥行きが決まったら、モニターの設置寸法・視距離も確認すると、作業スペースを考えやすくなります。23.8型の具体例です。",
      en:"After choosing the desk width and depth, check the monitor footprint and viewing distance. This 23.8-inch model is one concrete example.",
      ko:"책상의 폭과 깊이를 결정했다면 모니터 설치 치수와 시청 거리도 확인하면 작업 공간을 계획하기 쉽습니다. 23.8형의 구체적인 예입니다.",
      zh:"确定桌子的宽度与深度后，也应考虑显示器占地和观看距离，便于规划工作空间。这里是23.8英寸的具体示例。"
    }}
  ],
};
