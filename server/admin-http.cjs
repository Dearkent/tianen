'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {createLocalApi}=require('./local-api.cjs');
const assets=Object.freeze({'/':['index.html','text/html; charset=utf-8'],'/admin.js':['admin.js','text/javascript; charset=utf-8'],'/admin.css':['admin.css','text/css; charset=utf-8']});
function createAdminServer(commerce,content){
 const api=createLocalApi(commerce);
 const routes=Object.freeze({
 'admin.category.add':(t,p)=>commerce.addCategory(t,p),
 'admin.product.add':(t,p)=>commerce.addProduct(t,p),
 'admin.product.edit':(t,p)=>commerce.editProduct(t,p),
 'admin.product.state':(t,p)=>commerce.productState(t,p),
 'admin.sku.add':(t,p)=>commerce.addSku(t,p),
 'admin.sku.edit':(t,p)=>commerce.editSku(t,p),
 'content.draft':(t,p)=>content.draft(t,p),
 'content.review':(t,p)=>content.review(t,p),
 'content.publish':(t,p)=>content.publish(t,p),
 'content.revise':(t,p)=>content.revise(t,p),
 'content.withdraw':(t,p)=>content.withdraw(t,p),
 'content.history':(t,p)=>content.history(t,p),
 'content.preview':(t,p)=>content.preview(t,p),
 'content.list':(t,p)=>{if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length)throw Object.assign(Error('BAD_INPUT'),{code:'BAD_INPUT'});return content.list(t);}
 });
 const allowed=new Set(['admin.catalog','admin.stock','admin.adjustStock','admin.summary','admin.orders',...Object.keys(routes)]);
 const codes=new Set(['BAD_INPUT','UNAUTHENTICATED','FORBIDDEN','NOT_FOUND','INVALID_STATE','STOCK_RANGE','IDEMPOTENCY_CONFLICT']);
 const server=http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
  function send(status,value){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(value));}
  const host='127.0.0.1:'+server.address()?.port;
  if(req.socket.remoteAddress!=='127.0.0.1'||req.headers.host!==host)return send(403,{ok:false,code:'LOCAL_ONLY'});
  if(req.method==='GET'&&Object.hasOwn(assets,req.url)){const [file,type]=assets[req.url];try{const data=fs.readFileSync(path.join(__dirname,'../admin',file));res.writeHead(200,{'Content-Type':type});return res.end(data);}catch{return send(500,{ok:false,code:'INTERNAL_ERROR'});}}
  if(req.method!=='POST'||req.url!=='/api')return send(404,{ok:false,code:'NOT_FOUND'});
  if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return send(403,{ok:false,code:'ORIGIN_OR_TYPE'});
  const auth=req.headers.authorization||'';if(!/^Bearer [a-f0-9]{64}$/.test(auth))return send(401,{ok:false,code:'UNAUTHENTICATED'});
  let n=0,parts=[];try{for await(const part of req){n+=part.length;if(n>32768){send(413,{ok:false,code:'BODY_TOO_LARGE'});return;}parts.push(part);}const p=JSON.parse(Buffer.concat(parts).toString('utf8'));if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length!==2||!Object.hasOwn(p,'action')||!Object.hasOwn(p,'payload')||typeof p.action!=='string')return send(400,{ok:false,code:'BAD_INPUT'});
  if(!allowed.has(p.action))return send(403,{ok:false,code:'ACTION_NOT_ALLOWED'});
  let result;if(Object.hasOwn(routes,p.action)){try{const data=routes[p.action](auth.slice(7),p.payload);result={ok:true,data:data===undefined?null:data};}catch(e){result={ok:false,code:codes.has(e.code)?e.code:'INTERNAL_ERROR'};}}else result=api(p.action,auth.slice(7),p.payload);
  return send(result.ok?200:result.code==='UNAUTHENTICATED'?401:result.code==='FORBIDDEN'?403:result.code==='INTERNAL_ERROR'?500:400,result);
  }catch{return send(400,{ok:false,code:'BAD_INPUT'});}
 });
 server.requestTimeout=10000;server.headersTimeout=5000;
 return {listen:(port=0)=>new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',()=>resolve(server.address().port));}),close:()=>new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()))};
}
module.exports={createAdminServer};