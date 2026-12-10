'use strict';
const refs={
  "water": {
    "chapter": "灵枢·经水第十二",
    "url": "https://www.shidianguji.com/book/SK1418/chapter/1juroumearwo5",
    "parallel": "https://www.shidianguji.com/book/GJTS17/chapter/1lpfcdr19z4te"
  },
  "cycle": {
    "chapter": "灵枢·营气第十六",
    "url": "https://www.shidianguji.com/book/SK1418/chapter/1juroumyrcg8i"
  },
  "branch": {
    "chapter": "灵枢·脉度第十七",
    "url": "https://tcm.shuiming.cc/neijing/lingshu/17"
  },
  "points": {
    "chapter": "灵枢·九针十二原、本输",
    "url": "https://ctext.org/huangdi-neijing/ben-shu/zhs",
    "parallel": "https://www.zghdl.com.cn/details/hdnj/1b01c613-aab7-4fec-b9bb-3fc1fc39b48c"
  },
  "divergent": {
    "chapter": "灵枢·经别第十一",
    "url": "https://www.neijing.wiki/chapters/lingshu-11"
  }
};
const nodes=[
  {
    "id": "GB",
    "branch": "子",
    "name": "足少阳胆经",
    "water": "渭水",
    "group": "足阳",
    "direction": "头面→足",
    "next": "LR",
    "junction": "足部·大趾间",
    "pair": "LR",
    "index": 0,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "LR",
    "branch": "丑",
    "name": "足厥阴肝经",
    "water": "渑水",
    "group": "足阴",
    "direction": "足→胸腹内",
    "next": "LU",
    "junction": "体内·肝至肺",
    "pair": "GB",
    "index": 1,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "LU",
    "branch": "寅",
    "name": "手太阴肺经",
    "water": "河水",
    "group": "手阴",
    "direction": "胸→手",
    "next": "LI",
    "junction": "手部·指端联系",
    "pair": "LI",
    "index": 2,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "LI",
    "branch": "卯",
    "name": "手阳明大肠经",
    "water": "江水",
    "group": "手阳",
    "direction": "手→头面",
    "next": "ST",
    "junction": "头面",
    "pair": "LU",
    "index": 3,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "ST",
    "branch": "辰",
    "name": "足阳明胃经",
    "water": "海水",
    "group": "足阳",
    "direction": "头面→足",
    "next": "SP",
    "junction": "足部·大趾间",
    "pair": "SP",
    "index": 4,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "SP",
    "branch": "巳",
    "name": "足太阴脾经",
    "water": "湖水",
    "group": "足阴",
    "direction": "足→胸腹",
    "next": "HT",
    "junction": "体内·脾至心",
    "pair": "ST",
    "index": 5,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "HT",
    "branch": "午",
    "name": "手少阴心经",
    "water": "济水",
    "group": "手阴",
    "direction": "胸→手",
    "next": "SI",
    "junction": "手部·小指",
    "pair": "SI",
    "index": 6,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "SI",
    "branch": "未",
    "name": "手太阳小肠经",
    "water": "淮水",
    "group": "手阳",
    "direction": "手→头面",
    "next": "BL",
    "junction": "头面·目内眦",
    "pair": "HT",
    "index": 7,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "BL",
    "branch": "申",
    "name": "足太阳膀胱经",
    "water": "清水",
    "group": "足阳",
    "direction": "头面→足",
    "next": "KI",
    "junction": "足部·小趾至足心",
    "pair": "KI",
    "index": 8,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "KI",
    "branch": "酉",
    "name": "足少阴肾经",
    "water": "汝水",
    "group": "足阴",
    "direction": "足→胸腹",
    "next": "PC",
    "junction": "体内·胸中",
    "pair": "BL",
    "index": 9,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "PC",
    "branch": "戌",
    "name": "手厥阴心包经",
    "water": "漳水",
    "group": "手阴",
    "direction": "胸→手",
    "next": "TE",
    "junction": "手部·指端联系",
    "pair": "TE",
    "index": 10,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  },
  {
    "id": "TE",
    "branch": "亥",
    "name": "手少阳三焦经",
    "water": "漯水",
    "group": "手阳",
    "direction": "手→头面",
    "next": "GB",
    "junction": "经文描述体内三焦至胆",
    "pair": "PC",
    "index": 11,
    "sourceIds": [
      "water",
      "cycle"
    ],
    "reviewStatus": "text-reference-candidate"
  }
];
const concepts=[
  {
    "id": "jing",
    "term": "经脉",
    "kind": "network-layer",
    "parent": null,
    "source": "branch",
    "explanation": "传统理论中的主要经行通路",
    "analogy": "干流"
  },
  {
    "id": "luo",
    "term": "络脉",
    "kind": "network-layer",
    "parent": "jing",
    "source": "branch",
    "explanation": "经脉分出的络属联系",
    "analogy": "支流、横向水网"
  },
  {
    "id": "sun",
    "term": "孙络",
    "kind": "network-layer",
    "parent": "luo",
    "source": "branch",
    "explanation": "络脉进一步分出的细小联系",
    "analogy": "细小水网"
  },
  {
    "id": "bie",
    "term": "经别",
    "kind": "parallel-relation",
    "parent": null,
    "source": "divergent",
    "explanation": "十二经的别行及内外联系，不能当成孙络一级",
    "analogy": "另行通道与网络连接"
  },
  {
    "id": "shu-general",
    "term": "腧穴（俞穴）",
    "kind": "point-category",
    "parent": null,
    "source": "points",
    "explanation": "传统穴位统称；特定语境下俞可指输穴或背俞穴",
    "analogy": "水系中的标记节点"
  },
  {
    "id": "five-shu",
    "term": "五输穴",
    "kind": "point-category",
    "parent": "shu-general",
    "source": "points",
    "explanation": "井、荥、输、经、合五类特定穴",
    "analogy": "五类水流意象节点"
  },
  {
    "id": "well",
    "term": "井",
    "kind": "five-shu-type",
    "parent": "five-shu",
    "source": "points",
    "explanation": "所出为井",
    "analogy": "泉源"
  },
  {
    "id": "spring",
    "term": "荥",
    "kind": "five-shu-type",
    "parent": "five-shu",
    "source": "points",
    "explanation": "所溜为荥",
    "analogy": "初生小流"
  },
  {
    "id": "stream",
    "term": "输（俞）",
    "kind": "five-shu-type",
    "parent": "five-shu",
    "source": "points",
    "explanation": "所注为输",
    "analogy": "汇注"
  },
  {
    "id": "river-point",
    "term": "经（经穴类别）",
    "kind": "five-shu-type",
    "parent": "five-shu",
    "source": "points",
    "explanation": "所行为经；这里不是整条经脉的名称",
    "analogy": "流行通道"
  },
  {
    "id": "sea",
    "term": "合",
    "kind": "five-shu-type",
    "parent": "five-shu",
    "source": "points",
    "explanation": "所入为合",
    "analogy": "汇合"
  },
  {
    "id": "back-shu",
    "term": "背俞穴",
    "kind": "point-category",
    "parent": "shu-general",
    "source": null,
    "explanation": "另一类传统特定穴；独立来源与位置待核验，不等于五输之输",
    "analogy": null
  },
  {
    "id": "luo-point",
    "term": "络穴",
    "kind": "point-category",
    "parent": "shu-general",
    "source": null,
    "explanation": "传统络脉相关的特定穴；详细条目待核验",
    "analogy": "联系节点"
  },
  {
    "id": "yuan",
    "term": "原穴",
    "kind": "point-category",
    "parent": "shu-general",
    "source": null,
    "explanation": "另一类传统特定穴；不等于井穴",
    "analogy": null
  }
];
function cycleFrom(id){const start=nodes.find(n=>n.id===id);if(!start)throw RangeError("unknown channel");const result=[];let n=start;for(let i=0;i<12;i++){if(!n||result.includes(n.id))throw Error("invalid loop");result.push(n.id);n=nodes.find(x=>x.id===n.next);}if(n?.id!==id)throw Error("open loop");return result;}
function edges(){return nodes.flatMap(n=>[{from:n.id,to:n.next,type:"successor",directed:true,junction:n.junction,source:"cycle"},...(n.index<nodes.find(x=>x.id===n.pair).index?[{from:n.id,to:n.pair,type:"paired",directed:false}]:[])]);}
function currentNode(index){if(!Number.isInteger(index)||index<0||index>11)throw RangeError("invalid clock index");return nodes[index];}
const api={refs,nodes,concepts,cycleFrom,edges,currentNode};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.FourSeasonNetwork=api;
