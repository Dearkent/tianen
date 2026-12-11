import * as T from '../research/guanxue/src/vendor/three.module.js';
import {OrbitControls} from '../research/guanxue/src/vendor/OrbitControls.js';
import {createHuman,nearestSurface} from '../research/guanxue/src/scene/human-model.js';
import {IDS,channelForIndex,candidateSegments,lightState} from '../visual/qi-rules.mjs';
import {auditMeridians} from '../visual/rc72-coverage.mjs';
import {THEMES as PRESETS,DEFAULT_THEME,breathAt,advancePhase,framingDistance} from '../visual/mist-style.mjs';
const CHANNEL_NAMES={"LU":"手太阴肺经","LI":"手阳明大肠经","ST":"足阳明胃经","SP":"足太阴脾经","HT":"手少阴心经","SI":"手太阳小肠经","BL":"足太阳膀胱经","KI":"足少阴肾经","PC":"手厥阴心包经","TE":"手少阳三焦经","GB":"足少阳胆经","LR":"足厥阴肝经"};
const $=id=>document.getElementById(id), stage=$('stage'), clock=globalThis.FourSeasonClock, network=globalThis.FourSeasonNetwork;
let dispose=()=>{};
async function boot(){
 const response=await fetch('../research/guanxue/catalog-candidate.json');if(!response.ok)throw Error('候选目录无法读取');const data=await response.json();
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});stage.append(renderer.domElement);$('loading').remove();renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor(0x000000,0);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,100),controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=6;controls.maxDistance=60;
 const body=createHuman();const old=body.material;body.geometry.computeBoundingBox();const box=body.geometry.boundingBox,center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),height=size.y;controls.target.copy(center);
 const material=new T.ShaderMaterial({
 transparent:true,depthWrite:false,side:T.FrontSide,
 uniforms:{base:{value:new T.Color()},rim:{value:new T.Color()},alpha:{value:.29},power:{value:2.4},time:{value:0},breath:{value:0}},
 vertexShader:`varying vec3 vNormal;varying vec3 vView;varying vec3 vLocal;
 void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vNormal=normalize(normalMatrix*normal);vView=normalize(-mv.xyz);vLocal=position;gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`uniform vec3 base;uniform vec3 rim;uniform float alpha;uniform float power;uniform float time;uniform float breath;
 varying vec3 vNormal;varying vec3 vView;varying vec3 vLocal;
 void main(){
 float facing=clamp(dot(normalize(vNormal),normalize(vView)),0.,1.);
 float edge=pow(1.-facing,power);
 float veil=.5+.5*sin(vLocal.y*1.55+sin(vLocal.x*1.9+vLocal.z*2.4)*.52-time*.16);
 float core=.57+.15*veil+.08*breath;
 vec3 light=mix(base,rim,clamp(edge*.82+veil*.14,0.,1.));
 gl_FragColor=vec4(light,alpha*clamp(core+edge*.53,0.,1.));
 #include <colorspace_fragment>
 }`});
 // Soft radial sprites: no hard sphere-shaped halos, no full-screen bloom pass.
 const glowCanvas=document.createElement('canvas');glowCanvas.width=64;glowCanvas.height=64;
 const gc=glowCanvas.getContext('2d'),gradient=gc.createRadialGradient(32,32,0,32,32,32);
 gradient.addColorStop(0,'rgba(255,255,255,0.95)');gradient.addColorStop(.12,'rgba(255,255,255,0.55)');gradient.addColorStop(.45,'rgba(255,255,255,0.12)');gradient.addColorStop(1,'rgba(255,255,255,0)');
 gc.fillStyle=gradient;gc.fillRect(0,0,64,64);const glowTexture=new T.CanvasTexture(glowCanvas);
 function glowSprite(color,scale,opacity){const s=new T.Sprite(new T.SpriteMaterial({map:glowTexture,color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}));s.scale.set(scale,scale,1);return s;}

 body.material=material;for(const m of Array.isArray(old)?old:[old])m.dispose();body.renderOrder=0;scene.add(body);
 const layer=new T.Group();layer.visible=true;scene.add(layer);const markers=[],lines=[],pointGeometry=new T.SphereGeometry(.035,12,8),flowGeometry=new T.SphereGeometry(.025,10,8),by=new Map(),ray=new T.Raycaster(),mouse=new T.Vector2();
 let preset=PRESETS[DEFAULT_THEME],selected=null,active=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=0,last=null,frame=0,timer=0,dead=false,built=false,down=null;
 function surface(pos,offset=.025){const v=new T.Vector3(...pos),s=nearestSurface(body,v);return {p:s.point.addScaledVector(s.normal,offset),normal:s.normal};}
 function createCandidates(){if(built)return;built=true;for(const p of data.points){if(!p.modeled||p.reviewStatus!=='candidate'||!IDS.includes(p.channel)||!Array.isArray(p.pos))continue;for(const side of p.bilateral?[-1,1]:[1]){const s=surface([side*p.pos[0],p.pos[1],p.pos[2]]);const marker=new T.Mesh(pointGeometry,new T.MeshBasicMaterial({color:preset.point,transparent:true,depthWrite:false}));marker.position.copy(s.p);marker.renderOrder=3;marker.userData={record:p};layer.add(marker);const halo=glowSprite(preset.point,.26,.17);halo.position.copy(s.p);halo.renderOrder=2;layer.add(halo);const entry={marker,halo,normal:s.normal,channel:p.channel};markers.push(entry);by.set(p.code+':'+side,entry);}}
 for(const seg of candidateSegments(data.points)){for(const side of seg.side==='bilateral'?[-1,1]:[1]){const a=by.get(seg.a+':'+side),b=by.get(seg.b+':'+side);if(!a||!b||a.normal.dot(b.normal)<.25)continue;const pts=[a.marker.position.clone()];for(let i=1;i<4;i++){const v=a.marker.position.clone().lerp(b.marker.position,i/4);pts.push(surface(v.toArray(),.03).p);}pts.push(b.marker.position.clone());const curve=new T.CatmullRomCurve3(pts),geo=new T.BufferGeometry().setFromPoints(curve.getPoints(18)),line=new T.Line(geo,new T.LineBasicMaterial({color:preset.line,transparent:true,depthWrite:false})),dot=glowSprite(preset.line,.20,.5),tail=glowSprite(preset.line,.13,.2);line.renderOrder=1;dot.renderOrder=3;tail.renderOrder=2;layer.add(line,dot,tail);lines.push({line,dot,tail,curve,channel:seg.channel,phase:(lines.length*.173)%1});}}
 $('status').textContent='已显示候选正经穴光点 '+markers.length+'（含双侧） · 示意线段 '+lines.length+'（未审校）；不是十二条完整主经';applyPreset();}
 function applyPreset(){preset=PRESETS[$('preset').value]||PRESETS[DEFAULT_THEME];scene.background=null;document.body.style.setProperty('--bg',preset.background);material.uniforms.base.value.set(preset.body);material.uniforms.rim.value.set(preset.rim);material.uniforms.alpha.value=preset.opacity;material.uniforms.power.value=preset.rimPower;updateLights();}
 function updateLights(){const id=selected===null?channelForIndex(active):channelForIndex(selected),sel=null;for(const m of markers){const v=lightState(m.channel,id,sel),col=v.emphasis?preset.active:preset.point;m.marker.material.color.set(col);m.marker.material.opacity=v.opacity;m.halo.material.color.set(col);m.halo.material.opacity=v.opacity*.32;}for(const l of lines){const v=lightState(l.channel,id,sel),col=v.emphasis?preset.active:preset.line;l.line.material.color.set(col);l.dot.material.color.set(col);l.tail.material.color.set(col);l.line.material.opacity=v.opacity*.42;l.dot.material.opacity=v.opacity*.68;l.tail.material.opacity=v.opacity*.32;}}
 const audit=auditMeridians(data,candidateSegments(data.points)); const counts=new Map(audit.map(a=>[a.id,a]));
 const buttons=network.nodes.map(n=>{const b=document.createElement('button');b.textContent=n.branch+' '+(CHANNEL_NAMES[n.id]||n.name);b.onclick=()=>{selected=n.index;updateClock();};$('choices').append(b);return b;});
 function updateClock(){const date=new Date(),x=clock.civil(date.getTime(),-date.getTimezoneOffset()),d=clock.meridianAt(x.minute);active=d.index;const n=network.currentNode(selected===null?active:selected);$('now').textContent=clock.formatMinute(x.minute)+' · 当前 '+d.branch+'时 '+d.name;const metrics=counts.get(n.id)||{total:0,modeled:0,segments:0};$('info').textContent=(selected===null?'当前：':'浏览：')+n.name+' · '+n.water+' · '+n.direction+'；候选穴位 '+metrics.modeled+'/'+metrics.total+'，相邻候选段 '+metrics.segments+'。';
 const miss=$('missing'); miss.replaceChildren(); const summary=document.createElement('p');summary.textContent='未配准 '+metrics.missing.length+' 穴 · 孤立候选点 '+metrics.isolated.length+' · 断点 '+metrics.breaks.length+' 处；未完成的路径不连接。';miss.append(summary);
 if(metrics.missing.length){const ul=document.createElement('ul');ul.className='gap-list'; for(const p of metrics.missing){const li=document.createElement('li');li.textContent=p.code+' '+p.name+'（'+(p.reason==='no-3d-coordinate'?'尚无三维坐标':'坐标异常或未审校')+'）';ul.append(li);}miss.append(ul);} else {const p=document.createElement('p');p.textContent='现有目录坐标覆盖完整，仍需逐点专业审校。';miss.append(p);}buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n.index)));updateLights();}
 function setView(view){const dist=framingDistance(view==='side'?size.z:size.x,height,camera.aspect,T.MathUtils.degToRad(camera.fov));camera.position.copy(center).add(new T.Vector3(view==='side'?dist:0,0,view==='front'?dist:view==='back'?-dist:0));controls.update();}
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(w<=0||h<=0)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();const dir=camera.position.clone().sub(center);if(dir.length()>0){const min=framingDistance(Math.max(size.x,size.z),height,camera.aspect,T.MathUtils.degToRad(camera.fov));if(dir.length()<min){camera.position.copy(center).add(dir.setLength(min));controls.update();}}}
 function pick(e){if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6||!layer.visible)return;const rect=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(mouse,camera);const hit=ray.intersectObjects(markers.map(m=>m.marker),false)[0];if(hit){const p=hit.object.userData.record;$('point').textContent=p.name+' · '+p.code+' · '+(p.specialTag||'普通目录条目')+'（候选）';}}
 const onDown=e=>{down=[e.clientX,e.clientY];};renderer.domElement.addEventListener('pointerdown',onDown);renderer.domElement.addEventListener('pointerup',pick);
 const obs=new ResizeObserver(resize);obs.observe(stage);resize();setView('front');document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));$('preset').onchange=applyPreset;$('candidate').onchange=()=>{if($('candidate').checked)createCandidates();layer.visible=$('candidate').checked;};$('live').onclick=()=>{selected=null;updateClock();};
 function syncMotion(){$('motion').textContent=paused?'播放光流':'暂停光流';$('motion').setAttribute('aria-pressed',String(paused));}$('motion').onclick=()=>{paused=!paused;syncMotion();};syncMotion();applyPreset();createCandidates();$('candidate').checked=true;updateClock();
 function draw(t){if(dead||document.hidden)return;const dt=last===null||paused?0:Math.min(.08,Math.max(0,(t-last)/1000));elapsed+=dt;last=t;controls.update();material.uniforms.time.value=elapsed;material.uniforms.breath.value=breathAt(elapsed);if(layer.visible){const id=selected===null?channelForIndex(active):channelForIndex(selected);for(const l of lines){const v=lightState(l.channel,id,null);l.phase=advancePhase(l.phase,dt,preset.speed*v.speed);const p=l.phase;l.dot.position.copy(l.curve.getPointAt(p));l.tail.position.copy(l.curve.getPointAt(Math.max(0,p-.08)));const fade=Math.min(1,p*12,(1-p)*12);l.dot.material.opacity=v.opacity*.68*fade;l.tail.material.opacity=v.opacity*.32*fade;}for(let i=0;i<markers.length;i++){const m=markers[i],s=.24+.05*breathAt(elapsed+i*.17);m.halo.scale.set(s,s,1);}}renderer.render(scene,camera);frame=requestAnimationFrame(draw);}
 function visibility(){cancelAnimationFrame(frame);last=null;if(!document.hidden){updateClock();frame=requestAnimationFrame(draw);}}
 document.addEventListener('visibilitychange',visibility);timer=setInterval(()=>{if(!document.hidden)updateClock();},1000);visibility();
 dispose=()=>{if(dead)return;dead=true;clearInterval(timer);cancelAnimationFrame(frame);obs.disconnect();controls.dispose();document.removeEventListener('visibilitychange',visibility);renderer.domElement.removeEventListener('pointerdown',onDown);renderer.domElement.removeEventListener('pointerup',pick);const geos=new Set([pointGeometry,flowGeometry]),mats=new Set();scene.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])mats.add(m);});geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());glowTexture.dispose();renderer.dispose();renderer.domElement.remove();};
 window.addEventListener('pagehide',e=>{if(!e.persisted)dispose();},{once:false});
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();dispose();$('status').textContent='图形上下文失效，请重新打开页面；可使用二维知识环。';});
}
boot().catch(e=>{dispose();$('status').textContent='三维预览初始化失败：'+e.message+'；请使用本地 HTTP 服务或二维知识环。';console.error(e);});