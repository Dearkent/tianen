'use strict';
const {openLab}=require('../server/commerce.cjs');
const {createFulfillmentHttpLab}=require('../server/fulfillment-http-lab.cjs');
(async()=>{
 const service=openLab(':memory:',{fulfillmentLabEnabled:true});
 service.fixtureAccount('test_customer','customer');service.fixtureAccount('test_merchant','catalog_admin');
 const customer=service.fixtureSession('test_customer',8*3600000),merchant=service.fixtureSession('test_merchant',8*3600000);
 service.addCategory(merchant,{id:'herbal',name:'草本饮品'});
 service.addProduct(merchant,{id:'test_drink',categoryId:'herbal',name:'石斛草本植物饮品（测试）',skuId:'single',skuName:'单瓶',priceCents:13800,available:30});
 service.addSku(merchant,{id:'double',productId:'test_drink',name:'两瓶装',priceCents:25600,available:15});
 service.createAddress(customer,{recipient:'测试收件人',phone:'13800000000',region:'测试省测试市',detail:'虚构测试地址，不可真实发货',makeDefault:true});
 const server=createFulfillmentHttpLab(service);
 try{const port=await server.listen(8787);console.log('仅本地测试；重启清空；禁止真实姓名、地址、付款及发货。');console.log('后台：http://127.0.0.1:'+port);console.log('客户测试令牌（只在本机使用）：'+customer);console.log('商家测试令牌（只在本机使用）：'+merchant);}
 catch(e){service.close();throw e;}
 let stopping=false;const stop=async()=>{if(stopping)return;stopping=true;await server.close();service.close();};process.once('SIGINT',stop);process.once('SIGTERM',stop);
})().catch(e=>{console.error(e.message);process.exitCode=1;});
