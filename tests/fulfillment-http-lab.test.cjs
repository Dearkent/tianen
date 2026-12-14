'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {openLab}=require('../server/commerce.cjs');
const {createFulfillmentHttpLab}=require('../server/fulfillment-http-lab.cjs');
test('two HTTP clients share order, shipping and simulated settlement',async()=>{
 const s=openLab(':memory:',{fulfillmentLabEnabled:true});
 let server;
 try{
  for(const [id,role] of [['u','customer'],['v','customer'],['m','catalog_admin']])s.fixtureAccount(id,role);
  const [u,v,m]=['u','v','m'].map(id=>s.fixtureSession(id));
  s.addCategory(m,{id:'c',name:'测试'});s.addProduct(m,{id:'p',categoryId:'c',name:'测试饮品',skuId:'sku',skuName:'单瓶',priceCents:13800,available:5});
  s.createAddress(u,{recipient:'测试收件人',phone:'13800000000',region:'测试地区',detail:'测试地址',makeDefault:true});
  server=createFulfillmentHttpLab(s);const port=await server.listen();
  const call=async(token,action,payload={})=>{const r=await fetch('http://127.0.0.1:'+port+'/api',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({action,payload})});return r.json();};
  const ok=async(...args)=>{const r=await call(...args);assert.equal(r.ok,true,JSON.stringify(r));return r.data;};
  const a=(await ok(u,'address.list'))[0];
  await ok(u,'cart.set',{skuId:'sku',qty:1});
  const p={idempotencyKey:'http-test',lines:[{skuId:'sku',qty:1}],expectedTotalCents:13800,addressId:a.id,addressRevision:a.revision};
  const o=await ok(u,'cart.checkoutShipping',p);
  assert.equal((await ok(u,'cart.checkoutShipping',p)).id,o.id);
  assert.equal((await ok(m,'lab.admin.orders'))[0].id,o.id);
  assert.equal((await call(u,'lab.admin.orders')).code,'FORBIDDEN');
  assert.equal((await call(v,'lab.customer.detail',{id:o.id})).code,'NOT_FOUND');
  assert.equal((await call(u,'lab.admin.markTestPaid',{id:o.id})).code,'FORBIDDEN');
  await ok(m,'lab.admin.markTestPaid',{id:o.id});
  await ok(m,'lab.admin.ship',{orderId:o.id,carrier:'测试快递',tracking:'TEST123456'});
  const shipped=(await ok(u,'lab.customer.orders'))[0];assert.equal(shipped.status,'SHIPPED');assert.equal(shipped.logistics.tracking,'TEST123456');
  const received=await ok(u,'lab.customer.confirm',{id:o.id});assert.equal(received.status,'RECEIVED');assert.equal(received.settlement.gross_cents,13800);assert.equal(received.realPaymentEnabled,false);
  assert.deepEqual((await ok(u,'lab.customer.confirm',{id:o.id})).settlement,received.settlement);
  assert.equal((await ok(m,'lab.admin.orders'))[0].status,'RECEIVED');
  assert.equal(s.listProducts()[0].available,4);
  assert.equal((await call(m,'payment.request')).code,'ACTION_NOT_ALLOWED');
 }finally{if(server)await server.close();s.close();}
});
