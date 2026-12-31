// The castle hall and the Winding map, copied from ../../battle/index.html.
// New here: each wall, and each tall thing, is its own batch that can fade out of the way.
import * as T from 'three';
import {merge} from './merge.js';

// each map: the monsters' ways (all end at the lantern), towers, spikes and where the hero starts
export const MAPS=[
{name:'Winding',ways:[[[0,-28],[0,-23],[-7,-23],[-7,-17],[6.5,-17],[6.5,-10.5],[-5.8,-7],[-5.8,0],[6.6,0]]],towers:[['bolt',-1.8,-20],['cannon',9.8,-19.5],['frost',0,-13],['bolt',9.9,-12],['bolt',-1,-3.6]],spikes:[0,-17],hero:[1.5,2.4]},
{name:'Spiral',ways:[[[0,-28],[0,-25],[-8.5,-25],[-8.5,7],[8.5,7],[8.5,-19],[-2.5,-19],[-2.5,1],[3,1],[3,-10]]],towers:[['bolt',-5.5,-22],['cannon',5.5,-22],['frost',-5.5,-9],['bolt',5,-14],['bolt',.4,-14],['frost',.4,-5]],spikes:[0,7],hero:[0,-9.8]},
{name:'Two paths',ways:[[[-7,-28],[-7,-23],[-2.5,-23],[-2.5,-17],[-8,-17],[-8,-11],[0,-11],[0,-5],[5,-5],[5,2],[0,2],[0,8]],[[7,-28],[7,-22],[3,-18],[7,-14],[7,-11],[0,-11],[0,-5],[5,-5],[5,2],[0,2],[0,8]]],towers:[['bolt',-5.5,-20],['frost',2,-23],['cannon',-4,-7.5],['bolt',4,-8],['frost',1.5,-1.5],['bolt',-3.5,4]],spikes:[0,-7.5],hero:[3.5,7]}];

export function makeHall(index=0){
const V=(x,y,z)=>new T.Vector3(x,y,z),V2=(x,y)=>new T.Vector2(x,y);let seed=7;
const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed/2147483647)},pick=a=>a[Math.floor(rnd(0,a.length))];
const grad=(()=>{const t=new T.DataTexture(new Uint8Array([90,90,90,255,150,150,150,255,215,215,215,255,255,255,255,255]),4,1);t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const cache={};const M=c=>cache[c]||(cache[c]=new T.MeshToonMaterial({color:c,gradientMap:grad}));
const G=(c,i=1.8)=>cache[c+'g'+i]||(cache[c+'g'+i]=new T.MeshToonMaterial({color:c,emissive:c,emissiveIntensity:i,gradientMap:grad}));
const ink=th=>{const m=new T.MeshBasicMaterial({color:0x1a0f26,side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normalize(normal)*${th.toFixed(3)};`)};m.customProgramCacheKey=()=>'ink'+th;return m};
const INK=ink(.035);let S;
function add(geo,mat,p,x=0,y=0,z=0,line=true){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);if(line){const l=new T.Mesh(geo,INK);l.userData.ink=1;o.add(l)}return o}
const ball=(r,w=20,h=14)=>new T.SphereGeometry(r,w,h),cyl=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n),cone=(r,h,n=20)=>new T.ConeGeometry(r,h,n),cap=(r,l)=>new T.CapsuleGeometry(r,l,6,14),tor=(r,t,a=Math.PI*2)=>new T.TorusGeometry(r,t,8,28,a);
function rbox(w,h,d,r=.12){const s=new T.Shape(),x=-w/2+r,y=-h/2+r,X=w/2-r,Y=h/2-r;s.moveTo(x,y-r);s.lineTo(X,y-r);s.quadraticCurveTo(X+r,y-r,X+r,y);s.lineTo(X+r,Y);s.quadraticCurveTo(X+r,Y+r,X,Y+r);s.lineTo(x,Y+r);s.quadraticCurveTo(x-r,Y+r,x-r,Y);s.lineTo(x-r,y);s.quadraticCurveTo(x-r,y-r,x,y-r);const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r*.6,bevelThickness:r,bevelSegments:2,curveSegments:4});g.translate(0,0,-(d-2*r)/2);return g}
const group=(x,y,z,k=1,p=S)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(k);p.add(g);return g};
function light(c,i,d,x,y,z,p=S){const l=new T.PointLight(c,i,d);l.position.set(x,y,z);p.add(l)}
// fire moves in the graphics chip, so merged flames can flicker at no extra cost
const clockU={value:0},sparks=[];
function wobble(m){m.userData.fire=1;m.onBeforeCompile=s=>{s.uniforms.ft=clockU;s.vertexShader='uniform float ft;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n float fp=position.x*.9+position.z*.7;transformed.x+=sin(ft*9.+position.y*4.+fp)*.07;transformed.z+=cos(ft*7.+position.y*4.+fp)*.06;transformed.y+=sin(ft*13.+fp)*.08;')};m.customProgramCacheKey=()=>'fire';return m}
function flame(p,x,y,z,k=1){for(const[c,r,dy]of[[0xff5a1f,.26,0],[0xffb02e,.18,.16],[0xfff2a8,.09,.28]]){add(cone(r*k,r*3*k,10),wobble(G(c,2.2)),p,x,y+dy*k,z,false)}for(let i=0;i<5;i++)sparks.push([x+rnd(-.3,.3)*k,y+rnd(.4,1.2)*k,z+rnd(-.2,.2)])}
function banner(x,y,z,ry,c){const g=group(x,y,z);g.rotation.y=ry;add(cyl(.07,.07,1.5,8),M(0xd8a63c),g,0,0,0).rotation.z=Math.PI/2;const s=new T.Shape();s.moveTo(-.55,0);s.lineTo(.55,0);s.lineTo(.55,-2.1);s.lineTo(0,-1.65);s.lineTo(-.55,-2.1);const geo=new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false});add(geo,M(c),g,0,-.05,0,false);add(ball(.24),M(0xffd257),g,0,-.75,.07,false).scale.z=.2}
function tex(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
function blocks(x,cols,bw,bh,gap,mortar){x.fillStyle=mortar;x.fillRect(0,0,512,512);for(let r=0,y=0;y<512;y+=bh,r++)for(let i=-1;i<512/bw+1;i++){const X=i*bw+(r%2)*bw/2,col=pick(cols);x.fillStyle=col;x.beginPath();x.roundRect(X+gap,y+gap,bw-gap*2,bh-gap*2,10);x.fill();x.fillStyle='rgba(255,255,255,.14)';x.fillRect(X+gap+6,y+gap+3,bw-gap*2-12,5);x.fillStyle='rgba(20,10,30,.2)';x.fillRect(X+gap+6,y+bh-gap-9,bw-gap*2-12,6)}}
function flat(w,h,map,x,y,z,rx,ry,extra={},basic=false){const key=basic&&map.uuid+JSON.stringify(extra),m=cache[key]||(basic?cache[key]=new T.MeshBasicMaterial({map,...extra}):new T.MeshToonMaterial({map,gradientMap:grad,...extra}));const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.receiveShadow=!basic;if(!basic)o.userData.dyn=1;S.add(o);return o}
let halo;function glowDisc(x,y,z,r,col,a=.5,rx=-Math.PI/2,ry=0){halo=halo||tex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#fff');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});flat(r*2,r*2,halo,x,y,z,rx,ry,{color:col,transparent:true,opacity:a,depthWrite:false,blending:T.AdditiveBlending},true)}
const solid=(o)=>{o.traverse(k=>k.castShadow=false);return o};
function makeRoute(WAY){const pts=[],V2=(a)=>new T.Vector2(a[0],a[1]);for(let i=0;i<WAY.length;i++){const b=V2(WAY[i]);if(!i||i===WAY.length-1){pts.push(b);continue}const a=V2(WAY[i-1]),c=V2(WAY[i+1]),r=Math.min(2.2,a.distanceTo(b)/2,c.distanceTo(b)/2),s=b.clone().add(a.sub(b).setLength(r)),e=b.clone().add(c.sub(b).setLength(r));pts.push(...new T.QuadraticBezierCurve(s,b,e).getPoints(10))}
const at=[0];for(let i=1;i<pts.length;i++)at.push(at[i-1]+pts[i].distanceTo(pts[i-1]));const len=at[at.length-1];
return{len,get(d){d=Math.max(0,Math.min(len,d));let i=1;while(i<pts.length-1&&at[i]<d)i++;const a=pts[i-1],b=pts[i],t=(d-at[i-1])/(at[i]-at[i-1]||1),dx=b.x-a.x,dz=b.y-a.y,l=Math.hypot(dx,dz)||1;return{x:a.x+dx*t,z:a.y+dz*t,dx:dx/l,dz:dz/l}}}}
// how far a point is from the nearest route
const away=(x,z,list=ROUTES)=>{let m=99;for(const R of list)for(let d=0;d<=R.len;d+=.5){const q=R.get(d);m=Math.min(m,Math.hypot(q.x-x,q.z-z))}return m};
function road(){ROUTES.forEach((ROUTE,ri)=>{const W=2,pos=[],uv=[],idx=[],n=Math.ceil(ROUTE.len/.35);for(let i=0;i<=n;i++){const d=ROUTE.len*i/n,q=ROUTE.get(d);for(const s of[-1,1]){pos.push(q.x-q.dz*s*W,.05-ri*.008,q.z+q.dx*s*W);uv.push((s+1)/2,d/4)}if(i<n){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
const map=tex(512,512,x=>blocks(x,['#e2c29c','#d3ae92','#edd2ac','#c9a596'],128,102,4,'#6a5052'));const o=new T.Mesh(g,new T.MeshToonMaterial({map,gradientMap:grad,side:2}));o.receiveShadow=true;o.userData.dyn=1;S.add(o);
for(let d=.4;d<ROUTE.len;d+=.85){const q=ROUTE.get(d);for(const s of[-1,1]){const kx=q.x-q.dz*s*2.15,kz=q.z+q.dx*s*2.15;if(away(kx,kz)<1.95)continue;const k=add(rbox(.3,.24,.6,.07),M(0x6a4a8a),S,kx,.12,kz);k.rotation.y=Math.atan2(q.dx,q.dz)}}})}
const MAP=MAPS[index];
const ROUTES=MAP.ways.map(makeRoute),LP=MAP.ways[0][MAP.ways[0].length-1],END=ROUTES.map(R=>R.len-2.8);
const S0=S=new T.Scene(),solids=[],hit=(x,z,r)=>solids.push({x,z,r});
function world(){
S.background=new T.Color(0x171033);S.fog=new T.Fog(0x2a1b4a,34,90);
S.add(new T.HemisphereLight(0xc4c8ff,0x6a4a38,1.45));const sun=new T.DirectionalLight(0xffd0a0,1.7);sun.position.set(-7,26,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0005;Object.assign(sun.shadow.camera,{left:-16,right:16,top:26,bottom:-28,far:70});S.add(sun);
const stone=['#8d7fa8','#7b6e98','#9a8bb2','#83749f'];
const wallT=(rx,ry)=>tex(512,512,x=>blocks(x,stone,128,64,3,'#3d3357'),rx,ry);
flat(26,44,tex(512,512,x=>blocks(x,['#5f5378','#564a6e','#685a80','#4f4466'],128,128,4,'#3a2f4a'),6,10),0,0,-10,-Math.PI/2,0);
road();
// four walls with a dark wooden wainscot, pillars and gold trim
const H=13,W=wallT(9,3),E=wallT(5,3);
flat(44,H,W,-12.5,H/2,-10,0,Math.PI/2);flat(44,H,W,12.5,H/2,-10,0,-Math.PI/2);flat(25,H,E,0,H/2,-30,0,0);flat(25,H,E,0,H/2,12,0,Math.PI);
for(const s of[-1,1]){solid(add(rbox(.35,.5,43,.08),M(0x6a4030),S,s*12.3,1.5,-10));add(rbox(.2,.14,43,.05),M(0xd8a63c),S,s*12.1,1.85,-10,false);solid(add(rbox(.6,.7,43,.12),M(0xb0a3c2),S,s*12.3,11.4,-10));
for(let z=-30;z<=11;z+=8){solid(add(cyl(.62,.72,11,12),M(0x6f6390),S,s*12,5.5,z));add(rbox(1.7,.55,1.7,.12),M(0xb0a3c2),S,s*12,.28,z);add(rbox(1.7,.55,1.7,.12),M(0xb0a3c2),S,s*12,11,z);add(tor(.66,.08),M(0xd8a63c),S,s*12,2.3,z,false).rotation.x=Math.PI/2}
// balcony with railing
solid(add(rbox(1.7,.35,43,.08),M(0x8a5638),S,s*11.7,5.4,-10));solid(add(rbox(.14,.14,43,.04),M(0xd8a63c),S,s*10.95,6.35,-10));for(let z=-29;z<=11;z+=.8)solid(add(cyl(.07,.09,.9,6),M(0xb57a42),S,s*10.95,5.9,z,false));
for(let z=-28;z<=8;z+=4)solid(add(rbox(1.3,.3,.3,.06),M(0x5a3524),S,s*11.9,5.05,z))}
// stained glass with light spilling in
const glass=tex(256,384,g=>{g.fillStyle='#241a3d';g.beginPath();g.moveTo(8,384);g.lineTo(8,130);g.arc(128,130,120,Math.PI,0);g.lineTo(248,384);g.fill();g.save();g.beginPath();g.moveTo(22,372);g.lineTo(22,130);g.arc(128,130,106,Math.PI,0);g.lineTo(234,372);g.clip();for(let y=20;y<384;y+=40)for(let x=20;x<240;x+=36){g.fillStyle=pick(['#ffcf5c','#ff7a8a','#5cc8ff','#9d7bff','#6fe0a8']);g.beginPath();g.moveTo(x+18,y);g.lineTo(x+34,y+20);g.lineTo(x+18,y+40);g.lineTo(x+2,y+20);g.fill()}g.restore();g.strokeStyle='#241a3d';g.lineWidth=8;g.beginPath();g.moveTo(128,20);g.lineTo(128,384);g.stroke()});
for(const s of[-1,1])for(let z=-26;z<=6;z+=8){flat(3,4.5,glass,s*12.42,8.6,z,0,-s*Math.PI/2,{transparent:true},true);glowDisc(s*12.3,8.6,z,3.4,0xffb8d0,.22,0,-s*Math.PI/2);glowDisc(s*9,.07,z+.5,2.6,0xc79bff,.3)}
// banners, torches, braziers
for(const s of[-1,1])for(let z=-22;z<=2;z+=8){banner(s*11.2,9.6,z,-s*Math.PI/2,s<0?0xc2384f:0x2f62c9)}
for(const s of[-1,1])for(let z=-22;z<=2;z+=8){add(cyl(.3,.14,.4,8),M(0x3a2f45),S,s*11.3,3.2,z);flame(S,s*11.3,3.6,z,1.1);glowDisc(s*11.4,3.8,z,2.4,0xff8a2a,.4,0,-s*Math.PI/2);glowDisc(s*10.2,.08,z,2.2,0xff9a3a,.35)}
for(const[x,z]of[[-9.5,-27.5],[9.5,-27.5],[-4.9,7],[4.9,7]]){if(away(x,z)<2.8)continue;hit(x,z,.7);add(cyl(.14,.3,1.3,8),M(0x3a2f45),S,x,.65,z);add(cyl(.65,.35,.45,12),M(0xd8a63c),S,x,1.5,z);flame(S,x,1.95,z,1.3);glowDisc(x,.09,z,3,0xff8a2a,.45)}
for(const[x,z]of[[-9,-4],[9,-18],[-9,-24]])light(0xff8a2a,40,13,x,3.5,z);
// chandeliers
for(const[cx,z]of[[-9.5,-12],[9.5,-5],[9.5,-24]]){const R=S;S=group(0,0,0);S.userData.occ={x:cx,z,r:1.7,y0:8.6,y1:11};add(cyl(.05,.05,3,5),M(0x3a2f45),S,cx,10.6,z,false);add(tor(1.3,.12),M(0xd8a63c),S,cx,9.1,z).rotation.x=Math.PI/2;for(let i=0;i<8;i++){const a=i*.785,x=cx+Math.cos(a)*1.3,Z=z+Math.sin(a)*1.3;add(cyl(.09,.09,.45,6),M(0xfff0d8),S,x,9.4,Z,false);add(cone(.11,.3,6),wobble(G(0xffc247,2.2)),S,x,9.8,Z,false)}S=R;glowDisc(cx*.7,.1,z,3.6,0xffd590,.22)}
// clutter: barrels, crates, chests, coins, bookshelves, weapon racks, knight statues
const free=(x,z,r)=>away(x,z)>2.2+r&&MAP.towers.every(t=>Math.hypot(t[1]-x,t[2]-z)>1.3+r);
function barrel(x,y,z){if(!y)hit(x,z,.55);add(cyl(.5,.44,1.1,12),M(0x9a6236),S,x,y+.55,z);for(const h of[.25,.85])add(tor(.5,.05),M(0x4a3a4a),S,x,y+h,z,false).rotation.x=Math.PI/2}
function crate(x,y,z,k,a){hit(x,z,k*.6);const g=group(x,y+k/2,z);g.rotation.y=a;add(rbox(k,k,k,.07),M(0xb57a42),g);for(const h of[-1,1])add(rbox(k*1.04,.12,k*1.04,.03),M(0x7a4524),g,0,h*k*.38,0,false)}
function chest(x,z,a){hit(x,z,.75);const g=group(x,0,z);g.rotation.y=a;add(rbox(1.3,.7,.85,.1),M(0x8a4a2a),g,0,.35,0);const l=add(cyl(.45,.45,1.3,14),M(0xa8603a),g,0,.72,0);l.rotation.z=Math.PI/2;for(const s of[-.4,.4])add(tor(.46,.06),M(0xffd257),g,s,.72,0,false).rotation.y=Math.PI/2;for(let i=0;i<14;i++)add(cyl(.13,.13,.05,8),G(0xffd257,.7),g,rnd(-1,1),.04+rnd(0,.1),rnd(.55,1.1),false)}
for(const s of[-1,1]){for(const z of[-27,-9,5])if(free(s*9.9,z,1)){barrel(s*10.3,0,z);barrel(s*10.6,0,z+1.1);barrel(s*10.4,1.1,z+.5);crate(s*9.3,0,z-.6,.9,rnd(0,1))}
if(free(s*9.6,-2+s*.6,.8))chest(s*9.6,-2+s*.6,-s*1.3);if(free(s*9.8,-20,.8))chest(s*9.8,-20,-s*1.6);
for(const z of[-12,-1]){hit(s*11.7,z-.9,.7);hit(s*11.7,z+.9,.7);const g=group(s*11.7,0,z);g.rotation.y=-s*Math.PI/2;add(rbox(3,3.6,.5,.08),M(0x5a3524),g,0,1.8,-.1);for(let r=0;r<3;r++){let x=-1.3;while(x<1.3){const w=rnd(.12,.26),h=rnd(.65,.9);add(rbox(w,h,.3,.02),M(pick([0xc2384f,0x2f62c9,0x3f8f4e,0xd8a63c,0x7a4fb0])),g,x,.5+r*1.1+h/2-.3,.25,false);x+=w+.03}}}
for(const z of[-14,4]){if(!free(s*10.4,z,.6))continue;hit(s*10.4,z,.9);const g=group(s*10.4,0,z,1.25);g.rotation.y=-s*Math.PI/2;add(rbox(1.3,.6,1.3,.12),M(0x6f6390),g,0,.3,0);add(cap(.36,.7),M(0xaeb6cc),g,0,1.55,0);add(ball(.3),M(0xc9d0e4),g,0,2.4,0);add(cone(.2,.5,8),M(0xc2384f),g,0,2.85,0);for(const a of[-1,1])add(ball(.22),M(0xaeb6cc),g,a*.46,1.95,0);add(rbox(.75,.95,.14,.06),M(s<0?0xc2384f:0x2f62c9),g,-.3,1.35,.45);add(cyl(.05,.05,3,6),M(0x7a4524),g,.62,1.7,.2);add(cone(.14,.5,6),M(0xdfe6f4),g,.62,3.4,.2)}}
// portals set into the back wall
for(const px of [...new Set(MAP.ways.map(w=>w[0][0]))]){const g=group(px,0,-28.6,px?.85:1);for(const x of[-4.6,4.6]){solid(add(rbox(2,8.4,2,.25),M(0x554a7c),g,x,4.2,0));add(cone(1.6,2.2,8),M(0x8e2f5a),g,x,9.5,0);for(let y=1.4;y<8;y+=2)add(ball(.26,8,6),G(0xc86bff),g,x,y,1.1,false)}
solid(add(tor(4.2,.75,Math.PI),M(0x6a5c94),g,0,3.8,0));
const swirl=tex(512,512,q=>{const rg=q.createRadialGradient(256,256,10,256,256,256);rg.addColorStop(0,'#fff0ff');rg.addColorStop(.3,'#d66bff');rg.addColorStop(1,'#3d136e');q.fillStyle=rg;q.fillRect(0,0,512,512);q.strokeStyle='rgba(255,220,255,.65)';q.lineWidth=14;for(let a=0;a<6;a++){q.beginPath();for(let t=0;t<1;t+=.02){const an=a*1.047+t*4.5;q.lineTo(256+Math.cos(an)*t*250,256+Math.sin(an)*t*250)}q.stroke()}});
swirl.wrapS=swirl.wrapT=T.ClampToEdgeWrapping;swirl.center.set(.5,.5);const d=new T.Mesh(new T.CircleGeometry(3.9,40),new T.MeshBasicMaterial({map:swirl}));d.position.set(0,3.8,-.4);d.userData.dyn=1;d.userData.portal=1;g.add(d);light(0xb45bff,220,24,px,3.5,-26);glowDisc(px,.11,-25,px?3.6:5.5,0xc86bff,.5);}
// great door behind the hero
for(const s of[-1,1]){add(rbox(2.6,6,.4,.1),M(0x7a4524),S,s*1.35,3,11.7);for(const y of[1,3,5])add(rbox(2.5,.22,.15,.04),M(0x3a2f45),S,s*1.35,y,11.45,false);add(tor(.3,.07),M(0xffd257),S,s*.5,2.8,11.4,false)}add(tor(2.9,.45,Math.PI),M(0xb0a3c2),S,0,6,11.7)}
function lantern(x,z){const g=group(x,0,z,1.05);add(cyl(1.9,2.2,.45,8),M(0x6f6390),g,0,.22,0);add(cyl(1.45,1.65,.45,8),M(0x9c8fb0),g,0,.65,0);add(cyl(.85,1.1,.5,8),M(0xd8a63c),g,0,1.1,0);
const gem=add(new T.OctahedronGeometry(.72),G(0xffc247,1.7),g,0,2.45,0,false);gem.scale.y=1.4;gem.userData.dyn=1;gem.userData.spin=.9;
const halo=add(tor(1.05,.07),G(0xffe28a,1.5),g,0,2.4,0,false);halo.rotation.x=1.25;halo.userData.dyn=1;halo.userData.turn=1.4;
for(let i=0;i<4;i++){const a=i*1.571+.785;add(cyl(.09,.12,2.5,10),M(0xd8a63c),g,Math.cos(a)*1.05,2.6,Math.sin(a)*1.05);add(ball(.17),M(0xffd257),g,Math.cos(a)*1.05,3.95,Math.sin(a)*1.05)}
add(cone(1.6,1.15,8),M(0x2f62c9),g,0,4.4,0);add(tor(1.5,.1),M(0xd8a63c),g,0,3.85,0).rotation.x=Math.PI/2;add(ball(.24),G(0xfff0b0),g,0,5.15,0);light(0xffb02e,70,18,0,2.6,0,g)}
function base(g,c){add(cyl(1.05,1.3,.35,10),M(0x6f6390),g,0,.18,0);add(cyl(.85,1,.3,10),M(c),g,0,.48,0);for(let i=0;i<6;i++)add(ball(.09,8,6),M(0xffd257),g,Math.cos(i*1.047)*1.02,.38,Math.sin(i*1.047)*1.02,false)}
function bolt(x,z,ax,az,p=S){const g=group(x,0,z,1,p);base(g,0xa8713f);add(cyl(.42,.62,1.1,10),M(0x9a6236),g,0,1.15,0);for(const y of[.85,1.55])add(tor(.52,.07),M(0x5a5470),g,0,y,0).rotation.x=Math.PI/2;
const h=group(0,2.1,0,1,g);add(rbox(.7,.55,1.5,.14),M(0xd9853a),h,0,0,0);for(const s of[-1,1]){add(tor(.95,.11,1.25),M(0x7a4524),h,s*.05,.15,.6).rotation.set(Math.PI/2,0,s>0?0:Math.PI-1.25);add(ball(.2),M(0xffd257),h,s*.45,0,-.3)}add(cyl(.06,.06,1.7,8),M(0xeef3ff),h,0,.36,.25).rotation.x=Math.PI/2;add(cone(.17,.5,10),G(0xffd36b,1),h,0,.36,1.3).rotation.x=Math.PI/2;h.rotation.y=Math.atan2(ax-x,az-z);return g}
function frost(x,z,p=S){const g=group(x,0,z,1,p);base(g,0x4d7fc0);add(cyl(.28,.6,1.4,8),M(0x3d5a99),g,0,1.3,0);add(tor(.5,.09),M(0xd8a63c),g,0,2.05,0).rotation.x=Math.PI/2;const gem=add(new T.OctahedronGeometry(.55),G(0x6fe6ff,1.1),g,0,3,0);gem.scale.y=1.6;gem.userData.dyn=1;gem.userData.spin=.8;gem.userData.bob=3;const ring=group(0,0,0,1,g);ring.userData.turn=1.1;for(let i=0;i<5;i++){const a=i*1.257,c=add(new T.OctahedronGeometry(.17),G(0xbdf6ff,1.4),ring,Math.cos(a)*.95,2.6+Math.sin(i*2)*.3,Math.sin(a)*.95,false);c.scale.y=1.7;c.userData.dyn=1}light(0x55d8ff,10,6,0,3,.6,g);return g}
function spikes(x,z,p=S){const g=group(x,0,z,1,p);add(rbox(2,.3,2,.1),M(0x6f6390),g,0,.15,0);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){add(cone(.2,1,10),M(0xdfe6f4),g,i*.6,.8,j*.6);add(cyl(.22,.26,.2,10),M(0xa8713f),g,i*.6,.35,j*.6)}return g}
function cannon(x,z,p=S){const g=group(x,0,z,1,p);base(g,0x8e2f5a);for(const s of[-1,1])add(cyl(.55,.55,.25,16),M(0x7a4524),g,s*.65,1,0).rotation.z=Math.PI/2;const b=add(cyl(.42,.6,1.9,20),M(0x4a4668),g,0,1.35,.1);b.rotation.x=1.25;add(tor(.45,.11),M(0xffd257),b,0,.95,0).rotation.x=Math.PI/2;return g}
world();
const own=(x,z,r,y1,build)=>{const R=S,g=S=group(0,0,0);build();S=R;g.userData.occ={x,z,r,y0:0,y1};hit(x,z,r);return g};
own(LP[0],LP[1],2.2,5.6,()=>lantern(LP[0],LP[1]));
// arrows that light up in turn, showing which way the monsters walk (nine steps of light, each one mesh)
const arrows=[];{const sh=new T.Shape();sh.moveTo(0,.55);sh.lineTo(.6,-.1);sh.lineTo(.6,-.45);sh.lineTo(0,.15);sh.lineTo(-.6,-.45);sh.lineTo(-.6,-.1);const g=new T.ShapeGeometry(sh);g.rotateX(Math.PI/2);
 const lit=Array.from({length:9},()=>new T.MeshBasicMaterial({color:0xff3f7e,transparent:true,depthWrite:false,side:2})),all=new T.Group();let i=0;
 ROUTES.forEach((ROUTE,ri)=>{for(let d=3;d<END[ri];d+=2){const q=ROUTE.get(d);if(ri&&away(q.x,q.z,[ROUTES[0]])<1)continue;const m=new T.Mesh(g,lit[i++%9]);m.position.set(q.x,.1,q.z);m.rotation.y=Math.atan2(q.dx,q.dz);all.add(m)}})
 merge(all);all.userData.dyn=1;S.add(all);arrows.push(...lit)}

/* ---------- batches: one per wall, one per tall thing, one for the rest ---------- */
const sides={west:new T.Group(),east:new T.Group(),back:new T.Group(),door:new T.Group()},clutter={west:new T.Group(),east:new T.Group()},rest=new T.Group(),occ=[],portals=[];
S.traverse(o=>{if(o.userData.portal)portals.push(o)});
for(const o of [...S.children]){if(o.isLight||o.userData.occ||o.userData.dyn&&o.isGroup)continue;const p=o.position;
 (p.x<=-10.7?sides.west:p.x>=10.7?sides.east:p.z<=-27.5?sides.back:p.z>=11?sides.door:p.y>.15&&p.x<=-8.9?clutter.west:p.y>.15&&p.x>=8.9?clutter.east:rest).add(o)}
const tall=S.children.filter(o=>o.userData.occ);
S.add(rest,...Object.values(sides),...Object.values(clutter));
// its own copy of each material, so fading one batch leaves the others alone
function batch(g){merge(g,[],o=>o.userData.dyn);const own=new Map();g.traverse(o=>{if(!o.isMesh)return;let m=own.get(o.material);if(!m){m=o.userData.ink?ink(.035):o.material.clone();if(m.userData.fire)wobble(m);m.userData.base=m.opacity;m.userData.clear=m.transparent;own.set(o.material,m)}o.material=m;o.castShadow=!o.userData.ink&&!m.transparent;o.receiveShadow=!o.userData.ink});return{mats:[...own.values()],k:1}}
merge(rest,[],o=>o.userData.dyn);
for(const n in sides)sides[n]=batch(sides[n]);
for(const n in clutter)clutter[n]=batch(clutter[n]);
for(const g of tall)occ.push({...g.userData.occ,...batch(g)});
/* ---------- the mushroom monsters, copied from the battle ---------- */
function eye(g,x,y,z,r){add(ball(r,12,10),G(0xfff27a,1.3),g,x,y,z);add(ball(r*.45,8,6),M(0x24102c),g,x,y,z+r*.75,false)}
function gloom(x,z,k,c,face=0){const g=group(x,0,z,k);g.rotation.y=face;g.rotation.z=rnd(-.08,.08);add(cap(.45,.45),M(0xf0e0c4),g,0,.72,0);
const d=add(new T.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2),M(c),g,0,1.18,-.05);d.scale.y=.82;d.rotation.x=-.12;add(tor(.93,.1),M(0xf0e0c4),g,0,1.18,-.05).rotation.x=Math.PI/2-.12;
for(let i=0;i<9;i++){const a=i*.7,b=rnd(.35,1.1);add(ball(rnd(.09,.17),10,8),M(0xfff4e8),g,Math.sin(b)*Math.cos(a)*.95,1.2+Math.cos(b)*.8,Math.sin(b)*Math.sin(a)*.95,false).scale.y=.6}
for(const s of[-1,1]){eye(g,s*.19,.92,.42,.13);add(rbox(.3,.09,.1,.03),M(0x3a1638),g,s*.2,1.08,.52,false).rotation.z=s*.4;add(cap(.13,.3),M(0xf0e0c4),g,s*.6,.6,.15).rotation.z=s*.9;add(ball(.19),M(0x6a3455),g,s*.25,.14,.12).scale.set(1,.7,1.4);add(cone(.07,.2,8),M(0xffffff),g,s*.12,.62,.45,false).rotation.x=Math.PI}
return g}
const KINDS=[[1,0xd9446a],[1,0x9a4fd6],[2.1,0x6f36ad]],made=[];
// built once per kind, then copied, so a wave is cheap
function monster(kind){if(!made[kind]){const R=S;S=new T.Group();const g=gloom(0,0,KINDS[kind][0],KINDS[kind][1]);merge(g);g.removeFromParent();S=R;made[kind]=g}const c=made[kind].clone();c.userData.k=KINDS[kind][0];return c}

/* ---------- towers the player builds ---------- */
const shade=new T.MeshBasicMaterial({color:0x140a22,transparent:true,opacity:.35,depthWrite:false}),shadeGeo=new T.CircleGeometry(1.45,24).rotateX(-Math.PI/2);
function model(kind,x,z,k){const R=S,g=S=group(0,0,0),m={bolt:()=>bolt(x,z,0,z-4),frost:()=>frost(x,z),cannon:()=>cannon(x,z),spikes:()=>spikes(x,z)}[kind]();S=R;if(kind==='cannon')m.rotation.y=.6;m.scale.setScalar(k);
 const lights=[];g.traverse(o=>o.isLight&&lights.push(o));for(const l of lights)l.removeFromParent(); // a new light would make the phone stutter
 return g}
function place(kind,x,z,k){const g=model(kind,x,z,k),b={...batch(g),x,z,r:1.35*k,y0:0,y1:3.8},solid={x,z,r:1.35*k},turning=[];g.traverse(o=>{if(o.isMesh)o.castShadow=false;if(o.userData.spin||o.userData.turn)turning.push({o,y:o.position.y})});
 const s=new T.Mesh(shadeGeo,shade);s.position.set(x,.11,z);s.scale.setScalar(k);if(kind!=='spikes'){S0.add(s);occ.push(b);solids.push(solid)}moving.push(...turning);
 return()=>{S0.remove(g,s);g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});for(const [list,out] of [[occ,[b]],[solids,[solid]],[moving,turning]])for(const v of out){const i=list.indexOf(v);if(i>=0)list.splice(i,1)}}}
// the see-through preview while choosing a spot
function ghost(kind,mat){const g=model(kind,0,0,1);merge(g);const kids=[...g.children];g.clear();for(const o of kids)if(o.isMesh&&!o.userData.ink){o.material=mat;g.add(o)}return g}

/* ---------- moving things ---------- */
// sparks rise from every torch and brazier; each wall keeps its own, so they hide with it
const sparkM=new T.ShaderMaterial({uniforms:{t:clockU,scale:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'uniform float t,scale;varying float a;void main(){float s=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);float k=fract(t*(.5+s*.6)+s);vec3 p=position+vec3(sin(t*2.+s*30.)*.15*k,k*1.4-.5,cos(t*1.7+s*20.)*.15*k);a=1.-k;vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=scale*(.5+s*.6)/-m.z;gl_Position=projectionMatrix*m;}',
 fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(1.,.62,.2,a*(1.-d*1.2));}'});
const cloud=list=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(list.flat(),3));const o=new T.Points(g,sparkM);o.frustumCulled=false;S0.add(o);return o};
const where=([x,,z])=>x<=-10.7?'west':x>=10.7?'east':z<=-27.5?'back':z>=11?'door':'rest';
const clouds={};for(const n of ['west','east','back','door','rest'])clouds[n]=cloud(sparks.filter(p=>where(p)===n));
let clock=0;const moving=[],glows=new Map();
S0.traverse(o=>{if(o.userData.spin||o.userData.turn)moving.push({o,y:o.position.y});
 const m=o.material;if(o.isMesh&&m.isMeshBasicMaterial&&m.color&&(m.color.getHex()===0xff8a2a||m.color.getHex()===0xff9a3a))glows.set(m,m.color.clone())});
function animate(dt){
 for(const {o,y} of moving){o.rotation[o.userData.turn&&o.geometry?'z':'y']+=dt*(o.userData.spin||o.userData.turn);if(o.userData.bob)o.position.y=y+Math.sin(clock*o.userData.bob)*.14}
 let i=0;for(const [m,c] of glows){i++;m.color.copy(c).multiplyScalar(1+Math.sin(clock*9+i*2.1)*.14+Math.sin(clock*23+i)*.08)}
 for(const n in sides)clouds[n].visible=sides[n].k>.5;
 sparkM.uniforms.scale.value=innerHeight*.14}
function fade(b,to,dt){const k=b.k+(to-b.k)*Math.min(1,dt*10);if(Math.abs(k-b.k)<1e-4)return;b.k=Math.abs(k-to)<.01?to:k;
 for(const m of b.mats){const see=b.k<1||m.userData.clear;if(m.transparent!==see){m.transparent=see;m.needsUpdate=true}m.opacity=m.userData.base*b.k;m.visible=b.k>.02}}

function update(dt,cam,hero){clock+=dt;clockU.value=clock;animate(dt);
 for(const p of portals)p.material.map.rotation=-clock*1.2;
 arrows.forEach((a,i)=>a.opacity=.3+.65*Math.max(0,Math.sin(clock*4-i*.7)));
 // a wall hides while the camera is beyond it
 const c=cam.position,out={west:c.x<-10.3,east:c.x>10.3,back:c.z<-26.8,door:c.z>10.8};
 for(const n in sides)fade(sides[n],out[n]?0:1,dt);
 // barrels and chests along that wall turn see-through, so you still know where they are
 for(const n in clutter)fade(clutter[n],out[n]?.22:1,dt);
 // a tall thing turns see-through when it stands between the camera and the hero
 for(const o of occ){let block=false;for(let i=0;i<=20&&!block;i++){const k=i/24,x=c.x+(hero.x-c.x)*k,y=c.y+(1.6-c.y)*k,z=c.z+(hero.z-c.z)*k;block=y>o.y0&&y<o.y1&&Math.hypot(x-o.x,z-o.z)<o.r}fade(o,block?.22:1,dt)}}
return{scene:S0,update,moving,clockU,solids,monster,name:MAP.name,routes:ROUTES,ends:END,route:ROUTES[0],lantern:LP,spots:[...MAP.towers,['spikes',...MAP.spikes]],away,place,ghost,start:MAP.hero,sides,occ};
}
