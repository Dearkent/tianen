'use strict';
const data=require('./calendar-data');
const names='小寒 大寒 立春 雨水 惊蛰 春分 清明 谷雨 立夏 小满 芒种 夏至 小暑 大暑 立秋 处暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至'.split(' ');
const pad=n=>String(n).padStart(2,'0'),day=86400000;
function millis(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return NaN;const n=Date.parse(s+'T00:00:00Z');return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===s?n:NaN;}
function civilDate(epoch){if(!Number.isFinite(epoch))return null;try{return new Date(epoch+480*60000).toISOString().slice(0,10);}catch{return null;}}
const terms=Object.entries(data.years).flatMap(([y,ds])=>ds.map((d,i)=>({name:names[i],date:y+'-'+pad(Math.floor(i/2)+1)+'-'+pad(d)})));
function lastIndex(items,test){for(let i=items.length-1;i>=0;i--)if(test(items[i]))return i;return -1;}
const festivalRules={'1-1':'春节','1-15':'元宵','2-2':'龙抬头','5-5':'端午','7-7':'七夕','7-15':'中元','8-15':'中秋','9-9':'重阳','12-8':'腊八'};
function resolve(date,zone='Asia/Shanghai'){
 const base={date,zone,version:data.version,source:data.source,precision:data.precision,verified:false,events:[],status:'out-of-coverage'};
 if(zone!==data.zone||!Number.isFinite(millis(date))||date<'2026-01-01'||date>'2027-12-31')return base;
 const index=lastIndex(data.monthStarts,x=>x[0]<=date),m=data.monthStarts[index];
 const lunar={year:m[1],month:m[2],day:(millis(date)-millis(m[0]))/day+1,leap:false};
 if(lunar.day<1||lunar.day>30)return {...base,status:'invalid-source'};
 const termIndex=lastIndex(terms,x=>x.date<=date),current=termIndex>=0?terms[termIndex]:null,next=terms[termIndex+1]||null;
 const season=current?['冬','冬','春','春','春','春','春','春','夏','夏','夏','夏','夏','夏','秋','秋','秋','秋','秋','秋','冬','冬','冬','冬'][names.indexOf(current.name)]:null;
 const festivals=[];if(date.slice(5)==='01-01')festivals.push('元旦');const lunarName=festivalRules[lunar.month+'-'+lunar.day];if(lunarName)festivals.push(lunarName);
 if(current&&current.date===date&&['清明','冬至'].includes(current.name))festivals.push(current.name);
 if(lunar.month===12){if([23,24].includes(lunar.day))festivals.push(lunar.day===23?'小年（北方常见）':'小年（南方常见）');const nextMonth=data.monthStarts[index+1];if(nextMonth&&nextMonth[2]===1&&millis(nextMonth[0])-millis(date)===day)festivals.push('除夕');}
 return {...base,status:'calendar-preview',calendarDateVerified:true,lunar,currentTerm:current,nextTerm:next,season,festivals,termBoundary:'day-only',yunqi:null,hou:null};
}
module.exports={resolve,civilDate,millis,terms};