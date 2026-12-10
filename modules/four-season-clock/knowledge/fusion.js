'use strict';
const SOURCES={
  "clock": {
    "title": "四时生命钟 core.js 传统时辰与季末归土约定",
    "url": null
  },
  "calendar": {
    "title": "香港天文台公历与农历对照表（日级数据）",
    "url": "https://www.hko.gov.hk/tc/gts/time/conversion.htm"
  },
  "hou": {
    "title": "中国农业博物馆·二十四节气与七十二物候",
    "url": "https://www.ciae.com.cn/detail/zh/147.html"
  },
  "houClassic": {
    "title": "月令七十二候集解（书目入口，候名待逐项校勘）",
    "url": "https://zh.wikisource.org/zh-hans/%E6%9C%88%E4%BB%A4%E4%B8%83%E5%8D%81%E4%BA%8C%E5%80%99%E9%9B%86%E8%A7%A3"
  },
  "qi": {
    "title": "素问·天元纪大论",
    "url": "https://ctext.org/wiki.pl?chapter=978393&if=gb&remap=gb"
  },
  "catalog": {
    "title": "观穴 2.5.0 候选目录",
    "url": "https://github.com/aicuc/3d-acupoint-atlas/tree/375692f800f6c32147ee02e67a78056493ea604e"
  }
};
const SEASON_ROWS=[
  [
    "春",
    "木",
    [
      "LR",
      "GB"
    ]
  ],
  [
    "夏",
    "火",
    [
      "HT",
      "SI"
    ]
  ],
  [
    "季末归土",
    "土",
    [
      "SP",
      "ST"
    ]
  ],
  [
    "秋",
    "金",
    [
      "LU",
      "LI"
    ]
  ],
  [
    "冬",
    "水",
    [
      "KI",
      "BL"
    ]
  ]
];
const QI_ROWS=[
  [
    "jueyin",
    "厥阴风木",
    "木"
  ],
  [
    "shaoyin",
    "少阴君火",
    "火"
  ],
  [
    "taiyin",
    "太阴湿土",
    "土"
  ],
  [
    "shaoyang",
    "少阳相火",
    "火"
  ],
  [
    "yangming",
    "阳明燥金",
    "金"
  ],
  [
    "taiyang",
    "太阳寒水",
    "水"
  ]
];
const TERMS=[
  "小寒",
  "大寒",
  "立春",
  "雨水",
  "惊蛰",
  "春分",
  "清明",
  "谷雨",
  "立夏",
  "小满",
  "芒种",
  "夏至",
  "小暑",
  "大暑",
  "立秋",
  "处暑",
  "白露",
  "秋分",
  "寒露",
  "霜降",
  "立冬",
  "小雪",
  "大雪",
  "冬至"
];
const ELEMENTS={
  "GB": "木",
  "LR": "木",
  "LU": "金",
  "LI": "金",
  "ST": "土",
  "SP": "土",
  "HT": "火",
  "SI": "火",
  "BL": "水",
  "KI": "水",
  "PC": "火",
  "TE": "火"
};
function createGraph(network,layers,points,catalog){
 const nodes=[],edges=[],sources={...SOURCES};for(const [prefix,group] of [["n",network.refs],["l",layers.GRAPH.sources],["p",points.DATA.sources]])for(const [key,value] of Object.entries(group))sources[prefix+":"+key]={title:value.title||value.chapter||value.name,url:value.url||null};
 const add=(id,kind,label,detail="",status="candidate")=>{nodes.push({id,kind,label,detail,status});return id;};
 const link=(from,to,kind,label,source,extra={})=>edges.push({from,to,kind,label,source,status:"reference-candidate",...extra});
 for(const e of ["木","火","土","金","水"])add("element:"+e,"element",e,"五行文化分类；各关系独立解释。");
 for(const [s,e,cs] of SEASON_ROWS){const id=add("season:"+s,"season",s,"四时五季约定");link(id,"element:"+e,"season-element","季节配属","clock");for(const c of cs)link(id,"channel:"+c,"season-pair","季节脏腑对应","clock");}
 for(const [id,name,e] of QI_ROWS){add("qi:"+id,"six-qi",name,"六气名义；未计算主客气、司天在泉或疾病。");link("qi:"+id,"element:"+e,"qi-element","传统六气配属","qi");}
 for(let i=0;i<TERMS.length;i++){const t=TERMS[i],id=add("term:"+t,"term",t,"北京时间日级节气资料");link(id,"term:"+TERMS[(i+1)%24],"term-next","下一节气","calendar",{directed:true});for(let h=1;h<=3;h++){const hid=add("hou:"+t+":"+h,"hou",t+["初候","二候","三候"][h-1],"每节气三候结构索引，候应名称待校勘。","index-only");link(id,hid,"term-hou","所属候序","hou");}}
 for(const n of network.nodes){const id=add("channel:"+n.id,"channel",n.name,n.direction),time=add("time:"+n.branch,"time",n.branch+"时","传统双时辰映射"),water=add("water:"+n.id,"water",n.water,"古经水名");link(time,id,"time-channel","时辰对应","clock");link(id,water,"channel-water","经水对应","n:water");link(id,"element:"+ELEMENTS[n.id],"channel-element","经脉五行配属","clock");}
 for(const e of network.edges())link("channel:"+e.from,"channel:"+e.to,e.type==="successor"?"channel-next":"channel-pair",e.type==="successor"?"循行后继":"表里关系","n:cycle",{directed:e.directed,junction:e.junction||null});
 for(const [id,name] of [["CV","任脉"],["GV","督脉"],["CH","冲脉"],["DAI","带脉"],["YINQIAO","阴跷脉"],["YANGQIAO","阳跷脉"],["YINWEI","阴维脉"],["YANGWEI","阳维脉"]])add("extra:"+id,"extra",name,"奇经分类，非十二时辰主循环");
 const channelId=c=>network.nodes.some(n=>n.id===c)?"channel:"+c:["CV","GV","CH","DAI","YINQIAO","YANGQIAO","YINWEI","YANGWEI"].includes(c)?"extra:"+c:null;
 for(const p of catalog.points){const id=add("point:"+p.code,"point",p.name+" "+p.code,p.modeled?"有候选模型记录":"暂无模型记录");const ch=channelId(p.channel);if(ch)link(id,ch,"belongs-channel","穴位归经","catalog");}
 for(const l of layers.GRAPH.records){const id=add("layer:"+l.id,"layer",l.name,l.summary,l.reviewStatus);const extra=l.layer==="qi"?channelId(l.id.slice(3)):null,ch=extra||channelId(l.channel);if(ch)link(id,ch,"layer-channel","图层对应","l:"+l.source,{edition:l.layer==="luo"?Object.keys(layers.GRAPH.editions).filter(k=>layers.GRAPH.editions[k].includes(l.id)):null});if(l.relatedChannel)link(id,channelId(l.relatedChannel),"layer-related","别络关联","l:"+l.source);if(l.pointCode)link(id,"point:"+l.pointCode,"layer-point","候选穴位目录关联","l:"+l.source);}
 for(const c of points.DATA.categories)add("category:"+c.id,"category",c.label,c.expected===null?"条目待补充":"传统特定穴分类");
 for(const r of points.DATA.links){const id=add("relation:"+r.id,"relation",r.name+" · "+r.role,r.type==="shu"?"五输穴五行与归经五行独立":"传统分类关系");link("point:"+r.code,id,"point-relation","特定穴身份","p:"+r.sourceIds[0],{sources:r.sourceIds.map(s=>"p:"+s)});link(id,"category:"+r.type,"relation-category","分类","p:"+r.sourceIds[0]);const ch=channelId(r.target);if(ch)link(id,ch,"relation-target","分类关联目标（非实际归经）","p:"+r.sourceIds[0]);else{const target="target:"+r.target;if(!nodes.some(n=>n.id===target))add(target,"target",r.target==="SP-great"?"脾之大络":r.target,"传统分类目标");link(id,target,"relation-target","分类关联目标","p:"+r.sourceIds[0]);}if(r.element)link(id,"element:"+r.element,"shu-element","五输穴配属","p:"+r.sourceIds[0]);}
 return {nodes,edges,sources};
}
function adjacent(g,id,edition="lingshu"){if(!["lingshu","nanjing"].includes(edition))throw new RangeError("edition");const membership=new Map(g.edges.filter(e=>Array.isArray(e.edition)).map(e=>[e.from,e.edition]));for(const node of g.nodes){if(node.kind==="layer"&&node.id.startsWith("layer:luo-")&&!membership.has(node.id)){if(node.id==="layer:luo-yangqiao"||node.id==="layer:luo-yinqiao")membership.set(node.id,["nanjing"]);}}const allowed=n=>!membership.has(n)||membership.get(n).includes(edition);return g.edges.filter(e=>(e.from===id||e.to===id)&&allowed(e.from)&&allowed(e.to)&&(!e.edition||e.edition.includes(edition))).map(e=>({edge:e,node:g.nodes.find(n=>n.id===(e.from===id?e.to:e.from)),direction:e.from===id?"out":"in"}));}
function search(g,query,kind=""){const q=String(query||"").trim().toUpperCase();return g.nodes.filter(n=>(!kind||kind===n.kind)&&(!q||n.id.toUpperCase().includes(q)||n.label.toUpperCase().includes(q))).slice(0,100);}
function currentContext(clock,calendar,epoch,offset){const x=clock.resolveClock(epoch,calendar,{offsetMinutes:offset}),a=x.annual;let hou=null;if(a.currentTerm&&a.nextTerm){const delta=clock.dayNumber(x.calendarDate)-a.currentTerm.n;if(delta>=0&&delta<a.nextTerm.n-a.currentTerm.n)hou="hou:"+a.currentTerm.name+":"+Math.min(3,Math.floor(delta/5)+1);}return {time:"time:"+x.daily.branch,season:a.season?"season:"+a.season.display:null,term:a.currentTerm?"term:"+a.currentTerm.name:null,hou,houPrecision:"civil-day-approximation",calendarStatus:a.status};}
function validate(g){const ids=new Set(g.nodes.map(n=>n.id)),errors=[];if(ids.size!==g.nodes.length)errors.push("duplicate node");for(const e of g.edges){if(!ids.has(e.from)||!ids.has(e.to))errors.push("dangling "+e.from+" "+e.to);if(!g.sources[e.source])errors.push("source "+e.source);}return errors;}
const api={createGraph,adjacent,search,currentContext,validate};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.FourSeasonFusion=api;
