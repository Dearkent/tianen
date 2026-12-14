'use strict';
const token=document.querySelector('#token'),status=document.querySelector('#status'),orders=document.querySelector('#orders'),refresh=document.querySelector('#refresh');
let busy=false,dirty=false,seen=null;const notice=document.querySelector('#notice'),auto=document.querySelector('#auto');
orders.addEventListener('input',()=>{dirty=true;});orders.addEventListener('change',()=>{dirty=true;});
token.addEventListener('input',()=>{seen=null;dirty=false;orders.replaceChildren();notice.textContent='';});
async function request(action,payload={},credential=token.value.trim()){ 
 const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+credential},body:JSON.stringify({action,payload}),signal:AbortSignal.timeout(10000)});
 const x=await r.json();if(!x.ok)throw Error(x.code);return x.data;
}
function text(parent,value,tag='p'){const e=document.createElement(tag);e.textContent=value;parent.append(e);return e;}
function btn(parent,label,fn){const b=text(parent,label,'button');b.addEventListener('click',()=>work(fn));return b;}
function render(rows){dirty=false;orders.replaceChildren();if(!rows.length)text(orders,'暂无测试订单');for(const o of rows){
 const card=document.createElement('article');orders.append(card);text(card,o.id,'h3');text(card,({RESERVED:'待模拟付款',READY:'待发货',SHIPPED:'已发货',RECEIVED:'已确认收货',CANCELLED:'已取消'})[o.status]||o.status);text(card,'金额 ¥'+(o.total_cents/100).toFixed(2));for(const l of o.lines)text(card,l.sku_id+' × '+l.qty+' / ¥'+(l.price_cents/100).toFixed(2));
 if(o.shipping)text(card,[o.shipping.recipient,o.shipping.phone,o.shipping.region,o.shipping.detail].join(' · '));
 if(o.status==='RESERVED'&&o.shipping)btn(card,'标记测试付款（不收款）',()=>request('lab.admin.markTestPaid',{id:o.id}));
 if(o.status==='READY'){const carrier=document.createElement('select');for(const name of ['顺丰速运','中通快递','圆通速递','韵达快递','测试快递']){const opt=text(carrier,name,'option');opt.value=name;}card.append(carrier);const tracking=document.createElement('input');tracking.placeholder='测试运单号';card.append(tracking);btn(card,'确认模拟发货',()=>{if(!/^[A-Za-z0-9-]{5,60}$/.test(tracking.value.trim()))throw Error('请输入有效测试单号');return request('lab.admin.ship',{orderId:o.id,carrier:carrier.value,tracking:tracking.value.trim()});});}
 if(o.logistics?.tracking)text(card,'物流：'+o.logistics.carrier+' '+o.logistics.tracking);
 if(o.status==='SHIPPED'){const carrier=document.createElement('input');carrier.value=o.logistics.carrier;carrier.placeholder='快递公司';card.append(carrier);const tracking=document.createElement('input');tracking.value=o.logistics.tracking;tracking.placeholder='更正测试运单号';card.append(tracking);btn(card,'更新快递信息',()=>request('lab.admin.updateTracking',{orderId:o.id,carrier:carrier.value.trim(),tracking:tracking.value.trim(),expectedRevision:o.logistics.revision}));}
 if(o.settlement)text(card,'待模拟结算：¥'+(o.settlement.gross_cents/100).toFixed(2)+'（未划款）');
}}
function report(rows){const ids=new Set(rows.map(o=>o.id));const n=seen?[...ids].filter(id=>!seen.has(id)).length:0;seen=ids;if(n)notice.textContent='收到 '+n+' 笔新测试订单';else if(!notice.textContent)notice.textContent='当前 '+rows.length+' 笔测试订单';}
async function poll(){if(busy||!auto.checked||document.hidden||!/^[a-f0-9]{64}$/.test(token.value.trim()))return;busy=true;const credential=token.value.trim();try{const rows=await request('lab.admin.orders',{},credential);if(token.value.trim()!==credential)return;report(rows);if(!dirty&&!orders.contains(document.activeElement))render(rows);status.textContent=dirty?'已同步订单数量；编辑中的运单保留，提交后刷新':'自动同步成功';}catch(e){if(token.value.trim()===credential){orders.replaceChildren();dirty=false;seen=null;notice.textContent='';status.textContent='自动同步失败：'+e.message;}}finally{busy=false;}}
setInterval(poll,5000);
async function work(fn){if(busy)return;busy=true;token.disabled=true;document.querySelectorAll('button').forEach(b=>b.disabled=true);status.textContent='处理中';try{const credential=token.value.trim();if(fn)await fn();const rows=await request('lab.admin.orders',{},credential);if(token.value.trim()!==credential)return;report(rows);render(rows);status.textContent='已从同一订单服务刷新';}catch(e){status.textContent='未完成：'+e.message+'。请先刷新核对状态。';}finally{busy=false;token.disabled=false;document.querySelectorAll('button').forEach(b=>b.disabled=false);}}
refresh.addEventListener('click',()=>work());