import {PRESETS} from './qi-rules.mjs';
const MIST=Object.freeze({
  "label": "淡光气雾 · 云息",
  "body": "#b6d5e5",
  "rim": "#ecfaff",
  "opacity": 0.29,
  "rimPower": 2.4,
  "line": "#8ed5e5",
  "active": "#ffe4ae",
  "point": "#e2f1f5",
  "background": "#0c1722",
  "speed": 0.19
});
const THEMES=Object.freeze({...PRESETS,mist:MIST});
const DEFAULT_THEME='mist';
function breathAt(t){if(!Number.isFinite(t)||t<0)throw new RangeError("elapsed");return 0.5-0.5*Math.cos(t*Math.PI*2/7);}
function advancePhase(phase,dt,speed){if(![phase,dt,speed].every(Number.isFinite)||dt<0||speed<0)throw new RangeError("phase");return ((phase+dt*speed)%1+1)%1;}
function framingDistance(width,height,aspect,fov){if(![width,height,aspect,fov].every(Number.isFinite)||width<=0||height<=0||aspect<=0||fov<=0||fov>=Math.PI)throw new RangeError("frame");return Math.max(height,width/aspect)/(2*Math.tan(fov/2))*1.14;}
export {MIST,THEMES,DEFAULT_THEME,breathAt,advancePhase,framingDistance};
