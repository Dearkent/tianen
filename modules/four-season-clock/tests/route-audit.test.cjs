'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {PRIMARY_CODES,analyzeMeridian,analyzeAtlas,isValidPos}=require('../visual/route-audit');
const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'../research/guanxue/catalog-candidate.json'),'utf8'));
test('twelve meridian audit: totals, finite coverage and no auto-flow claims',()=>{
 const a=analyzeAtlas(fixture);
 assert.equal(a.channels.length,12);
 assert.deepEqual(a.channels.map(x=>x.channel).sort(),[...PRIMARY_CODES].sort());
 assert.ok(a.totalExpected>0&&a.totalModeled>0);
 assert.ok(a.totalModeled<a.totalExpected);
 assert.equal(a.totalModeled+a.channels.reduce((sum,c)=>sum+c.missing,0),a.totalExpected);
 assert.ok(a.coverage>0&&a.coverage<1);
 assert.ok(a.candidatePairs>=0&&a.interruptedPairs>0);
 assert.equal(a.readyChannels,0);
 for(const c of a.channels){
   assert.equal(c.candidateAdjacentPairs.length+c.interruptedAdjacentPairs.length,c.expected-1);
   assert.equal(c.routeReady,false);assert.equal(c.autoFlowPermitted,false);
   assert.ok(Number.isFinite(c.coverage));
 }
});
test('SP has 21 expected positions; missing SP1 cannot be bridged',()=>{
 const p=analyzeMeridian(fixture,'SP');
 assert.equal(p.expected,21);
 assert.ok(p.unmodeledCodes.includes('SP1'));
 assert.ok(p.modeledCodes.includes('SP6'));
 assert.ok(p.candidateAdjacentPairs.some(pair=>pair[0]==='SP3'&&pair[1]==='SP4'));
 assert.ok(p.interruptedAdjacentPairs.some(pair=>pair[0]==='SP1'&&pair[1]==='SP2'));
 assert.equal(p.autoFlowPermitted,false);
});
test('reject invalid geometry rather than fabricating coordinates',()=>{
 assert.equal(isValidPos([.1,.2,.3]),true);
 for(const p of [null,[],[1,2],[1,2,NaN],[Infinity,0,0],[1,'2',3]])assert.equal(isValidPos(p),false);
 const c=JSON.parse(JSON.stringify(fixture));
 const target=c.points.find(p=>p.code==='SP6');target.pos=[1,NaN,2];
 const a=analyzeMeridian(c,'SP');
 assert.ok(a.unmodeledCodes.includes('SP6'));
 assert.ok(!a.candidateAdjacentPairs.some(pair=>pair.includes('SP6')));
});
test('malformed, duplicate and missing records are reported',()=>{
 const a=JSON.parse(JSON.stringify(fixture));
 a.points=a.points.filter(p=>p.code!=='SP4');
 const sp5=a.points.find(p=>p.code==='SP5');
 a.points.push({...sp5});
 a.points.push({...sp5,code:'BROKEN-SP',order:99});
 const report=analyzeMeridian(a,'SP');
 assert.ok(report.missingRecordOrders.includes(4));
 assert.ok(report.duplicateOrders.includes(5));
 assert.ok(report.malformedCodes.includes('BROKEN-SP'));
 assert.ok(report.interruptedAdjacentPairs.some(p=>p.includes('SP4')));
 assert.equal(report.routeReady,false);
});
test('reject unknown meridian and malformed atlas',()=>{
 assert.throws(()=>analyzeMeridian(fixture,'GV'),RangeError);
 assert.throws(()=>analyzeMeridian({points:[]},'LU'),TypeError);
 assert.throws(()=>analyzeMeridian({points:[],channels:[]},'LU'),RangeError);
});
