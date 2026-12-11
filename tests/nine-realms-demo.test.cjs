'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {REALMS,KEY,openDemo}=require('../miniprogram/core/nine-realms-demo.js');
function mem(){let val;return {getStorageSync(k){assert.equal(k,KEY);return val;},setStorageSync(k,v){assert.equal(k,KEY);val=v;},removeStorageSync(k){assert.equal(k,KEY);val=undefined;},corrupt(v){val=v;}};}
test('canonical nine realm order and meanings',()=>{assert.deepEqual(REALMS.map(r=>r.name),['知止','知身','知道','养生','安生','利生','天性','天真','天和']);assert.equal(REALMS.length,9);assert.ok(REALMS.every(x=>x.meaning && x.seal));});
test('one tap advances exactly one tier and persists',()=>{const m=mem();for(let i=1;i<=9;i++){const v=openDemo(m).tap();assert.equal(v.step,i);assert.equal(v.level.name,REALMS[i-1].name);assert.equal(v.realms.filter(r=>r.unlocked).length,i);}assert.equal(openDemo(m).tap().step,9);assert.equal(openDemo(m).view().completed,true);});
test('reset does not touch any other key or ledger',()=>{const m=mem(),d=openDemo(m);d.tap();assert.equal(d.reset().step,0);});
test('corrupt storage fails closed rather than granting levels',()=>{const m=mem();for(const bad of [{version:1,step:10},{version:1,step:'9'},{version:1,step:9,points:100},[],{version:2,step:1}]){m.corrupt(bad);assert.throws(()=>openDemo(m).tap(),{code:'INVALID_DEMO_STORAGE'});}});
test('demonstration exposes no money or formal account API',()=>{assert.deepEqual(Object.keys(openDemo(mem())).sort(),['reset','tap','view']);});
