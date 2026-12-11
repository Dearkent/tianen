import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../web/rc78-knowledge-offline.html',import.meta.url),'utf8');
test('RC7.8 retains offline 3D viewer and source-separated knowledge',()=>{
 assert.match(html,/const threeSource=/);
 assert.match(html,/const humanSource=/);
 assert.match(html,/const atlas=/);
 assert.doesNotMatch(html,/await fetch\s*\(/);
 assert.match(html,/const routeKnowledge=/);
 assert.match(html,/id="routeSegments"/);
 assert.match(html,/id="classicLink"/);
 assert.match(html,/renderKnowledge\(cur\)/);
 assert.match(html,/place\.replaceChildren\(\)/);
 assert.match(html,/seg\.kind==='internal'/);
 assert.match(html,/空间几何尚未审校/);
});
