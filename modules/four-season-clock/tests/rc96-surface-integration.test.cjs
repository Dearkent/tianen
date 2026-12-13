'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'web/rc96-mobile-surface-offline.html'),'utf8');
const old=fs.readFileSync(path.join(root,'web/rc95-mobile-learning-offline.html'),'utf8');
const bundle=JSON.parse(fs.readFileSync(path.join(root,'research/rc96-validated-fragments.json'),'utf8'));
const report=JSON.parse(fs.readFileSync(path.join(root,'research/geometry-audit-20261213.json'),'utf8'));
const atlas=JSON.parse(fs.readFileSync(path.join(root,'research/guanxue/catalog-candidate.json'),'utf8'));
const meridians=['GB','LR','LU','LI','ST','SP','HT','SI','BL','KI','PC','TE'];
function extract(doc,marker){const i=doc.indexOf(marker);assert.ok(i>=0,marker);return doc.slice(i,doc.indexOf('\n',i));}
test('renderer preserves the same original Three.js and MakeHuman mesh',()=>{
 for(const marker of ['const threeSource=','const orbitSource=','const humanSource=','const atlas='])
   assert.equal(extract(html,marker),extract(old,marker));
 assert.ok(html.includes('const mesh=createHuman()'));
 assert.ok(html.includes('new OrbitControls('));
 assert.ok(html.includes('rc95-panel-learn'));
});
test('embedded geometry payload agrees with separately archived report',()=>{
 assert.equal(bundle.status,'candidate-surface-geometry-only');
 assert.equal(bundle.fragments.length,report.surface.geometryCandidateFragments);
 assert.equal(bundle.rejected.length,report.surface.geometryRejectedFragments);
 assert.deepEqual(bundle.expected,{fragments:102,rejected:12});
 const m=html.match(/const rc96Surface=(\{[^\n]+\});\s*\n\s*const routeKnowledge=/);
 assert.ok(m,'inline geometry bundle missing');
 assert.deepEqual(JSON.parse(m[1]),bundle);
 assert.equal(bundle.provenance.actualQiPosition,false);
 assert.equal(bundle.provenance.medicalVerification,false);
});
test('all shown local fragments have consecutive codes, valid coordinates and a side',()=>{
 const keys=new Set(),index=new Map(atlas.points.map(p=>[p.code,p]));
 for(const p of bundle.fragments){
   const key=[p.channel,p.a,p.b,p.side].join(':');
   assert.ok(!keys.has(key),'duplicate fragment '+key);keys.add(key);
   assert.ok(meridians.includes(p.channel));
   const a=index.get(p.a),b=index.get(p.b);assert.ok(a&&b);assert.equal(a.channel,p.channel);
   assert.equal(a.channel,b.channel);assert.equal(b.order,a.order+1);
   assert.ok(['negative-x','positive-x','midline'].includes(p.side));
   assert.ok(p.points.length>=2);
   let total=0;
   for(let i=0;i<p.points.length;i++){
     const v=p.points[i];assert.ok(Array.isArray(v)&&v.length===3&&v.every(Number.isFinite));
     if(i)total+=Math.hypot(v[0]-p.points[i-1][0],v[1]-p.points[i-1][1],v[2]-p.points[i-1][2]);
   }
   assert.ok(total>0&&Number.isFinite(total));
 }
 assert.equal(keys.size,102);
 assert.equal(bundle.rejected.length,12);
 assert.ok(!bundle.fragments.some(f=>f.a==='SP6'&&f.b==='SP8'),'SP7 gap was bridged');
});
test('UI only draws pre-reviewed surface fragments and uses cached cumulative arclength',()=>{
 assert.match(html,/for\(const fragment of rc96Surface\.fragments\)/);
 assert.match(html,/new T\.BufferGeometry\(\)\.setFromPoints\(pts\)/);
 assert.match(html,/function setAlongAuditedArc\(line,phase,out\)/);
 assert.match(html,/while\(lo<hi\)/);
 assert.match(html,/setAlongAuditedArc\(l,l\.phase,l\.light\.position\)/);
 assert.doesNotMatch(html,/let rejectedProjections=0/);
 assert.doesNotMatch(html,/l\.curve\.getPointAt\(l\.phase\)/);
 assert.match(html,/缺失路径不自动补画/);
 assert.match(html,/当前本地时间/);
 assert.match(html,/810丈/);
});
test('time and selection controls still operate on the same shichen state',()=>{
 assert.match(html,/simulatedMinute=Number\(\$\('rc94-time'\)\.value\)/);
 assert.match(html,/const resetToLive=/);
 assert.match(html,/function currentMeridian\(\)/);
 assert.match(html,/chooseMeridian\(p\.channel\);updateShichen\(true\)/);
 for(let minute=0;minute<1440;minute++){
  const idx=Math.floor(((Math.floor(minute/60)+1)%24)/2);
  assert.ok(idx>=0&&idx<12);
 }
});
test('HTML primary module parses; mobile UI tab script parses',()=>{
 const a=html.match(/<script id="rc95-ui">([\s\S]*?)<\/script>/),b=html.match(/<script type="module">([\s\S]*?)<\/script>\s*<\/body>/);
 assert.ok(a&&b);
 assert.doesNotThrow(()=>new Function(a[1]));
 const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 assert.doesNotThrow(()=>new AsyncFunction(b[1]));
});
