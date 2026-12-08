const {channels}=require('./catalog');
const ids=new Set(channels.map(c=>c.id));
const calendar={version:'fixture-v1',resolve:({date,zone})=>({date,zone,verified:false,events:[],status:'calendar-not-connected'})};
const content={version:'empty-v1',get:()=>[]};
const push={version:'disabled-v1',send:async()=>({sent:false,reason:'external-disabled'})};
const motions={version:'wxss-v1',resolve:(reduced)=>reduced?'still':'gentle'};
function createServices(overrides={}){
 const services={calendar,content,push,motion:motions,...overrides};
 for(const [k,m] of Object.entries({calendar:'resolve',content:'get',push:'send',motion:'resolve'})){
 if(!services[k]||typeof services[k][m]!=='function'||typeof services[k].version!=='string')throw Error('invalid provider '+k);
 }
 return services;
}
function preferences(input){return Object.fromEntries(channels.map(c=>[c.id,!!(input&&input[c.id]===true)]));}
function feed({context,items,prefs}){
 if(!context||context.verified!==true||!Array.isArray(context.events))return [];
 if(!Array.isArray(items))return [];prefs=preferences(prefs);const events=new Set(context.events.filter(e=>e&&typeof e.id==='string'&&ids.has(e.channel)).map(e=>JSON.stringify([e.id,e.channel])));
 const seen=new Set();
 return items.filter(i=>i&&typeof i.id==='string'&&typeof i.eventId==='string'&&ids.has(i.channel)&&prefs[i.channel]===true&&events.has(JSON.stringify([i.eventId,i.channel]))&&i.withdrawn!==true&&i.superseded!==true&&i.status==='approved'&&typeof i.source==='string'&&i.source.trim()&&typeof i.reviewedBy==='string'&&i.reviewedBy.trim()&&typeof i.version==='string'&&i.version.trim()&&!seen.has(i.id)&&seen.add(i.id));
}
async function dispatch(){return {sent:false,reason:'prototype-no-external-delivery'};}
module.exports={createServices,preferences,feed,dispatch};