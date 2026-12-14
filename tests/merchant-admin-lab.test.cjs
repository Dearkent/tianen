'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createSessionAuthority}=require('../server/identity/session-lab.cjs');
const {roles,createMerchantAdmin}=require('../server/identity/merchant-admin-lab.cjs');
function setup(){
 const authority=createSessionAuthority({platformId:'p1'});
 for(const u of ['oa','ob','employee','guardian'])authority.setAccount(u,true);
 for(const [userId,tenantId,role] of [['oa','a','owner'],['ob','b','owner'],['guardian','a','guardian']])authority.setMembership({userId,tenantId,permissions:roles[role],active:true});
 const admin=createMerchantAdmin({authority,platformId:'p1',owners:new Map([['a','oa'],['b','ob']])});
 const sa=authority.issue('oa').sessionId,sb=authority.issue('ob').sessionId,se=authority.issue('employee').sessionId,sg=authority.issue('guardian').sessionId;
 const change=(extra={})=>admin.changeStaff({sessionId:sa,tenantId:'a',userId:'employee',role:'service',active:true,...extra});
 return {authority,admin,sa,sb,se,sg,change};
}
test('owner assigns narrowly scoped role',()=>{const {authority,se,change}=setup();change();assert.deepEqual(authority.readGrant({sessionId:se,tenantId:'a'}).permissions,['order_read','order_service']);});
test('employee cannot escalate self',()=>{const {change,se}=setup();change();assert.throws(()=>change({sessionId:se,role:'finance'}),{code:'ACCESS_DENIED'});});
test('owner cannot manage another tenant',()=>{const {change}=setup();assert.throws(()=>change({tenantId:'b'}),{code:'ACCESS_DENIED'});});
test('cannot grant owner or guardian or alter own owner role',()=>{const {change}=setup();for(const extra of [{role:'owner'},{role:'guardian'},{userId:'oa'}])assert.throws(()=>change(extra),{code:'ACCESS_DENIED'});});
test('role switch replaces rather than accumulates permissions',()=>{const {change,authority,se}=setup();change();change({role:'finance'});assert.deepEqual(authority.readGrant({sessionId:se,tenantId:'a'}).permissions,['finance_read']);});
test('revocation is tenant scoped',()=>{const {change,authority,se,sb}=setup();change();change({sessionId:sb,tenantId:'b',role:'warehouse'});change({active:false});assert.equal(authority.readGrant({sessionId:se,tenantId:'a'}),null);assert.ok(authority.readGrant({sessionId:se,tenantId:'b'}));});
test('staff lists remain separated',()=>{const {change,admin,sa,sb}=setup();change();assert.equal(admin.listStaff({sessionId:sa,tenantId:'a'}).length,1);assert.equal(admin.listStaff({sessionId:sb,tenantId:'b'}).length,0);});
test('guardian sees scoped immutable audit without tokens',()=>{const {change,admin,sg}=setup();change();const events=admin.readAudit({sessionId:sg,tenantId:'a'});assert.equal(events.length,1);assert.ok(Object.isFrozen(events[0]));assert.equal(events[0].sessionId,undefined);assert.throws(()=>admin.readAudit({sessionId:sg,tenantId:'b'}),{code:'ACCESS_DENIED'});});
test('guardian cannot change staff',()=>{const {change,sg}=setup();assert.throws(()=>change({sessionId:sg}),{code:'ACCESS_DENIED'});});
test('unknown employee fails without staff record',()=>{const {change,admin,sa}=setup();assert.throws(()=>change({userId:'missing'}),{code:'UNKNOWN_ACCOUNT'});assert.equal(admin.listStaff({sessionId:sa,tenantId:'a'}).length,0);});
