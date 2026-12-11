import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {candidateSegments,IDS} from '../visual/qi-rules.mjs';
const candidate=JSON.parse(fs.readFileSync(new URL('../research/guanxue/catalog-candidate.json',import.meta.url),'utf8'));
test('RC7.1 meridian candidate data retains provenance and incomplete coverage',()=>{
 assert.equal(IDS.length,12);
 assert.equal(candidate.reviewStatus,'candidate');
 const codes=new Set(candidate.points.map(p=>p.code));
 assert.equal(codes.size,candidate.points.length);
 const segments=candidateSegments(candidate.points);
 assert.ok(segments.length>0);
 for(const id of IDS){
   const pts=candidate.points.filter(p=>p.channel===id);
   assert.ok(pts.length>0,id+' has no catalog');
   assert.ok(pts.some(p=>!p.modeled),id+' unexpectedly complete: specialist review required');
 }
 for(const s of segments){
   assert.equal(s.reviewStatus,'candidate');
   assert.equal(s.kind,'schematic-adjacent-point');
   assert.ok(IDS.includes(s.channel));
   const a=candidate.points.find(p=>p.code===s.a), b=candidate.points.find(p=>p.code===s.b);
   assert.equal(a.channel,s.channel);
   assert.equal(b.channel,s.channel);
   assert.equal(b.order,a.order+1);
   assert.ok(a.modeled&&b.modeled);
 }
});
test('RC7.1 preview uses real mesh and does not assert verified pathways',()=>{
 const js=fs.readFileSync(new URL('../web/rc71-meridian.mjs',import.meta.url),'utf8');
 const html=fs.readFileSync(new URL('../web/rc71-meridian.html',import.meta.url),'utf8');
 assert.match(js,/createHuman\(\)/);
 assert.match(js,/candidateSegments\(data\.points\)/);
 assert.match(js,/createCandidates\(\);\$\('candidate'\)\.checked=true/);
 assert.match(html,/未完成/);
 assert.match(html,/rc71-meridian\.mjs/);
});
