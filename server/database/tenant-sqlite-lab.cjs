'use strict';
// 本地隔离实验；仅服务端可信配置。每个商家独立 SQLite 文件，不接受任意 SQL。
const {DatabaseSync}=require('node:sqlite');
const fs=require('node:fs');
const path=require('node:path');
const fail=code=>{throw Object.assign(new Error(code),{code});};
const id=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(v);
function createTenantStore({root,platformId,resolve,registry}={}){
 if(!id(platformId)||typeof resolve!=='function'||!(registry instanceof Map))fail('BAD_STORE');
 const base=fs.realpathSync(root), routes=new Map(), aliases=new Set();
 for(const [tenantId,alias] of registry){
  if(!id(tenantId)||!id(alias)||aliases.has(alias))fail('BAD_REGISTRY');
  aliases.add(alias);routes.set(tenantId,alias);
 }
 function open(tenantId,alias){
  if(routes.get(tenantId)!==alias)fail('ROUTE_MISMATCH');
  const file=path.join(base,alias+'.sqlite');
  let db;
  try{
   const s=fs.lstatSync(file);
   if(!s.isFile()||s.nlink!==1||fs.realpathSync(file)!==file)fail('UNSAFE_DATABASE_FILE');
   db=new DatabaseSync(file,{enableForeignKeyConstraints:true});
   const meta=db.prepare('SELECT platform_id, tenant_id FROM tenant_identity').all();
   if(meta.length!==1||meta[0].platform_id!==platformId||meta[0].tenant_id!==tenantId)fail('DATABASE_IDENTITY_MISMATCH');
   return db;
  }catch(e){if(db)db.close();if(['UNSAFE_DATABASE_FILE','DATABASE_IDENTITY_MISMATCH'].includes(e.code))throw e;fail('DATABASE_UNAVAILABLE');}
 }
 async function execute({sessionId,tenantId,operation,skuId,quantity}={}){
  if(!id(tenantId)||!id(skuId)||!['readStock','setStock'].includes(operation))fail('BAD_OPERATION');
  if(operation==='setStock'&&(!Number.isSafeInteger(quantity)||quantity<0||quantity>1000000))fail('BAD_QUANTITY');
  const permission=operation==='readStock'?'read':'write';
  const route=await resolve({sessionId,tenantId,permission});
  if(!route||route.tenantId!==tenantId)fail('ROUTE_MISMATCH');
  const db=open(tenantId,route.databaseAlias);
  try{
   const fresh=await resolve({sessionId,tenantId,permission});
   if(!fresh||fresh.tenantId!==tenantId||fresh.userId!==route.userId||fresh.databaseAlias!==route.databaseAlias)fail('ROUTE_MISMATCH');
   if(operation==='readStock')return db.prepare('SELECT quantity FROM inventory WHERE sku_id=?').get(skuId)?.quantity??null;
   db.prepare('INSERT INTO inventory(sku_id,quantity) VALUES(?,?) ON CONFLICT(sku_id) DO UPDATE SET quantity=excluded.quantity').run(skuId,quantity);
   return quantity;
  }finally{db.close();}
 }
 return Object.freeze({execute});
}
module.exports={createTenantStore};
