'use strict';
// Only local visual demonstration. This is NOT the server member_points ledger.
// No login, payment, benefits, purchase points or production membership changes.
const KEY='te-nine-realms-demo-v1';
const REALMS=Object.freeze([
  ['知止','知所当止，静心观照生命的起点。','初识'],
  ['知身','认识身体，觉察日常起居与身心变化。','识身'],
  ['知道','理解生命规律，学习顺应自然之道。','明理'],
  ['养生','顺应四时起居，在日常中涵养生命。','养元'],
  ['安生','安顿身心，知节有度，生活从容。','安和'],
  ['利生','善用所知，利己及人，珍惜万物生机。','惠生'],
  ['天性','认识生命禀赋，体察自然本性。','见性'],
  ['天真','守护生命的自然本真。','守真'],
  ['天和','人与天地相和。','合和']
].map((a,i)=>Object.freeze({index:i+1,name:a[0],meaning:a[1],seal:a[2]})));
function fail(){throw Object.assign(new Error('INVALID_DEMO_STORAGE'),{code:'INVALID_DEMO_STORAGE'});}
function openDemo(storage){
  function current(){
    const raw=storage.getStorageSync(KEY);
    if(raw===undefined||raw===null||raw==='')return 0;
    if(!raw||typeof raw!=='object'||Array.isArray(raw)||raw.version!==1||
       !Number.isInteger(raw.step)||raw.step<0||raw.step>9||
       Object.keys(raw).length!==2)fail();
    return raw.step;
  }
  function view(){
    const step=current(),selected=Math.max(0,step-1);
    return {step,completed:step===9,level:REALMS[selected],realms:REALMS.map((r,i)=>({...r,
      unlocked:i<step,current:step>0&&i===step-1}))};
  }
  function tap(){
    const step=current();
    if(step===9)return view();
    storage.setStorageSync(KEY,{version:1,step:step+1});
    return view();
  }
  function reset(){storage.removeStorageSync(KEY);return view();}
  return Object.freeze({view,tap,reset});
}
module.exports={KEY,REALMS,openDemo};
