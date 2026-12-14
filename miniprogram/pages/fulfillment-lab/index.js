'use strict';
// 开发者工具本机联调。不能用于正式用户、真机远程通信或真实资金。
const URL='http://127.0.0.1:8787/api';
const labels={RESERVED:'待模拟付款',READY:'待发货',SHIPPED:'已发货',RECEIVED:'已确认收货',CANCELLED:'已取消'};
const cents=n=>(n/100).toFixed(2);
Page({
 data:{connected:false,busy:false,message:'',products:[],cart:[],addresses:[],orders:[],total:'0.00',pending:false},
 onShow(){if(this._token&&!this._busy)this.refresh();clearInterval(this._poll);this._poll=setInterval(()=>{if(this._token&&!this._busy&&!this._pending&&!this._closed)this.work(async()=>{await this.load();});},5000);},
 onHide(){clearInterval(this._poll);},
 onUnload(){clearInterval(this._poll);this._closed=true;this._token='';this._pending=null;},
 tokenInput(e){if(!this._busy)this._input=e.detail.value.trim();},
 api(action,payload={}){
  const token=this._token;
  return new Promise((resolve,reject)=>wx.request({url:URL,method:'POST',header:{'content-type':'application/json',Authorization:'Bearer '+token},data:{action,payload},timeout:10000,success:r=>{const x=r.data;if(x&&x.ok===true)resolve(x.data);else reject(Error(x?.code||'HTTP_'+r.statusCode));},fail:()=>reject(Error('NETWORK_UNAVAILABLE'))}));
 },
 async work(fn){
  if(this._busy||this._closed)return;this._busy=true;this.setData({busy:true,message:''});
  try{await fn();}catch(e){if(e.message==='UNAUTHENTICATED'){this._token='';this._input='';if(!this._closed)this.setData({connected:false,products:[],cart:[],addresses:[],orders:[]});}if(!this._closed)this.setData({message:'操作未确认：'+e.message+'。请刷新核对订单；不要重复下单。'});}
  finally{this._busy=false;if(!this._closed)this.setData({busy:false,pending:!!this._pending});}
 },
 connect(){if(this._busy)return;const t=this._input||'';if(!/^[a-f0-9]{64}$/.test(t)){this.setData({message:'请输入本机终端生成的客户测试令牌'});return;}this.work(async()=>{this._token=t;this._pending=null;try{await this.load();this.setData({connected:true,message:'已连接共同订单服务'});}catch(e){this._token='';this.setData({connected:false,products:[],cart:[],addresses:[],orders:[]});throw e;}});},
 async load(){
  const [products,cart,addresses,orders]=await Promise.all([this.api('catalog.list'),this.api('cart.get'),this.api('address.list'),this.api('lab.customer.orders')]);
  if(this._closed)return;
  const items=products.map(p=>({...p,price:cents(p.price_cents),qty:cart.find(l=>l.sku_id===p.sku_id)?.qty||0}));
  this._cart=cart;this._addresses=addresses;
  this.setData({products:items,cart,addresses,orders:orders.map(o=>({...o,label:labels[o.status]||o.status,amount:cents(o.total_cents),settlementAmount:o.settlement?cents(o.settlement.gross_cents):null})),total:cents(cart.reduce((n,l)=>n+l.qty*l.price_cents,0))});
 },
 refresh(){if(this._token)this.work(async()=>{await this.load();this.setData({message:'已同步服务端订单'});});},
 changeQty(e){if(this._pending)return;const skuId=e.currentTarget.dataset.sku,delta=Number(e.currentTarget.dataset.delta);if(![-1,1].includes(delta))return;this.work(async()=>{const p=this.data.products.find(x=>x.sku_id===skuId);if(!p)return;const qty=p.qty+delta;if(qty<0||qty>99||qty>p.available)return;await this.api('cart.set',{skuId,qty});await this.load();});},
 checkout(){
  this.work(async()=>{
   if(!this._pending){
    const cart=this._cart||[],address=(this._addresses||[]).find(a=>a.is_default===1)||(this._addresses||[])[0];if(!cart.length||!address)throw Error('CART_OR_ADDRESS_EMPTY');
    const key='lab-'+Date.now()+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2);
    this._pending={idempotencyKey:key,lines:cart.map(l=>({skuId:l.sku_id,qty:l.qty})),expectedTotalCents:cart.reduce((n,l)=>n+l.price_cents*l.qty,0),addressId:address.id,addressRevision:address.revision};
   }
   const o=await this.api('cart.checkoutShipping',this._pending);
   this._pending=null;await this.load();this.setData({message:'测试订单已提交：'+o.id+'（未付款）'});
  });
 },
 confirmReceipt(e){const id=e.currentTarget.dataset.id;this.work(async()=>{await this.api('lab.customer.confirm',{id});await this.load();this.setData({message:'已确认收货，模拟结算记录已生成'});});}
});
