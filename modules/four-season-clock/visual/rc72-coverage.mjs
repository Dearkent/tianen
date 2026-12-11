// RC7.2 research-only coverage audit. No inferred coordinates and no clinical claims.
export const MERIDIAN_IDS=Object.freeze(["GB","LR","LU","LI","ST","SP","HT","SI","BL","KI","PC","TE"]);
export function auditMeridians(catalog,segments){
 if(!catalog||!Array.isArray(catalog.points)||!Array.isArray(segments))throw Error("invalid meridian audit input");
 const out=[];
 for(const id of MERIDIAN_IDS){
  const points=catalog.points.filter(p=>p.channel===id).sort((a,b)=>a.order-b.order);
  const ready=points.filter(p=>p.modeled&&p.reviewStatus==="candidate"&&Array.isArray(p.pos)&&p.pos.length===3&&p.pos.every(Number.isFinite));
  const available=new Set(ready.map(p=>p.code));
  const missing=points.filter(p=>!available.has(p.code)).map(p=>({code:p.code,name:p.name||"",reason:p.modeled?"invalid-or-unreviewed-position":"no-3d-coordinate"}));
  const lines=segments.filter(s=>s.channel===id&&s.reviewStatus==="candidate");
  const linked=new Set(lines.flatMap(s=>[s.a,s.b]));
  const isolated=ready.filter(p=>!linked.has(p.code)).map(p=>p.code);
  const breaks=[];
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i];
   if(b.order!==a.order+1)breaks.push({a:a.code,b:b.code,reason:"catalog-order-gap"});
   else if(!available.has(a.code)||!available.has(b.code))breaks.push({a:a.code,b:b.code,reason:"position-missing"});
   else if(!lines.some(x=>x.a===a.code&&x.b===b.code))breaks.push({a:a.code,b:b.code,reason:"candidate-line-rejected"});
  }
  out.push({id,total:points.length,modeled:ready.length,missing,segments:lines.length,isolated,breaks,completeness:points.length?ready.length/points.length:0,review:"candidate-not-anatomically-validated"});
 }
 return out;
}
