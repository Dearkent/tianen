'use strict';
const GRAPH={
  "schemaVersion": 1,
  "reviewStatus": "text-reference-candidate",
  "sources": {
    "jing": {
      "title": "灵枢·经脉第十",
      "url": "https://www.shidianguji.com/book/SK1418/chapter/1juroumeaquqt",
      "edition": "识典古籍《灵枢经》在线文本"
    },
    "bie": {
      "title": "灵枢·经别第十一",
      "url": "https://www.shidianguji.com/book/SK1418/chapter/1juroumeark11",
      "edition": "识典古籍《灵枢经》在线文本"
    },
    "jin": {
      "title": "灵枢·经筋第十三",
      "url": "https://www.shidianguji.com/book/SK1418/chapter/1juroumyrbeb6",
      "edition": "识典古籍《灵枢经》在线文本"
    },
    "du": {
      "title": "灵枢·脉度第十七",
      "url": "https://www.shidianguji.com/book/SBCK073/chapter/SBCK073_23",
      "edition": "识典古籍《黄帝素问灵枢经》在线文本"
    },
    "skin": {
      "title": "素问·皮部论第五十六",
      "url": "https://www.shidianguji.com/mid-page/7499218625007599626",
      "edition": "识典古籍《黄帝内经素问》在线文本"
    },
    "nan": {
      "title": "难经·第二十六至二十八难",
      "url": "https://zh.wikisource.org/zh-hans/%E9%9B%A3%E7%B6%93",
      "edition": "维基文库在线文本"
    },
    "nan26": {
      "title": "难经·第二十六难",
      "url": "https://www.shidianguji.com/mid-page/7436500627238158373",
      "edition": "识典古籍在线文本"
    }
  },
  "records": [
    {
      "id": "jing-GB",
      "layer": "jing",
      "name": "足少阳经脉",
      "channel": "GB",
      "source": "jing",
      "summary": "头侧、胸胁、下肢外侧至足；另有胸腹与大趾支线",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-GB",
      "layer": "luo",
      "name": "光明络",
      "channel": "GB",
      "source": "jing",
      "summary": "与足厥阴经相关的别络（传统分类）",
      "pointCode": "GB37",
      "relatedChannel": "LR",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-GB",
      "layer": "bie",
      "name": "足少阳经别",
      "channel": "GB",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-GB",
      "layer": "jin",
      "name": "足少阳经筋",
      "channel": "GB",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-GB",
      "layer": "skin",
      "name": "足少阳皮部",
      "channel": "GB",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-LR",
      "layer": "jing",
      "name": "足厥阴经脉",
      "channel": "LR",
      "source": "jing",
      "summary": "足背、下肢内侧、腹胁及头部；另有唇内及入肺支线",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-LR",
      "layer": "luo",
      "name": "蠡沟络",
      "channel": "LR",
      "source": "jing",
      "summary": "与足少阳经相关的别络（传统分类）",
      "pointCode": "LR5",
      "relatedChannel": "GB",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-LR",
      "layer": "bie",
      "name": "足厥阴经别",
      "channel": "LR",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-LR",
      "layer": "jin",
      "name": "足厥阴经筋",
      "channel": "LR",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-LR",
      "layer": "skin",
      "name": "足厥阴皮部",
      "channel": "LR",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-LU",
      "layer": "jing",
      "name": "手太阴经脉",
      "channel": "LU",
      "source": "jing",
      "summary": "胸部至手臂内侧与拇指；腕部另行至食指",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-LU",
      "layer": "luo",
      "name": "列缺络",
      "channel": "LU",
      "source": "jing",
      "summary": "与手阳明经相关的别络（传统分类）",
      "pointCode": "LU7",
      "relatedChannel": "LI",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-LU",
      "layer": "bie",
      "name": "手太阴经别",
      "channel": "LU",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-LU",
      "layer": "jin",
      "name": "手太阴经筋",
      "channel": "LU",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-LU",
      "layer": "skin",
      "name": "手太阴皮部",
      "channel": "LU",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-LI",
      "layer": "jing",
      "name": "手阳明经脉",
      "channel": "LI",
      "source": "jing",
      "summary": "食指、上肢外侧、肩颈与面部；胸腹内有脏腑联系",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-LI",
      "layer": "luo",
      "name": "偏历络",
      "channel": "LI",
      "source": "jing",
      "summary": "与手太阴经相关的别络（传统分类）",
      "pointCode": "LI6",
      "relatedChannel": "LU",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-LI",
      "layer": "bie",
      "name": "手阳明经别",
      "channel": "LI",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-LI",
      "layer": "jin",
      "name": "手阳明经筋",
      "channel": "LI",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-LI",
      "layer": "skin",
      "name": "手阳明皮部",
      "channel": "LI",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-ST",
      "layer": "jing",
      "name": "足阳明经脉",
      "channel": "ST",
      "source": "jing",
      "summary": "面部、前身、下肢前侧至足；头面、腹内及足部另有支线",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-ST",
      "layer": "luo",
      "name": "丰隆络",
      "channel": "ST",
      "source": "jing",
      "summary": "与足太阴经相关的别络（传统分类）",
      "pointCode": "ST40",
      "relatedChannel": "SP",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-ST",
      "layer": "bie",
      "name": "足阳明经别",
      "channel": "ST",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-ST",
      "layer": "jin",
      "name": "足阳明经筋",
      "channel": "ST",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-ST",
      "layer": "skin",
      "name": "足阳明皮部",
      "channel": "ST",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-SP",
      "layer": "jing",
      "name": "足太阴经脉",
      "channel": "SP",
      "source": "jing",
      "summary": "足内侧、下肢内侧、腹胸；内行联系舌及心",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-SP",
      "layer": "luo",
      "name": "公孙络",
      "channel": "SP",
      "source": "jing",
      "summary": "与足阳明经相关的别络（传统分类）",
      "pointCode": "SP4",
      "relatedChannel": "ST",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-SP",
      "layer": "bie",
      "name": "足太阴经别",
      "channel": "SP",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-SP",
      "layer": "jin",
      "name": "足太阴经筋",
      "channel": "SP",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-SP",
      "layer": "skin",
      "name": "足太阴皮部",
      "channel": "SP",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-HT",
      "layer": "jing",
      "name": "手少阴经脉",
      "channel": "HT",
      "source": "jing",
      "summary": "腋部、上肢内后侧、小指；内行与胸中、咽、目有关",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-HT",
      "layer": "luo",
      "name": "通里络",
      "channel": "HT",
      "source": "jing",
      "summary": "与手太阳经相关的别络（传统分类）",
      "pointCode": "HT5",
      "relatedChannel": "SI",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-HT",
      "layer": "bie",
      "name": "手少阴经别",
      "channel": "HT",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-HT",
      "layer": "jin",
      "name": "手少阴经筋",
      "channel": "HT",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-HT",
      "layer": "skin",
      "name": "手少阴皮部",
      "channel": "HT",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-SI",
      "layer": "jing",
      "name": "手太阳经脉",
      "channel": "SI",
      "source": "jing",
      "summary": "小指、上肢后侧、肩胛与面部；另有胸腹内行",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-SI",
      "layer": "luo",
      "name": "支正络",
      "channel": "SI",
      "source": "jing",
      "summary": "与手少阴经相关的别络（传统分类）",
      "pointCode": "SI7",
      "relatedChannel": "HT",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-SI",
      "layer": "bie",
      "name": "手太阳经别",
      "channel": "SI",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-SI",
      "layer": "jin",
      "name": "手太阳经筋",
      "channel": "SI",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-SI",
      "layer": "skin",
      "name": "手太阳皮部",
      "channel": "SI",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-BL",
      "layer": "jing",
      "name": "足太阳经脉",
      "channel": "BL",
      "source": "jing",
      "summary": "头部、背腰、下肢后侧至足；背部有不同支线并在膝后联系",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-BL",
      "layer": "luo",
      "name": "飞扬络",
      "channel": "BL",
      "source": "jing",
      "summary": "与足少阴经相关的别络（传统分类）",
      "pointCode": "BL58",
      "relatedChannel": "KI",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-BL",
      "layer": "bie",
      "name": "足太阳经别",
      "channel": "BL",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-BL",
      "layer": "jin",
      "name": "足太阳经筋",
      "channel": "BL",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-BL",
      "layer": "skin",
      "name": "足太阳皮部",
      "channel": "BL",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-KI",
      "layer": "jing",
      "name": "足少阴经脉",
      "channel": "KI",
      "source": "jing",
      "summary": "足底、下肢内侧、腹胸；内行延伸至咽舌、胸中",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-KI",
      "layer": "luo",
      "name": "大钟络",
      "channel": "KI",
      "source": "jing",
      "summary": "与足太阳经相关的别络（传统分类）",
      "pointCode": "KI4",
      "relatedChannel": "BL",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-KI",
      "layer": "bie",
      "name": "足少阴经别",
      "channel": "KI",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-KI",
      "layer": "jin",
      "name": "足少阴经筋",
      "channel": "KI",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-KI",
      "layer": "skin",
      "name": "足少阴皮部",
      "channel": "KI",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-PC",
      "layer": "jing",
      "name": "手厥阴经脉",
      "channel": "PC",
      "source": "jing",
      "summary": "胸部、上肢掌侧、中指；掌部另有无名指支线",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-PC",
      "layer": "luo",
      "name": "内关络",
      "channel": "PC",
      "source": "jing",
      "summary": "与手少阳经相关的别络（传统分类）",
      "pointCode": "PC6",
      "relatedChannel": "TE",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-PC",
      "layer": "bie",
      "name": "手厥阴经别",
      "channel": "PC",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-PC",
      "layer": "jin",
      "name": "手厥阴经筋",
      "channel": "PC",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-PC",
      "layer": "skin",
      "name": "手厥阴皮部",
      "channel": "PC",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jing-TE",
      "layer": "jing",
      "name": "手少阳经脉",
      "channel": "TE",
      "source": "jing",
      "summary": "无名指、上肢外侧、肩颈及耳周；另有胸内和眼周支线",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-TE",
      "layer": "luo",
      "name": "外关络",
      "channel": "TE",
      "source": "jing",
      "summary": "与手厥阴经相关的别络（传统分类）",
      "pointCode": "TE5",
      "relatedChannel": "PC",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "bie-TE",
      "layer": "bie",
      "name": "手少阳经别",
      "channel": "TE",
      "source": "bie",
      "summary": "十二经别中的对应条目；离合出入细节待逐段校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "jin-TE",
      "layer": "jin",
      "name": "手少阳经筋",
      "channel": "TE",
      "source": "jin",
      "summary": "经筋独立体系中的对应条目，不能用经脉线替代。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "skin-TE",
      "layer": "skin",
      "name": "手少阳皮部",
      "channel": "TE",
      "source": "skin",
      "summary": "按十二经分类的传统体表分区索引，不是已绘制的皮肤边界。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-CV",
      "layer": "luo",
      "name": "任脉之别（尾翳）",
      "channel": "CV",
      "source": "jing",
      "summary": "原文称尾翳，现代目录关联鸠尾；名称区别保留，关联尚待核验。",
      "pointCode": "CV15",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-GV",
      "layer": "luo",
      "name": "督脉之别（长强）",
      "channel": "GV",
      "source": "jing",
      "summary": "督脉另有别络。",
      "pointCode": "GV1",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-SP-great",
      "layer": "luo",
      "name": "脾之大络（大包）",
      "channel": "SP",
      "source": "jing",
      "summary": "独立于公孙络的另一络类条目，传统描述分布胸胁。",
      "pointCode": "SP21",
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-yangqiao",
      "layer": "luo",
      "name": "阳跷之络",
      "channel": null,
      "source": "nan26",
      "summary": "难经二十六难的阳络，不自动等同督脉别络。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "luo-yinqiao",
      "layer": "luo",
      "name": "阴跷之络",
      "channel": null,
      "source": "nan26",
      "summary": "难经二十六难的阴络，不自动等同任脉别络。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "sun",
      "layer": "sun",
      "name": "孙络",
      "channel": null,
      "source": "du",
      "summary": "络脉再分出的细小联系；没有可靠坐标，不指定固定数量。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "qi-CV",
      "layer": "qi",
      "name": "任脉",
      "channel": "CV",
      "source": "nan",
      "summary": "奇经八脉之一；独立于十二时辰主循环，详细循行待校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "qi-GV",
      "layer": "qi",
      "name": "督脉",
      "channel": "GV",
      "source": "nan",
      "summary": "奇经八脉之一；独立于十二时辰主循环，详细循行待校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "qi-CH",
      "layer": "qi",
      "name": "冲脉",
      "channel": null,
      "source": "nan",
      "summary": "奇经八脉之一；独立于十二时辰主循环，详细循行待校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "qi-DAI",
      "layer": "qi",
      "name": "带脉",
      "channel": null,
      "source": "nan",
      "summary": "奇经八脉之一；独立于十二时辰主循环，详细循行待校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "qi-YINQIAO",
      "layer": "qi",
      "name": "阴跷脉",
      "channel": null,
      "source": "nan",
      "summary": "奇经八脉之一；独立于十二时辰主循环，详细循行待校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "qi-YANGQIAO",
      "layer": "qi",
      "name": "阳跷脉",
      "channel": null,
      "source": "nan",
      "summary": "奇经八脉之一；独立于十二时辰主循环，详细循行待校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "qi-YINWEI",
      "layer": "qi",
      "name": "阴维脉",
      "channel": null,
      "source": "nan",
      "summary": "奇经八脉之一；独立于十二时辰主循环，详细循行待校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    },
    {
      "id": "qi-YANGWEI",
      "layer": "qi",
      "name": "阳维脉",
      "channel": null,
      "source": "nan",
      "summary": "奇经八脉之一；独立于十二时辰主循环，详细循行待校勘。",
      "pointCode": null,
      "reviewStatus": "text-reference-candidate",
      "geometryStatus": "not-authored"
    }
  ],
  "editions": {
    "lingshu": [
      "luo-GB",
      "luo-LR",
      "luo-LU",
      "luo-LI",
      "luo-ST",
      "luo-SP",
      "luo-HT",
      "luo-SI",
      "luo-BL",
      "luo-KI",
      "luo-PC",
      "luo-TE",
      "luo-CV",
      "luo-GV",
      "luo-SP-great"
    ],
    "nanjing": [
      "luo-GB",
      "luo-LR",
      "luo-LU",
      "luo-LI",
      "luo-ST",
      "luo-SP",
      "luo-HT",
      "luo-SI",
      "luo-BL",
      "luo-KI",
      "luo-PC",
      "luo-TE",
      "luo-yangqiao",
      "luo-yinqiao",
      "luo-SP-great"
    ]
  },
  "unions": [
    {
      "id": "he-1",
      "label": "第一合",
      "members": [
        "bie-BL",
        "bie-KI"
      ],
      "source": "bie",
      "reviewStatus": "text-reference-candidate",
      "note": null
    },
    {
      "id": "he-2",
      "label": "第二合",
      "members": [
        "bie-GB",
        "bie-LR"
      ],
      "source": "bie",
      "reviewStatus": "text-reference-candidate",
      "note": "所用在线本此处作一合；按篇章顺序暂编第二组，保留异文待核。"
    },
    {
      "id": "he-3",
      "label": "第三合",
      "members": [
        "bie-ST",
        "bie-SP"
      ],
      "source": "bie",
      "reviewStatus": "text-reference-candidate",
      "note": null
    },
    {
      "id": "he-4",
      "label": "第四合",
      "members": [
        "bie-SI",
        "bie-HT"
      ],
      "source": "bie",
      "reviewStatus": "text-reference-candidate",
      "note": null
    },
    {
      "id": "he-5",
      "label": "第五合",
      "members": [
        "bie-TE",
        "bie-PC"
      ],
      "source": "bie",
      "reviewStatus": "text-reference-candidate",
      "note": null
    },
    {
      "id": "he-6",
      "label": "第六合",
      "members": [
        "bie-LI",
        "bie-LU"
      ],
      "source": "bie",
      "reviewStatus": "text-reference-candidate",
      "note": null
    }
  ],
  "layers": [
    {
      "id": "jing",
      "label": "十二经脉",
      "analogy": "主干江河"
    },
    {
      "id": "luo",
      "label": "十五络",
      "analogy": "支流与横向联系"
    },
    {
      "id": "sun",
      "label": "孙络",
      "analogy": "细小水网"
    },
    {
      "id": "bie",
      "label": "十二经别",
      "analogy": "独立的另行通道"
    },
    {
      "id": "jin",
      "label": "十二经筋",
      "analogy": "另一类传统联系，不作河道等同"
    },
    {
      "id": "skin",
      "label": "十二皮部",
      "analogy": "分区图层"
    },
    {
      "id": "qi",
      "label": "奇经八脉",
      "analogy": "独立的调节网络意象"
    }
  ]
};
function listLayer(g,layer,edition="lingshu"){if(!g.layers.some(l=>l.id===layer))throw RangeError("layer");if(!Object.hasOwn(g.editions,edition))throw RangeError("edition");return g.records.filter(r=>r.layer===layer&&(layer!=="luo"||g.editions[edition].includes(r.id)));}
function related(g,channel,edition="lingshu"){return g.layers.flatMap(l=>listLayer(g,l.id,edition)).filter(r=>r.channel===channel||r.relatedChannel===channel);}
function validate(g,points){const errs=[],map=new Map(g.records.map(r=>[r.id,r])),codes=new Set(points.map(p=>p.code));if(map.size!==g.records.length)errs.push("duplicate");for(const r of g.records){if(!g.sources[r.source])errs.push("source:"+r.id);if(r.pointCode&&!codes.has(r.pointCode))errs.push("point:"+r.id);if(r.geometryStatus!=="not-authored")errs.push("geometry:"+r.id);}for(const [key,list] of Object.entries(g.editions)){if(new Set(list).size!==15||list.length!==15||list.some(id=>map.get(id)?.layer!=="luo"))errs.push("edition:"+key);}const members=g.unions.flatMap(u=>u.members);if(members.length!==12||new Set(members).size!==12||members.some(id=>map.get(id)?.layer!=="bie"))errs.push("unions");return errs;}
const api={GRAPH,listLayer,related,validate};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.FourSeasonLayers=api;
