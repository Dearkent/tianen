'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'web/rc99-mobile-web-offline.html'),'utf8');
const data=JSON.parse(fs.readFileSync(path.join(root,'research/rc96-validated-fragments.json'),'utf8'));
const codes=['GB','LR','LU','LI','ST','SP','HT','SI','BL','KI','PC','TE'];
function index(minute){return Math.floor(((Math.floor(minute/60)+1)%24)/2);}
test('RC9.9 preserves twelve distinct two-hour channel windows',()=>{
 for(let minute=0;minute<1440;minute++)assert.equal(index(minute),index(minute-minute%60));
 assert.deepEqual([23,1,3,5,7,9,11,13,15,17,19,21].map(h=>codes[index(h*60)]),codes);
 assert.equal(codes[index(0)],'GB');assert.equal(codes[index(60)],'LR');
});
test('RC9.9 motion chains use channel + side + consecutive endpoints only',()=>{
 const groups=new Map(),visitedKeys=new Set();
 for(const line of data.fragments){
  const key=line.channel+':'+line.side;
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(line);
 }
 let chainCount=0,walked=0;
 for(const [key,lines] of groups){
  const byA=new Map(),incoming=new Set();
  for(const l of lines){assert.ok(!byA.has(l.a),'ambiguous next '+key);byA.set(l.a,l);incoming.add(l.b);}
  const heads=lines.filter(l=>!incoming.has(l.a));
  const seen=new Set();
  for(const head of heads){chainCount++;let cursor=head;
   while(cursor){
    assert.ok(!seen.has(cursor),'cycle '+key);
    seen.add(cursor);walked++;
    assert.equal(cursor.channel+':'+cursor.side,key);
    cursor=byA.get(cursor.b);
   }
  }
  assert.equal(seen.size,lines.length,'unreachable chain '+key);
  visitedKeys.add(key);
 }
 assert.equal(visitedKeys.size,24);
 assert.equal(chainCount,54);
 assert.equal(walked,102);
});
test('RC9.9 browser module contains controlled single-chain optical movement',()=>{
 assert.match(html,/const motionChains=\[\]/);
 assert.match(html,/const key=line\.channel\+':'\+line\.side/);
 assert.match(html,/next=successors\.get\(next\.b\)/);
 assert.match(html,/for\(const line of allLines\)line\.light\.visible=false/);
 assert.match(html,/segment\.light\.visible=true/);
 assert.match(html,/setAlongAuditedArc\(segment,\(target-chain\.lengths\[lo-1\]\)\/distance,segment\.light\.position\)/);
 assert.match(html,/缺失段|不越过缺口/);
});
test('RC9.9 embedded module and navigation parse',()=>{
 const a=html.match(/<script id="rc95-ui">([\s\S]*?)<\/script>/);
 const b=html.match(/<script type="module">([\s\S]*?)<\/script>\s*<\/body>/);
 assert.ok(a&&b);
 assert.doesNotThrow(()=>new Function(a[1]));
 const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 assert.doesNotThrow(()=>new AsyncFunction(b[1]));
});
