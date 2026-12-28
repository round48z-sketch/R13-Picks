import type { Locale } from "@/content/i18n/config";

export type StaticPageCopy = {
  title: string;
  description: string;
  label: string;
  heading: string;
  paragraphs: string[];
  sections?: { title: string; body: string | string[] }[];
  resourceLinks?: { label: string; url: string }[];
};

export const aboutPages: Record<Locale, StaticPageCopy> = {
  ja: {
    title: "R13 Picksについて",
    description:
      "R13 Picksは、暮らしに馴染むモノを紹介するメディアです。選ぶ基準と、サイトの考え方をご紹介します。",
    label: "About",
    heading: "R13 Picksについて",
    paragraphs: [
      "R13 Picksは、毎日の暮らしに馴染むモノだけを紹介するメディアです。新しいものを追うことより、手元に残る道具を静かに選ぶことを大切にしています。",
    ],
    sections: [
      {
        "title": "運営とお問い合わせ",
        "body": "運営：R13 Picks。製品選びの参考になる情報を日本語・英語・韓国語・簡体字中国語で届けるメディアです。記事の誤りや掲載内容に関するご指摘は、お問い合わせページまたは r13picks@gmail.com へお寄せください。"
      },
      {
        "title": "編集方針と商品選定",
        "body": "日常の使い方に合うか、価格と仕様のバランス、制約や維持費、他製品との違いを重視します。広告報酬だけを理由に掲載する商品を決めません。紹介に適さない場合は購入リンクを停止することがあります。"
      },
      {
        "title": "調査方法と画像",
        "body": "メーカーの仕様・取扱説明書、正規販売元の情報などを参照し、確認日と情報源を示す方針です。記事が実機確認や使用体験を示していない場合は、公開情報に基づく紹介・編集上の判断であり、実測や試用による評価ではありません。生成したイメージ写真は実物であると誤認させないよう区別し、商品広告には許諾を確認した正式素材を用います。"
      },
      {
        "title": "生成AIの利用と公開前確認",
        "body": "調査資料の整理、原稿の下書き、翻訳、イメージ写真の制作などに生成AIを補助的に利用しています。AIの出力をそのまま商品情報や事実として扱わず、一次情報を参照し、公開前に運営者が内容の校正と事実確認を行うことを方針とします。実物ではない画像は区別し、確認できない体験・評価は掲載しません。"
      },
      {
        "title": "訂正と更新",
        "body": "仕様・価格・在庫、広告の条件は変わることがあります。誤りのご連絡を受けた場合は内容を確認し、必要な訂正・購入リンク停止を行います。確認していない事実や体験は掲載しません。"
      },
      {
        "title": "広告について",
        "body": "A8.net、もしもアフィリエイトなどの広告を掲載し、リンク経由の購入により報酬を受け取る場合があります。対象記事には広告の表示を設けています。詳しくは広告・アフィリエイトについてをご覧ください。"
      }
    ],
  },
  en: {
    title: "About R13 Picks",
    description:
      "R13 Picks introduces products that settle into everyday life. Learn how we choose what to feature.",
    label: "About",
    heading: "About R13 Picks",
    paragraphs: [
      "R13 Picks is a media site that features only products that settle into daily life. Rather than chasing what is new, we quietly choose tools worth keeping.",
    ],
    sections: [
      {
        "title": "Publisher and contact",
        "body": "R13 Picks publishes buying guides in Japanese, English, Korean and Simplified Chinese. Send corrections or questions through the contact page or to r13picks@gmail.com."
      },
      {
        "title": "Editorial and product selection policy",
        "body": "We consider daily use, price relative to specifications, limitations, ongoing costs and differences from other products. Affiliate commission alone does not determine selection. Purchase links may be paused when they are unsuitable."
      },
      {
        "title": "Research method and images",
        "body": "Our policy is to consult manufacturer specifications and manuals, authorized sellers, and other primary information, noting sources and review dates. Unless an article explicitly describes hands-on use, it is an editorial assessment based on published information, not a performance test or first-hand review. Generated concept images should be distinguished from real product photographs; advertising materials require confirmed permission."
      },
      {
        "title": "Generative AI and pre-publication review",
        "body": "Generative AI assists research organization, drafting, translation and conceptual imagery. Our policy is not to treat AI output as verified product information or fact: consult primary sources and require the publisher to proofread and check facts before publication. Distinguish conceptual images from actual products, and do not publish unverified experiences or assessments."
      },
      {
        "title": "Corrections and updates",
        "body": "Specifications, prices, availability and advertising terms may change. When an issue is reported, we review it and make appropriate corrections or pause purchase links. We do not invent facts or experience."
      },
      {
        "title": "Advertising",
        "body": "R13 Picks uses services such as A8.net and Moshimo Affiliate, and may earn a commission when a purchase results from a link. Relevant articles carry an advertising disclosure. See Advertising & Affiliates."
      }
    ],
  },
  ko: {
    title: "R13 Picks 소개",
    description:
      "R13 Picks는 일상에 자연스럽게 어울리는 제품을 소개하는 미디어입니다. 선정 기준과 사이트 운영 방식을 안내합니다.",
    label: "About",
    heading: "R13 Picks 소개",
    paragraphs: [
      "R13 Picks는 매일의 생활에 자연스럽게 어울리는 제품만 소개하는 미디어입니다. 새로운 것을 쫓기보다, 오래 곁에 두고 싶은 도구를 조용히 고르는 것을 중요하게 생각합니다.",
    ],
    sections: [
      {
        "title": "운영 및 문의",
        "body": "R13 Picks는 일본어·영어·한국어·중국어 간체로 제품 선택 정보를 제공합니다. 기사 오류나 문의 사항은 문의 페이지 또는 r13picks@gmail.com으로 알려 주세요."
      },
      {
        "title": "편집 및 상품 선정 기준",
        "body": "일상에서의 적합성, 가격과 사양의 균형, 제약과 유지 비용, 다른 제품과의 차이를 중시합니다. 제휴 수수료만으로 제품을 선정하지 않으며 적합하지 않은 구매 링크는 중단할 수 있습니다."
      },
      {
        "title": "조사 방법과 이미지",
        "body": "제조사 사양과 사용 설명서, 공식 판매처 등 1차 정보를 참고하고 출처와 확인 날짜를 표시하는 방침입니다. 실사용 사실을 명시하지 않은 기사는 공개 정보에 따른 편집상 판단이며 실측 리뷰가 아닙니다. 생성된 이미지와 실제 상품 사진을 구분하며 광고 소재의 이용 허락을 확인합니다."
      },
      {
        "title": "생성형 AI 활용 및 공개 전 검토",
        "body": "자료 정리, 초안 작성, 번역, 콘셉트 이미지 제작 등에 생성형 AI를 보조적으로 활용합니다. AI 출력 자체를 검증된 제품 정보나 사실로 취급하지 않고, 1차 자료를 참고하며 공개 전에 운영자가 교정하고 사실을 확인하는 것을 원칙으로 합니다. 실제 제품과 다른 콘셉트 이미지를 구분하고 확인되지 않은 체험이나 평가는 게재하지 않습니다."
      },
      {
        "title": "정정 및 업데이트",
        "body": "제품 사양·가격·재고·광고 조건은 변동될 수 있습니다. 오류가 제보되면 확인 후 필요한 정정 또는 구매 링크 중단을 진행합니다. 확인하지 않은 사실이나 체험을 지어내지 않습니다."
      },
      {
        "title": "광고",
        "body": "A8.net, Moshimo Affiliate 등의 제휴 서비스를 사용하며 링크를 통한 구매가 이루어지면 수수료를 받을 수 있습니다. 해당 기사에는 광고 표시를 제공하며 자세한 내용은 광고·제휴 안내를 확인해 주세요."
      }
    ],
  },
  zh: {
    title: "关于 R13 Picks",
    description: "R13 Picks 介绍融入日常生活的产品。在这里了解我们的选品标准与站点理念。",
    label: "About",
    heading: "关于 R13 Picks",
    paragraphs: [
      "R13 Picks 是只介绍融入日常生活之物的媒体。比起追逐新品，我们更重视安静地挑选愿意长期留在身边的工具。",
    ],
    sections: [
      {
        "title": "运营及联系",
        "body": "R13 Picks以日语、英语、韩语和简体中文提供产品选购信息。如有文章错误或其他疑问，请通过联系页面或 r13picks@gmail.com 告知我们。"
      },
      {
        "title": "编辑方针和选品标准",
        "body": "重视日常适用性、价格与规格的平衡、使用限制和维护费用及产品差异。不仅凭联盟佣金决定选品。不适合继续展示的购买链接可能暂停。"
      },
      {
        "title": "调研方法与图片",
        "body": "参考厂商技术规格、使用说明、正规销售方等一手信息，并尽量注明来源和核实日期。未明确说明实际使用的文章属于基于公开信息的编辑分析，并非实测或试用评价。生成的概念图片与实物商品照片应加以区分，广告素材需确认使用许可。"
      },
      {
        "title": "生成式 AI 的使用与发布前审核",
        "body": "我们在整理资料、撰写初稿、翻译和制作概念图片等过程中使用生成式 AI 辅助。编辑原则是不将 AI 的输出直接视为经核实的产品信息或事实，而是查阅一手资料，并要求运营者在发布前校对和核实事实。概念图片与真实商品照片应加以区分，不发布未经核实的体验或评价。"
      },
      {
        "title": "更正和更新",
        "body": "规格、价格、库存、广告条件可能变化。收到错误反馈后会核实并进行必要更正或暂停购买链接。不会虚构事实或体验。"
      },
      {
        "title": "广告",
        "body": "本站使用A8.net、Moshimo Affiliate等联盟服务，并可能在通过链接产生购买时获得佣金。相关内容设有广告标记，详情请查看广告与联盟说明。"
      }
    ],
  },
};

export const contactPages: Record<Locale, StaticPageCopy> = {
  ja: {
    title: "お問い合わせ",
    description: "R13 Picksへのご意見、掲載に関するご相談はこちらからご連絡ください。",
    label: "Contact",
    heading: "お問い合わせ",
    paragraphs: [
      "サイトに関するご意見、記事内容についてのご質問、掲載に関するご相談は、下記フォームよりお問い合わせください。",
    ],
  },
  en: {
    title: "Contact",
    description: "Send feedback or inquiries about R13 Picks and product features.",
    label: "Contact",
    heading: "Contact",
    paragraphs: [
      "For feedback about the site, questions about articles, or inquiries about featuring products, please use the form below.",
    ],
  },
  ko: {
    title: "문의하기",
    description: "R13 Picks에 대한 의견이나 게재 관련 문의는 여기에서 연락해 주세요.",
    label: "Contact",
    heading: "문의하기",
    paragraphs: [
      "사이트에 대한 의견, 기사 내용에 대한 질문, 게재 관련 상담은 아래 양식으로 문의해 주세요.",
    ],
  },
  zh: {
    title: "联系我们",
    description: "如对 R13 Picks 有意见，或希望咨询刊载相关事项，请通过此页联系我们。",
    label: "Contact",
    heading: "联系我们",
    paragraphs: [
      "关于网站的意见、文章内容的问题，或刊载相关咨询，请通过下方表单联系我们。",
    ],
  },
};

export const affiliatePages: Record<Locale, StaticPageCopy> = {
  ja: {
    title: "広告・アフィリエイトについて",
    description:
      "R13 Picksの広告掲載とアフィリエイトプログラムについての説明です。記事にはPR表記を表示しています。",
    label: "Disclosure",
    heading: "広告・アフィリエイトについて",
    paragraphs: [
      "R13 Picksは、コンテンツを無料でお届けするために、アフィリエイト広告を利用しています。",
    ],
    sections: [
      {
        title: "アフィリエイト広告",
        body: [
          "当サイトでは、A8.net、もしもアフィリエイトなどのアフィリエイトサービスを利用しています。商品リンク経由で購入された場合、当サイトが紹介料を受け取ることがあります。",
          "楽天市場の商品リンクには、もしもアフィリエイトを経由した楽天アフィリエイトのリンクを使用しています。",
        ],
      },
      {
        title: "記事の選定について",
        body: "紹介する商品は、編集部の視点で選んでいます。報酬の有無だけで掲載を決めることはありません。",
      },
      {
        title: "お問い合わせ",
        body: "広告掲載や記事内容についてのご質問は、お問い合わせページよりご連絡ください。",
      },
    ],
  },
  en: {
    title: "Advertising & Affiliates",
    description:
      "How R13 Picks uses advertising and affiliate programs. PR labels appear on relevant articles.",
    label: "Disclosure",
    heading: "Advertising & Affiliates",
    paragraphs: [
      "R13 Picks uses affiliate advertising so we can offer content free of charge.",
    ],
    sections: [
      {
        title: "Affiliate advertising",
        body: [
          "This site uses affiliate services such as A8.net and Moshimo Affiliate. If a purchase is made through a product link, this site may earn a commission.",
          "Product links to Rakuten Ichiba are Rakuten affiliate links provided through Moshimo Affiliate.",
        ],
      },
      {
        title: "How we select products",
        body: "We choose products from an editorial perspective. We never decide what to feature based on compensation alone.",
      },
      {
        title: "Contact",
        body: "For questions about advertising or article content, please use the contact page.",
      },
    ],
  },
  ko: {
    title: "광고·제휴 안내",
    description:
      "R13 Picks의 광고 게재와 제휴 프로그램에 대한 설명입니다. 관련 기사에는 PR 표기를 표시합니다.",
    label: "Disclosure",
    heading: "광고·제휴 안내",
    paragraphs: [
      "R13 Picks는 콘텐츠를 무료로 제공하기 위해 제휴 광고를 이용합니다.",
    ],
    sections: [
      {
        title: "제휴 광고",
        body: [
          "본 사이트는 A8.net, 모시모 어필리에이트(もしもアフィリエイト) 등의 제휴 서비스를 이용합니다. 제품 링크를 통해 구매가 이루어지면 본 사이트가 소개 수수료를 받을 수 있습니다.",
          "라쿠텐 시장(Rakuten Ichiba)의 제품 링크에는 모시모 어필리에이트를 경유한 라쿠텐 제휴 링크를 사용합니다.",
        ],
      },
      {
        title: "기사 선정에 대하여",
        body: "소개 제품은 편집부의 관점으로 고릅니다. 보상 여부만으로 게재를 결정하지 않습니다.",
      },
      {
        title: "문의",
        body: "광고 게재나 기사 내용에 대한 질문은 문의 페이지로 연락해 주세요.",
      },
    ],
  },
  zh: {
    title: "广告与联盟说明",
    description: "说明 R13 Picks 的广告刊载与联盟计划。相关文章会显示 PR 标注。",
    label: "Disclosure",
    heading: "广告与联盟说明",
    paragraphs: [
      "为了免费提供内容，R13 Picks 会使用联盟广告。",
    ],
    sections: [
      {
        title: "联盟广告",
        body: [
          "本站使用 A8.net、Moshimo Affiliate（もしもアフィリエイト）等联盟服务。通过商品链接产生购买时，本站可能获得介绍佣金。",
          "乐天市场（Rakuten Ichiba）的商品链接使用经由 Moshimo Affiliate 提供的乐天联盟链接。",
        ],
      },
      {
        title: "关于选品",
        body: "介绍商品由编辑视角挑选。我们不会仅因是否有报酬决定刊载。",
      },
      {
        title: "联系我们",
        body: "关于广告刊载或文章内容的问题，请通过联系页面与我们联络。",
      },
    ],
  },
};

export const privacyPages: Record<Locale, StaticPageCopy> = {
  ja: {
    title: "プライバシーポリシー",
    description: "R13 Picksの個人情報の取り扱い、Cookie、アクセス解析、広告に関する方針です。",
    label: "Privacy",
    heading: "プライバシーポリシー",
    paragraphs: [
      "R13 Picks（以下「当サイト」）は、ご利用にあたって取得する情報の取り扱いを、以下のとおり定めます。",
    ],
    resourceLinks: [
      {
        "label": "Googleによるデータ利用",
        "url": "https://policies.google.com/technologies/partner-sites"
      },
      {
        "label": "Google広告設定",
        "url": "https://myadcenter.google.com/"
      },
      {
        "label": "Google Analyticsオプトアウト",
        "url": "https://tools.google.com/dlpage/gaoptout"
      },
      {
        "label": "Web3Formsの情報取り扱い",
        "url": "https://docs.web3forms.com/getting-started/faq"
      }
    ],
    sections: [
      {
        "title": "お問い合わせ情報の取り扱い",
        "body": "お問い合わせフォームにご入力いただいた氏名・メールアドレス・内容は、回答や必要な連絡のために利用します。フォーム送信時は外部フォーム配信サービスWeb3Formsに送信されます。個人情報や機密情報を必要以上に記入しないようお願いします。メールでのお問い合わせも受け付けます。"
      },
      {
        "title": "Google Analyticsとアクセス解析",
        "body": "当サイトはGoogle Analytics 4を利用して、ページ閲覧や購入リンクへの移動などの利用状況を把握し、サイト改善に役立てます。GoogleはCookie等の識別子、ブラウザー・端末の情報、利用行動などを処理することがあります。これらは氏名等で利用者を識別する目的ではありませんが、すべての情報が匿名であるとは限りません。"
      },
      {
        "title": "Google AdSenseと広告",
        "body": "Google AdSenseの審査・導入のためのコードを設置しています。Googleやそのパートナーが広告の表示・測定や不正対策等のためCookie、ウェブビーコン、IPアドレスなどを利用する場合があります。広告が表示されない場合でもタグが読み込まれることがあります。第三者であるGoogleや広告配信事業者は、当サイトや他のサイトへの過去のアクセス情報に基づいて広告を表示するためCookie等を利用する場合があります。Googleの広告Cookieにより、Googleとそのパートナーが利用状況に応じた広告を配信することがあります。広告配信を行う場合は、必要な地域で適切な同意手段を整える方針です。"
      },
      {
        "title": "アフィリエイト広告と外部サイト",
        "body": "A8.net、もしもアフィリエイトなどの広告を利用します。広告素材の表示や広告リンクのクリック時に、広告事業者がCookie等を利用して、広告の表示や購入の経路を記録する場合があります。リンク先の販売サイトの個人情報の取り扱いは各サイトの方針をご覧ください。"
      },
      {
        "title": "Cookieと利用者の選択",
        "body": "Cookieの削除・制限はお使いのブラウザーの設定で行えます。Googleの広告設定ではパーソナライズド広告について選択でき、Google Analytics オプトアウト アドオンも利用できます。Cookieの制限だけですべてのデータ処理が止まるとは限りません。"
      },
      {
        "title": "お問い合わせ",
        "body": "本ポリシーに関するご質問や情報の取り扱いに関するご相談は、お問い合わせページまたは r13picks@gmail.com までご連絡ください。"
      }
    ],
  },
  en: {
    title: "Privacy Policy",
    description:
      "How R13 Picks handles personal information, cookies, analytics, and advertising.",
    label: "Privacy",
    heading: "Privacy Policy",
    paragraphs: [
      "R13 Picks (the “Site”) sets out how information collected through use of the Site is handled as follows.",
    ],
    resourceLinks: [
      {
        "label": "How Google uses data",
        "url": "https://policies.google.com/technologies/partner-sites"
      },
      {
        "label": "Google Ads settings",
        "url": "https://myadcenter.google.com/"
      },
      {
        "label": "Google Analytics opt-out",
        "url": "https://tools.google.com/dlpage/gaoptout"
      },
      {
        "label": "Web3Forms data handling",
        "url": "https://docs.web3forms.com/getting-started/faq"
      }
    ],
    sections: [
      {
        "title": "Contact information",
        "body": "Names, email addresses and messages submitted through the contact form are used to respond and communicate as necessary. Form submissions are sent to the external processing service Web3Forms. Please do not include unnecessary personal or confidential information. You may also contact us by email."
      },
      {
        "title": "Google Analytics",
        "body": "The site uses Google Analytics 4 to understand page usage and interactions such as visits to purchase links, to improve the site. Google may process identifiers such as cookies, browser and device details, and usage activity. The aim is not to identify users by name; not all information is necessarily anonymous."
      },
      {
        "title": "Google AdSense and advertising",
        "body": "AdSense code is present for review and setup. Google and its partners may use cookies, web beacons, IP addresses or similar information for ad delivery, measurement and fraud prevention. Tags may load even when ads are not displayed. Third-party vendors, including Google, may use cookies or similar technologies to serve ads based on earlier visits to this or other websites. Google advertising cookies can help Google and its partners select ads in light of browsing activity. If advertising is served, our policy is to implement appropriate consent mechanisms in regions where required."
      },
      {
        "title": "Affiliate advertising and external sites",
        "body": "The site uses affiliate services such as A8.net and Moshimo Affiliate. Advertising providers may use cookies and other technologies to record ad impressions and purchase paths after link clicks. External sellers have their own privacy policies."
      },
      {
        "title": "Cookie and user choices",
        "body": "You can delete or restrict cookies in your browser. Google Ads settings allow choices regarding personalized advertising, and Google's Analytics opt-out browser add-on is available. Cookie restrictions alone may not stop all processing."
      },
      {
        "title": "Contact",
        "body": "For questions about this policy or information handling, use the contact page or email r13picks@gmail.com."
      }
    ],
  },
  ko: {
    title: "개인정보 처리방침",
    description: "R13 Picks의 개인정보 처리, Cookie, 접속 분석, 광고에 관한 방침입니다.",
    label: "Privacy",
    heading: "개인정보 처리방침",
    paragraphs: [
      "R13 Picks(이하 “본 사이트”)는 이용 과정에서 취득하는 정보의 처리를 다음과 같이 정합니다.",
    ],
    resourceLinks: [
      {
        "label": "Google 데이터 이용 방법",
        "url": "https://policies.google.com/technologies/partner-sites"
      },
      {
        "label": "Google 광고 설정",
        "url": "https://myadcenter.google.com/"
      },
      {
        "label": "Google Analytics 차단 기능",
        "url": "https://tools.google.com/dlpage/gaoptout"
      },
      {
        "label": "Web3Forms 정보 처리",
        "url": "https://docs.web3forms.com/getting-started/faq"
      }
    ],
    sections: [
      {
        "title": "문의 정보 처리",
        "body": "문의 양식에 입력한 성명·이메일·메시지는 답변 및 필요한 연락에 사용합니다. 양식 제출 시 외부 처리 서비스 Web3Forms로 전송됩니다. 불필요한 개인정보나 기밀정보를 입력하지 마세요. 이메일 문의도 가능합니다."
      },
      {
        "title": "Google Analytics",
        "body": "본 사이트는 Google Analytics 4를 통해 페이지 이용 및 구매 링크 이동 등의 이용 현황을 파악하고 사이트 개선에 활용합니다. Google은 쿠키 등의 식별자, 브라우저 및 기기 정보, 이용 활동 등을 처리할 수 있습니다. 이름으로 개인을 식별할 목적은 없지만 모든 정보가 익명인 것은 아닐 수 있습니다."
      },
      {
        "title": "Google AdSense 및 광고",
        "body": "Google AdSense 심사와 도입을 위한 코드가 설치되어 있습니다. Google 및 파트너는 광고 표시·측정·부정행위 예방 등을 위해 쿠키, 웹 비콘, IP 주소 등을 사용할 수 있습니다. 광고가 표시되지 않아도 태그가 로드될 수 있습니다. Google을 포함한 제3자 광고 제공업체는 이 사이트 또는 다른 웹사이트의 이전 방문에 기반하여 광고를 제공하기 위해 쿠키 등을 사용할 수 있습니다. Google 광고 쿠키를 통해 Google과 파트너가 방문 활동에 맞는 광고를 제공할 수 있습니다. 광고를 송출할 경우 필요한 지역에서는 적절한 동의 수단을 마련하는 방침입니다."
      },
      {
        "title": "제휴 광고 및 외부 사이트",
        "body": "A8.net, Moshimo Affiliate 등의 제휴 광고를 이용합니다. 광고 사업자는 쿠키 등을 통해 광고 표시 또는 클릭 후 구매 경로를 기록할 수 있습니다. 외부 판매처의 개인정보 처리는 해당 사이트의 방침을 확인해 주세요."
      },
      {
        "title": "쿠키와 이용자의 선택",
        "body": "브라우저 설정에서 쿠키 삭제 및 제한이 가능합니다. Google 광고 설정에서 맞춤 광고를 선택할 수 있고 Google Analytics 차단 브라우저 부가 기능도 사용할 수 있습니다. 쿠키 제한만으로 모든 정보 처리가 중지되는 것은 아닙니다."
      },
      {
        "title": "문의",
        "body": "본 방침 또는 정보 처리에 관한 문의는 문의 페이지 또는 r13picks@gmail.com으로 연락해 주세요."
      }
    ],
  },
  zh: {
    title: "隐私政策",
    description: "说明 R13 Picks 如何处理个人信息、Cookie、访问分析与广告。",
    label: "Privacy",
    heading: "隐私政策",
    paragraphs: [
      "R13 Picks（以下简称“本站”）就使用本站过程中取得信息的处理方式，规定如下。",
    ],
    resourceLinks: [
      {
        "label": "Google如何使用数据",
        "url": "https://policies.google.com/technologies/partner-sites"
      },
      {
        "label": "Google广告设置",
        "url": "https://myadcenter.google.com/"
      },
      {
        "label": "Google Analytics退出插件",
        "url": "https://tools.google.com/dlpage/gaoptout"
      },
      {
        "label": "Web3Forms信息处理",
        "url": "https://docs.web3forms.com/getting-started/faq"
      }
    ],
    sections: [
      {
        "title": "联系信息的处理",
        "body": "联系表单中的姓名、邮箱及留言用于回复及必要联系。提交表单时信息会发送至外部处理服务Web3Forms。请勿填写不必要的个人信息或保密信息。也可以通过电子邮件联系我们。"
      },
      {
        "title": "Google Analytics",
        "body": "本站使用Google Analytics 4了解页面访问及前往购买链接等互动情况，以改善网站。Google可能处理Cookie等标识符、浏览器和设备信息及使用活动。目的不是通过姓名识别用户，但并非所有信息都一定是匿名的。"
      },
      {
        "title": "Google AdSense与广告",
        "body": "本站设有用于Google AdSense审核及配置的代码。Google及其合作伙伴可能使用Cookie、网页信标、IP地址等用于广告投放、衡量及防范无效流量。即使未展示广告，标签也可能加载。包括Google在内的第三方广告服务商可能使用Cookie等技术，依据用户此前访问本站或其他网站的情况投放广告。Google广告Cookie可能帮助Google及合作伙伴根据浏览活动选择广告。实际投放广告时，方针是在有要求的地区建立适当的同意机制。"
      },
      {
        "title": "联盟广告和外部网站",
        "body": "本站使用A8.net、Moshimo Affiliate等联盟广告服务。广告服务方可能利用Cookie等技术记录广告展示或点击后的购买路径。外部销售网站处理个人信息的方式请参阅其自身政策。"
      },
      {
        "title": "Cookie和用户选择",
        "body": "可在浏览器设置中删除或限制Cookie。Google广告设置可选择个性化广告相关选项，也可使用Google Analytics退出浏览器插件。限制Cookie并不一定能停止所有数据处理。"
      },
      {
        "title": "联系我们",
        "body": "如对本政策或信息处理有疑问，请通过联系页面或发送邮件至 r13picks@gmail.com。"
      }
    ],
  },
};
