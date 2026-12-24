// Unpublished editorial trial, 2026-12-25. Two new articles only.
import type { Article } from "./articles";
import type { ArticleTranslation } from "./i18n/article-types";
import type { Locale } from "./i18n/config";
export const trialGuideSlugs = [
  "switchbot-co2-meter-vs-meter-plus",
  "anker-332-vs-nano-dual-display-usb-c-hub"
] as const;
export const trialGuides: Article[] = [
  {
    "title": "温湿度計だけで十分？ CO₂センサーとの違いをSwitchBotの2台で比較",
    "seoTitle": "温湿度計だけで十分？ CO₂センサーとの違いをSwitchBotの2台で比較 | R13 Picks",
    "description": "SwitchBot 温湿度計プラスとCO₂センサーを比較。冬の部屋で測りたい項目、給電と測定間隔、ハブの必要性、価格差から選び方を解説。",
    "productType": "比較・選び方",
    "excerpt": "乾燥を知りたいのか、換気の目安が欲しいのか。5,000円の価格差が生む違いを、実際の生活場面に合わせて整理します。",
    "intro": "窓を閉めて過ごす冬の部屋。室温と湿度は気になっても、空気の入れ替え時期は見た目では判断しにくいものです。温湿度計プラスは室温と湿度、CO₂センサーはそれに加えて二酸化炭素濃度も把握できます。公式通常表示価格で5,000円差。この金額で何ができるようになるかを、SwitchBotの日本向け単品2モデルで考えます。2026年12月25日にメーカー・サポート資料を確認した編集部の比較です。実機による精度・反応速度の測定は行っていません。冒頭画像はAI生成の使用イメージで実物写真ではありません。",
    "pointsTitle": "購入前のチェックリスト",
    "points": [
      "温度・湿度だけを確認したいならCO₂測定は不要。",
      "CO₂の変化を細かく見るなら電源と測定間隔が重要。",
      "外出先での確認・通知・他機器との自動連動には対応ハブが別途必要になる。",
      "本体代のほかに、電池・5V/1Aアダプターやハブの費用も確認する。"
    ],
    "sectionsTitle": "選び方と購入の注意点",
    "sections": [
      {
        "title": "01｜まず、何の数値で何を判断したいか",
        "body": "室温や湿度を目安に暖房・加湿器を調整するなら、温湿度計プラスで必要な項目がそろいます。CO₂センサーは換気の目安にも数値を使いたいときの選択肢です。ただしCO₂だけでは空気中のすべての汚染物質は分かりません。一酸化炭素（CO）や煙の警報器の代わりにもなりません。数値を理由に必要な換気を止めないことが前提です。"
      },
      {
        "title": "02｜電源によって、CO₂の見え方は変わる",
        "body": "製品ページのUSB給電による高頻度更新は魅力ですが、メーカーのサポート資料では電池駆動時はCO₂を30分ごと、USB給電時の初期設定は1分ごとです。USB時は設定変更が可能で、1分未満にすると発熱により精度に影響する場合があると案内されています。短時間の変化を追う目的なら、コンセント近くでのUSB給電を前提に考えましょう。5V/1Aの電源アダプターは付属しないため、必要なら別途準備します。"
      },
      {
        "title": "03｜別の部屋や旅行先から確認するなら",
        "body": "2台とも本体表示だけで部屋の状態を確認できます。Bluetoothの範囲外からアプリで監視・通知したり、別のSwitchBot機器と自動連動したりする場合は対応ハブを用意し、本体とハブが通信できる位置を確保してください。すでにハブがある人は対応状況を確認すれば、余分な購入を避けられます。"
      },
      {
        "title": "04｜置き場所と記録方法で使いやすさが変わる",
        "body": "机や棚の上など、普段見る場所に置き、暖房器具・窓・加湿器からの直接の風や吹き出しを避けて傾向を確認します。1回の表示より、時間帯や換気の前後を同じ場所で観察すると判断材料になります。数値に大きな疑問があればメーカーの校正案内に従い、異なる場所や測定器の表示を単純比較しないようにします。"
      },
      {
        "title": "05｜価格差5,000円をどう考えるか",
        "body": "今回確認した通常表示価格では、温湿度計プラス2,980円に対しCO₂センサー7,980円。湿度だけなら5,000円分をほかの生活用品に回す方が合理的です。長時間の在宅作業などでCO₂の変化を把握したい場合には、その機能と給電・設置の条件を含めて追加費用を検討します。ハブや付属していないアダプターも必要なら、合計金額で比べてください。"
      }
    ],
    "overviewTitle": "紹介モデル",
    "comparisonTable": {
      "title": "2モデルの仕様と価格（メーカー通常表示、税込）",
      "headers": [
        "項目",
        "温湿度計プラス",
        "CO₂センサー"
      ],
      "rows": [
        [
          "価格",
          "2,980円",
          "7,980円"
        ],
        [
          "測定項目",
          "温度・湿度",
          "CO₂（400〜9,999ppm）・温度・湿度"
        ],
        [
          "寸法",
          "79×65×22mm",
          "92×79×25mm"
        ],
        [
          "電源",
          "単4電池×2",
          "単3電池×2 / USB-C 5V・1A"
        ],
        [
          "測定のポイント",
          "温湿度を4秒ごとに測定",
          "電池時CO₂は30分ごと、USB時初期設定1分"
        ],
        [
          "外出先から確認",
          "対応ハブが必要",
          "対応ハブが必要"
        ]
      ]
    },
    "picksTitle": "商品別の特徴",
    "pickFeaturesLabel": "主な仕様・メリット",
    "pickRecommendedLabel": "向いている人",
    "pickCautionLabel": "向いていない人・注意点",
    "picks": [
      {
        "slug": "switchbot-meter-plus-new",
        "name": "SwitchBot 温湿度計プラス",
        "shortLabel": "乾燥・室温が気になる人向け",
        "tagline": "3インチの表示で温度・湿度を確認する、手頃な一台。",
        "priceGuide": "2,980円",
        "tags": [
          "乾燥・室温が気になる人向け"
        ],
        "features": [
          "単4電池2本、メーカー公称約1年（使用条件で変動）",
          "スタンドや磁石など複数の設置方法",
          "温湿度データの履歴とアプリでの分析"
        ],
        "recommendedFor": [
          "温湿度を目安に暖房・加湿器を調節したい人",
          "余計な配線や高い本体価格を避けたい人"
        ],
        "cautions": [
          "CO₂濃度の把握が目的の人",
          "水がかかる場所で使いたい人。本機は防水ではない。",
          "外出先からの通知には別途ハブが必要。"
        ],
        "linkLabel": "詳しく見る",
        "image": {
          "src": "/images/articles/switchbot-co2-meter-vs-meter-plus.jpg",
          "alt": "冬の窓辺の黒い机と架空の室内環境モニターのAI生成イメージ",
          "width": 1672,
          "height": 941
        }
      },
      {
        "slug": "switchbot-co2-meter-new",
        "name": "SwitchBot CO₂センサー（温湿度計）",
        "shortLabel": "換気の目安も数値で見たい人向け",
        "tagline": "温湿度にCO₂濃度を加え、部屋の変化を一台で確認。",
        "priceGuide": "7,980円",
        "tags": [
          "換気の目安も数値で見たい人向け"
        ],
        "features": [
          "NDIR方式のCO₂センサー、測定範囲400〜9,999ppm",
          "電池またはUSB-C給電",
          "本体での表示・警告と、履歴記録・アプリ通知（ハブ利用時）"
        ],
        "recommendedFor": [
          "在宅作業など長時間同じ部屋で過ごす人",
          "換気前後の濃度変化を記録したい人"
        ],
        "cautions": [
          "温湿度だけ知りたい人には割高",
          "電池給電ではCO₂更新間隔は30分。細かな変化にはUSB給電が適する。",
          "CO・煙警報器や換気設備の代わりにはならない。"
        ],
        "linkLabel": "詳しく見る",
        "image": {
          "src": "/images/articles/switchbot-co2-meter-vs-meter-plus.jpg",
          "alt": "冬の窓辺の黒い机と架空の室内環境モニターのAI生成イメージ",
          "width": 1672,
          "height": 941
        }
      }
    ],
    "recommendedTitle": "この記事が役立つ人",
    "recommendedFor": [
      "温湿度を目安に暖房・加湿器を調節したい人",
      "在宅作業など長時間同じ部屋で過ごす人"
    ],
    "summary": "温度・湿度だけなら温湿度計プラス、換気の目安にCO₂の変化も使いたいならCO₂センサー。高価な方が必ず必要というわけではありません。購入前に測りたい値と設置場所、電源、ハブの要否を確認しましょう。",
    "note": "価格は2026年12月25日01時台の日本公式店の通常表示（税込、送料・追加機器別）。キャンペーン・在庫は販売元で再確認してください。",
    "ctaLabel": "詳しく見る",
    "slug": "switchbot-co2-meter-vs-meter-plus",
    "category": "lifestyle",
    "productName": "温湿度計だけで十分？ CO₂センサーとの違いをSwitchBotの2台で比較",
    "publishedAt": "2026-12-25",
    "image": {
      "src": "/images/articles/switchbot-co2-meter-vs-meter-plus.jpg",
      "alt": "冬の窓辺の黒い机と架空の室内環境モニターのAI生成イメージ",
      "width": 1672,
      "height": 941
    },
    "layout": "roundup",
    "hideAffiliateCta": true,
    "roundupUseOfficialMoshimo": true,
    "comparisonTableFirst": true,
    "relatedSlugs": [
      "switchbot-hub-mini-vs-hub2",
      "desk-setup-5-picks"
    ],
    "sourceLinks": [
      {
        "url": "https://www.switchbot.jp/products/switchbot-meter-plus",
        "label": "温湿度計プラス｜公式仕様・販売"
      },
      {
        "url": "https://www.switchbot.jp/products/switchbot-co2-meter",
        "label": "CO₂センサー｜公式仕様・販売"
      },
      {
        "url": "https://support.switch-bot.com/hc/ja/articles/26502008033303",
        "label": "メーカーサポート｜CO₂測定間隔と給電モード"
      },
      {
        "url": "https://support.switch-bot.com/hc/ja/articles/26500977424535-CO2%E3%82%BB%E3%83%B3%E3%82%B5%E3%83%BC-%E6%B8%A9%E6%B9%BF%E5%BA%A6%E8%A8%88-%E7%94%A8%E3%81%AE%E9%9B%BB%E6%B1%A0%E3%81%A8%E5%85%85%E9%9B%BB%E3%82%A2%E3%83%80%E3%83%97%E3%82%BF%E3%83%BC",
        "label": "メーカーサポート｜電池・USB給電・付属品"
      },
      {
        "url": "https://support.switch-bot.com/hc/ja/articles/26500991854487",
        "label": "メーカーサポート｜CO₂校正"
      }
    ]
  },
  {
    "title": "USB-Cハブは5ポートと8ポート、どっち？ Anker 332とNanoを比較",
    "seoTitle": "USB-Cハブは5ポートと8ポート、どっち？ Anker 332とNanoを比較 | R13 Picks",
    "description": "Anker 332 A8355とNano A210Bを比較。MacとWindowsの画面拡張、4Kの条件、USB PD、SDカード、重量、価格の違いから選ぶ。",
    "productType": "比較・選び方",
    "excerpt": "安い方で足りる？ 4K 60Hz、2画面出力、写真取り込みが必要なら何が変わるかを整理します。",
    "intro": "ノートPCの端子が足りないとき、USB-Cハブをひとつ足すと机をすっきりまとめやすくなります。ただしポート数が多くても、自分のPCで必要な機能が使えなければ意味がありません。Anker 332（A8355）とAnker Nano 8-in-1 Dual Display（A210B）の2台を、2026年12月25日に確認した日本公式の製品情報、A210B取扱説明書、販売情報から比較しました。測定や使用感レビューではありません。冒頭写真はAI生成の使用イメージで、実物写真ではありません。",
    "pointsTitle": "購入前のチェックリスト",
    "points": [
      "買う前にPC側USB-C端子の映像出力（DP Alt Mode等）とPD対応を確認する。",
      "外部モニター1台か2台か、必要な解像度とリフレッシュレートを書き出す。",
      "充電専用とデータ用のUSB-C端子を区別する。",
      "SDカードや有線LANの要否、普段持ち歩く重さを確認する。"
    ],
    "sectionsTitle": "選び方と購入の注意点",
    "sections": [
      {
        "title": "01｜1画面とマウスだけなら、5ポートから考える",
        "body": "Anker 332はHDMI1口、USB-A2口、データ用USB-C1口とPD入力で構成されます。例えばフルHDの外部画面1台とUSB-Aのキーボード・マウスをつなぎ、空いたUSB-Cデータ端子を小型ストレージに使う用途なら、余計なカードスロットを買わずに済みます。約50gはNanoの半分以下の重さです。4Kでは最大30Hzなので、滑らかなカーソル動作を重視する4Kユーザーは別候補を考えましょう。"
      },
      {
        "title": "02｜写真取り込み・高い画面更新頻度なら8ポート",
        "body": "Nano A210Bは2口のHDMIとSD/microSDスロットを備え、データ用USB端子は最大10Gbpsです。カードをPCへ取り込んだ後、同時に外部画面やUSB機器を使う人には端子数の増加が役立ちます。ただし10Gbpsは接続機器・ケーブルも対応する場合の上限で、実際の転送速度はカードやストレージに依存します。イーサネット端子は両方ともないため、有線LANが必要なら別製品を検討してください。"
      },
      {
        "title": "03｜Macでの2画面拡張には重要な制約",
        "body": "A210BはHDMIが2口ありますが、公式説明書ではmacOS／iPadOSで本機の2つの外部画面に異なる内容を出すことはできず、同じ映像が映ります。WindowsでもUSB-CのDP世代やDSC対応により上限が異なります。説明書上のWindows例ではDP 1.4・DSCありなら2台4K/60Hz、DSCなしは2台4K/30Hz、DP 1.2・DSCなしは2台1080p/60Hz。Macで別々の画面を2台使いたいなら、このハブを端子数だけで選ばず、PCの外部画面仕様と対応方式を確認しましょう。"
      },
      {
        "title": "04｜100WはPCへの給電量ではない",
        "body": "両モデルともPD入力100W、ハブ自身の消費分15Wを差し引きPCへの最大出力は85Wです。公式説明書はA210Bで65Wを必要とするPCに80WのPD対応充電器を推奨しています（計算上65+15W）。実際の供給はPC側の受電能力・充電器・ケーブルに左右されます。65W充電器を接続しても必ずPCへ65W届くわけではありません。PD充電器とケーブルは別売りです。"
      },
      {
        "title": "05｜価格差3,000円は、使う端子に払う",
        "body": "日本公式店の通常表示価格は332（ブラック）2,990円、Nano（グレー）5,990円。差額3,000円でHDMIが1つ増え、カードスロットと高速なデータ端子が得られます。その反面、Nanoは約59g重くなります。普段使う端子が332だけで足りれば追加費用は不要。2台の外部画面、SDカード、4K/60Hzのどれかが必要なら、PC側対応と一緒にNanoを検討してください。"
      },
      {
        "title": "06｜注文前チェック：同じUSB-Cでも機能は違う",
        "body": "PCのUSB-C端子がデータ専用では映像出力できません。PD入力専用端子は周辺機器を認識しませんし、データ用USB-A/C端子は本機では映像や機器充電用ではありません。よく使う機材を列挙して必要な口数と種類を確認。A210B説明書の対応OS（Windows 10以降、macOS 14以降、Chrome OS）も購入前に確認してください。"
      }
    ],
    "overviewTitle": "紹介モデル",
    "comparisonTable": {
      "title": "2モデルの仕様（日本公式の通常表示価格、税込）",
      "headers": [
        "項目",
        "Anker 332",
        "Anker Nano 8-in-1"
      ],
      "rows": [
        [
          "通常表示価格",
          "2,990円（ブラック）",
          "5,990円（グレー）"
        ],
        [
          "重量・寸法",
          "約50g、122×41×12mm",
          "約109g、140×48×15mm"
        ],
        [
          "HDMI",
          "1口、最大4K/30Hz",
          "2口、最大4K/60Hz（PC条件による）"
        ],
        [
          "USBデータ",
          "USB-A×2・USB-C×1、最大5Gbps",
          "USB-A×2・USB-C×1、最大10Gbps"
        ],
        [
          "PDパススルー",
          "100W入力、PCへ最大85W",
          "100W入力、PCへ最大85W"
        ],
        [
          "カード・LAN",
          "SD/microSDなし、LANなし",
          "SD/microSDあり、LANなし"
        ]
      ]
    },
    "picksTitle": "商品別の特徴",
    "pickFeaturesLabel": "主な仕様・メリット",
    "pickRecommendedLabel": "向いている人",
    "pickCautionLabel": "向いていない人・注意点",
    "picks": [
      {
        "slug": "anker-332-a8355-new",
        "name": "Anker 332 USB-C ハブ（5-in-1）",
        "shortLabel": "1画面と普段使いを軽く",
        "tagline": "USB-A機器と外部画面1台をまとめる、約50gのハブ。",
        "priceGuide": "2,990円",
        "tags": [
          "1画面と普段使いを軽く"
        ],
        "features": [
          "A8355011（ブラック）",
          "USBデータ5Gbps、HDMI最大4K/30Hz",
          "PD入力100W・PC最大85W"
        ],
        "recommendedFor": [
          "モニター1台とマウス・キーボードが中心の人",
          "持ち運びや費用を抑えたい人"
        ],
        "cautions": [
          "4K/60Hzや2つのHDMIが必要な人には不向き",
          "SD/microSD・LANスロットなし",
          "USB-Cデータ端子から映像出力はできない"
        ],
        "linkLabel": "詳しく見る",
        "image": {
          "src": "/images/articles/anker-332-vs-nano-dual-display-usb-c-hub.jpg",
          "alt": "黒いワークスペースの架空USB-CハブとSDカードのAI生成イメージ",
          "width": 1672,
          "height": 941
        }
      },
      {
        "slug": "anker-nano-a210b-new",
        "name": "Anker Nano USB-C ハブ（8-in-1, Dual Display）",
        "shortLabel": "カードと2画面に備える",
        "tagline": "高速データ端子とカードスロットを追加した、約109gの多機能モデル。",
        "priceGuide": "5,990円",
        "tags": [
          "カードと2画面に備える"
        ],
        "features": [
          "A210BNA1（グレー）",
          "USBデータ最大10Gbps、HDMI2口・最大4K/60Hz（条件あり）",
          "SD/microSD、PD入力100W・PC最大85W"
        ],
        "recommendedFor": [
          "撮影データをカードから取り込みたい人",
          "PCの仕様を確認済みでWindowsの複数画面を検討する人"
        ],
        "cautions": [
          "Mac・iPadで本機経由の別々の外部2画面が欲しい人には不向き",
          "有線LAN端子はない",
          "最大解像度・更新頻度はPC/ディスプレイの仕様に依存"
        ],
        "linkLabel": "詳しく見る",
        "image": {
          "src": "/images/articles/anker-332-vs-nano-dual-display-usb-c-hub.jpg",
          "alt": "黒いワークスペースの架空USB-CハブとSDカードのAI生成イメージ",
          "width": 1672,
          "height": 941
        }
      }
    ],
    "recommendedTitle": "この記事が役立つ人",
    "recommendedFor": [
      "モニター1台とマウス・キーボードが中心の人",
      "撮影データをカードから取り込みたい人"
    ],
    "summary": "軽さと必要最低限の端子なら332。SDカードや高い転送上限・2口のHDMIが必要ならNano。ただし、Macの2画面拡張やPD電力は購入後にハブだけで変えられません。端子の数ではなく、自分の作業の流れとPCの仕様を基準に選びましょう。",
    "note": "価格は2026年12月25日01時台の日本メーカー公式通常表示（税込、送料別）。楽天の期間限定価格は本文に採用していません。価格・在庫・対象色は販売ページで確認してください。",
    "ctaLabel": "詳しく見る",
    "slug": "anker-332-vs-nano-dual-display-usb-c-hub",
    "category": "gadget",
    "productName": "USB-Cハブは5ポートと8ポート、どっち？ Anker 332とNanoを比較",
    "publishedAt": "2026-12-25",
    "image": {
      "src": "/images/articles/anker-332-vs-nano-dual-display-usb-c-hub.jpg",
      "alt": "黒いワークスペースの架空USB-CハブとSDカードのAI生成イメージ",
      "width": 1672,
      "height": 941
    },
    "layout": "roundup",
    "hideAffiliateCta": true,
    "roundupUseOfficialMoshimo": true,
    "comparisonTableFirst": true,
    "relatedSlugs": [
      "tamas-te015",
      "laptop-stand-comparison-2",
      "monitor-size-24-vs-27"
    ],
    "sourceLinks": [
      {
        "url": "https://www.ankerjapan.com/products/a8355",
        "label": "Anker 332｜メーカー公式仕様・通常表示価格"
      },
      {
        "url": "https://www.ankerjapan.com/products/a210b",
        "label": "Anker Nano 8-in-1｜メーカー公式仕様・通常表示価格"
      },
      {
        "url": "https://lp.ankerjapan.com/hubfs/aoos/manual/A210BManual.pdf",
        "label": "A210B公式説明書｜映像出力・対応OS・PD（PDF）"
      },
      {
        "url": "https://item.rakuten.co.jp/anker/a8355/",
        "label": "アンカー・ダイレクト楽天市場店｜A8355"
      },
      {
        "url": "https://item.rakuten.co.jp/anker/a210b/",
        "label": "アンカー・ダイレクト楽天市場店｜A210B"
      }
    ],
    "subCategory": "usb-hub-accessories"
  }
];
export const trialTranslations: Record<Exclude<Locale,"ja">,Record<string,ArticleTranslation>> = {
  "en": {
    "switchbot-co2-meter-vs-meter-plus": {
      "title": "Do you need a CO₂ monitor? SwitchBot Meter Plus vs CO₂ Monitor",
      "seoTitle": "Do you need a CO₂ monitor? SwitchBot Meter Plus vs CO₂ Monitor | R13 Picks",
      "description": "Compare two SwitchBot indoor monitors by what they measure, sampling intervals, power, hub requirements and price.",
      "productType": "Comparison guide",
      "excerpt": "Humidity or a ventilation cue? Understand what the extra ¥5,000 buys before choosing an indoor monitor.",
      "intro": "In winter, a room with closed windows can feel dry or stuffy. A thermometer and hygrometer may be all you need to adjust heating or humidity, while a CO₂ monitor adds information about carbon dioxide. The Japanese SwitchBot Meter Plus and Meter Pro (CO₂ Monitor) differ by ¥5,000 at their listed regular prices. This editorial comparison draws on the Japanese product pages and manufacturer support checked December 25, 2026. No hands-on or accuracy tests were performed. The opening photo is an AI-generated concept, not an actual product photograph.",
      "imageAlt": "AI concept of a generic indoor monitor on a dark desk next to a winter window",
      "pointsTitle": "Before buying",
      "points": [
        "If temperature and humidity are all you need, you can skip CO₂ measurement.",
        "For frequent CO₂ readings, check power and sampling intervals.",
        "A compatible hub is needed for remote monitoring, notifications and automation with other devices.",
        "Allow for batteries, a separate 5V/1A adapter, or a hub in your total budget."
      ],
      "sectionsTitle": "Choosing and buying considerations",
      "sections": [
        {
          "title": "01 | Decide which reading will guide your action",
          "body": "The Meter Plus gives you the temperature and humidity information needed to make everyday adjustments to heating or a humidifier. Consider the CO₂ Monitor if you also want a ventilation cue. CO₂ does not measure every air pollutant, and this monitor is not a carbon monoxide or smoke alarm. Never stop required ventilation simply because a display looks reassuring."
        },
        {
          "title": "02 | Power changes how often CO₂ is sampled",
          "body": "The product page advertises frequent USB-powered updates. The manufacturer's support article clarifies that the CO₂ reading updates every 30 minutes on batteries and defaults to one minute with USB power. You can adjust the USB interval; below one minute, continuous sensing may warm the device and affect accuracy. If following short-term changes is important, plan a USB-powered location. The 5V/1A adapter is not included."
        },
        {
          "title": "03 | Check whether remote access is worth the extra equipment",
          "body": "Both displays can be read directly in the room. For remote app monitoring, alerts or automation with other SwitchBot devices, a compatible hub is needed and must be within communication range. If you already own a hub, check compatibility rather than purchasing another automatically."
        },
        {
          "title": "04 | Placement and a useful record",
          "body": "Put the device somewhere you can read it easily, away from direct airflow from a heater, humidifier or window. Compare trends at the same location rather than treating one reading as a complete assessment. If readings appear inconsistent, follow the manufacturer's calibration guidance; different locations and instruments may not match."
        },
        {
          "title": "05 | What is the ¥5,000 difference worth?",
          "body": "At the checked regular Japanese prices, Meter Plus costs ¥2,980 and CO₂ Monitor ¥7,980. If the extra measurement is irrelevant, keeping the ¥5,000 is a sensible decision. If you need CO₂ trends in a room you work in for hours, weigh that benefit against the power and placement constraints. Include any required adapter or hub in the total cost."
        }
      ],
      "overviewTitle": "Models at a glance",
      "comparisonTable": {
        "title": "Japanese models and listed prices including tax",
        "headers": [
          "Feature",
          "Meter Plus",
          "CO₂ Monitor"
        ],
        "rows": [
          [
            "Listed price",
            "¥2,980",
            "¥7,980"
          ],
          [
            "Measures",
            "Temperature and humidity",
            "CO₂ (400–9,999 ppm), temperature and humidity"
          ],
          [
            "Dimensions",
            "79 × 65 × 22 mm",
            "92 × 79 × 25 mm"
          ],
          [
            "Power",
            "Two AAA batteries",
            "Two AA batteries / USB-C 5V 1A"
          ],
          [
            "Sampling",
            "Temperature/humidity every 4 seconds",
            "CO₂ every 30 min on batteries; 1 min USB default"
          ],
          [
            "Remote access",
            "Compatible hub required",
            "Compatible hub required"
          ]
        ]
      },
      "picksTitle": "Products in detail",
      "pickFeaturesLabel": "Specifications and benefits",
      "pickRecommendedLabel": "Good for",
      "pickCautionLabel": "Not for / considerations",
      "picks": [
        {
          "slug": "switchbot-meter-plus-new",
          "name": "SwitchBot Meter Plus",
          "shortLabel": "Temperature and humidity",
          "tagline": "An affordable 3-inch display for checking your room at a glance.",
          "priceGuide": "¥2,980",
          "tags": [
            "Temperature and humidity"
          ],
          "features": [
            "Two AAA batteries; manufacturer estimate about one year, depending on conditions",
            "Stand, magnetic mounting and other placement options",
            "Temperature and humidity history in the app"
          ],
          "recommendedFor": [
            "People adjusting heating and humidification",
            "People prioritizing a lower price and cable-free setup"
          ],
          "cautions": [
            "Not suitable if CO₂ measurement is the main goal",
            "Not waterproof; keep it away from splashes",
            "A compatible hub is required for notifications away from home"
          ],
          "linkLabel": "Read more"
        },
        {
          "slug": "switchbot-co2-meter-new",
          "name": "SwitchBot Meter Pro (CO₂ Monitor)",
          "shortLabel": "Adds a ventilation cue",
          "tagline": "Adds a CO₂ reading to temperature and humidity monitoring.",
          "priceGuide": "¥7,980",
          "tags": [
            "Adds a ventilation cue"
          ],
          "features": [
            "NDIR CO₂ sensor with a 400–9,999 ppm range",
            "Battery or USB-C power",
            "On-device readings and alerts, recorded history; remote app notifications with hub"
          ],
          "recommendedFor": [
            "People spending long periods in one room",
            "Readers comparing CO₂ trends before and after ventilation"
          ],
          "cautions": [
            "Costs more if temperature and humidity are sufficient",
            "On batteries, CO₂ readings update every 30 minutes; USB suits frequent readings",
            "Not a smoke/CO alarm or a ventilation system"
          ],
          "linkLabel": "Read more"
        }
      ],
      "recommendedTitle": "Who this guide is for",
      "recommendedFor": [
        "People adjusting heating and humidification",
        "People spending long periods in one room"
      ],
      "summary": "Choose Meter Plus for temperature and humidity alone; consider the CO₂ Monitor if you will use carbon dioxide trends as a ventilation cue. Match the measurements, placement, power and hub requirements to your actual needs.",
      "note": "Japanese official regular prices checked on December 25, 2026, JST, including tax; shipping and additional equipment excluded. Check the seller for current availability and promotions.",
      "ctaLabel": "Read more"
    },
    "anker-332-vs-nano-dual-display-usb-c-hub": {
      "title": "Five or eight ports? Anker 332 vs Nano Dual Display USB-C hub",
      "seoTitle": "Five or eight ports? Anker 332 vs Nano Dual Display USB-C hub | R13 Picks",
      "description": "Compare Anker 332 A8355 and Nano A210B by display support, Mac/Windows limitations, power delivery, card slots, weight and cost.",
      "productType": "Comparison guide",
      "excerpt": "Find out when a five-port hub is enough and when card readers, 4K/60 Hz or two HDMI outputs justify the upgrade.",
      "intro": "A USB-C hub can simplify a laptop setup, but extra ports are not useful if the host cannot support them. This comparison covers the Anker 332 (A8355) and Nano 8-in-1 Dual Display (A210B), based on Japanese official listings and the A210B manual checked December 25, 2026. It is a specifications-based editorial guide, not a hands-on review or benchmark. The hero photograph is an AI-generated concept, not a photograph of either actual model.",
      "imageAlt": "AI concept of a generic graphite USB-C hub and SD card on a dark desktop",
      "pointsTitle": "Before buying",
      "points": [
        "Confirm that the laptop USB-C port supports video output such as DP Alt Mode and, for charging, USB PD.",
        "List the monitors, required resolution and refresh rate.",
        "Separate data-only USB-C ports from the dedicated PD input.",
        "Check whether SD cards, wired Ethernet or lower carrying weight matter."
      ],
      "sectionsTitle": "Choosing and buying considerations",
      "sections": [
        {
          "title": "01 | Start with five ports for one display and everyday peripherals",
          "body": "The 332 has one HDMI, two USB-A, one USB-C data port and a USB-C PD input. Consider a full-HD display, a USB-A keyboard and mouse, and a small drive on the remaining data port: these everyday tasks do not necessarily need a larger hub. It weighs about 50 g, less than half the Nano. Its maximum 4K output is 30 Hz; consider another option if smooth 4K motion is important."
        },
        {
          "title": "02 | Eight ports are useful for photos and more display bandwidth",
          "body": "The A210B adds an HDMI output and SD and microSD readers; data ports are rated up to 10 Gbps. This can suit a workflow that includes importing photographs while using an external screen and peripherals. A 10 Gbps port is an upper limit, not a measured card or SSD speed. Connected devices and cables matter. Both hubs lack Ethernet, so consider another model if you need wired networking."
        },
        {
          "title": "03 | Two HDMI ports do not mean two independent Mac displays",
          "body": "The A210B manual says its two connected external displays mirror each other on macOS and iPadOS. On Windows, the host's DisplayPort version and DSC support change the limits: the manual lists dual 4K/60 Hz for DP 1.4 with DSC, dual 4K/30 Hz without DSC, and dual 1080p/60 Hz for DP 1.2 without DSC. If you need two independent Mac displays, do not choose this hub solely by HDMI port count; check the laptop and connection architecture."
        },
        {
          "title": "04 | 100 W input is not 100 W at the laptop",
          "body": "Both hubs accept up to 100 W PD input and reserve 15 W for the hub, leaving up to 85 W for the laptop. The A210B manual recommends an 80 W PD charger for a laptop needing 65 W (65 + 15 W). Actual charging depends on the laptop, charger and cable. A 65 W charger will not necessarily deliver 65 W to the computer through the hub. Charger and PD cable are sold separately."
        },
        {
          "title": "05 | Spend the ¥3,000 difference only on ports you will use",
          "body": "Regular Japanese listed prices were ¥2,990 for the black 332 and ¥5,990 for the gray Nano. The ¥3,000 difference adds one HDMI port, card readers and a higher data-port ceiling, while adding about 59 g. If the 332 covers your equipment, there is no need to pay more. Consider Nano if you need a card reader, 4K/60 Hz or dual HDMI and have checked host compatibility."
        },
        {
          "title": "06 | Check what the USB-C port can actually do",
          "body": "A data-only host USB-C port cannot output video. The hubs' PD inputs do not transfer data, and their other USB ports are data-only, not display or charging outputs. Make an inventory of peripherals and their ports before buying. The A210B manual lists Windows 10 or later, macOS 14 or later, and Chrome OS; check the OS on your device."
        }
      ],
      "overviewTitle": "Models at a glance",
      "comparisonTable": {
        "title": "Japanese models and regular listed prices including tax",
        "headers": [
          "Feature",
          "Anker 332",
          "Anker Nano 8-in-1"
        ],
        "rows": [
          [
            "Regular listed price",
            "¥2,990 (black)",
            "¥5,990 (gray)"
          ],
          [
            "Weight / dimensions",
            "Approx. 50 g; 122 × 41 × 12 mm",
            "Approx. 109 g; 140 × 48 × 15 mm"
          ],
          [
            "HDMI",
            "1 port; up to 4K/30 Hz",
            "2 ports; up to 4K/60 Hz, host-dependent"
          ],
          [
            "USB data",
            "2 USB-A, 1 USB-C; up to 5 Gbps",
            "2 USB-A, 1 USB-C; up to 10 Gbps"
          ],
          [
            "PD pass-through",
            "100 W input; up to 85 W to laptop",
            "100 W input; up to 85 W to laptop"
          ],
          [
            "Cards / Ethernet",
            "No SD/microSD; no Ethernet",
            "SD/microSD; no Ethernet"
          ]
        ]
      },
      "picksTitle": "Products in detail",
      "pickFeaturesLabel": "Specifications and benefits",
      "pickRecommendedLabel": "Good for",
      "pickCautionLabel": "Not for / considerations",
      "picks": [
        {
          "slug": "anker-332-a8355-new",
          "name": "Anker 332 USB-C Hub (5-in-1)",
          "shortLabel": "Lightweight, one screen",
          "tagline": "A roughly 50 g hub for one external display and everyday USB accessories.",
          "priceGuide": "¥2,990",
          "tags": [
            "Lightweight, one screen"
          ],
          "features": [
            "A8355011 (black)",
            "Up to 5 Gbps USB data; 4K/30 Hz HDMI",
            "100 W PD input; up to 85 W to laptop"
          ],
          "recommendedFor": [
            "People using one display, keyboard and mouse",
            "People who carry a compact, affordable hub"
          ],
          "cautions": [
            "Not suited to two HDMI outputs or 4K/60 Hz needs",
            "No SD/microSD or Ethernet",
            "The USB-C data port does not carry video"
          ],
          "linkLabel": "Read more"
        },
        {
          "slug": "anker-nano-a210b-new",
          "name": "Anker Nano USB-C Hub (8-in-1, Dual Display)",
          "shortLabel": "Card readers and dual HDMI",
          "tagline": "A 109 g hub with faster rated data ports and built-in card readers.",
          "priceGuide": "¥5,990",
          "tags": [
            "Card readers and dual HDMI"
          ],
          "features": [
            "A210BNA1 (gray)",
            "10 Gbps data ports, two HDMI outputs up to 4K/60 Hz subject to host",
            "SD/microSD, 100 W input and up to 85 W to laptop"
          ],
          "recommendedFor": [
            "Photographers importing cards and using peripherals",
            "Windows users who have checked multi-display compatibility"
          ],
          "cautions": [
            "Not suited to two independent external displays through this hub on Mac/iPad",
            "No wired Ethernet port",
            "Resolution and refresh depend on host and display specifications"
          ],
          "linkLabel": "Read more"
        }
      ],
      "recommendedTitle": "Who this guide is for",
      "recommendedFor": [
        "People using one display, keyboard and mouse",
        "Photographers importing cards and using peripherals"
      ],
      "summary": "Choose the 332 when portability and basic connectivity fit your workflow. Consider the Nano for card readers, faster rated data connections or two HDMI ports. Host display support and power constraints matter more than the port count.",
      "note": "Regular prices from Anker Japan on December 25, 2026 JST, including tax; shipping excluded. Limited-time Rakuten sale prices are excluded. Check the seller for the current price, color and stock.",
      "ctaLabel": "Read more"
    }
  },
  "ko": {
    "switchbot-co2-meter-vs-meter-plus": {
      "title": "온습도계면 충분할까? SwitchBot 온습도계 플러스와 CO₂ 센서 비교",
      "seoTitle": "온습도계면 충분할까? SwitchBot 온습도계 플러스와 CO₂ 센서 비교 | R13 Picks",
      "description": "실내 온도·습도와 CO₂ 측정 차이, 측정 간격, 전원, 허브 필요 여부와 가격을 비교합니다.",
      "productType": "비교·구매 가이드",
      "excerpt": "건조함을 확인할지, 환기의 참고 지표까지 얻을지. 5,000엔의 가격 차이에서 무엇을 얻는지 살펴봅니다.",
      "intro": "겨울에는 창문을 닫고 보내는 시간이 길어집니다. 난방이나 가습 조절이 목적이라면 온습도계로도 충분할 수 있지만, CO₂ 센서는 이산화탄소 농도도 보여 줍니다. 2026년 12월 25일 일본 공식 제품 페이지와 제조사 지원 자료를 확인해 SwitchBot 단품 두 모델을 비교했습니다. 일반 표시 가격의 차이는 5,000엔입니다. 실기 측정이나 정확도 테스트는 하지 않았으며 첫 사진은 실제 제품이 아닌 AI 생성 이미지입니다.",
      "imageAlt": "겨울 창가의 어두운 책상과 가상의 실내 환경 측정기 AI 이미지",
      "pointsTitle": "구매 전 체크리스트",
      "points": [
        "온도와 습도만 필요하다면 CO₂ 측정 기능은 필수가 아닙니다.",
        "CO₂ 변화가 중요하다면 전원과 측정 갱신 간격을 확인하세요.",
        "외부에서의 확인, 알림, 다른 기기와의 자동화에는 호환 허브가 필요합니다.",
        "배터리, 별도 5V/1A 어댑터, 허브 등 추가 비용을 고려하세요."
      ],
      "sectionsTitle": "선택과 구매 시 주의점",
      "sections": [
        {
          "title": "01｜무엇을 측정하고 어떻게 사용할지",
          "body": "온도와 습도를 참고해 난방과 가습을 조절하려면 온습도계 플러스가 필요한 정보를 제공합니다. 환기의 참고 지표로 CO₂ 농도도 활용하려면 CO₂ 센서를 고려할 수 있습니다. CO₂ 하나로 모든 공기 오염 물질을 알 수 없으며 일산화탄소(CO)·연기 경보기의 대체품도 아닙니다. 표시값만 보고 필요한 환기를 중단하지 마세요."
        },
        {
          "title": "02｜전원에 따라 달라지는 CO₂ 측정 간격",
          "body": "공식 지원 문서에 따르면 배터리 사용 시 CO₂ 값은 30분마다 갱신되고 USB 전원 사용 시 초기 설정은 1분입니다. USB에서는 간격을 조정할 수 있으나 1분 미만으로 설정하면 발열로 정확도에 영향이 있을 수 있습니다. 짧은 시간의 변화를 확인하려면 USB 전원을 고려하세요. 5V/1A 어댑터는 별도입니다."
        },
        {
          "title": "03｜집 밖에서 보려면 허브도 고려",
          "body": "두 제품 모두 본체 화면으로 수치를 확인할 수 있습니다. 외출 중 앱에서 확인하거나 알림을 받고 다른 SwitchBot 기기와 자동화하려면 호환 허브와 통신 가능한 배치가 필요합니다. 기존 허브가 있다면 먼저 호환 여부를 확인하세요."
        },
        {
          "title": "04｜설치 위치와 기록 방법",
          "body": "보기 쉬운 책상이나 선반에 두되 난방기, 가습기, 창문에서 직접 닿는 바람은 피합니다. 같은 위치에서 시간대별 또는 환기 전후의 경향을 비교하세요. 수치에 의문이 있으면 제조사 보정 안내를 따르고 서로 다른 위치와 측정기를 단순 비교하지 마세요."
        },
        {
          "title": "05｜5,000엔의 차이를 따져 보기",
          "body": "확인 당시 일본 공식 일반 가격은 온습도계 플러스 2,980엔, CO₂ 센서 7,980엔입니다. 습도만 필요하다면 추가 지출을 아끼는 편이 합리적입니다. 한 공간에서 장시간 일하며 CO₂ 추이를 보고 싶다면 추가 기능과 전원·설치 조건을 함께 검토하세요. 필요한 어댑터와 허브까지 총비용에 포함합니다."
        }
      ],
      "overviewTitle": "소개 모델",
      "comparisonTable": {
        "title": "일본 공식 일반 표시 가격(세금 포함) 및 주요 사양",
        "headers": [
          "항목",
          "온습도계 플러스",
          "CO₂ 센서"
        ],
        "rows": [
          [
            "가격",
            "2,980엔",
            "7,980엔"
          ],
          [
            "측정",
            "온도·습도",
            "CO₂(400–9,999ppm)·온도·습도"
          ],
          [
            "크기",
            "79×65×22mm",
            "92×79×25mm"
          ],
          [
            "전원",
            "AAA 전지 2개",
            "AA 전지 2개 / USB-C 5V 1A"
          ],
          [
            "측정 간격",
            "온습도 4초마다",
            "배터리 CO₂ 30분마다, USB 기본 1분"
          ],
          [
            "원격 확인",
            "호환 허브 필요",
            "호환 허브 필요"
          ]
        ]
      },
      "picksTitle": "제품별 특징",
      "pickFeaturesLabel": "주요 사양·장점",
      "pickRecommendedLabel": "추천 대상",
      "pickCautionLabel": "맞지 않는 분·주의점",
      "picks": [
        {
          "slug": "switchbot-meter-plus-new",
          "name": "SwitchBot 온습도계 플러스",
          "shortLabel": "온도·습도 중심",
          "tagline": "3인치 화면으로 방의 상태를 간편하게 확인하는 모델.",
          "priceGuide": "2,980엔",
          "tags": [
            "온도·습도 중심"
          ],
          "features": [
            "AAA 전지 2개, 제조사 기준 약 1년(환경에 따라 다름)",
            "스탠드·자석 등 여러 설치 방식",
            "온습도 이력과 앱 확인"
          ],
          "recommendedFor": [
            "난방과 가습을 조절할 분",
            "배선 없이 저렴한 제품을 찾는 분"
          ],
          "cautions": [
            "CO₂ 측정이 목적이라면 부적합",
            "방수 제품이 아니므로 물이 닿는 곳은 피하세요.",
            "외출 중 알림에는 호환 허브 필요"
          ],
          "linkLabel": "자세히 보기"
        },
        {
          "slug": "switchbot-co2-meter-new",
          "name": "SwitchBot CO₂ 센서(온습도계)",
          "shortLabel": "환기 참고 지표 추가",
          "tagline": "온습도에 CO₂ 농도를 더해 실내 변화를 확인.",
          "priceGuide": "7,980엔",
          "tags": [
            "환기 참고 지표 추가"
          ],
          "features": [
            "NDIR 방식, CO₂ 측정 범위 400–9,999ppm",
            "배터리 또는 USB-C 전원",
            "화면·알림 및 이력, 허브 연동 앱 알림"
          ],
          "recommendedFor": [
            "한 공간에서 오래 일하는 분",
            "환기 전후 CO₂ 추이를 확인할 분"
          ],
          "cautions": [
            "온습도만 필요하면 비용이 높음",
            "배터리에서는 CO₂ 갱신 30분, 잦은 측정에는 USB 권장",
            "일산화탄소·연기 경보기나 환기 장치의 대체품이 아님"
          ],
          "linkLabel": "자세히 보기"
        }
      ],
      "recommendedTitle": "이 글이 필요한 분",
      "recommendedFor": [
        "난방과 가습을 조절할 분",
        "한 공간에서 오래 일하는 분"
      ],
      "summary": "온도와 습도만 필요하면 플러스, CO₂ 변화도 환기 참고 자료로 활용한다면 CO₂ 센서가 후보입니다. 필요한 측정값과 설치 위치, 전원, 허브를 먼저 확인하세요.",
      "note": "2026년 12월 25일 일본 공식 판매점의 일반 표시 가격(세금 포함, 배송 및 추가 장비 제외)입니다. 현재 재고와 가격은 판매 페이지에서 확인하세요.",
      "ctaLabel": "자세히 보기"
    },
    "anker-332-vs-nano-dual-display-usb-c-hub": {
      "title": "USB-C 허브 5포트와 8포트, 어떤 것을 고를까? Anker 332와 Nano 비교",
      "seoTitle": "USB-C 허브 5포트와 8포트, 어떤 것을 고를까? Anker 332와 Nano 비교 | R13 Picks",
      "description": "Anker 332 A8355와 Nano A210B의 HDMI, 맥·윈도우 화면 확장 조건, PD, 카드 슬롯과 가격·무게를 비교합니다.",
      "productType": "비교·구매 가이드",
      "excerpt": "5포트로 충분한 경우와 사진 가져오기·4K/60Hz·듀얼 HDMI에 추가 비용을 쓸 만한 경우를 안내합니다.",
      "intro": "노트북의 단자가 부족할 때 USB-C 허브는 작업 공간을 정리하는 데 도움이 됩니다. 하지만 포트가 많더라도 내 PC가 해당 기능을 지원하지 않으면 사용할 수 없습니다. 2026년 12월 25일 일본 공식 제품 정보와 A210B 설명서, 판매 정보를 토대로 Anker 332(A8355)와 Nano 8-in-1 Dual Display(A210B)를 비교했습니다. 실측이나 실사용 리뷰가 아니며 첫 사진은 AI 생성 사용 예시입니다.",
      "imageAlt": "검은 책상 위 가상의 USB-C 허브와 SD 카드 AI 이미지",
      "pointsTitle": "구매 전 체크리스트",
      "points": [
        "PC USB-C 단자의 영상 출력(DP Alt Mode 등) 및 USB PD 지원 여부 확인",
        "외부 화면 수, 해상도와 주사율 확인",
        "데이터용과 충전 전용 USB-C 구분",
        "SD 카드·유선 LAN 필요 여부와 휴대 무게 확인"
      ],
      "sectionsTitle": "선택과 구매 시 주의점",
      "sections": [
        {
          "title": "01｜화면 하나와 기본 주변기기라면 5포트",
          "body": "332는 HDMI 1개, USB-A 2개, 데이터용 USB-C 1개와 PD 입력을 제공합니다. 예를 들어 풀HD 모니터 하나와 키보드·마우스를 연결하고 남은 USB-C에 저장 장치를 쓰는 경우 더 큰 허브가 필요하지 않을 수 있습니다. 약 50g으로 Nano의 절반보다 가볍습니다. 4K는 최대 30Hz이므로 4K의 부드러운 움직임을 중시하면 다른 후보를 고려하세요."
        },
        {
          "title": "02｜사진과 고주사율 화면에는 8포트",
          "body": "Nano A210B는 HDMI 단자 2개와 SD/microSD 슬롯을 제공합니다. 데이터 포트의 최대 10Gbps는 카드나 SSD의 실제 속도 측정값이 아니며 연결 장치와 케이블에 따라 달라집니다. 사진을 가져오면서 모니터와 주변기기를 쓰는 분에게 추가 단자가 유용할 수 있습니다. 두 모델 모두 이더넷 단자는 없습니다."
        },
        {
          "title": "03｜Mac의 듀얼 화면에는 제한이 있다",
          "body": "A210B 공식 설명서에 따르면 macOS와 iPadOS에서는 허브의 두 HDMI에 연결한 외부 디스플레이가 같은 화면을 표시합니다. Windows에서도 DP 세대와 DSC 지원에 따라 달라집니다. 설명서상 DP 1.4/DSC 지원 시 2대 4K/60Hz, DSC 미지원 시 2대 4K/30Hz, DP 1.2/DSC 미지원 시 2대 1080p/60Hz입니다. Mac에서 서로 다른 화면 2개가 필요하다면 포트 수만 보고 선택하지 마세요."
        },
        {
          "title": "04｜100W 입력과 노트북 충전 출력은 다르다",
          "body": "두 모델 모두 PD 입력 최대 100W 중 허브가 15W를 사용하므로 노트북으로 최대 85W를 전달합니다. A210B 설명서는 65W가 필요한 PC에 80W PD 충전기를 권장합니다(65+15W). 실제 충전은 PC, 충전기, 케이블에 따라 달라집니다. 65W 충전기를 연결한다고 PC에 무조건 65W가 전달되는 것은 아닙니다. 충전기 및 케이블은 별도입니다."
        },
        {
          "title": "05｜3,000엔의 차이를 필요한 기능에 쓰자",
          "body": "일본 공식 일반 가격은 332 블랙 2,990엔, Nano 그레이 5,990엔입니다. 3,000엔을 더 쓰면 HDMI 하나, 카드 슬롯, 더 높은 데이터 전송 상한을 얻지만 무게도 약 59g 늘어납니다. 332로 필요한 단자가 충분하면 추가 비용을 지출할 필요가 없습니다."
        },
        {
          "title": "06｜구매 전 USB-C 용도를 구분",
          "body": "PC 쪽 데이터 전용 USB-C는 영상 출력을 지원하지 않습니다. PD 입력 포트는 데이터용이 아니며 두 모델의 다른 USB 단자는 데이터용으로 영상이나 기기 충전에 대응하지 않습니다. 사용하려는 기기를 목록으로 만들고 A210B의 설명서상 지원 OS(Windows 10 이상, macOS 14 이상, Chrome OS)도 확인하세요."
        }
      ],
      "overviewTitle": "소개 모델",
      "comparisonTable": {
        "title": "일본 공식 일반 가격(세금 포함) 및 주요 사양",
        "headers": [
          "항목",
          "Anker 332",
          "Anker Nano 8-in-1"
        ],
        "rows": [
          [
            "가격",
            "2,990엔(블랙)",
            "5,990엔(그레이)"
          ],
          [
            "무게·크기",
            "약 50g, 122×41×12mm",
            "약 109g, 140×48×15mm"
          ],
          [
            "HDMI",
            "1개, 최대 4K/30Hz",
            "2개, 최대 4K/60Hz(PC 조건)"
          ],
          [
            "USB 데이터",
            "USB-A 2개·USB-C 1개, 최대 5Gbps",
            "USB-A 2개·USB-C 1개, 최대 10Gbps"
          ],
          [
            "PD 패스스루",
            "입력 100W, PC 최대 85W",
            "입력 100W, PC 최대 85W"
          ],
          [
            "카드·LAN",
            "SD/microSD 및 LAN 없음",
            "SD/microSD 지원, LAN 없음"
          ]
        ]
      },
      "picksTitle": "제품별 특징",
      "pickFeaturesLabel": "주요 사양·장점",
      "pickRecommendedLabel": "추천 대상",
      "pickCautionLabel": "맞지 않는 분·주의점",
      "picks": [
        {
          "slug": "anker-332-a8355-new",
          "name": "Anker 332 USB-C 허브(5-in-1)",
          "shortLabel": "가볍게, 화면 하나",
          "tagline": "약 50g의 제품으로 외부 화면 하나와 기본 USB 기기 연결.",
          "priceGuide": "2,990엔",
          "tags": [
            "가볍게, 화면 하나"
          ],
          "features": [
            "A8355011(블랙)",
            "USB 데이터 최대 5Gbps, HDMI 4K/30Hz",
            "PD 입력 100W, PC 최대 85W"
          ],
          "recommendedFor": [
            "외부 모니터 하나와 키보드·마우스를 쓰는 분",
            "휴대성과 낮은 가격을 중시하는 분"
          ],
          "cautions": [
            "4K/60Hz 또는 HDMI 2개가 필요하면 부적합",
            "SD/microSD·LAN 없음",
            "데이터용 USB-C는 영상 출력 미지원"
          ],
          "linkLabel": "자세히 보기"
        },
        {
          "slug": "anker-nano-a210b-new",
          "name": "Anker Nano USB-C 허브(8-in-1, Dual Display)",
          "shortLabel": "카드 슬롯과 HDMI 2개",
          "tagline": "약 109g, 카드 슬롯과 고속 데이터 단자를 갖춘 모델.",
          "priceGuide": "5,990엔",
          "tags": [
            "카드 슬롯과 HDMI 2개"
          ],
          "features": [
            "A210BNA1(그레이)",
            "최대 10Gbps, HDMI 2개 최대 4K/60Hz(PC 조건)",
            "SD/microSD, PD 입력 100W·PC 최대 85W"
          ],
          "recommendedFor": [
            "카드로 촬영 데이터를 가져오는 분",
            "Windows의 다중 화면 지원 조건을 확인한 분"
          ],
          "cautions": [
            "이 허브를 통해 Mac/iPad에서 독립적인 외부 화면 2개가 필요하면 부적합",
            "유선 LAN 단자 없음",
            "PC와 모니터에 따라 해상도·주사율 제한"
          ],
          "linkLabel": "자세히 보기"
        }
      ],
      "recommendedTitle": "이 글이 필요한 분",
      "recommendedFor": [
        "외부 모니터 하나와 키보드·마우스를 쓰는 분",
        "카드로 촬영 데이터를 가져오는 분"
      ],
      "summary": "필수 단자와 휴대성을 우선하면 332, 카드 슬롯과 더 빠른 데이터 단자 또는 HDMI 2개가 필요하면 Nano를 살펴보세요. 포트 수보다 PC의 화면 출력 조건과 충전 요구 사항이 우선입니다.",
      "note": "2026년 12월 25일 일본 공식 일반 표시 가격(세금 포함, 배송 별도)입니다. 라쿠텐 기간 한정 할인가는 본문에 쓰지 않았으며 현재 가격·재고·색상은 판매 페이지에서 확인하세요.",
      "ctaLabel": "자세히 보기"
    }
  },
  "zh": {
    "switchbot-co2-meter-vs-meter-plus": {
      "title": "温湿度计够用吗？SwitchBot 温湿度计 Plus 与 CO₂ 传感器对比",
      "seoTitle": "温湿度计够用吗？SwitchBot 温湿度计 Plus 与 CO₂ 传感器对比 | R13 Picks",
      "description": "根据测量项目、CO₂ 更新频率、供电、网关需求和日本官网价格选择室内环境监测设备。",
      "productType": "对比选购指南",
      "excerpt": "关心干燥，还是需要通风参考？先弄清楚5,000日元的差价带来了什么。",
      "intro": "冬天关窗时，我们容易关注室温和湿度，却不容易仅凭感觉判断是否需要换气。温湿度计 Plus 可记录温度和湿度；CO₂ 传感器还能显示二氧化碳浓度。本文依据2026年12月25日核对的日本官网及厂家支持资料，比较两款单品。普通标价相差5,000日元。未进行实机测量、精度测试；首图为AI生成的使用场景示意，并非实际商品照片。",
      "imageAlt": "冬日窗边暗色书桌与虚构室内监测设备的AI示意图",
      "pointsTitle": "购买前检查",
      "points": [
        "只需温度、湿度时，不必为CO₂功能额外付费。",
        "想观察短时间的CO₂变化，应先确认供电方式和测量间隔。",
        "外出远程查看、通知及其他设备联动需要兼容网关。",
        "将电池、另购5V/1A电源适配器及网关计入总预算。"
      ],
      "sectionsTitle": "选购要点",
      "sections": [
        {
          "title": "01｜先决定要用哪个数据做判断",
          "body": "如果只是根据室温、湿度调整暖气或加湿器，温湿度计 Plus 已能提供所需信息。想把二氧化碳浓度作为通风的参考，则可以考虑CO₂传感器。但单凭CO₂无法判断所有空气污染物，也不能代替一氧化碳（CO）和烟雾报警器。不要因为显示数值就停止必要的通风。"
        },
        {
          "title": "02｜供电方式影响CO₂更新频率",
          "body": "厂家支持文档说明，使用电池时CO₂读数每30分钟更新；使用USB供电时初始设定为每分钟更新。USB模式允许调整间隔，但小于一分钟可能使传感器持续工作、发热，从而影响精度。若需观察短时间变化，建议考虑USB供电的位置。5V/1A电源适配器不随附。"
        },
        {
          "title": "03｜外出查看时考虑网关",
          "body": "在房间内，两款产品都可直接查看屏幕。外出时通过应用查看、接收通知，或与其他SwitchBot设备自动联动，则需要兼容网关并保证通信范围。已有网关的读者应先核对兼容性，避免重复购买。"
        },
        {
          "title": "04｜摆放与记录让数据更有用",
          "body": "置于方便查看的桌面或架子上，避免暖气、加湿器和窗户的直接气流。保持位置不变，比较不同时间以及通风前后的趋势，而非只看一次读数。如果读数异常，请参考厂家的校准说明，不要直接比较不同位置或不同仪器的数据。"
        },
        {
          "title": "05｜5,000日元差价值不值得",
          "body": "核对时日本官网普通标价为Plus 2,980日元、CO₂传感器7,980日元。如果只需要温湿度，省下差价更合理；如果长时间居家办公并希望记录CO₂变化，则结合额外功能、供电及摆放条件考虑。需要的适配器和网关也应计入总支出。"
        }
      ],
      "overviewTitle": "本文介绍的型号",
      "comparisonTable": {
        "title": "日本官网普通标价（含税）及主要规格",
        "headers": [
          "项目",
          "温湿度计 Plus",
          "CO₂ 传感器"
        ],
        "rows": [
          [
            "价格",
            "2,980日元",
            "7,980日元"
          ],
          [
            "测量项目",
            "温度、湿度",
            "CO₂（400–9,999ppm）、温度、湿度"
          ],
          [
            "尺寸",
            "79×65×22mm",
            "92×79×25mm"
          ],
          [
            "供电",
            "两节AAA电池",
            "两节AA电池 / USB-C 5V 1A"
          ],
          [
            "测量间隔",
            "温湿度每4秒测量",
            "电池供电CO₂每30分钟，USB默认1分钟"
          ],
          [
            "远程确认",
            "需要兼容网关",
            "需要兼容网关"
          ]
        ]
      },
      "picksTitle": "产品详情",
      "pickFeaturesLabel": "主要规格与优势",
      "pickRecommendedLabel": "适合人群",
      "pickCautionLabel": "不适合的人与注意事项",
      "picks": [
        {
          "slug": "switchbot-meter-plus-new",
          "name": "SwitchBot 温湿度计 Plus",
          "shortLabel": "关注温度、湿度",
          "tagline": "3英寸屏幕，轻松查看室内温湿度。",
          "priceGuide": "2,980日元",
          "tags": [
            "关注温度、湿度"
          ],
          "features": [
            "两节AAA电池，厂家标称约一年，视使用条件而定",
            "支架、磁吸等多种摆放方式",
            "温湿度历史记录及应用查看"
          ],
          "recommendedFor": [
            "希望调整暖气与加湿器的人",
            "想要无电线且预算较低的人"
          ],
          "cautions": [
            "需要测量CO₂的人不适合",
            "不防水，避免直接淋水",
            "外出通知需要兼容网关"
          ],
          "linkLabel": "查看详情"
        },
        {
          "slug": "switchbot-co2-meter-new",
          "name": "SwitchBot CO₂ 传感器（温湿度计）",
          "shortLabel": "增加通风参考",
          "tagline": "在温湿度之外增加CO₂浓度，便于观察室内变化。",
          "priceGuide": "7,980日元",
          "tags": [
            "增加通风参考"
          ],
          "features": [
            "NDIR传感器，CO₂测量范围400–9,999ppm",
            "电池或USB-C供电",
            "屏幕显示、警示与历史数据，连接网关后可远程通知"
          ],
          "recommendedFor": [
            "长期在同一房间办公的人",
            "想记录通风前后CO₂变化的人"
          ],
          "cautions": [
            "只看温湿度时价格更高",
            "电池供电的CO₂更新间隔为30分钟，频繁测量适合USB",
            "不能代替CO及烟雾报警器或通风设备"
          ],
          "linkLabel": "查看详情"
        }
      ],
      "recommendedTitle": "本文适合的读者",
      "recommendedFor": [
        "希望调整暖气与加湿器的人",
        "长期在同一房间办公的人"
      ],
      "summary": "只需室温与湿度，可选Plus；想把CO₂趋势作为通风参考，则考虑CO₂传感器。先确定需要的数据、摆放位置、电源和网关，再决定是否值得多花钱。",
      "note": "价格为2026年12月25日（日本时间）核对的日本官网普通含税标价，不含运费及额外设备。当前库存、促销请以销售页面为准。",
      "ctaLabel": "查看详情"
    },
    "anker-332-vs-nano-dual-display-usb-c-hub": {
      "title": "USB-C 集线器选5口还是8口？Anker 332与Nano 双屏版对比",
      "seoTitle": "USB-C 集线器选5口还是8口？Anker 332与Nano 双屏版对比 | R13 Picks",
      "description": "比较 Anker 332 A8355 与 Nano A210B 的显示输出、Mac和Windows限制、PD供电、读卡槽、重量及价格。",
      "productType": "对比选购指南",
      "excerpt": "一个外接屏和基本外设是否够用？读卡、4K/60Hz或双HDMI什么时候值得加预算。",
      "intro": "笔记本接口不足时，USB-C 集线器能帮助整理桌面。不过接口数量再多，如果电脑不支持相关功能也无法使用。本文根据2026年12月25日核对的日本官网产品信息、A210B说明书及销售资料，对比 Anker 332（A8355）和Nano 8-in-1 Dual Display（A210B）。这是基于官方规格的编辑分析，未进行实机体验或测速；首图为AI场景示意，非实际产品照片。",
      "imageAlt": "暗色书桌上的虚构USB-C集线器和SD卡AI示意图",
      "pointsTitle": "购买前检查",
      "points": [
        "确认电脑USB-C接口支持视频输出（如DP Alt Mode）及PD供电。",
        "列出外接显示器数量、分辨率和刷新率需求。",
        "区分数据USB-C接口与PD输入专用接口。",
        "核对读卡、有线网络及携带重量需求。"
      ],
      "sectionsTitle": "选购要点",
      "sections": [
        {
          "title": "01｜一个外接屏和日常外设，先看5口",
          "body": "332具备一个HDMI、两个USB-A、一个数据USB-C及PD输入口。例如连接一台全高清屏、USB-A键盘和鼠标，再将存储设备连接数据USB-C，通常无需购买更大的集线器。约50g，不到Nano重量的一半。但4K最高30Hz，如果重视4K下流畅的光标移动，可考虑其他型号。"
        },
        {
          "title": "02｜读卡与更高显示带宽，可考虑8口",
          "body": "Nano A210B提供两个HDMI和SD/microSD卡槽，数据接口标称最高10Gbps。这适合需要导入照片、同时连接显示器和USB设备的工作场景。10Gbps是接口上限，不是实测的存储速度；连接设备与线材也会影响结果。两款均没有以太网接口，需要有线网络时应比较其他产品。"
        },
        {
          "title": "03｜Mac的双HDMI不等于两个独立的外接屏",
          "body": "A210B官方说明书指出，macOS和iPadOS使用该集线器的两个HDMI时，两台外接屏显示相同内容。Windows也受DP版本与DSC支持限制：DP 1.4支持DSC时说明书列出双4K/60Hz；不支持DSC为双4K/30Hz；DP 1.2且无DSC时为双1080p/60Hz。想在Mac上独立扩展两块外接屏，不能只看HDMI数量，应核对电脑及连接方式。"
        },
        {
          "title": "04｜100W输入不是给电脑的100W",
          "body": "两款产品PD输入上限100W，集线器自身消耗15W，电脑可获得的最高输出为85W。A210B说明书建议需要65W的电脑配用80W PD充电器（65+15W）。实际充电取决于电脑受电能力、适配器和线材。使用65W充电器不意味着经集线器后电脑一定获得65W。充电器及PD线材需另购。"
        },
        {
          "title": "05｜3,000日元差价是否值得",
          "body": "日本官网普通标价：332黑色2,990日元，Nano灰色5,990日元。多花3,000日元可增加一个HDMI、读卡槽及更高的数据接口速率上限，但重量增加约59g。若332已有足够接口，不必增加开支。如果需要读卡、4K/60Hz或双HDMI，应在确认电脑兼容条件后考虑Nano。"
        },
        {
          "title": "06｜下单前明确每个USB-C的用途",
          "body": "电脑数据专用USB-C不能输出视频。集线器PD输入专用口不传输数据，其他USB-A/C口是数据口，不用于视频输出或设备充电。先列出外设及所需接口，再核对A210B说明书中的系统支持（Windows 10及以上、macOS 14及以上、Chrome OS）。"
        }
      ],
      "overviewTitle": "本文介绍的型号",
      "comparisonTable": {
        "title": "日本官网普通含税标价及规格",
        "headers": [
          "项目",
          "Anker 332",
          "Anker Nano 8-in-1"
        ],
        "rows": [
          [
            "普通标价",
            "2,990日元（黑色）",
            "5,990日元（灰色）"
          ],
          [
            "重量及尺寸",
            "约50g，122×41×12mm",
            "约109g，140×48×15mm"
          ],
          [
            "HDMI",
            "1个，最高4K/30Hz",
            "2个，最高4K/60Hz（取决于电脑）"
          ],
          [
            "USB数据",
            "USB-A×2、USB-C×1，最高5Gbps",
            "USB-A×2、USB-C×1，最高10Gbps"
          ],
          [
            "PD直通供电",
            "输入100W，电脑最高85W",
            "输入100W，电脑最高85W"
          ],
          [
            "读卡及网口",
            "无SD/microSD、无网口",
            "SD/microSD，无网口"
          ]
        ]
      },
      "picksTitle": "产品详情",
      "pickFeaturesLabel": "主要规格与优势",
      "pickRecommendedLabel": "适合人群",
      "pickCautionLabel": "不适合的人与注意事项",
      "picks": [
        {
          "slug": "anker-332-a8355-new",
          "name": "Anker 332 USB-C 集线器（5合1）",
          "shortLabel": "轻量单屏方案",
          "tagline": "约50g，将一个外接屏和基本USB设备集中连接。",
          "priceGuide": "2,990日元",
          "tags": [
            "轻量单屏方案"
          ],
          "features": [
            "A8355011（黑色）",
            "USB数据最高5Gbps、HDMI最高4K/30Hz",
            "PD输入100W，电脑最高85W"
          ],
          "recommendedFor": [
            "主要使用一台外接显示器、键盘与鼠标的人",
            "看重便携和预算的人"
          ],
          "cautions": [
            "需要4K/60Hz或两个HDMI不合适",
            "无SD/microSD和网口",
            "数据USB-C不支持视频输出"
          ],
          "linkLabel": "查看详情"
        },
        {
          "slug": "anker-nano-a210b-new",
          "name": "Anker Nano USB-C 集线器（8合1，Dual Display）",
          "shortLabel": "读卡与双HDMI",
          "tagline": "约109g，提供更高速率的数据口及内置读卡槽。",
          "priceGuide": "5,990日元",
          "tags": [
            "读卡与双HDMI"
          ],
          "features": [
            "A210BNA1（灰色）",
            "数据接口最高10Gbps、两个HDMI最高4K/60Hz（有条件）",
            "SD/microSD、PD输入100W、电脑最高85W"
          ],
          "recommendedFor": [
            "需要导入相机存储卡数据的人",
            "已确认Windows多屏兼容性的人"
          ],
          "cautions": [
            "需要Mac/iPad通过本机连接两个独立外接屏的人不适合",
            "没有有线网口",
            "分辨率与刷新率取决于电脑和显示器规格"
          ],
          "linkLabel": "查看详情"
        }
      ],
      "recommendedTitle": "本文适合的读者",
      "recommendedFor": [
        "主要使用一台外接显示器、键盘与鼠标的人",
        "需要导入相机存储卡数据的人"
      ],
      "summary": "基础连接、便携性优先选332；需要读卡、更高数据速率上限或双HDMI时考虑Nano。电脑的显示输出条件及供电需求比接口数量更重要。",
      "note": "2026年12月25日（日本时间）核对的日本官网普通含税标价，不含运费。本文不采用乐天限时折扣价。实时价格、颜色与库存请以销售页面为准。",
      "ctaLabel": "查看详情"
    }
  }
};
const trialSources: Record<string,Record<Locale,string>> = {
  "https://www.switchbot.jp/products/switchbot-meter-plus": {
    "ja": "温湿度計プラス｜公式仕様・販売",
    "en": "Meter Plus | Japanese product specifications",
    "ko": "온습도계 플러스 | 일본 공식 사양",
    "zh": "温湿度计 Plus｜日本官网规格"
  },
  "https://www.switchbot.jp/products/switchbot-co2-meter": {
    "ja": "CO₂センサー｜公式仕様・販売",
    "en": "CO₂ Monitor | Japanese product specifications",
    "ko": "CO₂ 센서 | 일본 공식 사양",
    "zh": "CO₂ 传感器｜日本官网规格"
  },
  "https://support.switch-bot.com/hc/ja/articles/26502008033303": {
    "ja": "メーカーサポート｜CO₂測定間隔と給電モード",
    "en": "Manufacturer support | CO₂ sampling intervals",
    "ko": "제조사 지원 | CO₂ 측정 간격",
    "zh": "官方支持｜CO₂ 采样间隔"
  },
  "https://support.switch-bot.com/hc/ja/articles/26500977424535-CO2%E3%82%BB%E3%83%B3%E3%82%B5%E3%83%BC-%E6%B8%A9%E6%B9%BF%E5%BA%A6%E8%A8%88-%E7%94%A8%E3%81%AE%E9%9B%BB%E6%B1%A0%E3%81%A8%E5%85%85%E9%9B%BB%E3%82%A2%E3%83%80%E3%83%97%E3%82%BF%E3%83%BC": {
    "ja": "メーカーサポート｜電池・USB給電・付属品",
    "en": "Manufacturer support | Power and batteries",
    "ko": "제조사 지원 | 전원 및 배터리",
    "zh": "官方支持｜供电与电池"
  },
  "https://support.switch-bot.com/hc/ja/articles/26500991854487": {
    "ja": "メーカーサポート｜CO₂校正",
    "en": "Manufacturer support | CO₂ calibration",
    "ko": "제조사 지원 | CO₂ 보정",
    "zh": "官方支持｜CO₂ 校准"
  },
  "https://www.ankerjapan.com/products/a8355": {
    "ja": "Anker 332｜メーカー公式仕様・通常表示価格",
    "en": "Anker 332 | Official Japanese specifications and price",
    "ko": "Anker 332 | 일본 공식 사양 및 가격",
    "zh": "Anker 332｜日本官网规格及价格"
  },
  "https://www.ankerjapan.com/products/a210b": {
    "ja": "Anker Nano 8-in-1｜メーカー公式仕様・通常表示価格",
    "en": "Anker Nano | Official Japanese specifications and price",
    "ko": "Anker Nano | 일본 공식 사양 및 가격",
    "zh": "Anker Nano｜日本官网规格及价格"
  },
  "https://lp.ankerjapan.com/hubfs/aoos/manual/A210BManual.pdf": {
    "ja": "A210B公式説明書｜映像出力・対応OS・PD（PDF）",
    "en": "A210B manual | Display modes, OS and PD (PDF)",
    "ko": "A210B 공식 설명서 | 화면 출력·OS·PD(PDF)",
    "zh": "A210B 官方说明书｜显示与系统及供电（PDF）"
  },
  "https://item.rakuten.co.jp/anker/a8355/": {
    "ja": "アンカー・ダイレクト楽天市場店｜A8355",
    "en": "Anker Direct on Rakuten | A8355",
    "ko": "Anker Direct 라쿠텐점 | A8355",
    "zh": "Anker Direct 乐天店｜A8355"
  },
  "https://item.rakuten.co.jp/anker/a210b/": {
    "ja": "アンカー・ダイレクト楽天市場店｜A210B",
    "en": "Anker Direct on Rakuten | A210B",
    "ko": "Anker Direct 라쿠텐점 | A210B",
    "zh": "Anker Direct 乐天店｜A210B"
  }
};
export function trialSourceLabel(url:string,locale:Locale,original:string){return trialSources[url]?.[locale]??original;}
