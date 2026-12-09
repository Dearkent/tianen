'use strict';
// User-initiated file handoff. One active share per process; cleanup only once.
const filename='tianen-health-export.json';let active=false;
function isActive(){return active;}
function cleanup(wx){if(active)return;try{wx.getFileSystemManager().unlinkSync(wx.env.USER_DATA_PATH+'/'+filename);}catch(e){}}
function shareExport(wx,data,onDone){if(active)throw Error('EXPORT_BUSY');if(typeof wx.shareFileMessage!=='function'||!wx.env||!wx.env.USER_DATA_PATH||typeof wx.getFileSystemManager!=='function')throw Error('EXPORT_UNSUPPORTED');const path=wx.env.USER_DATA_PATH+'/'+filename;cleanup(wx);active=true;let finished=false,ok=false;const finish=()=>{if(finished)return;finished=true;active=false;cleanup(wx);onDone(ok);};try{wx.getFileSystemManager().writeFileSync(path,JSON.stringify(data,null,2),'utf8');wx.shareFileMessage({filePath:path,fileName:filename,success:()=>{if(!finished)ok=true;},fail:()=>{if(!finished)ok=false;},complete:finish});}catch(e){if(!finished){finished=true;active=false;cleanup(wx);}throw e;}}
module.exports={cleanup,shareExport,isActive};