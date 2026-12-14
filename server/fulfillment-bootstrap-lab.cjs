'use strict';
const fs=require('node:fs'),path=require('node:path');
const {openLab}=require('./commerce.cjs');
const marker='tianen-fulfillment-lab-v1\n';
function openPersistentLab(directory){
 const dir=path.resolve(directory),file=path.join(dir,'orders.sqlite'),seal=path.join(dir,'LAB_ONLY'),lock=path.join(dir,'RUN_LOCK');
 let fresh=false;
 try{fs.mkdirSync(dir,{mode:0o700});fresh=true;}catch(e){if(e.code!=='EEXIST')throw e;}
 if(!fs.lstatSync(dir).isDirectory()||fs.realpathSync(dir)!==dir)throw Error('UNSAFE_LAB_DIRECTORY');
 if(!fresh&&(fs.lstatSync(seal).isSymbolicLink()||fs.readFileSync(seal,'utf8')!==marker))throw Error('NOT_LAB_DIRECTORY');
 fs.mkdirSync(lock,{mode:0o700});
 let service,closed=false;
 function close(){if(closed)return;closed=true;try{if(service)service.close();}finally{fs.rmdirSync(lock);}}
 try{
  if(fresh){fs.closeSync(fs.openSync(file,'wx',0o600));}
  const st=fs.lstatSync(file);if(!st.isFile()||st.nlink!==1||fs.realpathSync(file)!==file)throw Error('UNSAFE_DATABASE_FILE');
  service=openLab(file,{fulfillmentLabEnabled:true});
  if(fresh){
   service.fixtureAccount('test_customer','customer');service.fixtureAccount('test_merchant','catalog_admin');
   const c=service.fixtureSession('test_customer'),m=service.fixtureSession('test_merchant');
   service.addCategory(m,{id:'herbal',name:'草本饮品'});
   service.addProduct(m,{id:'test_drink',categoryId:'herbal',name:'石斛草本植物饮品（测试）',skuId:'single',skuName:'单瓶',priceCents:13800,available:30});
   service.addSku(m,{id:'double',productId:'test_drink',name:'两瓶装',priceCents:25600,available:15});
   service.createAddress(c,{recipient:'测试收件人',phone:'13800000000',region:'测试省测试市',detail:'虚构测试地址，不可真实发货',makeDefault:true});
   service.revoke(c);service.revoke(m);
   fs.writeFileSync(seal,marker,{flag:'wx',mode:0o600});
  }
  const customer=service.fixtureSession('test_customer',8*3600000),merchant=service.fixtureSession('test_merchant',8*3600000);
  return {service,customer,merchant,close,file};
 }catch(e){close();throw e;}
}
module.exports={openPersistentLab};
