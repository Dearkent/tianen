'use strict';
// 商家后台权限实验：仅可信服务端持有 authority；不暴露底层授权写接口。
const {randomUUID}=require('node:crypto');
const id=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(v);
const fail=code=>{throw Object.assign(new Error(code),{code});};
const roles=Object.freeze(Object.fromEntries(Object.entries({
 owner:['staff_manage','staff_read','catalog_read','catalog_write','order_read','order_service','inventory_read','inventory_write','finance_read','shipping_write'],
 operator:['catalog_read','catalog_write','inventory_read'],
 service:['order_read','order_service'],
 warehouse:['inventory_read','inventory_write','shipping_write'],
 finance:['finance_read'],
 guardian:['audit_read']
}).map(([k,v])=>[k,Object.freeze(v)])));
function createMerchantAdmin({authority,platformId,owners}={}){
 if(!id(platformId)||!authority||typeof authority.readGrant!=='function'||typeof authority.setMembership!=='function'||!(owners instanceof Map))fail('BAD_ADMIN');
 const tenants=new Map(), audit=[];
 for(const [tenantId,userId] of owners){
  if(!id(tenantId)||!id(userId))fail('BAD_OWNER');
  tenants.set(tenantId,{owner:userId,staff:new Map()});
 }
 // Owners must be provisioned by trusted bootstrap, never by merchant request.
 function authorize(sessionId,tenantId,permission){
  if(!id(tenantId))fail('ACCESS_DENIED');
  const g=authority.readGrant({sessionId,tenantId});
  const t=tenants.get(tenantId);
  if(!t||!g||g.active!==true||g.platformId!==platformId||g.tenantId!==tenantId||!g.permissions.includes(permission))fail('ACCESS_DENIED');
  return {g,t};
 }
 function changeStaff({sessionId,tenantId,userId,role,active}={}){
  const {g,t}=authorize(sessionId,tenantId,'staff_manage');
  if(g.userId!==t.owner||!id(userId)||userId===t.owner||!Object.hasOwn(roles,role)||role==='owner'||role==='guardian'||typeof active!=='boolean')fail('ACCESS_DENIED');
  const old=t.staff.get(userId);
  if(!active&&(!old||old.role!==role))fail('STAFF_NOT_FOUND');
  const event=Object.freeze({eventId:randomUUID(),tenantId,actorId:g.userId,targetId:userId,role,active,previousRole:old?.role??null,action:'staff_change'});
  authority.setMembership({tenantId,userId,permissions:active?roles[role]:[],active});
  t.staff.set(userId,Object.freeze({userId,role,active}));
  audit.push(event);
  return event;
 }
 function listStaff({sessionId,tenantId}={}){
  const {g,t}=authorize(sessionId,tenantId,'staff_read');
  if(g.userId!==t.owner)fail('ACCESS_DENIED');
  return Object.freeze([...t.staff.values()]);
 }
 function readAudit({sessionId,tenantId}={}){
  authorize(sessionId,tenantId,'audit_read');
  return Object.freeze(audit.filter(e=>e.tenantId===tenantId));
 }
 return Object.freeze({changeStaff,listStaff,readAudit});
}
module.exports={roles,createMerchantAdmin};
