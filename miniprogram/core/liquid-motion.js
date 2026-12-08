'use strict';
const tabs=Object.freeze(['首页','商城','四时','健康','我的']);
const profile=Object.freeze({leadMs:240,bodyMs:320,tailMs:420,lightIntervalMs:50});
function select(index){return Number.isInteger(index)&&index>=0&&index<tabs.length?{index,offset:index*100}:null;}
function point(rect,touch){if(!rect||!touch||![rect.left,rect.top,rect.width,rect.height,touch.clientX,touch.clientY].every(Number.isFinite)||rect.width<=0||rect.height<=0)return null;const clamp=n=>Math.max(0,Math.min(100,n));return {x:clamp((touch.clientX-rect.left)*100/rect.width),y:clamp((touch.clientY-rect.top)*100/rect.height)};}
function mayMove(last,now,reduced){return !reduced&&Number.isFinite(last)&&Number.isFinite(now)&&now-last>=profile.lightIntervalMs;}
module.exports={tabs,profile,select,point,mayMove};