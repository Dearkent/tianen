'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'web/rc97-mobile-pointcards-offline.html'),'utf8');
const old=fs.readFileSync(path.join(root,'web/rc96-mobile-surface-offline.html'),'utf8');
const registry=JSON.parse(fs.readFileSync(path.join(root,'knowledge/sp-point-cards.json'),'utf8'));
const core=fs.readFileSync(path.join(root,'knowledge/point-card-core.js'),'utf8');
function line(src,tag){const i=src.indexOf(tag);assert.ok(i>=0,tag);return src.slice(i,src.indexOf('\n',i));}
test('original mesh, 102 geometry fragments, and clock module preserved',()=>{
 for(const marker of ['const threeSource=','const orbitSource=','const humanSource=','const atlas=','const rc96Surface='])
  assert.equal(line(html,marker),line(old,marker),marker);
 assert.match(html,/const resetToLive=/);
 assert.match(html,/setAlongAuditedArc\(l,l\.phase,l\.light\.position\)/);
 assert.match(html,/810丈/);
});
test('offline card core and 21 cards match authored source files exactly',()=>{
 const embedded=html.match(/<script id="fsc-point-card-core">([\s\S]*?)<\/script>/)?.[1];
 assert.equal(embedded,core);
 const json=html.match(/<script type="application\/json" id="fsc-point-card-data">([\s\S]*?)<\/script>/)?.[1];
 assert.deepEqual(JSON.parse(json),registry);
 assert.equal(registry.cards.length,21);
});
test('3D click and point selector are both wired',()=>{
 assert.match(html,/function fscShowCard\(code\)/);
 assert.match(html,/fscSelect\.addEventListener\('change'/);
 assert.match(html,/chooseMeridian\(p\.channel\);fscShowCard\(p\.code\)/);
 assert.match(html,/fscRefresh\(cur\)/);
 assert.match(html,/textContent=/);
 assert.match(html,/标准位置/);
 assert.match(html,/现代证据/);
 assert.match(html,/安全/);
 assert.doesNotMatch(html,/document\.write\(/);
});
test('mobile and ES module scripts parse before real browser runtime tests',()=>{
 const code=html.match(/<script type="module">([\s\S]*?)<\/script>\s*<\/body>/)?.[1];
 assert.ok(code);const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 assert.doesNotThrow(()=>new AsyncFunction(code));
 const menu=html.match(/<script id="rc95-ui">([\s\S]*?)<\/script>/)?.[1];
 assert.ok(menu);assert.doesNotThrow(()=>new Function(menu));
});
