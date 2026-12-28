import type { Locale } from "@/content/i18n/config";

// Editorial concept photography only. These are not pictures of listed products.
const photos: Record<string, { src: string; width: number; height: number; position: string; alt: Record<Locale, string> }> = {
  "wireless-earbuds-under-10000": {
    "src": "/images/articles/guide-editorial/wireless-earbuds-under-10000.jpg",
    "width": 1599,
    "height": 900,
    "position": "54% center",
    "alt": {
      "ja": "架空の黒いワイヤレスイヤホンとケース",
      "en": "Fictional black wireless earbuds and charging case",
      "ko": "가상의 검은 무선 이어폰과 케이스",
      "zh": "虚构的黑色无线耳机及充电盒"
    }
  },
  "desk-setup-5-picks": {
    "src": "/images/articles/guide-editorial/desk-setup-5-picks.jpg",
    "width": 1599,
    "height": 900,
    "position": "70% center",
    "alt": {
      "ja": "架空の黒いデスクとチェアの書斎",
      "en": "Fictional dark workspace with desk and chair",
      "ko": "가상의 검은 책상과 의자가 놓인 작업 공간",
      "zh": "虚构的黑色书桌和座椅"
    }
  },
  "mens-watch-recommendations-10": {
    "src": "/images/articles/guide-editorial/mens-watch-recommendations-10.jpg",
    "width": 1599,
    "height": 900,
    "position": "53% center",
    "alt": {
      "ja": "架空の黒い腕時計",
      "en": "Fictional black wristwatches",
      "ko": "가상의 검은 손목시계",
      "zh": "虚构的黑色腕表"
    }
  },
  "travel-usb-c-charger-recommendations-7": {
    "src": "/images/articles/guide-editorial/travel-usb-c-charger-recommendations-7.jpg",
    "width": 1599,
    "height": 900,
    "position": "53% center",
    "alt": {
      "ja": "旅先の架空の充電器とケーブル",
      "en": "Fictional travel charger and cable",
      "ko": "여행지의 가상 충전기와 케이블",
      "zh": "虚构的旅行充电器和电缆"
    }
  },
  "usb-c-charger-recommendations-8": {
    "src": "/images/articles/guide-editorial/usb-c-charger-recommendations-8.jpg",
    "width": 1599,
    "height": 900,
    "position": "50% center",
    "alt": {
      "ja": "サイズの異なる架空の黒い充電器",
      "en": "Fictional black chargers of varying sizes",
      "ko": "서로 다른 크기의 가상 검은 충전기",
      "zh": "大小各异的虚构黑色充电器"
    }
  },
  "65w-usb-c-charger-recommendations-5": {
    "src": "/images/articles/guide-editorial/65w-usb-c-charger-recommendations-5.jpg",
    "width": 1599,
    "height": 900,
    "position": "43% center",
    "alt": {
      "ja": "架空の黒い充電器と編み込みケーブル",
      "en": "Fictional black charger and braided cable",
      "ko": "가상의 검은 충전기와 직조 케이블",
      "zh": "虚构的黑色充电器与编织线"
    }
  },
  "work-gadgets-recommendations-10": {
    "src": "/images/articles/guide-editorial/work-gadgets-recommendations-10.jpg",
    "width": 1599,
    "height": 900,
    "position": "51% center",
    "alt": {
      "ja": "架空の黒いデスク周辺機器",
      "en": "Fictional dark desk peripherals",
      "ko": "가상의 검은 책상 주변 기기",
      "zh": "虚构的黑色桌面外设"
    }
  },
  "gadgets-under-10000-recommendations-10": {
    "src": "/images/articles/guide-editorial/gadgets-under-10000-recommendations-10.jpg",
    "width": 1599,
    "height": 900,
    "position": "57% center",
    "alt": {
      "ja": "架空の小型ガジェットとポーチ",
      "en": "Fictional compact gadgets and pouch",
      "ko": "가상의 소형 전자 기기와 파우치",
      "zh": "虚构的小型数码产品与收纳包"
    }
  },
  "black-watch-recommendations-6": {
    "src": "/images/articles/guide-editorial/black-watch-recommendations-6.jpg",
    "width": 1599,
    "height": 900,
    "position": "47% center",
    "alt": {
      "ja": "架空のオールブラック腕時計",
      "en": "Fictional all-black wristwatch",
      "ko": "가상의 올블랙 손목시계",
      "zh": "虚构的全黑腕表"
    }
  },
  "outdoor-watch-recommendations-2": {
    "src": "/images/articles/guide-editorial/outdoor-watch-recommendations-2.jpg",
    "width": 1599,
    "height": 900,
    "position": "50% center",
    "alt": {
      "ja": "岩場に置いた架空のアウトドア風腕時計",
      "en": "Fictional outdoor-style watch on rock",
      "ko": "바위 위에 놓인 가상의 아웃도어풍 손목시계",
      "zh": "置于岩石上的虚构户外风格腕表"
    }
  },
  "radio-solar-watch-recommendations-3": {
    "src": "/images/articles/guide-editorial/radio-solar-watch-recommendations-3.jpg",
    "width": 1599,
    "height": 900,
    "position": "50% center",
    "alt": {
      "ja": "窓辺の自然光と架空の腕時計",
      "en": "Fictional wristwatch in window light",
      "ko": "창가 자연광과 가상의 손목시계",
      "zh": "窗边自然光下的虚构腕表"
    }
  },
  "mens-watch-under-10000-recommendations-4": {
    "src": "/images/articles/guide-editorial/mens-watch-under-10000-recommendations-4.jpg",
    "width": 1599,
    "height": 900,
    "position": "57% center",
    "alt": {
      "ja": "デスクに置いた架空の日常用腕時計",
      "en": "Fictional everyday wristwatch on a desk",
      "ko": "책상 위의 가상 데일리 손목시계",
      "zh": "桌面上的虚构日常腕表"
    }
  },
  "silent-mouse-recommendations-5": {
    "src": "/images/articles/guide-editorial/silent-mouse-recommendations-5.jpg",
    "width": 1599,
    "height": 900,
    "position": "51% center",
    "alt": {
      "ja": "静かな書斎の架空の黒いマウス",
      "en": "Fictional black mouse in a calm workspace",
      "ko": "조용한 작업 공간의 가상 검은 마우스",
      "zh": "安静工作空间中的虚构黑色鼠标"
    }
  },
  "wired-mouse-recommendations-5": {
    "src": "/images/articles/guide-editorial/wired-mouse-recommendations-5.jpg",
    "width": 1599,
    "height": 900,
    "position": "45% center",
    "alt": {
      "ja": "架空の黒い有線マウス",
      "en": "Fictional black wired mouse",
      "ko": "가상의 검은 유선 마우스",
      "zh": "虚构的黑色有线鼠标"
    }
  },
  "mouse-recommendations-10": {
    "src": "/images/articles/guide-editorial/mouse-recommendations-10.jpg",
    "width": 1599,
    "height": 900,
    "position": "50% center",
    "alt": {
      "ja": "形状の異なる架空のマウスとトラックボール",
      "en": "Fictional mouse and trackball shapes",
      "ko": "다양한 형태의 가상 마우스와 트랙볼",
      "zh": "不同造型的虚构鼠标与轨迹球"
    }
  },
  "black-wireless-earbuds": {
    "src": "/images/articles/guide-editorial/black-wireless-earbuds.jpg",
    "width": 1599,
    "height": 900,
    "position": "61% center",
    "alt": {
      "ja": "黒いバッグに入れた架空のイヤホン",
      "en": "Fictional earbuds in a dark bag",
      "ko": "검은 가방 속 가상의 이어폰",
      "zh": "黑色包中的虚构耳机"
    }
  },
  "refurbished-laptops-5-picks": {
    "src": "/images/articles/guide-editorial/refurbished-laptops-5-picks.jpg",
    "width": 1599,
    "height": 900,
    "position": "49% center",
    "alt": {
      "ja": "黒い机の架空のノートPC",
      "en": "Fictional laptop on a dark desk",
      "ko": "검은 책상 위 가상의 노트북",
      "zh": "黑色书桌上的虚构笔记本电脑"
    }
  },
  "beauty-appliances-5-picks": {
    "src": "/images/articles/guide-editorial/beauty-appliances-5-picks.jpg",
    "width": 1599,
    "height": 900,
    "position": "51% center",
    "alt": {
      "ja": "架空の黒い美容家電を置いた洗面台",
      "en": "Fictional black beauty appliances on a vanity",
      "ko": "가상의 검은 미용 기기가 놓인 세면대",
      "zh": "摆放虚构黑色美容电器的盥洗台"
    }
  },
  "womens-watches-7-picks": {
    "src": "/images/articles/guide-editorial/womens-watches-7-picks.jpg",
    "width": 1599,
    "height": 900,
    "position": "54% center",
    "alt": {
      "ja": "架空の繊細な腕時計とベルベット",
      "en": "Fictional elegant wristwatches on velvet",
      "ko": "벨벳 위의 가상 손목시계",
      "zh": "天鹅绒上的虚构精致腕表"
    }
  }
};

export const guidePhotoCaption: Record<Locale, string> = {
  ja: "AI生成イメージ｜掲載商品の実物写真ではありません",
  en: "AI-generated illustration · Not photographs of the products listed",
  ko: "AI 생성 이미지 · 소개 제품의 실제 사진이 아닙니다",
  zh: "AI 生成示意图 · 并非所介绍商品的实物照片",
};
export const guidePhotoShortLabel: Record<Locale, string> = {
  ja: "AI生成イメージ・実物写真ではない",
  en: "AI illustration · Not product photos",
  ko: "AI 생성 이미지 · 실물 사진 아님",
  zh: "AI 生成示意图 · 非商品实拍",
};
export const guidePhotoSupplement: Record<Locale, { title: string; detail: string }> = {
  ja: { title: "掲載モデル・仕様の補足", detail: "編集部による仕様図。商品写真ではありません。" },
  en: { title: "Models and specifications", detail: "Editorial specification diagrams, not product photographs." },
  ko: { title: "소개 모델 및 사양", detail: "편집부 사양 그림이며 상품 사진이 아닙니다." },
  zh: { title: "所介绍型号与规格补充", detail: "编辑部制作的规格示意图，并非商品照片。" },
};
export function getGuideEditorialPhoto(slug: string, locale: Locale) {
  const photo = photos[slug];
  if (!photo) return undefined;
  return { src: photo.src, width: photo.width, height: photo.height,
    alt: photo.alt[locale] + " — " + guidePhotoCaption[locale], position: photo.position };
}
