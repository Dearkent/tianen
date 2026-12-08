'use strict';
// A user-initiated local file handoff. Never send automatically or log contents.
const filename='tianen-health-export.json';
function cleanup(wx){try{wx.getFileSystemManager().unlinkSync(wx.env.USER_DATA_PATH+'/'+filename);}catch(e){}}
function shareExport(wx,data,onDone){if(typeof wx.shareFileMessage!=='function'||!wx.env||!wx.env.USER_DATA_PATH||typeof wx.getFileSystemManager!=='function')throw Error('EXPORT_UNSUPPORTED');const path=wx.env.USER_DATA_PATH+'/'+filename;cleanup(wx);try{wx.getFileSystemManager().writeFileSync(path,JSON.stringify(data,null,2),'utf8');wx.shareFileMessage({filePath:path,fileName:filename,success:()=>onDone(true),fail:()=>onDone(false),complete:()=>cleanup(wx)});}catch(e){cleanup(wx);throw e;}}
module.exports={cleanup,shareExport};