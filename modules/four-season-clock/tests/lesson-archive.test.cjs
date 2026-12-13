'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'docs/learning/catalog.json'),'utf8'));
const index=fs.readFileSync(path.join(root,'docs/learning/INDEX.md'),'utf8');
test('each archived lesson has a unique ID, source path and frozen Git revision',()=>{
 assert.equal(catalog.schemaVersion,1);
 const ids=new Set();
 for(const item of catalog.lessons){
  assert.match(item.id,/^FSC-L\d{3}$/);
  assert.ok(!ids.has(item.id),'duplicate lesson ID '+item.id);ids.add(item.id);
  assert.equal(item.status,'archived');
  assert.match(item.snapshotSha,/^[0-9a-f]{40}$/);
  assert.ok(Array.isArray(item.relatedCode)&&item.relatedCode.length>0);
  const full=path.resolve(root,'../../',item.path);
  assert.ok(fs.existsSync(full),'missing lesson file '+item.path);
  assert.ok(index.includes(item.id),'missing index entry '+item.id);
  assert.ok(index.includes(item.snapshotSha),'missing immutable SHA '+item.id);
 }
 for(const item of catalog.lessons)for(const dep of item.prerequisites||[])
  assert.ok(ids.has(dep),'missing lesson prerequisite '+dep);
});
test('core project archival and roadmap remain discoverable',()=>{
 assert.match(index,/功能路线图与验收门槛/);
 const roadmap=fs.readFileSync(path.join(root,'docs/FUNCTIONAL_ROADMAP.md'),'utf8');
 assert.match(roadmap,/功能优先/);
 assert.match(roadmap,/时钟与人体/);
 assert.match(roadmap,/FSC-F08/);
 assert.match(roadmap,/视觉设计冻结/);
});
