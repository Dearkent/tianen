'use strict';
/* Independent teaching calendar: approximate astronomical solar longitude.
   Civil day uses the viewer's DEVICE LOCAL date, not a person's birth location.
   Date pillars require source, cutoff and timezone conventions to be explicit. */
(function(root){
const names=['立春','雨水','惊蛰','春分','清明','谷雨','立夏','小满','芒种','夏至','小暑','大暑','立秋','处暑','白露','秋分','寒露','霜降','立冬','小雪','大雪','冬至','小寒','大寒'];
const guesses=[[2,4],[2,19],[3,6],[3,20],[4,5],[4,20],[5,5],[5,21],[6,6],[6,21],[7,7],[7,23],[8,7],[8,23],[9,7],[9,23],[10,8],[10,23],[11,7],[11,22],[12,7],[12,22],[1,6],[1,20]];
const stems=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const branches=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const elements=['木','火','土','金','水'];
const deg=Math.PI/180, DAY=86400000;
const mod=(n,m)=>((n%m)+m)%m;
const normalize=x=>mod(x,360);
const signed=x=>mod(x+180,360)-180;
function longitude(ms){
 const T=((ms/DAY+2440587.5)-2451545)/36525;
 const L0=280.46646+T*(36000.76983+0.0003032*T);
 const M=(357.52911+T*(35999.05029-0.0001537*T))*deg;
 const C=(1.914602-T*(0.004817+0.000014*T))*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);
 const omega=(125.04-1934.136*T)*deg;
 return normalize(L0+C-0.00569-0.00478*Math.sin(omega));
}
function termTime(year,index){
 if(!Number.isInteger(year)||year<1900||year>2100||index<0||index>=24)throw RangeError('calendar supported 1900–2100');
 const [month,day]=guesses[index],target=normalize(315+15*index);
 const correctYear=index>=22?year+1:year;
 const base=Date.UTC(correctYear,month-1,day,12);
 let lo=base-9*DAY,hi=base+9*DAY;
 if(signed(longitude(lo)-target)>0||signed(longitude(hi)-target)<0)throw Error('solar term bracket invalid');
 for(let n=0;n<38;n++){const mid=(lo+hi)/2;if(signed(longitude(mid)-target)<0)lo=mid;else hi=mid;}
 return (lo+hi)/2;
}
const cache=new Map();
function termsForSolarYear(year){
 if(cache.has(year))return cache.get(year);
 const out=names.map((name,i)=>({name,index:i,longitude:normalize(315+15*i),time:termTime(year,i)}));
 cache.set(year,out);return out;
}
function dayPillar(y,m,d){
 // 2000-01-01 was 戊午 day (index 54), for civil dates with midnight boundary.
 const date=Date.UTC(y,m-1,d),anchor=Date.UTC(2000,0,1);
 const ordinal=Math.round((date-anchor)/DAY),index=mod(54+ordinal,60);
 return {index,text:stems[index%10]+branches[index%12],element:elements[Math.floor((index%10)/2)],stem:stems[index%10]};
}
function seasonFor(ms,terms){
 // Traditional calendar explanatory choice: four seasons plus four 18-day 土 transitional spans.
 const starts=terms.filter(t=>[0,6,12,18].includes(t.index)).sort((a,b)=>a.time-b.time);
 let last=starts[0],next=starts[1];
 for(let i=0;i<starts.length;i++){if(starts[i].time<=ms){last=starts[i];next=starts[i+1]||starts[0];}}
 const phase={0:{name:'春',element:'木',organ:'肝／胆'},6:{name:'夏',element:'火',organ:'心／小肠'},12:{name:'秋',element:'金',organ:'肺／大肠'},18:{name:'冬',element:'水',organ:'肾／膀胱'}}[last.index];
 return phase;
}
function compute(date=new Date()){
 const now=date.getTime(),y=date.getFullYear(),m=date.getMonth()+1,d=date.getDate();
 if(y<1901||y>2098)throw RangeError('supported dates 1901–2098');
 const all=[...termsForSolarYear(y-1),...termsForSolarYear(y),...termsForSolarYear(y+1)].sort((a,b)=>a.time-b.time);
 let previous=all[0],next=all[all.length-1];
 for(let i=0;i<all.length-1;i++)if(now>=all[i].time&&now<all[i+1].time){previous=all[i];next=all[i+1];break;}
 const major=all.filter(t=>[0,6,12,18].includes(t.index));
 let phaseStart=null,phaseNext=null;
 for(let i=0;i<major.length-1;i++)if(now>=major[i].time&&now<major[i+1].time){phaseStart=major[i];phaseNext=major[i+1];break;}
 if(!phaseStart)throw Error('season boundary not found');
 const base={0:{name:'春',element:'木',organ:'肝／胆'},6:{name:'夏',element:'火',organ:'心／小肠'},12:{name:'秋',element:'金',organ:'肺／大肠'},18:{name:'冬',element:'水',organ:'肾／膀胱'}}[phaseStart.index];
 const transition=(phaseNext.time-now)<=18*DAY;
 const fiveSeason=transition?{name:'季末土',element:'土',organ:'脾／胃',note:'四季末18日归土的解释模型'}:{...base,note:'以立春、立夏、立秋、立冬作四季界点'};
 const day=dayPillar(y,m,d);
 let lunar='农历待核对';
 try{lunar=new Intl.DateTimeFormat('zh-Hans-u-ca-chinese',{year:'numeric',month:'long',day:'numeric'}).format(date)}catch(_){}
 return {date:[y,m,d],day,lunar,term:previous.name,nextTerm:next.name,nextTermTime:next.time,season:fiveSeason,solarLongitude:longitude(now),timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||'设备本地'};
}
const api={compute,longitude,termTime,termsForSolarYear,dayPillar};
if(typeof module==='object'&&module.exports)module.exports=api;
root.FSC_Calendar=api;
})(typeof globalThis==='object'?globalThis:this);
