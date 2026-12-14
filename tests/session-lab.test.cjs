'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createSessionAuthority}=require('../server/identity/session-lab.cjs');
const {createTenantResolver}=require('../server/platform-boundary.cjs');
function setup(){
 let t=1000;
 const a=createSessionAuthority({platformId:'p1',now:()=>t,ttlMs:100});
 a.setAccount('u1',true);a.setAccount('u2',true);
 a.setMembership({userId:'u1',tenantId:'a',permissions:['read'],active:true});
 a.setMembership({userId:'u2',tenantId:'b',permissions:['read','write'],active:true});
 const resolve=createTenantResolver({readGrant:a.readGrant,registry:new Map([['a',{databaseAlias:'db_a'}],['b',{databaseAlias:'db_b'}]])});
 return {a,resolve,advance:n=>{t+=n;}};
}
test('random tokens are distinct and 256 bits',()=>{const {a}=setup();const x=a.issue('u1'),y=a.issue('u1');assert.match(x.sessionId,/^[a-f0-9]{64}$/);assert.notEqual(x.sessionId,y.sessionId);});
test('unknown or inactive account cannot issue',()=>{const {a}=setup();assert.throws(()=>a.issue('unknown'),{code:'ACCESS_DENIED'});a.setAccount('u1',false);assert.throws(()=>a.issue('u1'),{code:'ACCESS_DENIED'});});
test('routing integrates with live session authority',async()=>{const {a,resolve}=setup();const x=a.issue('u1'),y=a.issue('u2');assert.equal((await resolve({...x,tenantId:'a',permission:'read'})).databaseAlias,'db_a');assert.equal((await resolve({...y,tenantId:'b',permission:'write'})).databaseAlias,'db_b');await assert.rejects(resolve({...x,tenantId:'b',permission:'read'}),{code:'ACCESS_DENIED'});await assert.rejects(resolve({...x,tenantId:'a',permission:'write'}),{code:'ACCESS_DENIED'});});
test('membership revocation applies to existing session',async()=>{const {a,resolve}=setup();const x=a.issue('u1');a.setMembership({userId:'u1',tenantId:'a',permissions:[],active:false});await assert.rejects(resolve({...x,tenantId:'a',permission:'read'}),{code:'ACCESS_DENIED'});});
test('expiry at exact boundary',()=>{const {a,advance}=setup();const x=a.issue('u1');advance(99);assert.ok(a.readGrant({...x,tenantId:'a'}));advance(1);assert.equal(a.readGrant({...x,tenantId:'a'}),null);});
test('logout revokes only selected session',()=>{const {a}=setup();const x=a.issue('u1'),y=a.issue('u1');assert.equal(a.revoke(x.sessionId),true);assert.equal(a.readGrant({...x,tenantId:'a'}),null);assert.ok(a.readGrant({...y,tenantId:'a'}));});
test('disabled account tokens stay revoked after reactivation',()=>{const {a}=setup();const x=a.issue('u1');a.setAccount('u1',false);a.setAccount('u1',true);assert.equal(a.readGrant({...x,tenantId:'a'}),null);});
test('expired session cleanup',()=>{const {a,advance}=setup();a.issue('u1');a.issue('u2');advance(100);assert.equal(a.purgeExpired(),2);assert.equal(a.purgeExpired(),0);});
test('invalid token denied',()=>{const {a}=setup();assert.equal(a.readGrant({sessionId:'fake',tenantId:'a'}),null);});
