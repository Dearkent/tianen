import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync(new URL('../web/rc77-shichen-offline.html', import.meta.url),'utf8');
test('RC7.7 offline HTML has no dependent fetches',()=>{
 assert.match(html,/const threeSource=/);
 assert.match(html,/const humanSource=/);
 assert.match(html,/const atlas=/);
 assert.doesNotMatch(html,/await fetch\s*\(/);
 assert.match(html,/closestPointToPoint/);
});
test('RC7.7 supports traditional shichen correspondence and manual focus',()=>{
 assert.match(html,/const branches=\['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'\]/);
 assert.match(html,/Math\.floor\(\(\(d\.getHours\(\)\+1\)%24\)\/2\)/);
 assert.match(html,/id="liveTime"/);
 assert.match(html,/id="onlyActive"/);
 assert.match(html,/id="flowSpeed"/);
 assert.match(html,/if\(!selectedChannel\)chooseMeridian\(null\)/);
 assert.match(html,/l\.light\.visible/);
});
