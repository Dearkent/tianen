const themes=Object.freeze([{id:'jade',name:'青玉鎏金',subtitle:'东方生命美学'},{id:'spring',name:'春生',subtitle:'青绿山水'},{id:'summer',name:'夏长',subtitle:'荷风碧水'},{id:'autumn',name:'秋收',subtitle:'金桂暖山'},{id:'winter',name:'冬藏',subtitle:'玄青雪山'}]);
const scales=[100,115,130,150];
const themeProvider={version:'theme-v1',resolve(id){return themes.find(t=>t.id===id)||themes[0];}};
function createThemeProvider(adapter=themeProvider){if(typeof adapter.version!=='string'||typeof adapter.resolve!=='function')throw Error('invalid theme');return adapter;}
function normalize(input={}){input=input&&typeof input==='object'?input:{};return {theme:themeProvider.resolve(input.theme).id,scale:scales.includes(input.scale)?input.scale:100,reduced:input.reduced!==false};}
function settings(storage){let value;try{value=storage.getStorageSync('te-ui-v2');if(!value){const old=storage.getStorageSync('te-reduce-motion');value={reduced:old!==false};}}catch(e){}return normalize(value);}
function save(storage,input){const p=normalize(input);storage.setStorageSync('te-ui-v2',p);return p;}
function view(p){p=normalize(p);return {prefs:p,theme:themeProvider.resolve(p.theme),uiClass:'theme-'+p.theme+' font-'+p.scale+' '+(p.reduced?'still':'gentle')};}
module.exports={themes,scales,createThemeProvider,normalize,settings,save,view};