'use strict';
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {createLocalApi}=require('./local-api.cjs');
const allowed=new Set(['catalog.list','address.list','cart.get','cart.set','cart.checkoutShipping','lab.customer.orders','lab.customer.detail','lab.customer.confirm','lab.admin.orders','lab.admin.ship','lab.admin.updateTracking','lab.admin.markTestPaid']);
function createFulfillmentHttpLab(service){
 const api=createLocalApi(service);
 const server=http.createServer(async(req,res)=>{
  const host='127.0.0.1:'+server.address()?.port;
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
  const send=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(body));};
  if(req.socket.remoteAddress!=='127.0.0.1'||req.headers.host!==host)return send(403,{ok:false,code:'LOCAL_ONLY'});
  const files={'/':['index.html','text/html; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/style.css':['style.css','text/css; charset=utf-8']};
  const pathname=typeof req.url==='string'?req.url.split('?')[0]:'';
  if(req.method==='GET'&&Object.hasOwn(files,pathname)){try{const [name,type]=files[pathname];const body=fs.readFileSync(path.join(__dirname,'../admin/fulfillment-lab',name));res.writeHead(200,{'Content-Type':type});return res.end(body);}catch{return send(500,{ok:false,code:'ASSET_MISSING'});}}
  if(req.method!=='POST'||req.url!=='/api')return send(404,{ok:false,code:'NOT_FOUND'});
  // No CORS. The exact browser origin or the WeChat DevTools service origin is accepted.
  const origin=req.headers.origin;
  if((origin&&origin!=='http://'+host&&origin!=='https://servicewechat.com')||!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(req.headers['content-type']||''))return send(403,{ok:false,code:'ORIGIN_OR_TYPE'});
  const bearer=req.headers.authorization||'';
  if(!/^Bearer [a-f0-9]{64}$/.test(bearer))return send(401,{ok:false,code:'UNAUTHENTICATED'});
  try{
   let n=0;const parts=[];for await(const part of req){n+=part.length;if(n>32768)return send(413,{ok:false,code:'BODY_TOO_LARGE'});parts.push(part);}
   const p=JSON.parse(Buffer.concat(parts).toString('utf8'));
   if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length!==2||!Object.hasOwn(p,'action')||!Object.hasOwn(p,'payload')||typeof p.action!=='string')return send(400,{ok:false,code:'BAD_INPUT'});
   if(!allowed.has(p.action))return send(403,{ok:false,code:'ACTION_NOT_ALLOWED'});
   let result;
   if(p.action==='lab.admin.markTestPaid'){
    if(!p.payload||Object.keys(p.payload).length!==1||typeof p.payload.id!=='string')return send(400,{ok:false,code:'BAD_INPUT'});
    try{result={ok:true,data:service.fulfillment.fixtureMarkPaid(bearer.slice(7),p.payload.id)};}
    catch(e){result={ok:false,code:['FORBIDDEN','UNAUTHENTICATED','NOT_FOUND','BAD_INPUT','INVALID_STATE','FULFILLMENT_DISABLED'].includes(e.code)?e.code:'INTERNAL_ERROR'};}
   }else result=api(p.action,bearer.slice(7),p.payload);
   return send(result.ok?200:result.code==='UNAUTHENTICATED'?401:result.code==='FORBIDDEN'?403:result.code==='INTERNAL_ERROR'?500:400,result);
  }catch{return send(400,{ok:false,code:'BAD_INPUT'});}
 });
 server.requestTimeout=10000;server.headersTimeout=5000;
 return {listen:(port=0)=>new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',()=>resolve(server.address().port));}),close:()=>new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()))};
}
module.exports={createFulfillmentHttpLab};
