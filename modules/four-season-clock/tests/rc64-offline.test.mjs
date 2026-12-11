import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../web/rc64-offline-real-human-fixed.html',import.meta.url),'utf8');
test('RC6.4 offline HTML contains genuine model and local dependencies',()=>{
 assert.match(html,/const threeSource=/);
 assert.match(html,/const orbitSource=/);
 assert.match(html,/const humanSource=/);
 assert.match(html,/13524|13,524/);
 assert.match(html,/createHuman/);
 assert.match(html,/URL\.createObjectURL/);
 assert.doesNotMatch(html,/<script[^>]+src=|<link[^>]+href=/);
 assert.match(html,/gl_FragColor/);
 assert.match(html,/\\n#include <colorspace_fragment>\\n/);
 assert.match(html,/\.replace\(\/from/);
});
