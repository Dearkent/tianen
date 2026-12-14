'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {openPersistentLab}=require('../server/fulfillment-bootstrap-lab.cjs');
function fixture(t){const root=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'te-persist-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return path.join(root,'lab');}
test('restart preserves order ID, inventory, shipment and exactly one settlement',t=>{
 const dir=fixture(t);let lab=openPersistentLab(dir);
 try{
  const {service:s,customer:u,merchant:m}=lab;
  const a=s.listAddresses(u)[0];s.setCart(u,{skuId:'single',qty:1});
  const payload={idempotencyKey:'restart-test',lines:[{skuId:'single',qty:1}],expectedTotalCents:13800,addressId:a.id,addressRevision:a.revision};
  const order=s.checkoutShipping(u,payload);s.fulfillment.fixtureMarkPaid(m,order.id);s.fulfillment.ship(m,{orderId:order.id,carrier:'测试快递',tracking:'TEST123456'});s.fulfillment.confirm(u,order.id);
  lab.close();lab=openPersistentLab(dir);
  const r=lab.service.fulfillment.customerDetail(lab.customer,order.id);assert.equal(r.status,'RECEIVED');assert.equal(r.logistics.tracking,'TEST123456');assert.equal(r.settlement.gross_cents,13800);
  assert.equal(lab.service.checkoutShipping(lab.customer,payload).id,order.id);
  assert.equal(lab.service.listProducts().find(p=>p.sku_id==='single').available,29);
  assert.deepEqual(lab.service.fulfillment.confirm(lab.customer,order.id).settlement,r.settlement);
 }finally{lab.close();}
});
test('concurrent open fails, clean close permits reopen',t=>{const dir=fixture(t),lab=openPersistentLab(dir);try{assert.throws(()=>openPersistentLab(dir),{code:'EEXIST'});}finally{lab.close();}const r=openPersistentLab(dir);r.close();});
test('existing unknown directory rejected without modifying its contents',t=>{const dir=fixture(t);fs.mkdirSync(dir);fs.writeFileSync(path.join(dir,'orders.sqlite'),'unknown');assert.throws(()=>openPersistentLab(dir));assert.equal(fs.readFileSync(path.join(dir,'orders.sqlite'),'utf8'),'unknown');});
test('missing database is not silently recreated',t=>{const dir=fixture(t),lab=openPersistentLab(dir);lab.close();fs.unlinkSync(path.join(dir,'orders.sqlite'));assert.throws(()=>openPersistentLab(dir));assert.equal(fs.existsSync(path.join(dir,'orders.sqlite')),false);});
