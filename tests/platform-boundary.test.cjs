'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {loadPublicConfig,createTenantResolver}=require('../server/platform-boundary.cjs');
const example=require('../config/platform.example.json');
const config=()=>({...example,configurationStatus:'approved-lab',identity:{...example.identity,platformId:'p1'}});
test('example cannot become runtime config',()=>assert.throws(()=>loadPublicConfig(example,'p1'),{code:'BAD_CONFIG'}));
test('rename preserves platform identity; secrets excluded',()=>{
 const c=config(); c.identity.secret='never expose'; c.identity.brandName='新品牌';
 const out=loadPublicConfig(c,'p1'); assert.equal(out.platformId,'p1');assert.equal(out.brandName,'新品牌');assert.equal(out.secret,undefined);assert.ok(Object.isFrozen(out));
});
test('wrong platform denied',()=>assert.throws(()=>loadPublicConfig(config(),'p2'),{code:'BAD_CONFIG'}));
test('payment cannot be enabled',()=>{const c=config();c.features={...c.features,realPaymentEnabled:true};assert.throws(()=>loadPublicConfig(c,'p1'),{code:'UNSAFE_FEATURE'});});
const registry=()=>new Map([['a',{databaseAlias:'db_a'}],['b',{databaseAlias:'db_b'}]]);
test('duplicate database alias rejected',()=>assert.throws(()=>createTenantResolver({readGrant:()=>null,registry:new Map([['a',{databaseAlias:'db_a'}],['b',{databaseAlias:'db_a'}]])}),{code:'BAD_REGISTRY'}));
test('tenant routes separate; revocation checked on next resolution',async()=>{
 let active=true;
 const resolve=createTenantResolver({registry:registry(),readGrant:async({sessionId,tenantId})=>({active,userId:sessionId,tenantId:sessionId==='sa'?'a':'b',permissions:['read']})});
 assert.equal((await resolve({sessionId:'sa',tenantId:'a',permission:'read'})).databaseAlias,'db_a');
 assert.equal((await resolve({sessionId:'sb',tenantId:'b',permission:'read'})).databaseAlias,'db_b');
 await assert.rejects(resolve({sessionId:'sa',tenantId:'b',permission:'read'}),{code:'ACCESS_DENIED'});
 await assert.rejects(resolve({sessionId:'sa',tenantId:'a',permission:'write'}),{code:'ACCESS_DENIED'});
 active=false;
 await assert.rejects(resolve({sessionId:'sa',tenantId:'a',permission:'read'}),{code:'ACCESS_DENIED'});
});
test('no default fallback or client alias override',async()=>{
 const resolve=createTenantResolver({registry:registry(),readGrant:async({tenantId})=>({active:true,userId:'u',tenantId,permissions:['read']})});
 await assert.rejects(resolve({sessionId:'s',tenantId:'x',permission:'read'}),{code:'TENANT_UNAVAILABLE'});
 assert.equal((await resolve({sessionId:'s',tenantId:'a',permission:'read',databaseAlias:'db_b'})).databaseAlias,'db_a');
});
