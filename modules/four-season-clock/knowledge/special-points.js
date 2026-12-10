'use strict';
const DATA={
  "schemaVersion": 1,
  "sources": {
    "general": {
      "name": "广西中医药大学《针灸技术》教学设计·腧穴概述",
      "url": "https://www.gxtcmu.edu.cn/zjtn/jysjs/zjtncfjfx/jxyhygl1/zjjs/88xsgzg23cj/jxsj18/content_70362",
      "scope": "分类、数量、阴经输原同穴"
    },
    "shu": {
      "name": "中国医药信息查询平台·五输穴",
      "url": "https://m.dayi.org.cn/term/800850",
      "scope": "五输60穴名称"
    },
    "cross": {
      "name": "中国医药信息查询平台·八脉交会穴",
      "url": "https://m.dayi.org.cn/term/800079",
      "scope": "八穴与奇经关系"
    },
    "back": {
      "name": "中国医药信息查询平台·什么是背俞穴",
      "url": "https://m.dayi.org.cn/qa/326332.html",
      "scope": "十二背俞名称"
    },
    "front": {
      "name": "中国医药信息查询平台·募穴是什么意思",
      "url": "https://m.dayi.org.cn/qa/333775.html",
      "scope": "募穴分类及名称参考"
    },
    "table": {
      "name": "特定穴完整速查表（第三方整理，待独立校勘）",
      "url": "https://xidaohai.github.io/jyj.html",
      "scope": "名称和关系候选对照，非权威审校"
    },
    "classic": {
      "name": "灵枢·九针十二原；本输",
      "url": "https://m.dayi.org.cn/classics/100228",
      "scope": "古籍书目入口，非逐字原文校勘"
    }
  },
  "categories": [
    {
      "id": "shu",
      "label": "五输穴",
      "expected": 60,
      "status": "candidate"
    },
    {
      "id": "yuan",
      "label": "原穴",
      "expected": 12,
      "status": "candidate"
    },
    {
      "id": "luo",
      "label": "络穴",
      "expected": 15,
      "status": "candidate"
    },
    {
      "id": "xi",
      "label": "郄穴",
      "expected": 16,
      "status": "candidate"
    },
    {
      "id": "back",
      "label": "背俞穴",
      "expected": 12,
      "status": "candidate"
    },
    {
      "id": "front",
      "label": "募穴",
      "expected": 12,
      "status": "candidate"
    },
    {
      "id": "hui",
      "label": "八会穴",
      "expected": 8,
      "status": "candidate"
    },
    {
      "id": "cross",
      "label": "八脉交会穴",
      "expected": 8,
      "status": "candidate"
    },
    {
      "id": "lower",
      "label": "下合穴",
      "expected": 6,
      "status": "candidate"
    },
    {
      "id": "meeting",
      "label": "交会穴",
      "expected": null,
      "status": "pending"
    }
  ],
  "links": [
    {
      "id": "shu:LU11:LU:井",
      "type": "shu",
      "code": "LU11",
      "name": "少商",
      "target": "LU",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "金",
      "yinYang": "阴"
    },
    {
      "id": "shu:LU10:LU:荥",
      "type": "shu",
      "code": "LU10",
      "name": "鱼际",
      "target": "LU",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "金",
      "yinYang": "阴"
    },
    {
      "id": "shu:LU9:LU:输",
      "type": "shu",
      "code": "LU9",
      "name": "太渊",
      "target": "LU",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "金",
      "yinYang": "阴"
    },
    {
      "id": "shu:LU8:LU:经",
      "type": "shu",
      "code": "LU8",
      "name": "经渠",
      "target": "LU",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "金",
      "yinYang": "阴"
    },
    {
      "id": "shu:LU5:LU:合",
      "type": "shu",
      "code": "LU5",
      "name": "尺泽",
      "target": "LU",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "金",
      "yinYang": "阴"
    },
    {
      "id": "yuan:LU9:LU:原",
      "type": "yuan",
      "code": "LU9",
      "name": "太渊",
      "target": "LU",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:LU7:LU:别络",
      "type": "luo",
      "code": "LU7",
      "name": "列缺",
      "target": "LU",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:LU6:LU:郄",
      "type": "xi",
      "code": "LU6",
      "name": "孔最",
      "target": "LU",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL13:LU:背俞",
      "type": "back",
      "code": "BL13",
      "name": "肺俞",
      "target": "LU",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:LU1:LU:募",
      "type": "front",
      "code": "LU1",
      "name": "中府",
      "target": "LU",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:LI1:LI:井",
      "type": "shu",
      "code": "LI1",
      "name": "商阳",
      "target": "LI",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "金",
      "yinYang": "阳"
    },
    {
      "id": "shu:LI2:LI:荥",
      "type": "shu",
      "code": "LI2",
      "name": "二间",
      "target": "LI",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "金",
      "yinYang": "阳"
    },
    {
      "id": "shu:LI3:LI:输",
      "type": "shu",
      "code": "LI3",
      "name": "三间",
      "target": "LI",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "金",
      "yinYang": "阳"
    },
    {
      "id": "shu:LI5:LI:经",
      "type": "shu",
      "code": "LI5",
      "name": "阳溪",
      "target": "LI",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "金",
      "yinYang": "阳"
    },
    {
      "id": "shu:LI11:LI:合",
      "type": "shu",
      "code": "LI11",
      "name": "曲池",
      "target": "LI",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "金",
      "yinYang": "阳"
    },
    {
      "id": "yuan:LI4:LI:原",
      "type": "yuan",
      "code": "LI4",
      "name": "合谷",
      "target": "LI",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:LI6:LI:别络",
      "type": "luo",
      "code": "LI6",
      "name": "偏历",
      "target": "LI",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:LI7:LI:郄",
      "type": "xi",
      "code": "LI7",
      "name": "温溜",
      "target": "LI",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL25:LI:背俞",
      "type": "back",
      "code": "BL25",
      "name": "大肠俞",
      "target": "LI",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:ST25:LI:募",
      "type": "front",
      "code": "ST25",
      "name": "天枢",
      "target": "LI",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:ST45:ST:井",
      "type": "shu",
      "code": "ST45",
      "name": "厉兑",
      "target": "ST",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "土",
      "yinYang": "阳"
    },
    {
      "id": "shu:ST44:ST:荥",
      "type": "shu",
      "code": "ST44",
      "name": "内庭",
      "target": "ST",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "土",
      "yinYang": "阳"
    },
    {
      "id": "shu:ST43:ST:输",
      "type": "shu",
      "code": "ST43",
      "name": "陷谷",
      "target": "ST",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "土",
      "yinYang": "阳"
    },
    {
      "id": "shu:ST41:ST:经",
      "type": "shu",
      "code": "ST41",
      "name": "解溪",
      "target": "ST",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "土",
      "yinYang": "阳"
    },
    {
      "id": "shu:ST36:ST:合",
      "type": "shu",
      "code": "ST36",
      "name": "足三里",
      "target": "ST",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "土",
      "yinYang": "阳"
    },
    {
      "id": "yuan:ST42:ST:原",
      "type": "yuan",
      "code": "ST42",
      "name": "冲阳",
      "target": "ST",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:ST40:ST:别络",
      "type": "luo",
      "code": "ST40",
      "name": "丰隆",
      "target": "ST",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:ST34:ST:郄",
      "type": "xi",
      "code": "ST34",
      "name": "梁丘",
      "target": "ST",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL21:ST:背俞",
      "type": "back",
      "code": "BL21",
      "name": "胃俞",
      "target": "ST",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:CV12:ST:募",
      "type": "front",
      "code": "CV12",
      "name": "中脘",
      "target": "ST",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:SP1:SP:井",
      "type": "shu",
      "code": "SP1",
      "name": "隐白",
      "target": "SP",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "土",
      "yinYang": "阴"
    },
    {
      "id": "shu:SP2:SP:荥",
      "type": "shu",
      "code": "SP2",
      "name": "大都",
      "target": "SP",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "土",
      "yinYang": "阴"
    },
    {
      "id": "shu:SP3:SP:输",
      "type": "shu",
      "code": "SP3",
      "name": "太白",
      "target": "SP",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "土",
      "yinYang": "阴"
    },
    {
      "id": "shu:SP5:SP:经",
      "type": "shu",
      "code": "SP5",
      "name": "商丘",
      "target": "SP",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "土",
      "yinYang": "阴"
    },
    {
      "id": "shu:SP9:SP:合",
      "type": "shu",
      "code": "SP9",
      "name": "阴陵泉",
      "target": "SP",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "土",
      "yinYang": "阴"
    },
    {
      "id": "yuan:SP3:SP:原",
      "type": "yuan",
      "code": "SP3",
      "name": "太白",
      "target": "SP",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:SP4:SP:别络",
      "type": "luo",
      "code": "SP4",
      "name": "公孙",
      "target": "SP",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:SP8:SP:郄",
      "type": "xi",
      "code": "SP8",
      "name": "地机",
      "target": "SP",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL20:SP:背俞",
      "type": "back",
      "code": "BL20",
      "name": "脾俞",
      "target": "SP",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:LR13:SP:募",
      "type": "front",
      "code": "LR13",
      "name": "章门",
      "target": "SP",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:HT9:HT:井",
      "type": "shu",
      "code": "HT9",
      "name": "少冲",
      "target": "HT",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "shu:HT8:HT:荥",
      "type": "shu",
      "code": "HT8",
      "name": "少府",
      "target": "HT",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "shu:HT7:HT:输",
      "type": "shu",
      "code": "HT7",
      "name": "神门",
      "target": "HT",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "shu:HT4:HT:经",
      "type": "shu",
      "code": "HT4",
      "name": "灵道",
      "target": "HT",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "shu:HT3:HT:合",
      "type": "shu",
      "code": "HT3",
      "name": "少海",
      "target": "HT",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "yuan:HT7:HT:原",
      "type": "yuan",
      "code": "HT7",
      "name": "神门",
      "target": "HT",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:HT5:HT:别络",
      "type": "luo",
      "code": "HT5",
      "name": "通里",
      "target": "HT",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:HT6:HT:郄",
      "type": "xi",
      "code": "HT6",
      "name": "阴郄",
      "target": "HT",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL15:HT:背俞",
      "type": "back",
      "code": "BL15",
      "name": "心俞",
      "target": "HT",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:CV14:HT:募",
      "type": "front",
      "code": "CV14",
      "name": "巨阙",
      "target": "HT",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:SI1:SI:井",
      "type": "shu",
      "code": "SI1",
      "name": "少泽",
      "target": "SI",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "shu:SI2:SI:荥",
      "type": "shu",
      "code": "SI2",
      "name": "前谷",
      "target": "SI",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "shu:SI3:SI:输",
      "type": "shu",
      "code": "SI3",
      "name": "后溪",
      "target": "SI",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "shu:SI5:SI:经",
      "type": "shu",
      "code": "SI5",
      "name": "阳谷",
      "target": "SI",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "shu:SI8:SI:合",
      "type": "shu",
      "code": "SI8",
      "name": "小海",
      "target": "SI",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "yuan:SI4:SI:原",
      "type": "yuan",
      "code": "SI4",
      "name": "腕骨",
      "target": "SI",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:SI7:SI:别络",
      "type": "luo",
      "code": "SI7",
      "name": "支正",
      "target": "SI",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:SI6:SI:郄",
      "type": "xi",
      "code": "SI6",
      "name": "养老",
      "target": "SI",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL27:SI:背俞",
      "type": "back",
      "code": "BL27",
      "name": "小肠俞",
      "target": "SI",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:CV4:SI:募",
      "type": "front",
      "code": "CV4",
      "name": "关元",
      "target": "SI",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:BL67:BL:井",
      "type": "shu",
      "code": "BL67",
      "name": "至阴",
      "target": "BL",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "水",
      "yinYang": "阳"
    },
    {
      "id": "shu:BL66:BL:荥",
      "type": "shu",
      "code": "BL66",
      "name": "足通谷",
      "target": "BL",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "水",
      "yinYang": "阳"
    },
    {
      "id": "shu:BL65:BL:输",
      "type": "shu",
      "code": "BL65",
      "name": "束骨",
      "target": "BL",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "水",
      "yinYang": "阳"
    },
    {
      "id": "shu:BL60:BL:经",
      "type": "shu",
      "code": "BL60",
      "name": "昆仑",
      "target": "BL",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "水",
      "yinYang": "阳"
    },
    {
      "id": "shu:BL40:BL:合",
      "type": "shu",
      "code": "BL40",
      "name": "委中",
      "target": "BL",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "水",
      "yinYang": "阳"
    },
    {
      "id": "yuan:BL64:BL:原",
      "type": "yuan",
      "code": "BL64",
      "name": "京骨",
      "target": "BL",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:BL58:BL:别络",
      "type": "luo",
      "code": "BL58",
      "name": "飞扬",
      "target": "BL",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:BL63:BL:郄",
      "type": "xi",
      "code": "BL63",
      "name": "金门",
      "target": "BL",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL28:BL:背俞",
      "type": "back",
      "code": "BL28",
      "name": "膀胱俞",
      "target": "BL",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:CV3:BL:募",
      "type": "front",
      "code": "CV3",
      "name": "中极",
      "target": "BL",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:KI1:KI:井",
      "type": "shu",
      "code": "KI1",
      "name": "涌泉",
      "target": "KI",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "水",
      "yinYang": "阴"
    },
    {
      "id": "shu:KI2:KI:荥",
      "type": "shu",
      "code": "KI2",
      "name": "然谷",
      "target": "KI",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "水",
      "yinYang": "阴"
    },
    {
      "id": "shu:KI3:KI:输",
      "type": "shu",
      "code": "KI3",
      "name": "太溪",
      "target": "KI",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "水",
      "yinYang": "阴"
    },
    {
      "id": "shu:KI7:KI:经",
      "type": "shu",
      "code": "KI7",
      "name": "复溜",
      "target": "KI",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "水",
      "yinYang": "阴"
    },
    {
      "id": "shu:KI10:KI:合",
      "type": "shu",
      "code": "KI10",
      "name": "阴谷",
      "target": "KI",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "水",
      "yinYang": "阴"
    },
    {
      "id": "yuan:KI3:KI:原",
      "type": "yuan",
      "code": "KI3",
      "name": "太溪",
      "target": "KI",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:KI4:KI:别络",
      "type": "luo",
      "code": "KI4",
      "name": "大钟",
      "target": "KI",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:KI5:KI:郄",
      "type": "xi",
      "code": "KI5",
      "name": "水泉",
      "target": "KI",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL23:KI:背俞",
      "type": "back",
      "code": "BL23",
      "name": "肾俞",
      "target": "KI",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:GB25:KI:募",
      "type": "front",
      "code": "GB25",
      "name": "京门",
      "target": "KI",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:PC9:PC:井",
      "type": "shu",
      "code": "PC9",
      "name": "中冲",
      "target": "PC",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "shu:PC8:PC:荥",
      "type": "shu",
      "code": "PC8",
      "name": "劳宫",
      "target": "PC",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "shu:PC7:PC:输",
      "type": "shu",
      "code": "PC7",
      "name": "大陵",
      "target": "PC",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "shu:PC5:PC:经",
      "type": "shu",
      "code": "PC5",
      "name": "间使",
      "target": "PC",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "shu:PC3:PC:合",
      "type": "shu",
      "code": "PC3",
      "name": "曲泽",
      "target": "PC",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "火",
      "yinYang": "阴"
    },
    {
      "id": "yuan:PC7:PC:原",
      "type": "yuan",
      "code": "PC7",
      "name": "大陵",
      "target": "PC",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:PC6:PC:别络",
      "type": "luo",
      "code": "PC6",
      "name": "内关",
      "target": "PC",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:PC4:PC:郄",
      "type": "xi",
      "code": "PC4",
      "name": "郄门",
      "target": "PC",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL14:PC:背俞",
      "type": "back",
      "code": "BL14",
      "name": "厥阴俞",
      "target": "PC",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:CV17:PC:募",
      "type": "front",
      "code": "CV17",
      "name": "膻中",
      "target": "PC",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:TE1:TE:井",
      "type": "shu",
      "code": "TE1",
      "name": "关冲",
      "target": "TE",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "shu:TE2:TE:荥",
      "type": "shu",
      "code": "TE2",
      "name": "液门",
      "target": "TE",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "shu:TE3:TE:输",
      "type": "shu",
      "code": "TE3",
      "name": "中渚",
      "target": "TE",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "shu:TE6:TE:经",
      "type": "shu",
      "code": "TE6",
      "name": "支沟",
      "target": "TE",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "shu:TE10:TE:合",
      "type": "shu",
      "code": "TE10",
      "name": "天井",
      "target": "TE",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "火",
      "yinYang": "阳"
    },
    {
      "id": "yuan:TE4:TE:原",
      "type": "yuan",
      "code": "TE4",
      "name": "阳池",
      "target": "TE",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:TE5:TE:别络",
      "type": "luo",
      "code": "TE5",
      "name": "外关",
      "target": "TE",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:TE7:TE:郄",
      "type": "xi",
      "code": "TE7",
      "name": "会宗",
      "target": "TE",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL22:TE:背俞",
      "type": "back",
      "code": "BL22",
      "name": "三焦俞",
      "target": "TE",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:CV5:TE:募",
      "type": "front",
      "code": "CV5",
      "name": "石门",
      "target": "TE",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:GB44:GB:井",
      "type": "shu",
      "code": "GB44",
      "name": "足窍阴",
      "target": "GB",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "木",
      "yinYang": "阳"
    },
    {
      "id": "shu:GB43:GB:荥",
      "type": "shu",
      "code": "GB43",
      "name": "侠溪",
      "target": "GB",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "木",
      "yinYang": "阳"
    },
    {
      "id": "shu:GB41:GB:输",
      "type": "shu",
      "code": "GB41",
      "name": "足临泣",
      "target": "GB",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "木",
      "yinYang": "阳"
    },
    {
      "id": "shu:GB38:GB:经",
      "type": "shu",
      "code": "GB38",
      "name": "阳辅",
      "target": "GB",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "木",
      "yinYang": "阳"
    },
    {
      "id": "shu:GB34:GB:合",
      "type": "shu",
      "code": "GB34",
      "name": "阳陵泉",
      "target": "GB",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "木",
      "yinYang": "阳"
    },
    {
      "id": "yuan:GB40:GB:原",
      "type": "yuan",
      "code": "GB40",
      "name": "丘墟",
      "target": "GB",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:GB37:GB:别络",
      "type": "luo",
      "code": "GB37",
      "name": "光明",
      "target": "GB",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:GB36:GB:郄",
      "type": "xi",
      "code": "GB36",
      "name": "外丘",
      "target": "GB",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL19:GB:背俞",
      "type": "back",
      "code": "BL19",
      "name": "胆俞",
      "target": "GB",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:GB24:GB:募",
      "type": "front",
      "code": "GB24",
      "name": "日月",
      "target": "GB",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "shu:LR1:LR:井",
      "type": "shu",
      "code": "LR1",
      "name": "大敦",
      "target": "LR",
      "role": "井",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "木",
      "channelElement": "木",
      "yinYang": "阴"
    },
    {
      "id": "shu:LR2:LR:荥",
      "type": "shu",
      "code": "LR2",
      "name": "行间",
      "target": "LR",
      "role": "荥",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "火",
      "channelElement": "木",
      "yinYang": "阴"
    },
    {
      "id": "shu:LR3:LR:输",
      "type": "shu",
      "code": "LR3",
      "name": "太冲",
      "target": "LR",
      "role": "输",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "土",
      "channelElement": "木",
      "yinYang": "阴"
    },
    {
      "id": "shu:LR4:LR:经",
      "type": "shu",
      "code": "LR4",
      "name": "中封",
      "target": "LR",
      "role": "经",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "金",
      "channelElement": "木",
      "yinYang": "阴"
    },
    {
      "id": "shu:LR8:LR:合",
      "type": "shu",
      "code": "LR8",
      "name": "曲泉",
      "target": "LR",
      "role": "合",
      "sourceIds": [
        "shu",
        "general"
      ],
      "reviewStatus": "text-reference-candidate",
      "element": "水",
      "channelElement": "木",
      "yinYang": "阴"
    },
    {
      "id": "yuan:LR3:LR:原",
      "type": "yuan",
      "code": "LR3",
      "name": "太冲",
      "target": "LR",
      "role": "原",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:LR5:LR:别络",
      "type": "luo",
      "code": "LR5",
      "name": "蠡沟",
      "target": "LR",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:LR6:LR:郄",
      "type": "xi",
      "code": "LR6",
      "name": "中都",
      "target": "LR",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "back:BL18:LR:背俞",
      "type": "back",
      "code": "BL18",
      "name": "肝俞",
      "target": "LR",
      "role": "背俞",
      "sourceIds": [
        "back",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "front:LR14:LR:募",
      "type": "front",
      "code": "LR14",
      "name": "期门",
      "target": "LR",
      "role": "募",
      "sourceIds": [
        "front",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:CV15:CV:别络",
      "type": "luo",
      "code": "CV15",
      "name": "鸠尾",
      "target": "CV",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:GV1:GV:别络",
      "type": "luo",
      "code": "GV1",
      "name": "长强",
      "target": "GV",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "luo:SP21:SP-great:别络",
      "type": "luo",
      "code": "SP21",
      "name": "大包",
      "target": "SP-great",
      "role": "别络",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:BL59:YANGQIAO:郄",
      "type": "xi",
      "code": "BL59",
      "name": "跗阳",
      "target": "YANGQIAO",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:KI8:YINQIAO:郄",
      "type": "xi",
      "code": "KI8",
      "name": "交信",
      "target": "YINQIAO",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:GB35:YANGWEI:郄",
      "type": "xi",
      "code": "GB35",
      "name": "阳交",
      "target": "YANGWEI",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "xi:KI9:YINWEI:郄",
      "type": "xi",
      "code": "KI9",
      "name": "筑宾",
      "target": "YINWEI",
      "role": "郄",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "hui:LR13:脏:会",
      "type": "hui",
      "code": "LR13",
      "name": "章门",
      "target": "脏",
      "role": "会",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "hui:CV12:腑:会",
      "type": "hui",
      "code": "CV12",
      "name": "中脘",
      "target": "腑",
      "role": "会",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "hui:CV17:气:会",
      "type": "hui",
      "code": "CV17",
      "name": "膻中",
      "target": "气",
      "role": "会",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "hui:BL17:血:会",
      "type": "hui",
      "code": "BL17",
      "name": "膈俞",
      "target": "血",
      "role": "会",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "hui:GB34:筋:会",
      "type": "hui",
      "code": "GB34",
      "name": "阳陵泉",
      "target": "筋",
      "role": "会",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "hui:LU9:脉:会",
      "type": "hui",
      "code": "LU9",
      "name": "太渊",
      "target": "脉",
      "role": "会",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "hui:BL11:骨:会",
      "type": "hui",
      "code": "BL11",
      "name": "大杼",
      "target": "骨",
      "role": "会",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "hui:GB39:髓:会",
      "type": "hui",
      "code": "GB39",
      "name": "悬钟",
      "target": "髓",
      "role": "会",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "cross:SP4:CH:通",
      "type": "cross",
      "code": "SP4",
      "name": "公孙",
      "target": "CH",
      "role": "通",
      "sourceIds": [
        "cross"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "cross:PC6:YINWEI:通",
      "type": "cross",
      "code": "PC6",
      "name": "内关",
      "target": "YINWEI",
      "role": "通",
      "sourceIds": [
        "cross"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "cross:SI3:GV:通",
      "type": "cross",
      "code": "SI3",
      "name": "后溪",
      "target": "GV",
      "role": "通",
      "sourceIds": [
        "cross"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "cross:BL62:YANGQIAO:通",
      "type": "cross",
      "code": "BL62",
      "name": "申脉",
      "target": "YANGQIAO",
      "role": "通",
      "sourceIds": [
        "cross"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "cross:GB41:DAI:通",
      "type": "cross",
      "code": "GB41",
      "name": "足临泣",
      "target": "DAI",
      "role": "通",
      "sourceIds": [
        "cross"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "cross:TE5:YANGWEI:通",
      "type": "cross",
      "code": "TE5",
      "name": "外关",
      "target": "YANGWEI",
      "role": "通",
      "sourceIds": [
        "cross"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "cross:LU7:CV:通",
      "type": "cross",
      "code": "LU7",
      "name": "列缺",
      "target": "CV",
      "role": "通",
      "sourceIds": [
        "cross"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "cross:KI6:YINQIAO:通",
      "type": "cross",
      "code": "KI6",
      "name": "照海",
      "target": "YINQIAO",
      "role": "通",
      "sourceIds": [
        "cross"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "lower:ST36:ST:下合",
      "type": "lower",
      "code": "ST36",
      "name": "足三里",
      "target": "ST",
      "role": "下合",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "lower:ST37:LI:下合",
      "type": "lower",
      "code": "ST37",
      "name": "上巨虚",
      "target": "LI",
      "role": "下合",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "lower:ST39:SI:下合",
      "type": "lower",
      "code": "ST39",
      "name": "下巨虚",
      "target": "SI",
      "role": "下合",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "lower:GB34:GB:下合",
      "type": "lower",
      "code": "GB34",
      "name": "阳陵泉",
      "target": "GB",
      "role": "下合",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "lower:BL40:BL:下合",
      "type": "lower",
      "code": "BL40",
      "name": "委中",
      "target": "BL",
      "role": "下合",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    },
    {
      "id": "lower:BL39:TE:下合",
      "type": "lower",
      "code": "BL39",
      "name": "委阳",
      "target": "TE",
      "role": "下合",
      "sourceIds": [
        "general",
        "table"
      ],
      "reviewStatus": "text-reference-candidate"
    }
  ],
  "scope": "传统分类候选；不含诊疗操作、位置坐标、疗效推断。"
};
function getPoint(data,catalog,query){const q=String(query||"").trim().toUpperCase();if(!q)return null;const p=catalog.points.find(p=>p.code.toUpperCase()===q||p.name===q);if(!p)return null;return {code:p.code,name:p.name,channel:p.channel,modeled:p.modeled,reviewStatus:"candidate",relations:data.links.filter(r=>r.code===p.code)};}
function listCategory(data,id){if(!data.categories.some(c=>c.id===id))throw new RangeError("category");return data.links.filter(r=>r.type===id);}
function searchPoints(data,catalog,query="",category=""){const q=String(query).trim().toUpperCase();const codes=category?new Set(listCategory(data,category).map(r=>r.code)):null;return catalog.points.filter(p=>(!codes||codes.has(p.code))&&(!q||p.code.toUpperCase().includes(q)||p.name.includes(q))).map(p=>getPoint(data,catalog,p.code));}
function validate(data,catalog){const errors=[],codes=new Map(catalog.points.map(p=>[p.code,p])),seen=new Set();for(const r of data.links){if(seen.has(r.id))errors.push("duplicate "+r.id);seen.add(r.id);const p=codes.get(r.code);if(!p||p.name!==r.name)errors.push("point "+r.code+" "+r.name+" "+p?.name);if(!r.sourceIds.length||r.sourceIds.some(s=>!data.sources[s]))errors.push("source "+r.id);if(r.reviewStatus!=="text-reference-candidate")errors.push("review "+r.id);}for(const c of data.categories){if(c.expected!==null&&listCategory(data,c.id).length!==c.expected)errors.push("count "+c.id);}for(const id of ["LU","LI","ST","SP","HT","SI","BL","KI","PC","TE","GB","LR"]){const shu=data.links.filter(r=>r.type==="shu"&&r.target===id),yuan=data.links.find(r=>r.type==="yuan"&&r.target===id);if(shu.length!==5||new Set(shu.map(r=>r.role)).size!==5||shu.some(r=>codes.get(r.code)?.channel!==id))errors.push("shu "+id);if(!yuan||((shu[0]?.yinYang==="阴")!==(shu.find(r=>r.role==="输")?.code===yuan.code)))errors.push("yuan "+id);}return errors;}
const api={DATA,getPoint,listCategory,searchPoints,validate};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.FourSeasonPoints=api;
