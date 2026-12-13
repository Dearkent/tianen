import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../web/rc94-real-human-offline.html',import.meta.url),'utf8');
const body='RC9.4 restores MakeHuman mesh, not SVG stick figure';
test(body,()=>{
  for(const t of ['const threeSource=','const humanSource=','const atlas=','const mesh=createHuman()','new OrbitControls(','closestPointToPoint(']) assert.ok(html.includes(t),t);
  assert.ok(html.length>1800000,'self-contained bundle contains embedded renderer and model');
  assert.doesNotMatch(html,/await fetch\\s*\\(/);
  assert.doesNotMatch(html,/<script[^>]*src=["']https?:/);
});
test('manual shichen UI, daily total and classical depth are present',()=>{
 for(const t of ['id="rc94-time"','rc94-time\').oninput','id="rc94-digital"','id="rc94-current"','810丈','《灵枢·经水》','并非经络实际埋藏深度'])assert.ok(html.includes(t),t);
 assert.ok(!html.includes('866.2寸'));
});
const order=['GB','LR','LU','LI','ST','SP','HT','SI','BL','KI','PC','TE'];
const idx=m=>Math.floor(((Math.floor(m/60)+1)%24)/2);
test('all 1440 minutes map to 12 meridians, including midnight boundaries',()=>{
 for(let m=0;m<1440;m++)assert.ok(idx(m)>=0&&idx(m)<12,m);
 assert.equal(order[idx(23*60)],'GB');assert.equal(order[idx(0)],'GB');
 assert.equal(order[idx(60)],'LR');assert.equal(order[idx(9*60)],'SP');
 assert.equal(order[idx(11*60)],'HT');assert.equal(order[idx(22*60+59)],'TE');
 for(let i=0;i<12;i++){const hour=((2*i-1+24)%24);assert.equal(idx(hour*60+30),i);}
});
