'use strict';
const os=require('node:os'),path=require('node:path'),fs=require('node:fs');
const {openPersistentLab}=require('../server/fulfillment-bootstrap-lab.cjs');
const {createFulfillmentHttpLab}=require('../server/fulfillment-http-lab.cjs');
(async()=>{
 const home=fs.realpathSync(os.homedir());
 const lab=openPersistentLab(path.join(home,'.tianen-fulfillment-lab-v1'));
 const server=createFulfillmentHttpLab(lab.service);
 try{const port=await server.listen(8787);console.log('仅本机测试，保留虚构订单；禁止真实姓名、地址、付款及发货。');console.log('后台：http://127.0.0.1:'+port);console.log('客户测试令牌（只在本机使用）：'+lab.customer);console.log('商家测试令牌（只在本机使用）：'+lab.merchant);}
 catch(e){lab.close();throw e;}
 let stopping=false;
 const timer=setInterval(()=>{try{lab.service.runExpiryJob();}catch(e){console.error('LAB_EXPIRY_FAILED');}},60000);timer.unref();
 const stop=async()=>{if(stopping)return;stopping=true;clearInterval(timer);try{await server.close();}finally{lab.close();}};
 process.once('SIGINT',stop);process.once('SIGTERM',stop);
})().catch(e=>{console.error(e.message);process.exitCode=1;});
