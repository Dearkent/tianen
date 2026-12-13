'use strict';
/**
 * Read-only, evidence-scoped acupoint knowledge card renderer/model.
 * Built for Four Season Clock web and WeChat; no DOM, WebGL or network calls.
 * Clinical effects cannot be inferred from shared channel, position or tags.
 */
function validatePointCards(registry,atlas){
 const errors=[];
 if(!registry||registry.schemaVersion!==1||!Array.isArray(registry.cards)||!registry.sources||!registry.defaults)
   return ['invalid registry shape'];
 if(!atlas||!Array.isArray(atlas.points))return ['invalid atlas'];
 const names=new Map(atlas.points.map(p=>[p.code,p]));
 const seen=new Set();
 const allowed=new Set(['limited','moderate','high','very-low','not-rated']);
 for(const c of registry.cards){
  if(typeof c.code!=='string'||!/^SP(?:[1-9]|1[0-9]|2[01])$/.test(c.code)){errors.push('invalid code '+c.code);continue;}
  if(seen.has(c.code)){errors.push('duplicate card '+c.code);continue;}seen.add(c.code);
  const a=names.get(c.code);
  if(!a||a.name!==c.name||a.channel!==c.channel||a.order!==c.order)errors.push('catalog mismatch '+c.code);
  if(!c.location||typeof c.location.summary!=='string'||c.location.summary.trim().length<8||
     c.location.status!=='standard-text-checked'||c.location.locator!=='§5.4.'+c.order||
     c.location.sourceId!=='GB12346-2021')errors.push('location without verified reference '+c.code);
  if(!Array.isArray(c.modernEvidence)||!Array.isArray(c.traditionalClaims)||!Array.isArray(c.safety))
    {errors.push('claims not split '+c.code);continue;}
  for(const claim of c.modernEvidence){
   const study=registry.sources[claim.sourceId];
   if(!study||!['systematic-review','trial','meta-analysis'].includes(study.kind)||
      !Array.isArray(study.pointCodes)||!study.pointCodes.includes(c.code)||
      !allowed.has(claim.confidence)||!claim.scope||!claim.evidenceType||
      !claim.summary||!Array.isArray(claim.interventions)||claim.interventions.length===0)
      errors.push('unsupported evidence '+c.code);
  }
  for(const claim of c.traditionalClaims){
   if(!claim.sourceId||!registry.sources[claim.sourceId]||!claim.label||!claim.status)
     errors.push('unsourced tradition '+c.code);
  }
  for(const risk of c.safety){
   if(!registry.sources[risk.sourceId]||!risk.kind||!risk.text||!risk.severity)
     errors.push('unsourced safety '+c.code);
  }
  if(!c.needleDepth||c.needleDepth.status!=='not-ingested'||c.needleDepth.value!==null)
    errors.push('unexpected invasive depth '+c.code);
 }
 for(let n=1;n<=21;n++)if(!seen.has('SP'+n))errors.push('missing SP'+n);
 if(registry.cards.length!==21)errors.push('registry count is not 21');
 return errors;
}
function getPointCard(registry,atlas,code){
 if(typeof code!=='string'||code.length>12||!/^([A-Z]{2,3}-?)?[A-Z0-9-]{1,9}$/.test(code))return null;
 const base=atlas?.points?.find(p=>p.code===code);
 if(!base)return null;
 const detail=registry?.cards?.find(c=>c.code===code)||null;
 const modelPos=base.modeled===true&&Array.isArray(base.pos)&&base.pos.length===3&&base.pos.every(Number.isFinite)
  ?base.pos.slice():null;
 const location=detail?.location?{...detail.location}:null;
 const claims=detail?.modernEvidence?.map(e=>({...e,interventions:e.interventions.slice()}))||[];
 const traditional=detail?.traditionalClaims?.map(t=>({...t}))||[];
 const safety=detail?.safety?.map(x=>({...x}))||[];
 const ids=new Set();
 if(location)ids.add(location.sourceId);
 for(const a of [...claims,...traditional,...safety])ids.add(a.sourceId);
 const sources=[...ids].filter(x=>registry.sources[x]).map(x=>({id:x,...registry.sources[x]}));
 return {
  code:base.code,name:base.name,channel:base.channel,order:base.order,region:base.region,
  standardLocation:location,
  traditionalCategory:base.specialTag||null,traditionalClaims:traditional,
  clinicalEvidence:claims,safety,sources,
  model:{exists:!!modelPos,position:modelPos,quality:'candidate-unreviewed',metric:'model-units-not-mm'},
  needleDepth:{status:detail?.needleDepth?.status||'not-ingested',value:null},
  summaryStatus:detail?'text-checked':'catalog-only',
  evidenceWarning:claims.length===0?'该穴位的专项临床效果证据尚未入库，不表示疗效已证实或无效。':null,
  disclaimer:registry.medicalDisclaimer
 };
}
const API=Object.freeze({validatePointCards,getPointCard});
if(typeof module==='object'&&module.exports)module.exports=API;
else globalThis.FourSeasonPointCards=API;
