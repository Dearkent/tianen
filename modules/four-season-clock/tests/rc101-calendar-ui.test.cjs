'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const calendar=require('../core/calendar-rc101.js');
const html=fs.readFileSync(path.join(root,'web/rc101-3d-calendar-offline.html'),'utf8');
const within=(x,y,minutes)=>Math.abs(x-y)<minutes*60000;
test('day pillar anchor and 60-day cycle',()=>{
 assert.equal(calendar.dayPillar(2000,1,1).text,'戊午');
 assert.equal(calendar.dayPillar(2000,3,1).text,'戊午');
 assert.equal(calendar.dayPillar(2000,1,2).text,'己未');
 assert.equal(calendar.dayPillar(2026,12,14).text,'壬戌');
 assert.equal(calendar.dayPillar(2026,12,14).element,'水');
});
test('2026 published solar-term cross-check, approximate astronomical method',()=>{
 assert.ok(within(calendar.termTime(2026,0),Date.parse('2026-02-03T20:02:07Z'),20));
 assert.ok(within(calendar.termTime(2026,21),Date.parse('2026-12-21T20:50:14Z'),20));
 assert.equal(calendar.compute(new Date('2026-12-14T03:00:00Z')).term,'大雪');
 assert.equal(calendar.compute(new Date('2026-12-14T03:00:00Z')).nextTerm,'冬至');
});
test('term boundaries ordered and transitions progress continuously',()=>{
 const terms=calendar.termsForSolarYear(2026);
 assert.equal(terms.length,24);
 for(let i=1;i<terms.length;i++)assert.ok(terms[i].time>terms[i-1].time);
 for(let i=0;i<terms.length;i++){
  const near=calendar.longitude(terms[i].time);
  assert.ok(Math.abs((((near-terms[i].longitude+540)%360)-180))<0.001,terms[i].name);
 }
});
test('season transition explicitly separates 土 from the other four seasons',()=>{
 const after=calendar.compute(new Date('2026-07-31T12:00:00Z'));
 const winter=calendar.compute(new Date('2026-12-14T03:00:00Z'));
 assert.equal(after.season.name,'季末土');
 assert.equal(after.season.organ,'脾／胃');
 assert.equal(winter.season.name,'冬');
 assert.equal(winter.season.element,'水');
});
test('RC10.1 embedded JS parses and shares stable real 3D rendering',()=>{
 assert.match(html,/const mesh=createHuman\(\)/);
 assert.match(html,/const motionChains=\[\]/);
 assert.match(html,/class="rc100-orbit"/);
 assert.match(html,/id="rc100-day"/);
 assert.match(html,/window\.FSC_Calendar\.compute\(d\)/);
 assert.doesNotMatch(html,/<script\s+src=/);
 const a=html.match(/<script id="rc101-calendar">([\s\S]*?)<\/script>/);
 const b=html.match(/<script id="rc95-ui">([\s\S]*?)<\/script>/);
 const c=html.match(/<script type="module">([\s\S]*?)<\/script>\s*<\/body>/);
 assert.ok(a&&b&&c);
 assert.doesNotThrow(()=>new Function(a[1]));
 assert.doesNotThrow(()=>new Function(b[1]));
 const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 assert.doesNotThrow(()=>new AsyncFunction(c[1]));
});
