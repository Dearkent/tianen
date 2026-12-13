'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'knowledge/sp-point-cards.json'),'utf8'));
const atlas=JSON.parse(fs.readFileSync(path.join(root,'research/guanxue/catalog-candidate.json'),'utf8'));
const cards=require('../knowledge/point-card-core');
test('21 SP location records are unique, in atlas order and standard sourced',()=>{
 assert.deepEqual(cards.validatePointCards(data,atlas),[]);
 assert.equal(data.cards.length,21);
 for(let n=1;n<=21;n++){
   const c=cards.getPointCard(data,atlas,'SP'+n);
   assert.ok(c,'missing SP'+n);assert.equal(c.name,atlas.points.find(x=>x.code==='SP'+n).name);
   assert.equal(c.standardLocation.locator,'§5.4.'+n);
   assert.equal(c.standardLocation.sourceId,'GB12346-2021');
   assert.equal(c.standardLocation.status,'standard-text-checked');
   assert.equal(c.needleDepth.value,null);
 }
});
test('research about SP6 is not inherited by other acupoints',()=>{
 const sp6=cards.getPointCard(data,atlas,'SP6');
 assert.equal(sp6.clinicalEvidence.length,1);
 assert.equal(sp6.clinicalEvidence[0].sourceId,'SP6-REVIEW-2024');
 assert.equal(sp6.clinicalEvidence[0].scope,'原发性痛经疼痛');
 for(const code of ['SP9','SP10','SP21','LU9','ST36']){
  const c=cards.getPointCard(data,atlas,code);
  assert.equal(c.clinicalEvidence.length,0,code+' invented effect');
  assert.ok(c.evidenceWarning.includes('尚未入库'));
 }
});
test('unreviewed location and model coordinate are distinguished',()=>{
 const other=cards.getPointCard(data,atlas,'ST36');
 assert.equal(other.standardLocation,null);assert.equal(other.summaryStatus,'catalog-only');
 assert.equal(other.model.quality,'candidate-unreviewed');
 const sp6=cards.getPointCard(data,atlas,'SP6');
 assert.equal(sp6.standardLocation.status,'standard-text-checked');
 assert.equal(sp6.model.quality,'candidate-unreviewed');
 assert.ok(sp6.model.position?.length===3);
 assert.notEqual(sp6.model.metric,'mm');
 assert.equal(cards.getPointCard(data,atlas,'NOT_A_POINT'),null);
});
test('safety-sensitive records retain source links',()=>{
 const sp6=cards.getPointCard(data,atlas,'SP6');
 assert.ok(sp6.safety.some(x=>x.kind==='pregnancy'&&x.sourceId==='SG-ACU-2021'));
 for(const p of ['SP11','SP12']){
  assert.ok(cards.getPointCard(data,atlas,p).safety.some(x=>x.kind==='vascular'));
 }
 for(let n=17;n<=21;n++){
  assert.ok(cards.getPointCard(data,atlas,'SP'+n).safety.some(x=>x.kind==='chest'));
 }
 for(const c of data.cards)for(const s of c.safety)assert.ok(data.sources[s.sourceId]);
});
test('schema rejects duplicate points, misplaced source or unsupported evidence',()=>{
 const duplicate=JSON.parse(JSON.stringify(data));duplicate.cards.push({...duplicate.cards[0]});
 assert.ok(cards.validatePointCards(duplicate,atlas).some(x=>x.includes('duplicate card')));
 const wrongSource=JSON.parse(JSON.stringify(data));wrongSource.cards[0].location.locator='§5.4.20';
 assert.ok(cards.validatePointCards(wrongSource,atlas).some(x=>x.includes('location without verified reference')));
 const badStudy=JSON.parse(JSON.stringify(data));badStudy.cards[0].modernEvidence.push({scope:'all conditions',summary:'anything',interventions:['acupuncture'],confidence:'proven',sourceId:'not-found'});
 assert.ok(cards.validatePointCards(badStudy,atlas).some(x=>x.includes('unsupported evidence')));
 const wrongPoint=JSON.parse(JSON.stringify(data));
 const sp6=wrongPoint.cards.find(x=>x.code==='SP6');
 wrongPoint.cards.find(x=>x.code==='SP9').modernEvidence.push(JSON.parse(JSON.stringify(sp6.modernEvidence[0])));
 assert.ok(cards.validatePointCards(wrongPoint,atlas).some(x=>x.includes('unsupported evidence SP9')),'SP6-only evidence improperly reused on SP9');
});
test('card queries never mutate shared source records',()=>{
 const before=JSON.stringify(data);
 const c=cards.getPointCard(data,atlas,'SP6');
 c.clinicalEvidence[0].summary='tampered';c.model.position[0]=9000;c.sources[0].name='wrong';
 assert.equal(JSON.stringify(data),before);
});
