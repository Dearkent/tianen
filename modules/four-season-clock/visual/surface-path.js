'use strict';
/**
 * Geometry-only verification of educational candidate acupoint paths.
 * No dependencies on Three.js, clock, model materials, or medical assumptions.
 * Units are ORIGINAL MODEL COORDINATES, not cun, millimetres, or physiology.
 * Supports the original MakeHuman-derived triangle mesh in Guanxue/RC7.8.
 */
function finite3(v){
  return v!=null&&typeof v.length==='number'&&v.length===3&&
    Number.isFinite(v[0])&&Number.isFinite(v[1])&&Number.isFinite(v[2]);
}
function diff(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function addScaled(a,v,t){return [a[0]+v[0]*t,a[1]+v[1]*t,a[2]+v[2]*t];}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);}
function normalized(v){const d=Math.hypot(...v);return d>1e-12?v.map(x=>x/d):null;}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
/** Closest point of non-degenerate triangle ABC to P, from Voronoi regions. */
function nearestOnTriangle(p,a,b,c){
  const ab=diff(b,a),ac=diff(c,a),ap=diff(p,a);
  const d1=dot(ab,ap),d2=dot(ac,ap);
  if(d1<=0&&d2<=0)return a;
  const bp=diff(p,b),d3=dot(ab,bp),d4=dot(ac,bp);
  if(d3>=0&&d4<=d3)return b;
  const vc=d1*d4-d3*d2;
  if(vc<=0&&d1>=0&&d3<=0)return addScaled(a,ab,d1/(d1-d3));
  const cp=diff(p,c),d5=dot(ab,cp),d6=dot(ac,cp);
  if(d6>=0&&d5<=d6)return c;
  const vb=d5*d2-d1*d6;
  if(vb<=0&&d2>=0&&d6<=0)return addScaled(a,ac,d2/(d2-d6));
  const va=d3*d6-d5*d4;
  if(va<=0&&(d4-d3)>=0&&(d5-d6)>=0){
    const bc=diff(c,b),w=(d4-d3)/((d4-d3)+(d5-d6));
    return addScaled(b,bc,w);
  }
  const denom=va+vb+vc;
  if(Math.abs(denom)<1e-16)return a;
  const v=vb/denom,w=vc/denom;
  return [a[0]+ab[0]*v+ac[0]*w,a[1]+ab[1]*v+ac[1]*w,a[2]+ab[2]*v+ac[2]*w];
}
/** Prepare vertex→face adjacency once; avoids scanning every face per lookup. */
function prepareSurface(positions,indices){
  if(!positions||!indices||typeof positions.length!=='number'||typeof indices.length!=='number'||
     positions.length%3!==0||indices.length%3!==0||positions.length<9||indices.length<3)
    throw new RangeError('triangle mesh shape invalid');
  const count=positions.length/3,triangles=indices.length/3;
  if(count>500000||triangles>1000000)throw new RangeError('mesh exceeds research safety limit');
  for(let i=0;i<positions.length;i++)if(!Number.isFinite(positions[i]))throw new RangeError('nonfinite mesh vertex');
  const faces=Array.from({length:count},()=>[]);
  const faceNormals=new Array(triangles),validFaces=new Uint8Array(triangles);
  const at=n=>[positions[n*3],positions[n*3+1],positions[n*3+2]];
  let degenerateFaces=0;
  for(let f=0;f<triangles;f++){
    const ix=[indices[3*f],indices[3*f+1],indices[3*f+2]];
    if(ix.some(v=>!Number.isInteger(v)||v<0||v>=count))throw new RangeError('triangle vertex index out of bounds');
    const [a,b,c]=ix.map(at),normal=normalized(cross(diff(b,a),diff(c,a)));
    if(!normal){degenerateFaces++;continue;}
    validFaces[f]=1;faceNormals[f]=normal;
    for(const v of ix)faces[v].push(f);
  }
  if(degenerateFaces===triangles)throw new RangeError('mesh has no nondegenerate triangles');
  return {positions,indices,faces,faceNormals,validFaces,count,triangles,degenerateFaces};
}
function surfacePoint(mesh,query,opts={}){
  if(!finite3(query))throw new RangeError('nonfinite query');
  const k=opts.nearestVertices===undefined?4:opts.nearestVertices;
  if(!Number.isInteger(k)||k<1||k>12)throw new RangeError('nearestVertices outside 1..12');
  // Restrict face candidates to neighbourhood of the nearest k mesh vertices.
  // This is a LOCAL projector, not an exact global closest-face query.
  const nearest=[],v=mesh.positions;
  for(let i=0;i<mesh.count;i++){
    const j=i*3,dx=v[j]-query[0],dy=v[j+1]-query[1],dz=v[j+2]-query[2],d=dx*dx+dy*dy+dz*dz;
    if(nearest.length===k&&d>=nearest[nearest.length-1].d)continue;
    const at=nearest.findIndex(n=>d<n.d);
    if(at<0)nearest.push({i,d});else nearest.splice(at,0,{i,d});
    if(nearest.length>k)nearest.pop();
  }
  const candidates=new Set(nearest.flatMap(x=>mesh.faces[x.i]));
  let best=Infinity,point=null,normal=null,face=-1;
  const at=n=>[v[n*3],v[n*3+1],v[n*3+2]];
  for(const f of candidates){
    if(!mesh.validFaces[f])continue;
    const i=f*3,q=nearestOnTriangle(query,at(mesh.indices[i]),at(mesh.indices[i+1]),at(mesh.indices[i+2]));
    const d=dist(query,q);
    if(d<best){best=d;point=q;normal=mesh.faceNormals[f];face=f;}
  }
  if(!point)return {status:'no-valid-nearby-face',point:null,normal:null,distance:Infinity,face:-1};
  return {status:'projected',point,normal,distance:best,face};
}
function arcLengths(points){
  if(!Array.isArray(points)||points.length<2||points.some(x=>!finite3(x)))throw new RangeError('not a polyline');
  const cumulative=[0];
  for(let i=1;i<points.length;i++){
    const length=dist(points[i-1],points[i]);
    if(!Number.isFinite(length)||length<1e-9)throw new RangeError('zero-length or invalid segment');
    cumulative.push(cumulative[cumulative.length-1]+length);
  }
  const total=cumulative[cumulative.length-1];
  return {total,cumulative};
}
function sampleArc(points,progress){
  if(!Number.isFinite(progress))throw new RangeError('invalid progress');
  const {total,cumulative}=arcLengths(points);
  const target=Math.max(0,Math.min(1,progress))*total;
  if(target===0)return points[0].slice();
  if(target===total)return points[points.length-1].slice(); // exact endpoint; avoid floating-point drift
  for(let i=1;i<cumulative.length;i++){
    if(target<=cumulative[i]||i===cumulative.length-1){
      const t=Math.max(0,Math.min(1,(target-cumulative[i-1])/(cumulative[i]-cumulative[i-1])));
      return points[i-1].map((v,k)=>v+(points[i][k]-v)*t);
    }
  }
  return points.at(-1).slice();
}
const DEFAULTS=Object.freeze({maxAnchorSnap:.42,maxMidSnap:.15,maxWithinRegionChord:1.22,maxAcrossRegionChord:.65,
 maxStep:.105,minNormalDot:.12,maxArcChordRatio:2.1,stepLength:.065,maxSteps:42});
function traceSurfaceSegment(mesh,anchorA,anchorB,opts={}){
  const conf={...DEFAULTS,...opts};
  for(const field of ['maxAnchorSnap','maxMidSnap','maxWithinRegionChord','maxAcrossRegionChord','maxStep','maxArcChordRatio','stepLength']){
    if(!Number.isFinite(conf[field])||conf[field]<=0)throw new RangeError('invalid path threshold: '+field);
  }
  if(!Number.isInteger(conf.maxSteps)||conf.maxSteps<5||conf.maxSteps>128||
     !Number.isFinite(conf.minNormalDot)||conf.minNormalDot< -1||conf.minNormalDot>1)
    throw new RangeError('invalid path sampler settings');
  if(!finite3(anchorA)||!finite3(anchorB))return {status:'rejected',reason:'invalid-anchor'};
  const chord=dist(anchorA,anchorB);
  if(chord<1e-6)return {status:'rejected',reason:'zero-chord'};
  if(chord>(opts.sameRegion===false?conf.maxAcrossRegionChord:conf.maxWithinRegionChord))
    return {status:'rejected',reason:'long-chord',chord};
  const a=surfacePoint(mesh,anchorA),b=surfacePoint(mesh,anchorB);
  if(a.status!=='projected'||b.status!=='projected'||a.distance>conf.maxAnchorSnap||b.distance>conf.maxAnchorSnap)
    return {status:'rejected',reason:'anchor-off-surface',snap:[a.distance,b.distance]};
  if(dot(a.normal,b.normal)<-.15)return {status:'rejected',reason:'opposing-anchor-normals'};
  const samples=[a.point],normals=[a.normal];
  const steps=Math.max(5,Math.min(conf.maxSteps,Math.ceil(dist(a.point,b.point)/conf.stepLength)));
  const allowed=Math.max(conf.maxStep,dist(a.point,b.point)/steps*3.1);
  for(let i=1;i<steps;i++){
    const desired=addScaled(a.point,diff(b.point,a.point),i/steps);
    const p=surfacePoint(mesh,desired);
    if(p.status!=='projected'||p.distance>conf.maxMidSnap)return {status:'rejected',reason:'midpoint-off-surface',step:i};
    if(dot(p.normal,normals[normals.length-1])<conf.minNormalDot)return {status:'rejected',reason:'normal-discontinuity',step:i};
    if(dist(p.point,samples[samples.length-1])>allowed)return {status:'rejected',reason:'surface-jump',step:i};
    if(dist(p.point,samples[samples.length-1])<1e-9)continue;
    samples.push(p.point);normals.push(p.normal);
  }
  if(dot(b.normal,normals[normals.length-1])<conf.minNormalDot)
    return {status:'rejected',reason:'end-normal-discontinuity'};
  if(dist(b.point,samples[samples.length-1])>allowed)return {status:'rejected',reason:'end-surface-jump'};
  if(dist(b.point,samples[samples.length-1])>1e-9)samples.push(b.point);
  let length;
  try{length=arcLengths(samples).total;}catch{return {status:'rejected',reason:'invalid-polyline'};}
  if(length/Math.max(chord,1e-9)>conf.maxArcChordRatio)return {status:'rejected',reason:'detour-too-long',ratio:length/chord};
  return {status:'candidate-fragment',points:samples,length,unit:'model-unit',chord,
    snap:[a.distance,b.distance],note:'Geometry-only candidate; not clinical path, body-depth measurement or qi speed'};
}
/** Pairwise audit uses explicit sequential pairs from route-audit.js; never bridges gaps. */
function auditAtlasSurface(atlas,routeAudit,mesh){
  if(!atlas||!Array.isArray(atlas.points)||!routeAudit||!Array.isArray(routeAudit.channels))
    throw new TypeError('atlas and route audit report are required');
  const byCode=new Map(),duplicateCodes=new Set(),rows=[],counts={candidateFragments:0,rejectedFragments:0};
  for(const point of atlas.points){
    if(byCode.has(point.code)){duplicateCodes.add(point.code);continue;}
    byCode.set(point.code,point);
  }
  for(const ch of routeAudit.channels){
    for(const [aCode,bCode] of ch.candidateAdjacentPairs){
      const a=byCode.get(aCode),b=byCode.get(bCode);
      if(duplicateCodes.has(aCode)||duplicateCodes.has(bCode)){
        rows.push({channel:ch.channel,a:aCode,b:bCode,side:'unknown',status:'rejected',reason:'ambiguous-duplicate-code'});
        counts.rejectedFragments++;continue;
      }
      if(!a||!b||a.channel!==b.channel||b.order!==a.order+1)throw new Error('invalid candidate topology');
      if(a.bilateral!==b.bilateral){rows.push({channel:ch.channel,a:aCode,b:bCode,side:'unknown',status:'rejected',reason:'side-mismatch'});counts.rejectedFragments++;continue;}
      const sides=a.bilateral?[-1,1]:[1];
      for(const side of sides){
        const coords=(p)=>[side*p.pos[0],p.pos[1],p.pos[2]];
        const geometry=traceSurfaceSegment(mesh,coords(a),coords(b),{sameRegion:a.region===b.region});
        const row={channel:ch.channel,a:aCode,b:bCode,side:a.bilateral?(side===1?'positive-x':'negative-x'):'midline',...geometry};
        rows.push(row);
        if(row.status==='candidate-fragment')counts.candidateFragments++;else counts.rejectedFragments++;
      }
    }
  }
  return {schemaVersion:1,status:'geometry-candidate-only',...counts,fragments:rows,
    routeComplete:false,bodyDepthMapped:false,qiLocationInferred:false,
    warning:'No missing points, internal branches, sides or physiological clock phase may be inferred from these fragments.'};
}
const api={finite3,prepareSurface,nearestOnTriangle,surfacePoint,arcLengths,sampleArc,traceSurfaceSegment,auditAtlasSurface};
if(typeof module==='object'&&module.exports)module.exports=api;
else globalThis.FourSeasonSurfacePath=api;
