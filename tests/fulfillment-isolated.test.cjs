const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs');
const {DatabaseSync}=require('node:sqlite');
const {createFulfillment}=require('../server/fulfillment-lab.cjs');
const p={orderId:'o1',carrier:'测试快递',tracking:'TEST123456'};
function setup(t,{enabled=true,legacy=false}={}){
 const db=new DatabaseSync(':memory:');t.after(()=>db.close());
 db.exec(`PRAGMA foreign_keys=ON;CREATE TABLE orders(id TEXT PRIMARY KEY,owner_id TEXT,total_cents INTEGER,status TEXT,created_at INTEGER);CREATE TABLE order_shipping(order_id TEXT PRIMARY KEY,recipient TEXT,phone TEXT,region TEXT,detail TEXT);CREATE TABLE order_lines(order_id TEXT,sku_id TEXT,qty INTEGER,price_cents INTEGER);CREATE TABLE audit_log(actor TEXT,event TEXT,entity TEXT);INSERT INTO orders VALUES('o1','u',13800,'RESERVED',1000);INSERT INTO order_shipping VALUES('o1','测试收件人','00000000000','测试区域','测试地址');INSERT INTO order_lines VALUES('o1','sku',1,13800);`);
 db.exec(fs.readFileSync(require('node:path').join(__dirname,'../database/migrations/006-fulfillment-lab.sql'),'utf8'));if(legacy)db.exec("INSERT INTO fulfillment_lab VALUES('o1','SHIPPED','测试快递','TEST123456',1000,NULL)");db.exec(fs.readFileSync(require('node:path').join(__dirname,'../database/migrations/007-fulfillment-revision.sql'),'utf8'));
 const get=(q,...a)=>db.prepare(q).get(...a),all=(q,...a)=>db.prepare(q).all(...a),run=(q,...a)=>db.prepare(q).run(...a);
 const tx=fn=>{db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}};
 const auth=(token,roles)=>{const r={u:'customer',v:'customer',m:'catalog_admin'}[token];if(!roles.includes(r))throw Object.assign(Error('FORBIDDEN'),{code:'FORBIDDEN'});return token};
 let failAudit=false;const audit=(...args)=>{if(failAudit)throw Error('audit unavailable');run('INSERT INTO audit_log VALUES(?,?,?)',...args)};
 const f=createFulfillment({get,all,run,tx,auth,audit,clock:()=>1000,enabled});
 return {db,f,get,failAudit:()=>failAudit=true};
}
function shipped(f){f.fixtureMarkPaid('m','o1');return f.ship('m',p)}
test('legacy shipment migration sets revision one',t=>{const {f,get}=setup(t,{legacy:true});assert.equal(get('PRAGMA user_version').user_version,7);assert.equal(f.customerDetail('u','o1').logistics.revision,1)});
test('merchant correction reaches customer on same order',t=>{const {f,get}=setup(t);assert.equal(shipped(f).logistics.revision,1);const r=f.updateTracking('m',{...p,tracking:'TEST987654',expectedRevision:1});assert.equal(r.logistics.revision,2);assert.equal(f.customerDetail('u','o1').logistics.tracking,'TEST987654');assert.equal(f.adminList('m')[0].logistics.revision,2);assert.equal(get("SELECT count(*) AS n FROM audit_log WHERE event='LAB_TRACKING_UPDATE'").n,1)});
test('stale writer rejected, no-op does not increment',t=>{const {f}=setup(t);shipped(f);f.updateTracking('m',{...p,tracking:'TEST987654',expectedRevision:1});assert.throws(()=>f.updateTracking('m',{...p,expectedRevision:1}),{code:'TRACKING_CHANGED'});assert.equal(f.updateTracking('m',{...p,tracking:'TEST987654',expectedRevision:2}).logistics.revision,2)});
test('customer cannot correct, another customer cannot read',t=>{const {f}=setup(t);shipped(f);assert.throws(()=>f.updateTracking('u',{...p,expectedRevision:1}),{code:'FORBIDDEN'});assert.throws(()=>f.customerDetail('v','o1'),{code:'NOT_FOUND'})});
test('correction before shipment or after receipt denied; settlement once',t=>{const {f,get}=setup(t);f.fixtureMarkPaid('m','o1');assert.throws(()=>f.updateTracking('m',{...p,expectedRevision:1}),{code:'INVALID_STATE'});f.ship('m',p);const r=f.confirm('u','o1');assert.equal(r.status,'RECEIVED');assert.equal(r.settlement.gross_cents,13800);assert.equal(r.realPaymentEnabled,false);assert.deepEqual(f.confirm('u','o1').settlement,r.settlement);assert.equal(get('SELECT count(*) AS n FROM settlement_lab').n,1);assert.throws(()=>f.updateTracking('m',{...p,expectedRevision:1}),{code:'INVALID_STATE'})});
test('audit write failure rolls back correction',t=>{const {f,failAudit}=setup(t);shipped(f);failAudit();assert.throws(()=>f.updateTracking('m',{...p,tracking:'TEST987654',expectedRevision:1}),/audit unavailable/);assert.equal(f.customerDetail('u','o1').logistics.tracking,p.tracking);assert.equal(f.customerDetail('u','o1').logistics.revision,1)});
test('disabled and invalid requests fail closed',t=>{const {f}=setup(t,{enabled:false});assert.throws(()=>f.updateTracking('m',{...p,expectedRevision:1}),{code:'FULFILLMENT_DISABLED'});});
