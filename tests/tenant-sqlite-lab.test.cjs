'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {mkdtempSync,rmSync,renameSync,copyFileSync,symlinkSync}=require('node:fs');
const {tmpdir}=require('node:os');
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const {createSessionAuthority}=require('../server/identity/session-lab.cjs');
const {createTenantResolver}=require('../server/platform-boundary.cjs');
const {createTenantStore}=require('../server/database/tenant-sqlite-lab.cjs');
function setup(t){
 const root=mkdtempSync(path.join(tmpdir(),'tenant-lab-'));t.after(()=>rmSync(root,{recursive:true,force:true}));
 for(const tenant of ['a','b']){
  const db=new DatabaseSync(path.join(root,'db_'+tenant+'.sqlite'));
  db.exec('CREATE TABLE tenant_identity(platform_id TEXT NOT NULL,tenant_id TEXT NOT NULL); CREATE TABLE inventory(sku_id TEXT PRIMARY KEY,quantity INTEGER NOT NULL CHECK(quantity>=0));');
  db.prepare('INSERT INTO tenant_identity VALUES(?,?)').run('p1',tenant);
  db.prepare('INSERT INTO inventory VALUES(?,?)').run('sku1',tenant==='a'?5:9);db.close();
 }
 const a=createSessionAuthority({platformId:'p1'});
 for(const tenant of ['a','b']){a.setAccount('u_'+tenant,true);a.setMembership({userId:'u_'+tenant,tenantId:tenant,permissions:['read','write'],active:true});}
 const registry=new Map([['a','db_a'],['b','db_b']]);
 const resolve=createTenantResolver({readGrant:a.readGrant,registry:new Map([...registry].map(([k,v])=>[k,{databaseAlias:v}]))});
 const options={root,platformId:'p1',resolve,registry};const store=createTenantStore(options);
 const sa=a.issue('u_a').sessionId,sb=a.issue('u_b').sessionId;
 const req=(tenantId='a',sessionId=sa,operation='readStock',extra={})=>store.execute({tenantId,sessionId,operation,skuId:'sku1',...extra});
 return {root,a,options,sa,sb,req};
}
test('real files isolate same SKU and persist writes across connections',async t=>{const {req,sb}=setup(t);assert.equal(await req(),5);assert.equal(await req('b',sb),9);await req('a',undefined,'setStock',{quantity:12});assert.equal(await req(),12);assert.equal(await req('b',sb),9);});
test('cross-tenant access denied',async t=>{const {req,sa}=setup(t);await assert.rejects(req('b',sa),{code:'ACCESS_DENIED'});await assert.rejects(req('b',sa,'setStock',{quantity:2}),{code:'ACCESS_DENIED'});});
test('missing database does not fall back or create file',async t=>{const {root,req}=setup(t);renameSync(path.join(root,'db_a.sqlite'),path.join(root,'offline'));await assert.rejects(req(),{code:'DATABASE_UNAVAILABLE'});assert.equal(require('node:fs').existsSync(path.join(root,'db_a.sqlite')),false);});
test('swapped database rejected by identity',async t=>{const {root,req}=setup(t);copyFileSync(path.join(root,'db_b.sqlite'),path.join(root,'db_a.sqlite'));await assert.rejects(req(),{code:'DATABASE_IDENTITY_MISMATCH'});});
test('symlink rejected',async t=>{const {root,req}=setup(t);rmSync(path.join(root,'db_a.sqlite'));symlinkSync('db_b.sqlite',path.join(root,'db_a.sqlite'));await assert.rejects(req(),{code:'UNSAFE_DATABASE_FILE'});});
test('revocation between opening and execution denied',async t=>{const {a,options,sa}=setup(t);let n=0;const resolve=async r=>{if(++n===2)a.revoke(sa);return options.resolve(r);};const store=createTenantStore({...options,resolve});await assert.rejects(store.execute({tenantId:'a',sessionId:sa,operation:'setStock',skuId:'sku1',quantity:6}),{code:'ACCESS_DENIED'});});
test('client cannot override alias or permission',async t=>{const {req,a}=setup(t);assert.equal(await req('a',undefined,'readStock',{databaseAlias:'db_b'}),5);a.setMembership({userId:'u_a',tenantId:'a',permissions:['read'],active:true});await assert.rejects(req('a',undefined,'setStock',{quantity:7,permission:'read'}),{code:'ACCESS_DENIED'});});
test('arbitrary SQL operation and invalid quantity rejected',async t=>{const {req}=setup(t);await assert.rejects(req('a',undefined,'DROP TABLE inventory'),{code:'BAD_OPERATION'});await assert.rejects(req('a',undefined,'setStock',{quantity:-1}),{code:'BAD_QUANTITY'});});
