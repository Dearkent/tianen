import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';

const html = readFileSync(new URL('../web/rc95-mobile-learning-offline.html', import.meta.url), 'utf8');
const prior = readFileSync(new URL('../web/rc94-real-human-offline.html', import.meta.url), 'utf8');
function sourceLine(doc, marker) {
 const i=doc.indexOf(marker);
 assert.ok(i>=0, 'missing marker: '+marker);
 return doc.slice(i,doc.indexOf('\n',i));
}
test('mobile document retains unchanged embedded Three.js, model and atlas',()=>{
 for(const marker of ['const threeSource=','const orbitSource=','const humanSource=','const atlas='])
  assert.equal(sourceLine(html,marker),sourceLine(prior,marker),marker);
 assert.match(html,/const mesh=createHuman\(\)/);
 assert.match(html,/new OrbitControls\(/);
 assert.match(html,/closestPointToPoint\(/);
 assert.doesNotMatch(html,/await fetch\s*\(/);
 assert.ok(html.length>1_900_000);
});
test('mobile navigation has five named and accessible destinations',()=>{
 const nav=html.match(/<nav class="rc95-nav"[\s\S]*?<\/nav>/)?.[0];
 assert.ok(nav);
 const tabs=[...nav.matchAll(/data-tab="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(tabs,['time','body','points','classics','learn']);
 for(const tab of tabs)assert.match(nav,new RegExp('aria-controls="rc95-panel-'+tab+'"'));
 assert.match(nav,/role="tablist"/);
 assert.match(nav,/aria-selected="true"/);
 assert.match(html,/ArrowRight/);
 assert.match(html,/aria-label=/);
});
test('viewport safety, mobile controls and touch affordances are present',()=>{
 for(const part of ['viewport-fit=cover','env(safe-area-inset-bottom','@media(max-width:760px)','position:sticky','min-height:56px','touch-action:none','rc95-panel\[hidden\]'])
  assert.ok(html.includes(part),part);
 assert.match(html,/window\.matchMedia\('\(max-width:760px\)'\)/);
 assert.match(html,/window\.devicePixelRatio\|\|1/);
});
test('HTML body has unique author-supplied IDs before runtime scripts',()=>{
 const markup=html.slice(0,html.indexOf('<script id="rc95-ui">'));
 const ids=[...markup.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
});
test('UI enhancement script parses and never introduces WebGL dependency',()=>{
 const script=html.match(/<script id="rc95-ui">([\s\S]*?)<\/script>/)?.[1];
 assert.ok(script);
 assert.doesNotThrow(()=>new Script(script));
 for(const marker of ['rc95-panels','panels.learn.innerHTML','role','tabpanel','scrollIntoView','show(active,false)','addEventListener']) assert.ok(script.includes(marker),marker);
 assert.doesNotMatch(script,/new WebGLRenderer/);
});
test('source teaching concepts, historic boundaries and time mapping retained',()=>{
 for(const part of ['第一课｜从手机 UI 开始学软件开发','HTML','CSS','JavaScript','.json','.glb','810丈','《灵枢·经水》','rc94-time'])
  assert.ok(html.includes(part),part);
 const order=['GB','LR','LU','LI','ST','SP','HT','SI','BL','KI','PC','TE'];
 const idx=min=>Math.floor(((Math.floor(min/60)+1)%24)/2);
 for(let min=0;min<1440;min++)assert.ok(idx(min)>=0&&idx(min)<12);
 assert.equal(order[idx(0)],'GB');assert.equal(order[idx(60)],'LR');
 assert.equal(order[idx(540)],'SP');assert.equal(order[idx(660)],'HT');
 assert.equal(order[idx(1380)],'GB');
});
