'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {prepareSurface,surfacePoint,arcLengths,sampleArc,traceSurfaceSegment,auditAtlasSurface}=require('../visual/surface-path');
const {analyzeAtlas}=require('../visual/route-audit');
const root=path.resolve(__dirname,'..');
const atlas=JSON.parse(fs.readFileSync(path.join(root,'research/guanxue/catalog-candidate.json'),'utf8'));
function humanMesh(){
 const js=fs.readFileSync(path.join(root,'research/guanxue/src/scene/human-model.js'),'utf8');
 const m=js.match(/const packed\s*=\s*(\{[\s\S]*?\});\s*function decode/);
 assert.ok(m,'MakeHuman packed geometry must exist');
 const packed=JSON.parse(m[1]);
 function unpack(b64,signed){
  const bytes=Buffer.from(b64,'base64');
  assert.equal(bytes.length%2,0);
  const out=new Array(bytes.length/2);
  for(let i=0;i<out.length;i++)out[i]=signed?bytes.readInt16LE(2*i)/1000:bytes.readUInt16LE(2*i);
  return out;
 }
 return prepareSurface(unpack(packed.positions,true),unpack(packed.indices,false));
}
const flat=()=>prepareSurface([0,0,0,1,0,0,0,1,0,1,1,0],[0,1,2,1,3,2]);
test('triangle projection: finite planar coordinates and normalized face normal',()=>{
 const mesh=flat();
 const p=surfacePoint(mesh,[0.2,0.3,0.5]);
 assert.equal(p.status,'projected');assert.ok(Math.abs(p.distance-.5)<1e-9);
 assert.ok(Math.abs(p.point[0]-.2)<1e-9);
 assert.ok(Math.abs(p.point[1]-.3)<1e-9);
 assert.ok(Math.abs(p.point[2])<1e-9);
 assert.ok(p.normal[2]>.999);
});
test('cumulative 3D arc length controls a dot, not equal index spacing',()=>{
 const poly=[[0,0,0],[1,0,0],[1,3,0]];
 const a=arcLengths(poly);
 assert.deepEqual(a.cumulative,[0,1,4]);
 assert.equal(a.total,4);
 assert.deepEqual(sampleArc(poly,0),poly[0]);
 assert.deepEqual(sampleArc(poly,.25),poly[1]);
 assert.deepEqual(sampleArc(poly,.5),[1,1,0]);
 assert.deepEqual(sampleArc(poly,1),poly[2]);
 assert.deepEqual(sampleArc(poly,2),poly[2]);
 assert.deepEqual(sampleArc(poly,-1),poly[0]);
 assert.throws(()=>sampleArc(poly,NaN),RangeError);
 assert.throws(()=>arcLengths([[0,0,0],[0,0,0]]),RangeError);
});
test('candidate continuous plane fragment accepted and far snap rejected',()=>{
 const mesh=flat();
 const line=traceSurfaceSegment(mesh,[.1,.1,.02],[.7,.6,.02]);
 assert.equal(line.status,'candidate-fragment');
 assert.ok(line.length>.5&&line.length<1.5);
 assert.equal(line.unit,'model-unit');
 assert.equal(line.points[0][2],0);
 assert.equal(traceSurfaceSegment(mesh,[.1,.1,2],[.5,.5,2]).reason,'anchor-off-surface');
 assert.equal(traceSurfaceSegment(mesh,[.1,.1,0],[4,4,0]).reason,'long-chord');
 assert.equal(traceSurfaceSegment(mesh,[0,0,0],[0,0,0]).reason,'zero-chord');
 assert.equal(traceSurfaceSegment(mesh,[0,0,0],[NaN,0,0]).reason,'invalid-anchor');
});
test('bad meshes rejected instead of accepting NaN, invalid triangle or zero area',()=>{
 assert.throws(()=>prepareSurface([0,0],[0,1,2]),RangeError);
 assert.throws(()=>prepareSurface([0,0,0,1,0,0,0,1,NaN],[0,1,2]),RangeError);
 assert.throws(()=>prepareSurface([0,0,0,1,0,0,0,1,0],[0,1,4]),RangeError);
 assert.throws(()=>prepareSurface([0,0,0,1,0,0,2,0,0],[0,1,2]),RangeError);
});
test('real 13,524 vertex atlas: surface tracing is conservative and bounded',()=>{
 const mesh=humanMesh();
 assert.equal(mesh.count,13524);
 assert.ok(mesh.triangles>26000);
 assert.equal(mesh.degenerateFaces,0);
 const topology=analyzeAtlas(atlas),report=auditAtlasSurface(atlas,topology,mesh);
 assert.equal(report.routeComplete,false);
 assert.equal(report.qiLocationInferred,false);
 assert.equal(report.bodyDepthMapped,false);
 assert.equal(report.candidateFragments+report.rejectedFragments,topology.candidatePairs*2);
 assert.ok(report.candidateFragments>0);
 assert.ok(report.rejectedFragments>0);
 assert.ok(report.candidateFragments<report.fragments.length);
 for(const p of report.fragments){
  assert.ok(['negative-x','positive-x','midline','unknown'].includes(p.side));
  if(p.status!=='candidate-fragment')continue;
  assert.ok(p.length>0&&Number.isFinite(p.length));
  assert.equal(p.unit,'model-unit');
  assert.ok(p.points.length>=2);
  assert.deepEqual(sampleArc(p.points,0),p.points[0]);
  assert.deepEqual(sampleArc(p.points,1),p.points[p.points.length-1]);
 }
});
test('missing point SP7 not bridged by geometric audit',()=>{
 const mesh=humanMesh(),report=auditAtlasSurface(atlas,analyzeAtlas(atlas),mesh);
 assert.ok(report.fragments.some(f=>f.a==='SP3'&&f.b==='SP4'));
 assert.ok(!report.fragments.some(f=>f.a==='SP6'&&f.b==='SP8'));
 assert.ok(!report.fragments.some(f=>f.a==='SP6'&&f.b==='SP7'));
 assert.equal(report.routeComplete,false);
});

test('invalid thresholds and duplicate point IDs fail closed',()=>{
 const mesh=flat();
 assert.throws(()=>traceSurfaceSegment(mesh,[.1,.1,0],[.5,.5,0],{stepLength:0}),RangeError);
 assert.throws(()=>traceSurfaceSegment(mesh,[.1,.1,0],[.5,.5,0],{maxSteps:0}),RangeError);
 assert.throws(()=>traceSurfaceSegment(mesh,[.1,.1,0],[.5,.5,0],{minNormalDot:Infinity}),RangeError);
 const a=JSON.parse(JSON.stringify(atlas));
 const sp3=a.points.find(p=>p.code==='SP3');a.points.push({...sp3});
 const report=auditAtlasSurface(a,analyzeAtlas(a),humanMesh());
 assert.ok(report.fragments.some(f=>f.reason==='ambiguous-duplicate-code'&&f.a==='SP3'));
 assert.equal(report.routeComplete,false);
});
