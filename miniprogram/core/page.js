const t=require('./theme');
function withUI(extra={}){const base=extra.onShow;return {...extra,data:{...t.view(t.normalize()),...(extra.data||{})},onShow(){this.setData(t.view(t.settings(wx)));if(base)base.call(this);}};}
module.exports={withUI};