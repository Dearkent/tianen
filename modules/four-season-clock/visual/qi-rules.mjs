const IDS=Object.freeze(["GB","LR","LU","LI","ST","SP","HT","SI","BL","KI","PC","TE"]);
const PRESETS=Object.freeze({
  "glass": {
    "label": "琉璃气感",
    "body": "#a6d8ce",
    "rim": "#d8fff3",
    "opacity": 0.23,
    "rimPower": 2.2,
    "line": "#6cbfc7",
    "active": "#e6d396",
    "point": "#f1dbab",
    "background": "#101d24",
    "speed": 0.42
  },
  "mist": {
    "label": "淡光气雾",
    "body": "#b6cad8",
    "rim": "#e4f4ff",
    "opacity": 0.15,
    "rimPower": 1.5,
    "line": "#95c9db",
    "active": "#fff2ba",
    "point": "#fff0d5",
    "background": "#141c2a",
    "speed": 0.3
  },
  "jade": {
    "label": "青玉灵灯",
    "body": "#72ae99",
    "rim": "#c9f5db",
    "opacity": 0.32,
    "rimPower": 2.5,
    "line": "#86c9a9",
    "active": "#f3cb79",
    "point": "#f7df9e",
    "background": "#12231e",
    "speed": 0.36
  }
});
function channelForIndex(index){if(!Number.isInteger(index)||index<0||index>=12)throw new RangeError("invalid shichen");return IDS[index];}
function candidateSegments(points){const result=[];for(const channel of IDS){const group=points.filter(p=>p.channel===channel&&p.modeled&&p.reviewStatus==="candidate"&&Array.isArray(p.pos)&&p.pos.length===3&&p.pos.every(Number.isFinite)).sort((a,b)=>a.order-b.order);for(let i=1;i<group.length;i++){const a=group[i-1],b=group[i];if(b.order!==a.order+1||a.bilateral!==b.bilateral)continue;const distance=Math.hypot(...a.pos.map((v,j)=>v-b.pos[j]));if(distance>(a.region===b.region?1.22:.65)||distance===0)continue;result.push({channel,a:a.code,b:b.code,side:a.bilateral?"bilateral":"midline",kind:"schematic-adjacent-point",reviewStatus:"candidate"});}}return result;}
function lightState(channel,active,selected){return {opacity:channel===active?.85:channel===selected?.5:.22,speed:channel===active?1.15:1,emphasis:channel===active};}
function phaseAt(elapsed,speed,offset=0){if(!Number.isFinite(elapsed)||!Number.isFinite(speed)||!Number.isFinite(offset)||elapsed<0||speed<0)throw new RangeError("animation input");return ((elapsed*speed+offset)%1+1)%1;}
export {IDS,PRESETS,channelForIndex,candidateSegments,lightState,phaseAt};
