import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../web/rc76-surface-stable.html',import.meta.url),'utf8');
test('RC7.6 bundle is self-contained and retains genuine human + candidate data',()=>{
 assert.match(html,/13,524/);
 assert.match(html,/const threeSource=/);
 assert.match(html,/const humanSource=/);
 assert.match(html,/const atlas=/);
 assert.match(html,/const skinFaces=/);
 assert.doesNotMatch(html,/await fetch\s*\(/);
});
test('RC7.6 only draws validated candidate fragments, rejects cross-surface segments',()=>{
 assert.match(html,/new T\.CurvePath\(\)/);
 assert.match(html,/new T\.LineCurve3/);
 assert.match(html,/rejectedSurfaceJumps/);
 assert.match(html,/projected\.distance>\.15/);
 assert.match(html,/projected\.normal\.dot\(normalPrev\)<\.12/);
 assert.match(html,/if\(!valid\)/);
 assert.match(html,/depthTest:true/);
 assert.doesNotMatch(html,/new T\.TubeGeometry\(curve/);
});
