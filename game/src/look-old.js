// The old look: flat bright colours, thick outlines, plain shapes. Loaded only when it is chosen.
// It offers the same names as look.js, so hall.js can use either.
import * as T from 'three';
import {grp,rbox,grad,line} from './look.js';

const PI=Math.PI,cache={};let seed=7;
const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed/2147483647)},pick=a=>a[Math.floor(rnd(0,a.length))];
export const M=c=>cache[c]||(cache[c]=new T.MeshToonMaterial({color:c,gradientMap:grad}));
export const G=(c,i=1.8)=>cache[c+'g'+i]||(cache[c+'g'+i]=new T.MeshToonMaterial({color:c,emissive:c,emissiveIntensity:i,gradientMap:grad}));
function add(geo,mat,p,x=0,y=0,z=0,outline=true){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);if(outline){const l=new T.Mesh(geo,line);l.userData.ink=1;o.add(l)}return o}
const ball=(r,w=16,h=10)=>new T.SphereGeometry(r,w,h),cyl=(a,b,h,n=16)=>new T.CylinderGeometry(a,b,h,n),cone=(r,h,n=16)=>new T.ConeGeometry(r,h,n),cap=(r,l)=>new T.CapsuleGeometry(r,l,5,12),tor=(r,t,a=PI*2)=>new T.TorusGeometry(r,t,6,24,a);

/* ---------- floor, road and walls: plain tiles ---------- */
function blocks(cols,bw,bh,gap,mortar){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=mortar;x.fillRect(0,0,512,512);
 for(let r=0,y=0;y<512;y+=bh,r++)for(let i=-1;i<512/bw+1;i++){const X=i*bw+(r%2)*bw/2;x.fillStyle=pick(cols);x.beginPath();x.roundRect(X+gap,y+gap,bw-gap*2,bh-gap*2,10);x.fill();x.fillStyle='rgba(255,255,255,.14)';x.fillRect(X+gap+6,y+gap+3,bw-gap*2-12,5);x.fillStyle='rgba(20,10,30,.2)';x.fillRect(X+gap+6,y+bh-gap-9,bw-gap*2-12,6)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const sized=(t,x,y)=>{t.repeat.set(x,y);return t};
export const surfaces={
 floor:()=>sized(blocks(['#5f5378','#564a6e','#685a80','#4f4466'],128,128,4,'#3a2f4a'),6,10),
 wall:()=>{const t=blocks(['#8d7fa8','#7b6e98','#9a8bb2','#83749f'],128,64,3,'#3d3357');return(x,y)=>sized(t.clone(),x,y)},
 road:()=>blocks(['#e2c29c','#d3ae92','#edd2ac','#c9a596'],128,102,4,'#6a5052')};

/* ---------- the hall's furniture ---------- */
export function torch(p,x,z){add(cyl(.3,.14,.4,8),M(0x3a2f45),p,x,3.2,z)}
export function brazier(p,x,z){add(cyl(.14,.3,1.3,8),M(0x3a2f45),p,x,.65,z);add(cyl(.65,.35,.45,12),M(0xd8a63c),p,x,1.5,z)}
export function chest(p,x,z,ry){const g=grp(p,x,0,z,ry);add(rbox(1.3,.7,.85,.1),M(0x8a4a2a),g,0,.35,0);add(cyl(.45,.45,1.3,14),M(0xa8603a),g,0,.72,0).rotation.z=PI/2;for(const s of[-.4,.4])add(tor(.46,.06),M(0xffd257),g,s,.72,0,false).rotation.y=PI/2;for(let i=0;i<14;i++)add(cyl(.13,.13,.05,8),G(0xffd257,.7),g,rnd(-1,1),.04+rnd(0,.1),rnd(.55,1.1),false)}
export function shelf(p,x,z,ry){const g=grp(p,x,0,z,ry);add(rbox(3,3.6,.5,.08),M(0x5a3524),g,0,1.8,-.1);for(let r=0;r<3;r++){let X=-1.3;while(X<1.3){const w=rnd(.12,.26),h=rnd(.65,.9);add(new T.BoxGeometry(w,h,.3),M(pick([0xc2384f,0x2f62c9,0x3f8f4e,0xd8a63c,0x7a4fb0])),g,X,.5+r*1.1+h/2-.3,.25,false);X+=w+.03}}}
export function knight(p,x,z,ry){const g=grp(p,x,0,z,ry,1.25);add(rbox(1.3,.6,1.3,.12),M(0x6f6390),g,0,.3,0);add(cap(.36,.7),M(0xaeb6cc),g,0,1.55,0);add(ball(.3),M(0xc9d0e4),g,0,2.4,0);add(cone(.2,.5,8),M(0xc2384f),g,0,2.85,0);for(const a of[-1,1])add(ball(.22),M(0xaeb6cc),g,a*.46,1.95,0);add(rbox(.75,.95,.14,.06),M(x<0?0xc2384f:0x2f62c9),g,-.3,1.35,.45);add(cyl(.05,.05,3,6),M(0x7a4524),g,.62,1.7,.2);add(cone(.14,.5,6),M(0xdfe6f4),g,.62,3.4,.2)}
export function portal(g){for(const x of[-4.6,4.6]){add(rbox(2,8.4,2,.25),M(0x554a7c),g,x,4.2,0);add(cone(1.6,2.2,8),M(0x8e2f5a),g,x,9.5,0);for(let y=1.4;y<8;y+=2)add(ball(.26,8,6),G(0xc86bff),g,x,y,1.1,false)}add(tor(4.2,.75,PI),M(0x6a5c94),g,0,3.8,0)}
export function lantern(p,x,z){const g=grp(p,x,0,z,0,1.05);add(cyl(1.9,2.2,.45,8),M(0x6f6390),g,0,.22,0);add(cyl(1.45,1.65,.45,8),M(0x9c8fb0),g,0,.65,0);add(cyl(.85,1.1,.5,8),M(0xd8a63c),g,0,1.1,0);
 const gem=add(new T.OctahedronGeometry(.72),G(0xffc247,1.7),g,0,2.45,0,false);gem.scale.y=1.4;Object.assign(gem.userData,{dyn:1,spin:.9});
 const halo=add(tor(1.05,.07),G(0xffe28a,1.5),g,0,2.4,0,false);halo.rotation.x=1.25;Object.assign(halo.userData,{dyn:1,turn:1.4});
 for(let i=0;i<4;i++){const a=i*1.571+.785;add(cyl(.09,.12,2.5,10),M(0xd8a63c),g,Math.cos(a)*1.05,2.6,Math.sin(a)*1.05);add(ball(.17),M(0xffd257),g,Math.cos(a)*1.05,3.95,Math.sin(a)*1.05)}
 add(cone(1.6,1.15,8),M(0x2f62c9),g,0,4.4,0);add(tor(1.5,.1),M(0xd8a63c),g,0,3.85,0).rotation.x=PI/2;add(ball(.24),G(0xfff0b0),g,0,5.15,0);return g}

/* ---------- the first four towers ---------- */
function base(g,c){add(cyl(1.05,1.3,.35,10),M(0x6f6390),g,0,.18,0);add(cyl(.85,1,.3,10),M(c),g,0,.48,0);for(let i=0;i<6;i++)add(ball(.09,8,6),M(0xffd257),g,Math.cos(i*1.047)*1.02,.38,Math.sin(i*1.047)*1.02,false)}
export function bolt(p,x,z,ax,az){const g=grp(p,x,0,z);base(g,0xa8713f);add(cyl(.42,.62,1.1,10),M(0x9a6236),g,0,1.15,0);for(const y of[.85,1.55])add(tor(.52,.07),M(0x5a5470),g,0,y,0).rotation.x=PI/2;
 const h=grp(g,0,2.1,0,Math.atan2(ax-x,az-z));add(rbox(.7,.55,1.5,.14),M(0xd9853a),h);for(const s of[-1,1]){add(tor(.95,.11,1.25),M(0x7a4524),h,s*.05,.15,.6).rotation.set(PI/2,0,s>0?0:PI-1.25);add(ball(.2),M(0xffd257),h,s*.45,0,-.3)}add(cyl(.06,.06,1.7,8),M(0xeef3ff),h,0,.36,.25).rotation.x=PI/2;add(cone(.17,.5,10),G(0xffd36b,1),h,0,.36,1.3).rotation.x=PI/2;return g}
export function frost(p,x,z){const g=grp(p,x,0,z);base(g,0x4d7fc0);add(cyl(.28,.6,1.4,8),M(0x3d5a99),g,0,1.3,0);add(tor(.5,.09),M(0xd8a63c),g,0,2.05,0).rotation.x=PI/2;const gem=add(new T.OctahedronGeometry(.55),G(0x6fe6ff,1.1),g,0,3,0);gem.scale.y=1.6;Object.assign(gem.userData,{dyn:1,spin:.8,bob:3});gem.children[0].userData.dyn=1;
 const ring=grp(g);ring.userData.turn=1.1;for(let i=0;i<5;i++){const a=i*1.257,c=add(new T.OctahedronGeometry(.17),G(0xbdf6ff,1.4),ring,Math.cos(a)*.95,2.6+Math.sin(i*2)*.3,Math.sin(a)*.95,false);c.scale.y=1.7;c.userData.dyn=1}return g}
export function spikes(p,x,z){const g=grp(p,x,0,z);add(rbox(2,.3,2,.1),M(0x6f6390),g,0,.15,0);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){add(cone(.2,1,10),M(0xdfe6f4),g,i*.6,.8,j*.6);add(cyl(.22,.26,.2,10),M(0xa8713f),g,i*.6,.35,j*.6)}return g}
export function cannon(p,x,z){const g=grp(p,x,0,z);base(g,0x8e2f5a);for(const s of[-1,1])add(cyl(.55,.55,.25,16),M(0x7a4524),g,s*.65,1,0).rotation.z=PI/2;const b=add(cyl(.42,.6,1.9,20),M(0x4a4668),g,0,1.35,.1);b.rotation.x=1.25;add(tor(.45,.11),M(0xffd257),b,0,.95,0).rotation.x=PI/2;return g}

/* ---------- the mushroom monster ---------- */
export function mushroom(p,purple,boss){const g=grp(p),skin=M(0xf0e0c4);add(cap(.45,.45),skin,g,0,.72,0);
 const d=add(new T.SphereGeometry(1,24,12,0,PI*2,0,PI/2),M(boss?0x6f36ad:purple?0x9a4fd6:0xd9446a),g,0,1.18,-.05);d.scale.y=.82;d.rotation.x=-.12;add(tor(.93,.1),skin,g,0,1.18,-.05).rotation.x=PI/2-.12;
 for(let i=0;i<9;i++){const a=i*.7,b=rnd(.35,1.1);add(ball(rnd(.09,.17),10,8),M(0xfff4e8),g,Math.sin(b)*Math.cos(a)*.95,1.2+Math.cos(b)*.8,Math.sin(b)*Math.sin(a)*.95,false).scale.y=.6}
 for(const s of[-1,1]){add(ball(.13,12,10),G(0xfff27a,1.3),g,s*.19,.92,.42);add(ball(.06,8,6),M(0x24102c),g,s*.19,.92,.52,false);add(rbox(.3,.09,.1,.03),M(0x3a1638),g,s*.2,1.08,.52,false).rotation.z=s*.4;add(cap(.13,.3),skin,g,s*.6,.6,.15).rotation.z=s*.9;add(ball(.19),M(0x6a3455),g,s*.25,.14,.12).scale.set(1,.7,1.4);add(cone(.07,.2,8),M(0xffffff),g,s*.12,.62,.45,false).rotation.x=PI}
 return g}

/* ---------- fire: three cones, all flames of one wall in one piece ---------- */
export function fires(list,clock){const pos=[],col=[],idx=[];
 for(const [x,y,z,k] of list)for(const [c,r,up] of[[0xff5a1f,.26,0],[0xffb02e,.18,.16],[0xfff2a8,.09,.28]]){const g=cone(r*k,r*3*k,8),a=g.attributes.position,n=pos.length/3,q=new T.Color(c).multiplyScalar(2.2);
  for(let i=0;i<a.count;i++){pos.push(x+a.getX(i),y+up*k+a.getY(i),z+a.getZ(i));col.push(q.r,q.g,q.b)}for(const i of g.index.array)idx.push(n+i);g.dispose()}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);
 const m=new T.MeshBasicMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.ft=clock;s.vertexShader='uniform float ft;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n float fp=position.x*.9+position.z*.7;transformed.x+=sin(ft*9.+position.y*4.+fp)*.07;transformed.z+=cos(ft*7.+position.y*4.+fp)*.06;transformed.y+=sin(ft*13.+fp)*.08;')};m.customProgramCacheKey=()=>'oldfire';
 const o=new T.Mesh(g,m);o.frustumCulled=false;return o}
