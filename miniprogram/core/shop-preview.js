'use strict';
// Deliberately isolated UI fixture; never connects to commerce, payment or real products.
const KEY='te-shop-preview-v1';
const categories=Object.freeze(['全部','茶器','生活','文创']);
const products=Object.freeze([
{id:'tea',name:'青瓷茶盏（示例）',category:'茶器',description:'仅供页面交互测试，不是真实商品。',specs:[{id:'tea-a',name:'单盏',price:3900,stock:5},{id:'tea-b',name:'双盏',price:6900,stock:3}]},
{id:'bag',name:'棉麻收纳袋（示例）',category:'生活',description:'仅供页面交互测试，不是真实商品。',specs:[{id:'bag-a',name:'小号',price:1900,stock:8},{id:'bag-b',name:'大号',price:2900,stock:6}]},
{id:'note',name:'四时笔记本（示例）',category:'文创',description:'仅供页面交互测试，不是真实商品。',specs:[{id:'note-a',name:'单册',price:2500,stock:10}]}
].map(p=>Object.freeze({...p,specs:Object.freeze(p.specs.map(Object.freeze))})));
const sku=id=>products.flatMap(p=>p.specs.map(s=>({...s,product:p.name}))).find(s=>s.id===id);
const fail=code=>{throw Object.assign(Error(code),{code});};
const fresh=()=>({version:1,next:1,cart:[],orders:[]});
function validate(s){if(!s||s.version!==1||!Number.isSafeInteger(s.next)||s.next<1||!Array.isArray(s.cart)||!Array.isArray(s.orders)||s.orders.length>100)fail('INVALID_STORAGE');const ids=new Set();function lines(ls){if(!Array.isArray(ls)||ls.length>5)fail('INVALID_STORAGE');const keys=new Set();for(const l of ls){if(!l||!sku(l.id)||!Number.isInteger(l.qty)||l.qty<1||l.qty>sku(l.id).stock||keys.has(l.id))fail('INVALID_STORAGE');keys.add(l.id);}}lines(s.cart);for(const o of s.orders){if(!o||typeof o.id!=='string'||ids.has(o.id)||!['RESERVED_DEMO','CANCELLED_DEMO'].includes(o.status)||!Array.isArray(o.lines)||!o.lines.length)fail('INVALID_STORAGE');ids.add(o.id);lines(o.lines);if(o.total!==total(o.lines))fail('INVALID_STORAGE');}for(const p of products)for(const k of p.specs){if(available(s,k.id)<0)fail('INVALID_STORAGE');}return s;}
function available(s,id){return sku(id).stock-s.orders.filter(o=>o.status==='RESERVED_DEMO').reduce((n,o)=>n+(o.lines.find(l=>l.id===id)?.qty||0),0);}
function total(ls){return ls.reduce((n,l)=>n+sku(l.id).price*l.qty,0);}
function format(n){return (n/100).toFixed(2);}
function openPreview(storage){function read(){const s=storage.getStorageSync(KEY);return s===undefined||s===null||s===''?fresh():validate(JSON.parse(JSON.stringify(s)));}function save(s){validate(s);storage.setStorageSync(KEY,s);}
function setQty(id,qty){const s=read();if(!sku(id)||!Number.isInteger(qty)||qty<0||qty>available(s,id))fail('STOCK_OR_QTY');s.cart=s.cart.filter(x=>x.id!==id);if(qty)s.cart.push({id,qty});save(s);}
function checkout(expected){const s=read();if(expected!==undefined&&JSON.stringify(s.cart)!==JSON.stringify(expected))fail('CART_CHANGED');if(!s.cart.length)fail('EMPTY_CART');if(s.orders.length>=100||s.next>=Number.MAX_SAFE_INTEGER)fail('LIMIT');if(s.cart.some(l=>l.qty>available(s,l.id)))fail('OUT_OF_STOCK');const id='DEMO-'+s.next;if(s.orders.some(o=>o.id===id))fail('INVALID_STORAGE');const order={id,status:'RESERVED_DEMO',total:total(s.cart),lines:s.cart.map(x=>({...x}))};s.next++;s.orders.push(order);s.cart=[];save(s);return order;}
function cancel(id){const s=read(),o=s.orders.find(x=>x.id===id);if(!o)fail('NOT_FOUND');if(o.status==='CANCELLED_DEMO')return;o.status='CANCELLED_DEMO';save(s);}
function view(category='全部'){const s=read();return {products:products.filter(p=>category==='全部'||p.category===category).map(p=>({...p,specs:p.specs.map(k=>({...k,available:available(s,k.id),priceLabel:format(k.price)}))})),cart:s.cart.map(l=>({...l,...sku(l.id),subtotal:format(sku(l.id).price*l.qty)})),cartTotal:format(total(s.cart)),orders:s.orders.slice().reverse().map(o=>({...o,totalLabel:format(o.total),statusLabel:o.status==='RESERVED_DEMO'?'测试预占 · 未付款':'已取消',lines:o.lines.map(l=>({...l,...sku(l.id)}))}))};}
return Object.freeze({read,setQty,checkout,cancel,view,reset:()=>storage.removeStorageSync(KEY)});}
module.exports={KEY,categories,products,openPreview,format};