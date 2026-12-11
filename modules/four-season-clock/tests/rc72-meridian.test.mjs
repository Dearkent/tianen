import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {auditMeridians,MERIDIAN_IDS} from '../visual/rc72-coverage.mjs';
import {candidateSegments} from '../visual/qi-rules.mjs';
const dataset=JSON.parse(readFileSync(new URL('../research/guanxue/catalog-candidate.json',import.meta.url),'utf8'));
test('RC7.2 does not invent missing positions or routes',()=>{
 const rows=auditMeridians(dataset,candidateSegments(dataset.points));
 assert.equal(rows.length,12);
 assert.deepEqual(rows.map(x=>x.id),MERIDIAN_IDS);
 assert.equal(rows.reduce((n,r)=>n+r.modeled,0),128);
 assert.equal(rows.reduce((n,r)=>n+r.total,0),309);
 assert.equal(rows.reduce((n,r)=>n+r.missing.length,0),181);
 for(const r of rows){
  assert.equal(r.review,'candidate-not-anatomically-validated');
  assert.equal(r.total,r.modeled+r.missing.length);
  assert.ok(r.modeled<=r.total);
  assert.ok(r.missing.length>0);
  assert.ok(r.breaks.every(x=>x.a&&x.b&&x.reason));
 }
});
test('RC7.2 preview presents gaps and keeps distinct files',()=>{
 const html=readFileSync(new URL('../web/rc72-meridian.html',import.meta.url),'utf8');
 const js=readFileSync(new URL('../web/rc72-meridian.mjs',import.meta.url),'utf8');
 assert.match(html,/id="missing"/);
 assert.match(html,/rc72-meridian\.mjs/);
 assert.match(js,/auditMeridians\(data,candidateSegments\(data\.points\)\)/);
 assert.match(js,/miss\.replaceChildren\(\)/);
 assert.match(js,/createHuman\(\)/);
});
