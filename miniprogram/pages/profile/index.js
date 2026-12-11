const {withUI}=require('../../core/page');
const t=require('../../core/theme');
const realms=require('../../core/nine-realms-demo');
const demo=()=>realms.openDemo(wx);
Page(withUI({
  data:{themes:t.themes,scales:t.scales,realmDemo:null,realmDemoError:''},
  onShow(){this.loadRealmDemo();},
  loadRealmDemo(){try{this.setData({realmDemo:demo().view(),realmDemoError:''});}
    catch(e){this.setData({realmDemo:null,realmDemoError:'测试等级数据异常，可重置后重新体验。'});}},
  demoCheckin(){try{const x=demo().tap();this.setData({realmDemo:x,realmDemoError:''});wx.showToast({title:x.completed?'九境已全部解锁':'测试晋级：'+x.level.name,icon:'none'});}
    catch(e){this.loadRealmDemo();}},
  demoReset(){try{this.setData({realmDemo:demo().reset(),realmDemoError:''});}
    catch(e){this.setData({realmDemo:null,realmDemoError:'清除测试数据失败'});}},
  openData(){wx.switchTab({url:'/pages/health/index'});},
  openPush(){wx.navigateTo({url:'/pages/push/index'});},
  openLab(){wx.navigateTo({url:'/pages/lab/index'});},
  changeTheme(e){this.persist({theme:e.currentTarget.dataset.id});},
  changeFont(e){this.persist({scale:Number(e.currentTarget.dataset.scale)});},
  changeMotion(e){this.persist({reduced:e.detail.value===true});},
  persist(patch){try{const p=t.save(wx,{...this.data.prefs,...patch});this.setData(t.view(p));}
    catch(e){wx.showToast({title:'保存失败',icon:'none'});}}
}));