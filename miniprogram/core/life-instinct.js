'use strict';
const sources=Object.freeze({
  "guo": {
    "title": "《本能论新解：郭氏中医心悟》（修订版）",
    "authors": "郭生白、郭达成",
    "publisher": "中国中医药出版社",
    "year": 2025,
    "isbn": "9787513297745",
    "locator": "上篇 生白《本能论》篇 第一章",
    "url": "https://yuntaigo.com/book.action?recordid=bm1sZmtuZmM5Nzg3NTEzMjk3NzQ1",
    "scope": "公开书目及目录，未获得授权全书"
  },
  "guoText": {
    "title": "《本能论》网络文本",
    "url": "https://www.scribd.com/document/810425287",
    "scope": "术语对照，版本及授权待核"
  },
  "hippocrates": {
    "title": "Hippocratic Corpus, Epidemics VI, section 5",
    "url": "https://www.gutenberg.org/files/72583/72583-h/72583-h.htm",
    "scope": "传统英译，用户中文表述为意译而非逐字引文"
  },
  "physiology": {
    "title": "Homeostasis and evolution in relation to regeneration and repair",
    "url": "https://doi.org/10.1113/JP284426",
    "scope": "稳态与修复研究，不验证十一系统分类"
  },
  "repair": {
    "title": "Physiology, Wound Healing",
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK535406/",
    "scope": "伤口愈合机制与局限"
  },
  "food": {
    "title": "国家卫生健康委员会 食药物质公告（2019年第8号）",
    "url": "https://zwfw.nhc.gov.cn/kzx/tzgg/qt_235/202001/t20200106_1452.html",
    "scope": "部分物质仅作香辛料调味品，不是完整现行目录，禁止食品疾病治疗宣传"
  }
});
const rows=[["self-formation","自塑本能系统","生长发育、营养与物质合成"],["self-repair","自我修复本能系统","组织修复、伤口愈合"],["self-renewal","自我更新本能系统","细胞更新与组织维持"],["self-replication","自我复制本能系统","细胞复制、生殖与生命延续"],["inheritance","个性传递本能系统","遗传与个体差异"],["adaptation","应变本能系统","环境适应与应激反应"],["symbiosis","共生性本能系统","人体与微生物相互关系"],["exclusion","排异本能系统","免疫防御、代谢与排泄（分别研究）"],["regulation","自主调节系统","内环境稳态与生理调控"],["information","生命本能信息系统","神经、内分泌与细胞信号"],["mind","意念能","心理状态与身心相互作用"]];
const systems=Object.freeze(rows.map(([id,name,researchTopic],i)=>Object.freeze({id,number:i+1,name,sourceId:'guo',sourceStatus:'toc-confirmed',classification:'traditional-author-framework',researchTopic,relation:'research-question-not-equivalence',clinicalApproved:false,publishApproved:false})));
function getSystems(){return systems.map(x=>({...x}));}
function getSystem(id){const x=systems.find(s=>s.id===id);return x?{...x}:null;}
const layers=Object.freeze([{id:'instinct',title:'生命本能',role:'文化核心'},{id:'time',title:'天地四时',role:'生活时序与文化知识'},{id:'food',title:'药食同源',role:'合规食养知识'},{id:'practice',title:'日常实践',role:'饮食、睡眠、运动与生活记录'}]);
function getLearningLinks(id){const s=getSystem(id);return s?[{from:s.id,to:'guo',type:'source'},{from:s.id,to:s.researchTopic,type:'research-question',verifiedEquivalence:false}]:[];}
// No clinical inference, product recommendation, score or automatic advice can be emitted from this catalog.
function healthAdvice(){return {ok:false,code:'EDUCATION_ONLY'};}
module.exports={sources,getSystems,getSystem,layers,getLearningLinks,healthAdvice};