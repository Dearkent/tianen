'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {openLab}=require('../server/commerce.cjs');
function setup(t,enabled=true){
 let now=1000;const s=openLab(':memory:',{clock:()=>now,fulfillmentLabEnabled:enabled});t.after(()=>s.close());
 for(const [id,role] of [['u','customer'],['v','customer'],['m','catalog_admin']])s.fixtureAccount(id,role);
 const [u,v,m]=['u','v','m'].map(id=>s.fixtureSession(id));
 s.addCategory(m,{id:'c',name:'测试'});s.addProduct(m,{id:'p',categoryId:'c',name:'测试商品',skuId:'sku',skuName:'单瓶',priceCents:13800,available:5});
 const a=s.createAddress(u,{recipient:'测试收件人',phone:'13800000000',region:'测试地区',detail:'测试地址',makeDefault:true});
 s.setCart(u,{skuId:'sku',qty:1});
 const o=s.checkoutShipping(u,{idempotencyKey:'k',lines:[{skuId:'sku',qty:1}],expectedTotalCents:13800,addressId:a.id,addressRevision:a.revision});
 return {s,u,v,m,o,f:s.fulfillment,advance:n=>{now+=n;}};
}
test('same order appears in merchant and customer; shipping then receipt generates one simulated settlement',t=>{
 const {s,u,m,o,f}=setup(t);assert.equal(f.adminList(m)[0].id,o.id);assert.equal(f.adminList(m)[0].shipping.recipient,'测试收件人');
 f.fixtureMarkPaid(m,o.id);const p={orderId:o.id,carrier:'测试快递',tracking:'TEST123456'};
 f.ship(m,p);assert.equal(f.customerDetail(u,o.id).logistics.tracking,p.tracking);assert.equal(f.ship(m,p).status,'SHIPPED');
 const a=f.confirm(u,o.id),b=f.confirm(u,o.id);assert.equal(a.status,'RECEIVED');assert.deepEqual(a.settlement,b.settlement);assert.equal(a.settlement.gross_cents,13800);assert.equal(a.realPaymentEnabled,false);assert.equal(s.listProducts()[0].available,4);
});
test('unpaid shipping and early confirmation denied',t=>{const {u,m,o,f}=setup(t);assert.throws(()=>f.ship(m,{orderId:o.id,carrier:'测试',tracking:'TEST123'}),{code:'INVALID_STATE'});f.fixtureMarkPaid(m,o.id);assert.throws(()=>f.confirm(u,o.id),{code:'INVALID_STATE'});});
test('wrong customer and customer acting as merchant denied',t=>{const {u,v,m,o,f}=setup(t);f.fixtureMarkPaid(m,o.id);assert.throws(()=>f.customerDetail(v,o.id),{code:'NOT_FOUND'});assert.throws(()=>f.confirm(v,o.id),{code:'NOT_FOUND'});assert.throws(()=>f.ship(u,{orderId:o.id,carrier:'测试',tracking:'TEST123'}),{code:'FORBIDDEN'});});
test('marked order cannot cancel or expire back into stock',t=>{const {s,u,m,o,f,advance}=setup(t);f.fixtureMarkPaid(m,o.id);assert.throws(()=>s.cancelOrder(u,o.id),{code:'INVALID_STATE'});advance(1800001);assert.deepEqual(s.runExpiryJob(),[]);assert.equal(s.listProducts()[0].available,4);});
test('feature disabled by default',t=>{const {m,o,f}=setup(t,false);assert.throws(()=>f.fixtureMarkPaid(m,o.id),{code:'FULFILLMENT_DISABLED'});});
