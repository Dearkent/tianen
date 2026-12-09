// Classic teardrop based on approved reference silhouette (1108 x 757 alpha bounds).
// Rotated horizontally, with independent head/tail and preserved screen-space aspect.
function dropShape(head,tail,half,cy,h,pulse=0,axis=1,sx=1,sy=1){
 const gap=head-tail,dir=waterClamp(axis,-1,1),p=waterClamp(pulse,-.07,.07);
 const baseHeight=Math.min(h*1.70,half*1.84*sx/(1.464*sy));
 const length=baseHeight*1.464*sy/sx,stretch=waterClamp(Math.abs(gap)/(length*1.8),0,1);
 const ht=baseHeight*.5*(1-.20*stretch-p),baseHalf=length*.5*(1+p);
 const l=head-baseHalf-Math.max(0,gap)*.92,r=head+baseHalf+Math.max(0,-gap)*.92;
 const peak=head+dir*length*.17, L=peak-l,R=r-peak,lt=(dir+1)/2,rt=1-lt;
 const mix=(a,b,t)=>a+(b-a)*t,pt=(x,y)=>`${x.toFixed(2)} ${y.toFixed(2)}`;
 // Tip tangent is nearly horizontal; broad shoulder follows the measured silhouette.
 const l1=l+L*mix(0,.22,lt),r1=r-R*mix(0,.22,rt);
 const lY=ht*mix(.63,.22,lt),rY=ht*mix(.63,.22,rt);
 const l2=peak-L*mix(.57,.47,lt),r2=peak+R*mix(.57,.47,rt);
 const d=`M ${pt(l,cy)} C ${pt(l1,cy-lY)} ${pt(l2,cy-ht)} ${pt(peak,cy-ht)} C ${pt(r2,cy-ht)} ${pt(r1,cy-rY)} ${pt(r,cy)} C ${pt(r1,cy+rY)} ${pt(r2,cy+ht)} ${pt(peak,cy+ht)} C ${pt(l2,cy+ht)} ${pt(l1,cy+lY)} ${pt(l,cy)} Z`;
 return {d,peak,ht,length,stretch,dir};
}
function dropGeometry(...args){return dropShape(...args).d;}
