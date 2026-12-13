/**
 * 五十营：古籍总量计算，不以循行总距离声称实际穴位。
 * 《灵枢·五十营》《脉度》；经脉路径与后世时辰配经独立维护。
 */
export const CLASSIC=Object.freeze({
 cunPerBreath:6, breathPerCircuit:270, circuitsPerDay:50,
 cunPerCircuit:1620, breathPerDay:13500, durationSeconds:86400,
 sources:{
   wushiying:'https://www.shidianguji.com/book/SDZJ0097/chapter/1k2krlp6c1gyi',
   maidu:'https://www.shidianguji.com/book/SBCK073/chapter/SBCK073_23',
   yingqi:'https://zh.wikisource.org/zh-hans/靈樞經_(四庫全書本)/卷04'
 }
});
const entries=[
['GB','足少阳胆经','子',23,80,'足三阳'],
['LR','足厥阴肝经','丑',1,65,'足三阴'],
['LU','手太阴肺经','寅',3,35,'手三阴'],
['LI','手阳明大肠经','卯',5,50,'手三阳'],
['ST','足阳明胃经','辰',7,80,'足三阳'],
['SP','足太阴脾经','巳',9,65,'足三阴'],
['HT','手少阴心经','午',11,35,'手三阴'],
['SI','手太阳小肠经','未',13,50,'手三阳'],
['BL','足太阳膀胱经','申',15,80,'足三阳'],
['KI','足少阴肾经','酉',17,65,'足三阴'],
['PC','手厥阴心包经','戌',19,35,'手三阴'],
['TE','手少阳三焦经','亥',21,50,'手三阳']
];
export const SHICHEN=Object.freeze(entries.map(([id,name,branch,start,lengthCun,group])=>Object.freeze({id,name,branch,start,lengthCun,group})));
const mod=(n,m)=>((n%m)+m)%m;
function finite(n,name){if(!Number.isFinite(n))throw new TypeError(name+' must be finite');}
export function shichenAt(daySeconds){
 finite(daySeconds,'daySeconds');
 const t=mod(daySeconds,86400),slot=Math.floor(mod(t+3600,86400)/7200);
 const fraction=mod(t+3600,7200)/7200;
 return {...SHICHEN[slot],slot,fraction,secondsIntoShichen:fraction*7200};
}
export function fiveYingAt(daySeconds,{offsetSeconds=0}={}){
 finite(daySeconds,'daySeconds');finite(offsetSeconds,'offsetSeconds');
 const elapsed=mod(daySeconds-offsetSeconds,86400);
 const totalCircuits=elapsed*50/86400,wholeCircuits=Math.floor(totalCircuits);
 const circuitFraction=totalCircuits-wholeCircuits;
 return {
  totalCircuits,wholeCircuits,circuitFraction,
  aggregateCun:elapsed*50*1620/86400,
  currentCircuitCun:circuitFraction*1620,
  cunPerSecond:50*1620/86400,
  expectedPoint:null,expectedChannel:null,
  inference:'aggregate-only-no-geometric-anatomical-location',
  phaseBasis:'user-assumption-not-clinically-verified'
 };
}
export function breathsAt(breathsPerMinute){
 finite(breathsPerMinute,'breathsPerMinute');
 if(breathsPerMinute<=0)throw new RangeError('positive breathsPerMinute required');
 const breathsPerDay=breathsPerMinute*1440;
 return {
  breathsPerDay,hypotheticalCircuitsPerDay:breathsPerDay/270,
  hypotheticalCunPerSecond:breathsPerMinute*6/60,
  canonicalBreathsPerMinute:13500/1440,
  differsFromFiftyYing:Math.abs(breathsPerDay-13500)>1e-7
 };
}
export function teachingPosition(fraction,anchors,{reviewed=false}={}){
 finite(fraction,'fraction');
 if(!Array.isArray(anchors)||anchors.length<2)throw new TypeError('at least 2 anchors required');
 for(let i=0;i<anchors.length;i++){
  const p=anchors[i];
  if(!p||!p.code||!p.name||!Number.isFinite(p.ratio)||p.ratio<0||p.ratio>1||(i&&p.ratio<=anchors[i-1].ratio)){
   throw new TypeError('ascending anchor ratios [0,1] required');
  }
 }
 if(anchors[0].ratio!==0||anchors[anchors.length-1].ratio!==1)throw new RangeError('both endpoints required');
 const v=Math.max(0,Math.min(1,fraction));
 let i=0;while(i<anchors.length-2&&v>=anchors[i+1].ratio)i++;
 const from=anchors[i],to=anchors[i+1];
 return {
  from,to,fraction:v,segmentProgress:(v-from.ratio)/(to.ratio-from.ratio),
  positionKind:reviewed?'reviewed-geometry-educational':'candidate-geometry-only',
  realQiLocationVerified:false
 };
}
export function lengthLedger(){
 const unilateralChannelsCun=SHICHEN.reduce((a,x)=>a+x.lengthCun,0);
 const bilateralCun=2*unilateralChannelsCun,qiaoCun=150,renDuCun=90;
 const totalCun=bilateralCun+qiaoCun+renDuCun;
 return {unilateralChannelsCun,bilateralCun,qiaoCun,renDuCun,totalCun,
  classicTotalCun:1620,balanced:totalCun===1620};
}
