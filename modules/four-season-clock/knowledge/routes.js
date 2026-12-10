'use strict';
const DATA={
  "schemaVersion": 1,
  "sources": {
    "jing": {
      "title": "灵枢经·经脉第十",
      "edition": "四库全书本卷三",
      "url": "https://zh.wikisource.org/zh-hans/靈樞經_(四庫全書本)/卷03",
      "parallel": "https://zh.wikisource.org/zh-hans/黃帝內經/靈樞第三卷",
      "scope": "十二经脉及其支行文字，非几何坐标"
    },
    "ying": {
      "title": "灵枢经·营气第十六",
      "edition": "四库全书本卷四",
      "url": "https://zh.wikisource.org/zh-hans/靈樞經_(四庫全書本)/卷04",
      "parallel": "https://zh.wikisource.org/zh-hans/黃帝內經/靈樞第四卷",
      "scope": "营气循行次序与任督相关支行，非十二时辰时间表"
    },
    "who": {
      "title": "WHO Standard Acupuncture Point Locations in the Western Pacific Region",
      "edition": "WHO 2008",
      "url": "https://library.wpro.who.int/bib/11227",
      "scope": "穴位位置标准的书目；尚未逐穴核对，不作为经脉几何证明"
    }
  },
  "channels": [
    {
      "id": "LU",
      "source": "jing",
      "locator": "肺手太阴",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "LU:01",
          "kind": "internal",
          "from": "中焦",
          "to": "肺系",
          "summary": "中焦起，下联大肠，回经胃口，过膈属肺",
          "source": "jing",
          "locator": "肺手太阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "LU:02",
          "kind": "transition",
          "from": "肺系",
          "to": "腋下",
          "summary": "由肺系出腋下",
          "source": "jing",
          "locator": "肺手太阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "LU:03",
          "kind": "external-region",
          "from": "腋下",
          "to": "拇指端",
          "summary": "上肢内侧偏前，经肘、前臂、腕与鱼际",
          "source": "jing",
          "locator": "肺手太阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "LU:04",
          "kind": "branch-region",
          "from": "腕后",
          "to": "食指端",
          "summary": "腕后另支向食指，非拇指终点直接横接",
          "source": "jing",
          "locator": "肺手太阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "LI",
      "source": "jing",
      "locator": "大肠手阳明",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "LI:01",
          "kind": "external-region",
          "from": "食指端",
          "to": "肩颈",
          "summary": "经手背、前臂外侧、肘与肩部",
          "source": "jing",
          "locator": "大肠手阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "LI:02",
          "kind": "transition",
          "from": "肩颈",
          "to": "缺盆",
          "summary": "肩部与缺盆联系",
          "source": "jing",
          "locator": "大肠手阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "LI:03",
          "kind": "internal",
          "from": "缺盆",
          "to": "大肠",
          "summary": "联肺，经膈属大肠",
          "source": "jing",
          "locator": "大肠手阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "LI:04",
          "kind": "branch-region",
          "from": "缺盆",
          "to": "鼻旁",
          "summary": "颈颊、下齿、口旁；人中左右交叉后到鼻旁",
          "source": "jing",
          "locator": "大肠手阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "ST",
      "source": "jing",
      "locator": "胃足阳明",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "ST:01",
          "kind": "mixed",
          "from": "鼻根区域",
          "to": "额颅",
          "summary": "鼻旁、上齿、口唇、下颌、耳前及发际",
          "source": "jing",
          "locator": "胃足阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "ST:02",
          "kind": "mixed",
          "from": "下颌区域",
          "to": "胃",
          "summary": "经颈与缺盆，过膈属胃络脾",
          "source": "jing",
          "locator": "胃足阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "ST:03",
          "kind": "external-region",
          "from": "缺盆",
          "to": "气街",
          "summary": "前胸腹区域向下",
          "source": "jing",
          "locator": "胃足阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "ST:04",
          "kind": "internal",
          "from": "胃口",
          "to": "气街",
          "summary": "腹内支行，与下行路线汇合",
          "source": "jing",
          "locator": "胃足阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "ST:05",
          "kind": "external-region",
          "from": "气街",
          "to": "足中趾区域",
          "summary": "大腿前侧、膝、小腿前外侧及足背",
          "source": "jing",
          "locator": "胃足阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "ST:06",
          "kind": "branch-region",
          "from": "小腿",
          "to": "足中趾区域",
          "summary": "小腿另支，原文趾名须校勘",
          "source": "jing",
          "locator": "胃足阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "ST:07",
          "kind": "branch-region",
          "from": "足背",
          "to": "大趾端",
          "summary": "足背另支向大趾，接续关系不靠末穴自动推断",
          "source": "jing",
          "locator": "胃足阳明之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "SP",
      "source": "jing",
      "locator": "脾足太阴",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "SP:01",
          "kind": "external-region",
          "from": "大趾端",
          "to": "大腿内侧",
          "summary": "足内侧、内踝前、小腿内侧及膝股",
          "source": "jing",
          "locator": "脾足太阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "SP:02",
          "kind": "mixed",
          "from": "大腿内侧",
          "to": "舌下",
          "summary": "入腹属脾络胃，上膈，经咽联系舌根",
          "source": "jing",
          "locator": "脾足太阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "SP:03",
          "kind": "internal",
          "from": "胃",
          "to": "心中",
          "summary": "胃部另支上膈至心",
          "source": "jing",
          "locator": "脾足太阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "HT",
      "source": "jing",
      "locator": "心手少阴",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "HT:01",
          "kind": "internal",
          "from": "心中",
          "to": "小肠",
          "summary": "由心系过膈联小肠",
          "source": "jing",
          "locator": "心手少阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "HT:02",
          "kind": "internal",
          "from": "心系",
          "to": "目系",
          "summary": "另支循咽联系目系",
          "source": "jing",
          "locator": "心手少阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "HT:03",
          "kind": "mixed",
          "from": "心系",
          "to": "腋下",
          "summary": "经肺部区域出腋",
          "source": "jing",
          "locator": "心手少阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "HT:04",
          "kind": "external-region",
          "from": "腋下",
          "to": "小指端",
          "summary": "上肢内侧偏后、肘、腕、掌及小指",
          "source": "jing",
          "locator": "心手少阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "SI",
      "source": "jing",
      "locator": "小肠手太阳",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "SI:01",
          "kind": "external-region",
          "from": "小指端",
          "to": "肩胛",
          "summary": "手外侧、前臂后侧、肘与肩胛",
          "source": "jing",
          "locator": "小肠手太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "SI:02",
          "kind": "mixed",
          "from": "肩胛",
          "to": "小肠",
          "summary": "经缺盆联心、循咽过膈，经胃属小肠",
          "source": "jing",
          "locator": "小肠手太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "SI:03",
          "kind": "branch-region",
          "from": "缺盆",
          "to": "耳中",
          "summary": "经颈颊、外眼角附近入耳",
          "source": "jing",
          "locator": "小肠手太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "SI:04",
          "kind": "branch-region",
          "from": "颊部",
          "to": "内眼角",
          "summary": "经鼻旁至内眼角",
          "source": "jing",
          "locator": "小肠手太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "BL",
      "source": "jing",
      "locator": "膀胱足太阳",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "BL:01",
          "kind": "external-region",
          "from": "内眼角",
          "to": "头顶",
          "summary": "经额到头顶",
          "source": "jing",
          "locator": "膀胱足太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "BL:02",
          "kind": "branch-region",
          "from": "头顶",
          "to": "耳上角",
          "summary": "头顶另支至耳上",
          "source": "jing",
          "locator": "膀胱足太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "BL:03",
          "kind": "mixed",
          "from": "头顶",
          "to": "膀胱",
          "summary": "经脑部描述、后颈、脊旁与腰部，内联肾及膀胱",
          "source": "jing",
          "locator": "膀胱足太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "BL:04",
          "kind": "branch-region",
          "from": "腰部",
          "to": "腘中",
          "summary": "脊旁经臀至膝后",
          "source": "jing",
          "locator": "膀胱足太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "BL:05",
          "kind": "branch-region",
          "from": "肩背",
          "to": "腘中",
          "summary": "肩胛及背部另一支，经髋与大腿后侧至膝后",
          "source": "jing",
          "locator": "膀胱足太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "BL:06",
          "kind": "external-region",
          "from": "腘中",
          "to": "小趾外侧",
          "summary": "小腿后侧、外踝后及足外侧",
          "source": "jing",
          "locator": "膀胱足太阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "KI",
      "source": "jing",
      "locator": "肾足少阴",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "KI:01",
          "kind": "external-region",
          "from": "小趾下",
          "to": "大腿内后侧",
          "summary": "经足心、内踝后、足跟、小腿内侧及膝后内侧",
          "source": "jing",
          "locator": "肾足少阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "KI:02",
          "kind": "mixed",
          "from": "大腿内后侧",
          "to": "肾",
          "summary": "贯脊属肾络膀胱",
          "source": "jing",
          "locator": "肾足少阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "KI:03",
          "kind": "internal",
          "from": "肾",
          "to": "舌根",
          "summary": "经肝、膈、肺及咽喉",
          "source": "jing",
          "locator": "肾足少阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "KI:04",
          "kind": "internal",
          "from": "肺",
          "to": "胸中",
          "summary": "另支联心并注胸中",
          "source": "jing",
          "locator": "肾足少阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "PC",
      "source": "jing",
      "locator": "心主手厥阴",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "PC:01",
          "kind": "internal",
          "from": "胸中",
          "to": "三焦",
          "summary": "属心包络，过膈联系三焦",
          "source": "jing",
          "locator": "心主手厥阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "PC:02",
          "kind": "mixed",
          "from": "胸中",
          "to": "腋下",
          "summary": "胸胁区域向腋部",
          "source": "jing",
          "locator": "心主手厥阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "PC:03",
          "kind": "external-region",
          "from": "腋下",
          "to": "中指端",
          "summary": "上肢内侧中部、肘、前臂与掌中",
          "source": "jing",
          "locator": "心主手厥阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "PC:04",
          "kind": "branch-region",
          "from": "掌中",
          "to": "无名指端",
          "summary": "另支由掌中至无名指",
          "source": "jing",
          "locator": "心主手厥阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "TE",
      "source": "jing",
      "locator": "三焦手少阳",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "TE:01",
          "kind": "external-region",
          "from": "无名指端",
          "to": "肩部",
          "summary": "经手背、前臂外侧、肘、上臂外侧",
          "source": "jing",
          "locator": "三焦手少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "TE:02",
          "kind": "mixed",
          "from": "肩部",
          "to": "三焦",
          "summary": "经缺盆及胸中联心包，下膈属三焦",
          "source": "jing",
          "locator": "三焦手少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "TE:03",
          "kind": "branch-region",
          "from": "胸中",
          "to": "颊部",
          "summary": "经缺盆、颈、耳后及耳上到颊部",
          "source": "jing",
          "locator": "三焦手少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "TE:04",
          "kind": "branch-region",
          "from": "耳后",
          "to": "外眼角",
          "summary": "入耳后出耳前，经颊至外眼角",
          "source": "jing",
          "locator": "三焦手少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "GB",
      "source": "jing",
      "locator": "胆足少阳",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "GB:01",
          "kind": "external-region",
          "from": "外眼角",
          "to": "缺盆",
          "summary": "经头侧、耳后、颈与肩部",
          "source": "jing",
          "locator": "胆足少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "GB:02",
          "kind": "branch-region",
          "from": "耳后",
          "to": "外眼角后",
          "summary": "耳部支行",
          "source": "jing",
          "locator": "胆足少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "GB:03",
          "kind": "mixed",
          "from": "外眼角区域",
          "to": "髋部",
          "summary": "经面颊、颈、胸中，联肝属胆，至胁腹及髋",
          "source": "jing",
          "locator": "胆足少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "GB:04",
          "kind": "external-region",
          "from": "缺盆",
          "to": "髋部",
          "summary": "经腋下、侧胸与季胁",
          "source": "jing",
          "locator": "胆足少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "GB:05",
          "kind": "external-region",
          "from": "髋部",
          "to": "足第四趾区域",
          "summary": "下肢外侧、外踝前、足背",
          "source": "jing",
          "locator": "胆足少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "GB:06",
          "kind": "branch-region",
          "from": "足背",
          "to": "大趾丛毛区域",
          "summary": "另支经大趾至趾甲及丛毛区域",
          "source": "jing",
          "locator": "胆足少阳之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    },
    {
      "id": "LR",
      "source": "jing",
      "locator": "肝足厥阴",
      "coverage": "regional-summary-not-complete",
      "review": "source-compared-pending-specialist",
      "segments": [
        {
          "id": "LR:01",
          "kind": "external-region",
          "from": "大趾丛毛区域",
          "to": "大腿内侧",
          "summary": "经足背、内踝与下肢内侧",
          "source": "jing",
          "locator": "肝足厥阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "LR:02",
          "kind": "mixed",
          "from": "大腿内侧",
          "to": "头顶",
          "summary": "经腹股沟及阴部、小腹、胃旁，属肝络胆；过膈，经咽及目系，上至头顶",
          "source": "jing",
          "locator": "肝足厥阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "LR:03",
          "kind": "branch-region",
          "from": "目系",
          "to": "唇内",
          "summary": "另支经颊里环唇",
          "source": "jing",
          "locator": "肝足厥阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        },
        {
          "id": "LR:04",
          "kind": "internal",
          "from": "肝",
          "to": "肺",
          "summary": "肝部另支过膈上注肺",
          "source": "jing",
          "locator": "肝足厥阴之脉",
          "geometry": null,
          "review": "source-compared-pending-specialist"
        }
      ]
    }
  ],
  "jumps": [
    {
      "from": "LU",
      "to": "LI",
      "region": "手部",
      "summary": "腕后支行至食指",
      "caution": "不能将拇指末穴直接连食指",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "LI",
      "to": "ST",
      "region": "头面",
      "summary": "鼻旁、鼻根区域的衔接概括",
      "caution": "大肠经人中左右交叉需独立标识；并非已审核点到点",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "ST",
      "to": "SP",
      "region": "足部",
      "summary": "胃经足背支行至大趾",
      "caution": "不等于胃经编号末穴直连",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "SP",
      "to": "HT",
      "region": "体内",
      "summary": "胃部支行至心中",
      "caution": "不画成体表跨胸线",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "HT",
      "to": "SI",
      "region": "手部",
      "summary": "小指端区域",
      "caution": "不将不同侧任意连接",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "SI",
      "to": "BL",
      "region": "头面",
      "summary": "内眼角区域的支行",
      "caution": "需区分经脉主支",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "BL",
      "to": "KI",
      "region": "足部",
      "summary": "小趾区域转足心",
      "caution": "并非两个穴位间直线",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "KI",
      "to": "PC",
      "region": "体内",
      "summary": "肾经支行联心注胸中",
      "caution": "内行不冒充体表",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "PC",
      "to": "TE",
      "region": "手部",
      "summary": "掌中支行至无名指",
      "caution": "不是中指末端直连",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "TE",
      "to": "GB",
      "region": "体内及头面记载",
      "summary": "营气篇述三焦至胆；经脉篇有外眼角相关区域",
      "caution": "分别保存两种文献描述，不视为同一条线",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "GB",
      "to": "LR",
      "region": "足部",
      "summary": "足背支行至大趾丛毛",
      "caution": "区别主支及编号末穴",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    },
    {
      "from": "LR",
      "to": "LU",
      "region": "体内",
      "summary": "肝部支行上注肺",
      "caution": "十二经抽象环闭合，不代替营气全文",
      "sources": [
        "jing",
        "ying"
      ],
      "geometry": null,
      "review": "source-compared-pending-specialist"
    }
  ],
  "notes": [
    "区域概括是工程拆分，不是逐字古籍校本、标准穴位定位或已验证人体结构。",
    "经脉篇、营气篇、十二时辰映射、现代穴位编号、三维模型是不同资料层。",
    "营气篇在肝肺之后还记述督脉等支别；十二正经时钟不等同营气篇全文。",
    "不以段数组顺序推断分支拓扑；分支锚点与左右侧关系须另行审校。"
  ]
};
function findChannel(id){return DATA.channels.find(c=>c.id===id)||null;}
function validate(data,network){const errors=[],seen=new Set();if(data.channels.length!==12)errors.push("channel count");for(const c of data.channels){if(!network.nodes.some(n=>n.id===c.id))errors.push("channel "+c.id);for(const s of c.segments){if(seen.has(s.id))errors.push("duplicate "+s.id);seen.add(s.id);if(!data.sources[s.source]||!s.locator||!s.from||!s.to||!s.summary)errors.push("source/region "+s.id);if(s.geometry!==null)errors.push("unexpected geometry "+s.id);}}for(const n of network.nodes){if(data.jumps.filter(j=>j.from===n.id&&j.to===n.next).length!==1)errors.push("junction "+n.id);}return errors;}
function approvedGeometry(record,context){if(!record||!context||record.review!=="approved"||record.clinicalUse!==false||record.modelId!==context.modelId||record.coordinateFrame!==context.coordinateFrame||record.segmentId!==context.segmentId||!["left","right","midline","crossing"].includes(record.side)||!record.sourceEdition||!record.sourceLocator||!record.license||!record.reviewer||!record.reviewedAt||!record.revision)return false;if(!Array.isArray(record.points)||record.points.length<2||record.points.some(p=>!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite)))return false;return record.points.some((p,i)=>i>0&&p.some((v,k)=>v!==record.points[i-1][k]));}
const api={DATA,findChannel,validate,approvedGeometry};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.FourSeasonRoutes=api;
