'use strict';
// Single-store commerce lab. No carrier API, no real payment or settlement.
const fail=code=>{throw Object.assign(Error(code),{code});};
const id=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(x);
function createFulfillment({get,all,run,tx,auth,audit,clock,enabled}){
 function check(){if(enabled!==true)fail('FULFILLMENT_DISABLED');}
 function order(orderId){if(!id(orderId))fail('BAD_INPUT');const o=get('SELECT id,owner_id,total_cents,status,created_at FROM orders WHERE id=?',orderId);if(!o)fail('NOT_FOUND');return o;}
 function state(o){const f=get('SELECT stage,carrier,tracking,shipped_at,received_at,tracking_revision FROM fulfillment_lab WHERE order_id=?',o.id);const s=get('SELECT gross_cents,created_at,status FROM settlement_lab WHERE order_id=?',o.id);return {id:o.id,total_cents:o.total_cents,status:f?.stage??o.status,logistics:f?{carrier:f.carrier,tracking:f.tracking,shippedAt:f.shipped_at,receivedAt:f.received_at,revision:f.tracking_revision}:null,settlement:s??null,simulation:true,realPaymentEnabled:false};}
 // Trusted test harness only, not a public route or actual payment receipt.
 function fixtureMarkPaid(token,orderId){check();return tx(()=>{const actor=auth(token,['catalog_admin']),o=order(orderId);if(o.status!=='RESERVED'||clock()-o.created_at>=1800000)fail('INVALID_STATE');if(!get('SELECT order_id FROM order_shipping WHERE order_id=?',o.id))fail('BAD_INPUT');if(!get('SELECT order_id FROM fulfillment_lab WHERE order_id=?',o.id)){run("INSERT INTO fulfillment_lab(order_id,stage) VALUES(?,'READY')",o.id);audit(actor,'LAB_PAYMENT_MARK',o.id);}return state(o);});}
 function adminList(token){check();return tx(()=>{auth(token,['catalog_admin']);return all('SELECT id,owner_id,total_cents,status,created_at FROM orders ORDER BY created_at DESC,id LIMIT 100').map(o=>({...state(o),shipping:get('SELECT recipient,phone,region,detail FROM order_shipping WHERE order_id=?',o.id)??null,lines:all('SELECT sku_id,qty,price_cents FROM order_lines WHERE order_id=?',o.id)}));});}
 function ship(token,p){check();if(!p||!id(p.orderId)||typeof p.carrier!=='string'||!p.carrier.trim()||p.carrier.length>40||/[\p{C}<>&]/u.test(p.carrier)||typeof p.tracking!=='string'||!/^[A-Za-z0-9-]{5,60}$/.test(p.tracking))fail('BAD_INPUT');return tx(()=>{const actor=auth(token,['catalog_admin']),o=order(p.orderId),f=get('SELECT * FROM fulfillment_lab WHERE order_id=?',o.id);if(o.status!=='RESERVED'||!f)fail('INVALID_STATE');if(f.stage==='SHIPPED'&&f.carrier===p.carrier&&f.tracking===p.tracking)return state(o);if(f.stage!=='READY')fail('INVALID_STATE');if(run("UPDATE fulfillment_lab SET stage='SHIPPED',carrier=?,tracking=?,shipped_at=?,tracking_revision=1 WHERE order_id=? AND stage='READY'",p.carrier,p.tracking,clock(),o.id).changes!==1)fail('INVALID_STATE');audit(actor,'LAB_SHIP',o.id);return state(o);});}
 function updateTracking(token,p){
  check();if(!p||Object.keys(p).length!==4||!id(p.orderId)||typeof p.carrier!=='string'||!p.carrier.trim()||p.carrier.length>40||/[\p{C}<>&]/u.test(p.carrier)||typeof p.tracking!=='string'||!/^[A-Za-z0-9-]{5,60}$/.test(p.tracking)||!Number.isSafeInteger(p.expectedRevision)||p.expectedRevision<1)fail('BAD_INPUT');
  return tx(()=>{const actor=auth(token,['catalog_admin']),o=order(p.orderId),f=get('SELECT * FROM fulfillment_lab WHERE order_id=?',o.id);
   if(o.status!=='RESERVED'||!f||f.stage!=='SHIPPED')fail('INVALID_STATE');
   if(f.tracking_revision!==p.expectedRevision)fail('TRACKING_CHANGED');
   if(f.carrier===p.carrier&&f.tracking===p.tracking)return state(o);
   if(run("UPDATE fulfillment_lab SET carrier=?,tracking=?,tracking_revision=tracking_revision+1 WHERE order_id=? AND stage='SHIPPED' AND tracking_revision=?",p.carrier,p.tracking,o.id,p.expectedRevision).changes!==1)fail('TRACKING_CHANGED');
   audit(actor,'LAB_TRACKING_UPDATE',o.id);return state(o);
  });
 }
 function customerDetail(token,orderId){check();return tx(()=>{const actor=auth(token,['customer']),o=order(orderId);if(o.owner_id!==actor)fail('NOT_FOUND');return state(o);});}
 function confirm(token,orderId){check();return tx(()=>{const actor=auth(token,['customer']),o=order(orderId);if(o.owner_id!==actor)fail('NOT_FOUND');const f=get('SELECT stage FROM fulfillment_lab WHERE order_id=?',o.id);if(o.status!=='RESERVED'||!f)fail('INVALID_STATE');if(f.stage==='RECEIVED')return state(o);if(f.stage!=='SHIPPED')fail('INVALID_STATE');if(run("UPDATE fulfillment_lab SET stage='RECEIVED',received_at=? WHERE order_id=? AND stage='SHIPPED'",clock(),o.id).changes!==1)fail('INVALID_STATE');run("INSERT INTO settlement_lab VALUES(?,?,?,'SIMULATED_PENDING')",o.id,o.total_cents,clock());audit(actor,'LAB_RECEIVE',o.id);return state(o);});}
 return Object.freeze({fixtureMarkPaid,adminList,ship,updateTracking,customerDetail,confirm});
}
module.exports={createFulfillment};
