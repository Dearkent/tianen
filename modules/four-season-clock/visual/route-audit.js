'use strict';

/**
 * Meridian route-coverage audit (data-quality only; never infers physiology).
 * Input is an atlas like research/guanxue/catalog-candidate.json.
 * The source stores points as candidate positions, not validated continuous paths.
 * Output is independent of DOM/Three.js for use in HTML, mini program and tests.
 */
const PRIMARY_CODES=Object.freeze(['LU','LI','ST','SP','HT','SI','BL','KI','PC','TE','GB','LR']);

function isValidPos(pos){
  return Array.isArray(pos)&&pos.length===3&&pos.every(Number.isFinite);
}
function analyzeMeridian(atlas,channelCode){
  if(!atlas||!Array.isArray(atlas.points)||!Array.isArray(atlas.channels))
    throw new TypeError('atlas must contain channels[] and points[]');
  if(typeof channelCode!=='string'||!PRIMARY_CODES.includes(channelCode))
    throw new RangeError('unknown primary meridian');
  const meta=atlas.channels.find(c=>c.code===channelCode);
  if(!meta||!Number.isInteger(meta.pointCount)||meta.pointCount<=0)
    throw new RangeError('missing or invalid channel pointCount');
  const count=meta.pointCount,points=atlas.points.filter(p=>p.channel===channelCode),byOrder=new Map();
  const invalid=[],duplicates=[];
  for(const p of points){
    if(!Number.isInteger(p.order)||p.order<1||p.order>count||p.code!==channelCode+p.order){
      invalid.push(p.code);continue;
    }
    if(byOrder.has(p.order)){duplicates.push(p.order);continue;}
    byOrder.set(p.order,p);
  }
  const modeled=[],unmodeled=[],missingRecords=[],statusByOrder=[];
  for(let i=1;i<=count;i++){
    const point=byOrder.get(i);
    if(!point){missingRecords.push(i);statusByOrder.push('missing-record');continue;}
    const ready=point.modeled===true&&isValidPos(point.pos)&&point.reviewStatus==='candidate';
    if(ready)modeled.push(point.code);else unmodeled.push(point.code);
    statusByOrder.push(ready?'candidate-point':'unmodeled');
  }
  const candidatePairs=[],interruptedPairs=[];
  for(let i=1;i<count;i++){
    if(statusByOrder[i-1]==='candidate-point'&&statusByOrder[i]==='candidate-point'){
      candidatePairs.push([channelCode+i,channelCode+(i+1)]);
    }else interruptedPairs.push([channelCode+i,channelCode+(i+1)]);
  }
  // Even complete coordinates would not certify internal branches, left/right
  // surfaces, correct topological route, anatomical depth or clinical position.
  const routeReady=false;
  return Object.freeze({
    channel:channelCode,name:meta.name||channelCode,expected:count,
    records:points.length,modeled:modeled.length,missing:count-modeled.length,
    coverage:modeled.length/count,
    modeledCodes:Object.freeze(modeled),unmodeledCodes:Object.freeze(unmodeled),
    missingRecordOrders:Object.freeze(missingRecords),
    malformedCodes:Object.freeze(invalid),duplicateOrders:Object.freeze(duplicates),
    candidateAdjacentPairs:Object.freeze(candidatePairs.map(p=>Object.freeze(p))),
    interruptedAdjacentPairs:Object.freeze(interruptedPairs.map(p=>Object.freeze(p))),
    dataLevel:'candidate-only',routeReady,autoFlowPermitted:routeReady,
    nextAction:missingRecords.length||unmodeled.length?'fill-and-review-points':'review-branches-and-geometry',
    note:'相邻已建模穴位仅形成候选拓扑边，尚未证明可在三维人体上连续连接；不能据此定位当刻气行位置。'
  });
}
function analyzeAtlas(atlas){
  const channels=PRIMARY_CODES.map(code=>analyzeMeridian(atlas,code));
  const totalExpected=channels.reduce((sum,c)=>sum+c.expected,0);
  const totalModeled=channels.reduce((sum,c)=>sum+c.modeled,0);
  const candidatePairs=channels.reduce((sum,c)=>sum+c.candidateAdjacentPairs.length,0);
  const interruptedPairs=channels.reduce((sum,c)=>sum+c.interruptedAdjacentPairs.length,0);
  return Object.freeze({
    schemaVersion:1,channels:Object.freeze(channels),
    totalExpected,totalModeled,coverage:totalModeled/totalExpected,
    candidatePairs,interruptedPairs,readyChannels:channels.filter(c=>c.autoFlowPermitted).length,
    source:atlas.source||null,status:'atlas-candidate-review',
    warning:'此报告审查候选经穴坐标与编号覆盖率，不证明经络实际几何路径或气血按时刻流动。'
  });
}
const api=Object.freeze({PRIMARY_CODES,isValidPos,analyzeMeridian,analyzeAtlas});
if(typeof module==='object'&&module.exports)module.exports=api;
else globalThis.FourSeasonRouteAudit=api;
