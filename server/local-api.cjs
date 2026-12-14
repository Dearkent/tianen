'use strict';
function createLocalApi(service){
 const routes=Object.freeze({
 'catalog.search':(_,p)=>service.searchCatalog(p),
 'favorite.set':(t,p)=>service.setFavorite(t,p),
 'favorite.list':(t,p)=>service.listFavorites(t,p),
 'address.list':(t,p)=>{empty(p);return service.listAddresses(t);},
 'address.create':(t,p)=>service.createAddress(t,p),
 'address.edit':(t,p)=>service.editAddress(t,p),
 'address.delete':(t,p)=>service.deleteAddress(t,p),
 'cart.checkoutShipping':(t,p)=>service.checkoutShipping(t,p),
 'order.detail':(t,p)=>service.orderDetail(t,id(p)),
 'member.profile':(t,p)=>{empty(p);return service.memberProfile(t);},
 'member.update':(t,p)=>service.updateMemberProfile(t,p),
 'member.checkin':(t,p)=>{empty(p);return service.checkin(t);},
 'member.ledger':(t,p)=>service.pointsLedger(t,p),
 'catalog.list':(_,p)=>{empty(p);return service.listProducts();},
 'catalog.categories':(_,p)=>{empty(p);return service.listCategories();},
 'cart.get':(t,p)=>{empty(p);return service.getCart(t);},
 'cart.set':(t,p)=>service.setCart(t,p),
 'cart.checkout':(t,p)=>service.checkoutCart(t,p),
 'order.quote':(t,p)=>service.quote(t,p),
 'order.list':(t,p)=>{empty(p);return service.listOrders(t);},
 'order.get':(t,p)=>service.getOrder(t,id(p)),
 'order.cancel':(t,p)=>service.cancelOrder(t,id(p)),
 'admin.catalog':(t,p)=>{empty(p);return service.adminCatalog(t);},
 'admin.stock':(t,p)=>{empty(p);return service.stockReport(t);},
 'admin.adjustStock':(t,p)=>service.adjustStockOnce(t,p),
 'admin.summary':(t,p)=>{empty(p);return service.summary(t);},
 'lab.customer.orders':(t,p)=>{empty(p);return service.listOrders(t).map(o=>service.fulfillment.customerDetail(t,o.id));},
 'lab.customer.detail':(t,p)=>service.fulfillment.customerDetail(t,id(p)),
 'lab.customer.confirm':(t,p)=>service.fulfillment.confirm(t,id(p)),
 'lab.admin.orders':(t,p)=>{empty(p);return service.fulfillment.adminList(t);},
 'lab.admin.updateTracking':(t,p)=>service.fulfillment.updateTracking(t,p),
 'lab.admin.ship':(t,p)=>service.fulfillment.ship(t,p),
 'admin.orders':(t,p)=>{empty(p);return service.operationsOrders(t);}
 });
 const known=new Set(['BAD_INPUT','BAD_LINES','BAD_TOTAL','BAD_SESSION','UNAUTHENTICATED','FORBIDDEN','NOT_FOUND','SKU_UNAVAILABLE','OUT_OF_STOCK','PRICE_CHANGED','IDEMPOTENCY_CONFLICT','CART_CHANGED','CART_LIMIT','STOCK_RANGE','INVALID_STATE','CLOCK_INVALID','CLOCK_REGRESSION','ADDRESS_CHANGED','ADDRESS_LIMIT','FAVORITE_LIMIT','FULFILLMENT_DISABLED','TRACKING_CHANGED']);
 function bad(){const e=new Error('BAD_INPUT');e.code='BAD_INPUT';throw e;}
 function empty(p){if(p!==undefined&&(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length))bad();}
 function id(p){if(!p||typeof p!=='object'||Object.keys(p).length!==1||typeof p.id!=='string'||!Object.hasOwn(p,'id'))bad();return p.id;}
 return (action,token,payload)=>{try{if(typeof action!=='string'||!Object.hasOwn(routes,action))return {ok:false,code:'ACTION_NOT_ALLOWED'};const value=routes[action](token,payload);return {ok:true,data:value===undefined?null:value};}catch(e){return {ok:false,code:known.has(e.code)?e.code:'INTERNAL_ERROR'};}};
}
module.exports={createLocalApi};