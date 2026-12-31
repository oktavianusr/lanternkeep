// The Drake Hunter, copied from ../../hero/index.html with fewer triangles and merged pieces. Same look.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {merge} from './merge.js';
import {capeT,rim} from './look.js';

export function makeHero(scene,camera){
const V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a);
const turnTo=a=>Math.atan2(Math.sin(a),Math.cos(a));
let legendary=true,running=false,runK=0,t=0,wingPhase=0,move=null;
/* ---------- painted textures ---------- */
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function vgrad(x,w,h,stops){const g=x.createLinearGradient(0,0,0,h);stops.forEach(([o,c])=>g.addColorStop(o,c));x.fillStyle=g;x.fillRect(0,0,w,h)}
function curl(x,cx,cy,r,dir,lw,col){x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();for(let i=0;i<=40;i++){const t=i/40,a=dir*t*PI*2.6,rr=r*(1-t*.82);const px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
function vine(x,x0,y0,x1,y1,x2,y2,lw,col){x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo(x1,y1,x2,y2);x.stroke()}
const GOLD='#e9bd4e',GOLD2='#fbe39a';
const OPT={w:78,h:104,ex:150,ey:592,my:758,round:2,wide:1.02,chin:.76,mouth:'tiny',blush:'soft',lashes:1};
const makeFace=(lid,gz,mood)=>canvasTex(1024,1024,x=>{const O=mood==='fierce'?{...OPT,tilt:.42,brow:20,bt:11,mouth:'flat'}:OPT,smile=mood==='smile',fierce=mood==='fierce',LA=O.lash||'#3a1a2c';
 x.fillStyle='#ffe4d3';x.fillRect(0,0,1024,1024);x.lineCap='round';x.lineJoin='round';
 const soft=(cx,cy,rx,ry,c,a)=>{x.save();x.translate(cx,cy);x.scale(rx,ry);const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()};
 const fr=x.createLinearGradient(0,340,0,450);fr.addColorStop(0,'rgba(236,150,130,.45)');fr.addColorStop(1,'rgba(236,150,130,0)');x.fillStyle=fr;x.fillRect(0,0,1024,450);
 x.fillStyle='#1f8f73';x.fillRect(0,0,1024,305); /* scalp under the hair */
 const w=O.w,h=O.h;
 for(const s of[-1,1]){const bx=512+s*(O.ex+w*.45),by=O.ey+h+26;if(O.blush==='oval'){x.fillStyle='rgba(255,130,135,.6)';x.beginPath();x.ellipse(bx,by+6,42,24,0,0,7);x.fill()}else{soft(bx,by,72,42,'255,105,115',smile?.6:.45);if(O.blush==='lines'){x.strokeStyle='rgba(235,90,100,.6)';x.lineWidth=5;for(let k=-1;k<2;k++){x.beginPath();x.moveTo(bx+k*18-6,by+10);x.lineTo(bx+k*18+6,by-10);x.stroke()}}}}
 for(const s of[-1,1]){x.save();x.translate(512+s*O.ex,O.ey);x.scale(s,1);const tl=O.tilt||0;
  const up=()=>{x.moveTo(-w,.12*h+tl*h*.35);x.bezierCurveTo(-.9*w,-1.02*h+tl*h*.4,.55*w,-1.3*h,w,-.12*h-tl*h*.45)},low=()=>{x.bezierCurveTo(1.02*w,.72*h,.55*w,h,.05*w,h);x.bezierCurveTo(-.55*w,h,-1.02*w,.75*h,-w,.12*h+tl*h*.35)};
  if(smile||lid>=1){x.strokeStyle=LA;x.lineWidth=O.dot?16:14;x.beginPath();const d=smile?-1:1;x.moveTo(-w*.95,h*(.35-d*0));x.quadraticCurveTo(0,h*.35+d*h*(smile?1:.6),w*.98,h*.3);x.stroke()}
  else if(O.dot){x.fillStyle='#2a1734';x.beginPath();x.ellipse(0,0,w,h,0,0,7);x.fill();soft(0,h*.55,w*.8,h*.4,'150,90,210',.9);x.fillStyle='#fff';x.beginPath();x.ellipse(-s*w*.3,-h*.42,w*.36,h*.25,0,0,7);x.fill();x.beginPath();x.ellipse(s*w*.35,h*.42,w*.16,h*.11,0,0,7);x.fill()}
  else{const L=Math.max(lid,O.lid||0);x.save();x.beginPath();up();low();x.closePath();x.clip();x.fillStyle='#fff';x.fillRect(-w*1.2,-h*1.4,w*2.4,h*2.8);
   const ix=s*gz*w*.16+w*.02,iy=.02*h,rx=w*(O.iris||.76),ry=h*.93;x.beginPath();x.ellipse(ix,iy,rx,ry,0,0,7);x.save();x.clip();
   if(O.flat){x.fillStyle='#8b4fe0';x.fillRect(-w*2,-h*2,w*4,h*4);x.fillStyle='#4a1f96';x.fillRect(-w*2,-h*2,w*4,h*1.95);x.fillStyle='#cfa0ff';x.beginPath();x.ellipse(ix,iy+h*.72,rx*.62,ry*.24,0,0,7);x.fill()}
   else{const g=x.createLinearGradient(0,-h,0,h);g.addColorStop(0,'#220c48');g.addColorStop(.42,'#5b28b4');g.addColorStop(.75,'#a45cf0');g.addColorStop(1,'#f0c2ff');x.fillStyle=g;x.fillRect(-w*2,-h*2,w*4,h*4)}
   x.restore();x.strokeStyle='#260d46';x.lineWidth=7;x.beginPath();x.ellipse(ix,iy,rx,ry,0,0,7);x.stroke();
   x.fillStyle='#160626';x.beginPath();x.ellipse(ix,iy,rx*.4,ry*.42,0,0,7);x.fill();
   x.fillStyle='rgba(50,15,70,.35)';x.fillRect(-w*1.2,-h*1.4,w*2.4,h*.8);
   x.fillStyle='#fff';x.beginPath();x.ellipse(ix-s*rx*.4,iy-ry*.42+(L>.3?h*.35:0),rx*.34,ry*.25,0,0,7);x.fill();x.beginPath();x.ellipse(ix+s*rx*.4,iy+ry*.42,rx*.16,ry*.12,0,0,7);x.fill();
   if(O.star){x.save();x.translate(ix+s*rx*.05,iy+ry*.62);x.fillStyle='#fff3ff';x.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,r=i%2?6:19;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();x.restore()}
   if(L>0){const y=-h*.95+L*h*1.5;x.fillStyle='#ffd9c6';x.fillRect(-w*1.3,-h*1.5,w*2.6,y+h*1.5);x.strokeStyle=LA;x.lineWidth=O.lw||16;x.beginPath();x.moveTo(-w*1.1,y+4);x.quadraticCurveTo(0,y-6,w*1.1,y+2);x.stroke()}
   x.restore();x.strokeStyle=LA;
   if(L<.3){x.lineWidth=O.lw||16;x.beginPath();up();x.stroke();x.lineWidth=(O.lw||16)*.7;x.beginPath();x.moveTo(w*.94,-.2*h-tl*h*.45);x.lineTo(w*1.24,-.36*h-tl*h*.6);x.stroke();if(O.lashes){x.beginPath();x.moveTo(w*.72,-.58*h);x.lineTo(w*1.05,-.8*h);x.stroke()}}
   else{const y=-h*.95+L*h*1.5;x.lineWidth=(O.lw||16)*.7;x.beginPath();x.moveTo(w*.94,y);x.lineTo(w*1.26,y+6);x.stroke()}
   x.lineWidth=5;x.beginPath();x.moveTo(.75*w,.74*h);x.quadraticCurveTo(.45*w,1.0*h,0,1.02*h);x.stroke()}
  const by=-h*1.28-14,ba=(O.brow||0)*(smile?0:1);x.fillStyle='#1f7a64';const bt=O.bt||8;x.beginPath();x.moveTo(-w*.62,by+ba-bt*.7);x.quadraticCurveTo(w*.15,by-20-bt,w*.95,by-ba+4);x.quadraticCurveTo(w*.15,by-20+bt,-w*.62,by+ba+bt*.9);x.fill();x.restore()}
 if(O.nose==='dot'){x.fillStyle='#e29a86';x.beginPath();x.ellipse(512,O.my-52,6,5,0,0,7);x.fill()}if(O.nose==='tick'){x.strokeStyle='#d98a76';x.lineWidth=6;x.beginPath();x.moveTo(516,O.my-66);x.lineTo(507,O.my-50);x.lineTo(517,O.my-48);x.stroke()}
 const Y=O.my,ink='#8f2f3c';x.strokeStyle=ink;x.lineWidth=7;
 if(smile){x.fillStyle=ink;x.beginPath();if(O.mouth==='cat'){x.moveTo(470,Y-8);x.quadraticCurveTo(490,Y+12,512,Y-4);x.quadraticCurveTo(534,Y+12,554,Y-8);x.quadraticCurveTo(545,Y+48,512,Y+48);x.quadraticCurveTo(479,Y+48,470,Y-8)}else{x.moveTo(466,Y-10);x.quadraticCurveTo(512,Y+4,558,Y-10);x.quadraticCurveTo(552,Y+50,512,Y+50);x.quadraticCurveTo(472,Y+50,466,Y-10)}x.fill();x.save();x.clip();x.fillStyle='#ff8f97';x.beginPath();x.ellipse(512,Y+48,32,20,0,0,7);x.fill();if(O.mouth==='fang'){x.fillStyle='#fff';x.beginPath();x.moveTo(530,Y-10);x.lineTo(552,Y-12);x.lineTo(542,Y+16);x.fill()}x.restore()}
 else if(O.mouth==='cat'){x.beginPath();x.moveTo(476,Y-6);x.quadraticCurveTo(494,Y+18,512,Y-3);x.quadraticCurveTo(530,Y+18,548,Y-6);x.stroke()}
 else if(O.mouth==='flat'){x.beginPath();x.moveTo(488,Y);x.lineTo(536,Y-2);x.stroke()}
 else if(O.mouth==='fang'){x.beginPath();x.moveTo(470,Y);x.quadraticCurveTo(520,Y+18,564,Y-14);x.stroke();x.fillStyle='#fff';x.strokeStyle=ink;x.lineWidth=4;x.beginPath();x.moveTo(530,Y+3);x.lineTo(550,Y-4);x.lineTo(543,Y+20);x.closePath();x.fill();x.stroke()}
 else if(O.mouth==='open'){x.fillStyle=ink;x.beginPath();x.moveTo(486,Y-4);x.quadraticCurveTo(512,Y+4,538,Y-4);x.quadraticCurveTo(530,Y+28,512,Y+28);x.quadraticCurveTo(494,Y+28,486,Y-4);x.fill();x.fillStyle='#ff8f97';x.beginPath();x.ellipse(512,Y+20,12,6,0,0,7);x.fill()}
 else{x.beginPath();x.moveTo(488,Y-4);x.quadraticCurveTo(512,Y+14,536,Y-4);x.stroke()}});
const FACES={};for(const [k,a] of Object.entries({calm:[0,0,'calm'],left:[0,-1,'calm'],right:[0,1,'calm'],half:[.55,0,'calm'],shut:[1,0,'calm'],smile:[0,0,'smile'],happy:[1,0,'smile'],fierce:[0,0,'fierce']}))FACES[k]=makeFace(...a);
const face=FACES.calm;
const hairT=canvasTex(128,512,(x,w,h)=>{vgrad(x,w,h,[[0,'#12695a'],[.22,'#26a887'],[.36,'#a4f5d8'],[.46,'#35c8a0'],[.8,'#1d9078'],[1,'#0f5e56']]);for(let i=0;i<34;i++){x.strokeStyle=i%3?'rgba(8,60,50,.35)':'rgba(210,255,235,.35)';x.lineWidth=1.5+Math.random()*2;const sx=Math.random()*w,y=Math.random()*h*.7;x.beginPath();x.moveTo(sx,y);x.quadraticCurveTo(sx+8,y+90,sx+2,y+180);x.stroke()}});
const scales=(x,w,h,col)=>{x.strokeStyle=col;x.lineWidth=3;for(let j=0,y=0;y<h;y+=28,j++)for(let i=(j%2)*19;i<w;i+=38){x.beginPath();x.arc(i,y,19,.15,PI-.15);x.stroke()}};
function diamond(x,cx,cy,r,col){x.fillStyle=col;x.beginPath();x.moveTo(cx,cy-r);x.lineTo(cx+r*.6,cy);x.lineTo(cx,cy+r);x.lineTo(cx-r*.6,cy);x.fill()}
function leafy(x,cx,cy,a,l,col){x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle=col;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l*.5,-l*.42,l,0);x.quadraticCurveTo(l*.5,l*.18,0,0);x.fill();x.restore()}
const robeTex=(base,dark,gold,hi,inner)=>canvasTex(2048,1024,(x,w,h)=>{vgrad(x,w,h,[[0,base],[1,dark]]);scales(x,w,h,'rgba(255,255,255,.04)');
 for(let i=0;i<12;i++){const cx=i*w/12+w/24,g=x.createLinearGradient(cx-85,0,cx+85,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.3,'rgba(255,255,255,.13)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(.8,'rgba(0,0,0,.34)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(cx-85,h*.3,170,h*.7)}
 const line=(y,t,c)=>{x.fillStyle=c;x.fillRect(0,y,w,t)};line(h-26,26,gold);line(h-24,5,hi);line(h-52,9,gold);line(h-150,7,gold);
 for(let i=0;i<w;i+=128){curl(x,i+34,h-101,30,1,9,gold);curl(x,i+98,h-101,30,-1,9,gold);diamond(x,i+66,h-101,28,hi);diamond(x,i+2,h-101,16,gold)}
 for(const cx of[340,760,1288,1708]){const s=cx<1024?1:-1;vine(x,cx,h-160,cx+s*120,h-360,cx+s*10,h-600,12,gold);vine(x,cx,h-160,cx+s*114,h-360,cx+s*6,h-600,4,hi);curl(x,cx+s*46,h-606,48,s,10,gold);curl(x,cx-s*30,h-380,40,-s,9,gold);curl(x,cx+s*96,h-270,34,s,8,gold);
  for(const [dx,dy,a] of[[40,-230,-1],[66,-330,-.4],[60,-440,-2.2],[30,-520,-1.2],[-4,-290,-2.6]])leafy(x,cx+s*dx,h+dy,s>0?a:PI-a,54,gold);diamond(x,cx-s*4,h-690,34,hi)}
 for(const cx of[0,w]){x.fillStyle=inner;x.beginPath();x.moveTo(cx,230);x.lineTo(cx-104,h);x.lineTo(cx+104,h);x.fill();for(const s of[-1,1]){vine(x,cx,230,cx+s*66,600,cx+s*112,h,18,gold);vine(x,cx,230,cx+s*60,600,cx+s*104,h,5,hi);for(let k=1;k<5;k++)curl(x,cx+s*(30+k*25),300+k*148,24,s,7,gold)}for(let k=0;k<4;k++)diamond(x,cx,470+k*130,30,hi)}});
const hoodTex=(base,dark,gold,hi)=>canvasTex(2048,1024,(x,w,h)=>{vgrad(x,w,h,[[0,base],[1,dark]]);scales(x,w,h,'rgba(255,255,255,.045)');
 x.fillStyle=gold;x.fillRect(0,0,w,34);x.fillStyle=hi;x.fillRect(0,8,w,6);x.fillStyle=gold;x.fillRect(0,74,w,9);for(let i=0;i<w;i+=64)diamond(x,i+32,55,13,hi);
 for(let i=0;i<8;i++){const cx=i*256+128,s=i%2?1:-1;curl(x,cx,300,84,s,17,gold);curl(x,cx,300,70,s,4,hi);vine(x,cx+s*84,300,cx+s*150,180,cx+s*40,140,14,gold);vine(x,cx-s*70,350,cx-s*10,500,cx+s*90,470,12,gold);curl(x,cx+s*96,500,34,-s,10,gold);leafy(x,cx-s*56,370,s>0?2.2:.9,86,gold);leafy(x,cx+s*30,420,s>0?1:2.1,66,gold);diamond(x,cx+s*128,330,30,hi)}
 const g=x.createLinearGradient(0,84,0,280);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,84,w,196)});
const L=(o)=>new T.MeshLambertMaterial(o);
const skinM=L({map:face,color:'#4f4846',emissive:'#fff8f4',emissiveMap:face,emissiveIntensity:.86}),handM=L({color:'#ffd9bd',emissive:'#6a4232',emissiveIntensity:.45});
const C={ /* recoloured by tier */
 cloth:L({side:T.DoubleSide}),hood:L({side:T.DoubleSide}),cape:L({color:'#8e2440',side:T.DoubleSide,emissive:'#000'}),
 trim:L({color:GOLD,emissive:'#3a2600'}),dark:L({color:'#2a1a3e'}),leather:L({color:'#5a3a2e'}),bone:L({color:'#efe4c6'}),
 hair:L({color:'#2fc19a',emissive:'#0a3a2e'}),fur:L({color:'#f4eee6',emissive:'#333'}),gem:new T.MeshBasicMaterial({color:'#ffffff'}),
 rail:L({color:'#1d4a55',emissive:'#000'}),wing:L({color:'#2a6f7e',side:T.DoubleSide,emissive:'#000'}),horn:L({color:'#efe4c6',emissive:'#000'}),crack:new T.MeshBasicMaterial({color:'#e39bff'})};
const OL=new T.MeshBasicMaterial({color:'#2a1428',side:T.BackSide});OL.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*0.009;')};
function mesh(g,m,par,p,ol=true){const o=new T.Mesh(g,m);if(p)o.position.copy(p);if(ol)o.add(new T.Mesh(g,OL));par.add(o);return o}
const sph=(r,m,par,p,s,ol)=>{const o=mesh(new T.SphereGeometry(r,...(r<.06?[12,8]:r<.15?[18,12]:[28,18])),m,par,p,ol);if(s)o.scale.set(...s);return o};
function aim(o,a,b){const d=b.clone().sub(a);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
function rod(a,b,r0,r1,m,par,ol){const o=mesh(new T.CylinderGeometry(r1,r0,a.distanceTo(b),r0<.03?7:10),m,par,null,ol);aim(o,a,b);return o}
function horn(pts,r,m,par){const c=new T.CatmullRomCurve3(pts),n=14;for(let i=0;i<n;i++){const a=c.getPoint(i/n),b=c.getPoint((i+1)/n);rod(a,b,r*(1-i/(n+.6)),r*(1-(i+1)/(n+.6)),m,par,false)}}
const tube=(pts,r,m,par)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),Math.min(72,Math.max(20,(pts.length-1)*8)),r,6),m,par,null,false);
const ring=(r,t,m,par,p,rx=PI/2)=>{const o=mesh(new T.TorusGeometry(r,t,...(r<.15?[6,20]:[8,36])),m,par,p,false);o.rotation.x=rx;return o};
function shapeMesh(pts,m,par,th=.02){const s=new T.Shape();s.moveTo(...pts[0]);for(const p of pts.slice(1))p.length===4?s.quadraticCurveTo(...p):s.lineTo(...p);const g=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:1,curveSegments:8});g.translate(0,0,-th/2);return mesh(g,m,par)}

/* ---------- hero ---------- */
const hero=new T.Group();scene.add(hero);const body=new T.Group();hero.add(body);
/* boots */
const boots=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.13,0,.05);hero.add(g);mesh(new RoundedBoxGeometry(.19,.15,.31,2,.07),C.leather,g,V(0,.085,.02));mesh(new RoundedBoxGeometry(.2,.05,.32,2,.02),C.dark,g,V(0,.025,.02),false);ring(.092,.026,C.trim,g,V(0,.165,0));sph(.03,C.trim,g,V(0,.1,.18),[1,1,.6],false);return g});
/* robe with soft folds */
const rg=new T.LatheGeometry([[.45,.11],[.4,.2],[.32,.4],[.25,.62],[.2,.82],[.185,.92],[.2,1.02],[.19,1.14],[.11,1.23]].map(p=>new T.Vector2(...p)),72);
{const p=rg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(x,z),k=1+Math.cos(a*12)*.075*Math.max(0,(.85-y)/.75);p.setXYZ(i,x*k,y,z*k)}rg.computeVertexNormals()}
const robeMesh=mesh(rg,C.cloth,body,null,false);
const hem=tube(Array.from({length:49},(_,i)=>{const a=i/48*PI*2,r=.452*(1+Math.cos(a*12)*.072);return V(Math.sin(a)*r,.112,Math.cos(a)*r)}),.014,C.trim,body);
mesh(new T.CylinderGeometry(.2,.13,.24,28),C.dark,body,V(0,1.31,-.07),false);
/* belt, sash tails, pouch, strap */
ring(.196,.04,C.leather,body,V(0,.9,0));ring(.2,.012,C.trim,body,V(0,.945,0));mesh(new RoundedBoxGeometry(.13,.12,.05,2,.03),C.trim,body,V(0,.9,.228));sph(.034,C.gem,body,V(0,.9,.262),[1,1.15,.5],false);
for(const s of[-1,1]){const t=shapeMesh([[0,0],[s*.09,-.02],[s*.14,-.3],[s*.085,-.27],[s*.05,-.34]],C.cape,body,.016);t.position.set(s*.08,.87,.23);t.rotation.x=-.3}
mesh(new RoundedBoxGeometry(.12,.14,.085,2,.035),C.leather,body,V(.22,.82,.09)).rotation.y=1.15;sph(.025,C.trim,body,V(.268,.83,.11),null,false);
tube([V(-.16,1.16,.11),V(0,1.04,.215),V(.17,.93,.12)],.018,C.leather,body);
/* capelet with a pointed front, layered shoulder scales */
const cl=new T.LatheGeometry([[.36,.99],[.31,1.07],[.22,1.17],[.11,1.25]].map(p=>new T.Vector2(...p)),48);
{const p=cl.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i);if(y<1.0){const a=Math.atan2(x,z);p.setY(i,y-Math.pow(Math.max(0,Math.cos(a)),8)*.09+Math.abs(Math.sin(a*8))*.018)}}cl.computeVertexNormals()}
mesh(cl,C.hood,body,null,false);
sph(.048,C.trim,body,V(0,1.07,.3),[1,1,.6]);sph(.03,C.gem,body,V(0,1.07,.332),[1,1,.5],false);
for(const s of[-1,1])for(let i=0;i<3;i++){const g=new T.Group();g.position.set(s*(.235+i*.05),1.165-i*.052,-.01);g.rotation.z=-s*(.45+i*.22);body.add(g);const r=.125-i*.02;sph(r,i===0?C.trim:C.dark,g,null,[1,.52,1.12]);ring(r*.98,.011,C.trim,g,V(0,0,0)).scale.set(1,1.12,1)}
/* arms that follow the crossbow */
const unit=(r0,r1)=>new T.CylinderGeometry(r1,r0,1,14);
const arms=[1,-1].map(s=>{const up=mesh(unit(.07,.085),C.cloth,body,null,false),low=mesh(unit(.082,.108),C.cloth,body,null,false),elbow=sph(.084,C.cloth,body,null,null,false);
 const c=new T.Group();body.add(c);const fur=new T.TorusGeometry(.082,.038,8,24);{const p=fur.attributes.position;for(let i=0;i<p.count;i++){const k=1+(Math.sin(i*12.9898)*43758.5453%1)*.09;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}fur.computeVertexNormals()}
 const f=mesh(fur,C.fur,c,null,false);f.rotation.x=PI/2;ring(.108,.012,C.trim,c,V(0,-.06,0));sph(.074,handM,c,V(0,.085,0),[1,1.15,.9]);sph(.034,handM,c,V(-s*.055,.07,.03),[1,1.3,1]);sph(.018,C.gem,c,V(0,.09,.064),null,false);
 return {s,up,low,elbow,c}});
function span(o,a,b){aim(o,a,b);o.scale.y=a.distanceTo(b)}
/* robe radius at a height, so arms stay outside the cloth */
const ROBE=[[.11,.46],[.2,.42],[.4,.345],[.62,.265],[.82,.21],[.92,.2],[1.02,.2]];
function robeR(y){if(y<=.11)return .46;if(y>=1.02)return .1;for(let i=1;i<ROBE.length;i++)if(y<ROBE[i][0]){const a=ROBE[i-1],b=ROBE[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return .2}
const armClear=[9,9];
function poseArms(){const grips=[V(-.01,-.13,-.02),V(.262,-.142,.19)];
 for(let n=0;n<5;n++){bow.updateMatrix();for(const g of grips){const h=g.clone().applyMatrix4(bow.matrix),miss=robeR(h.y)+.12-Math.hypot(h.x,h.z);if(miss>0)bow.position.z+=miss*1.1}}bow.updateMatrix();arms.forEach((a,i)=>{const sh=V(a.s*.2,1.12,0),hd=grips[a.s<0?0:1].clone().applyMatrix4(bow.matrix);
 const el=sh.clone().lerp(hd,.5).add(V(a.s*(a.s<0?.3:.13),-.06,-.02)),q=V(0,0,0);
 for(let n=0;n<6;n++)for(const k of[0,.2,.4,.6,.8]){q.copy(el).lerp(hd,k);const r=Math.hypot(q.x,q.z)||.01,miss=robeR(q.y)+.105-r;if(miss>0){const w=miss/(r*Math.max(.3,1-k));el.x+=q.x*w;el.z+=q.z*w}}
 armClear[i]=9;for(let k=0;k<=1;k+=.1){q.copy(el).lerp(hd,k);armClear[i]=Math.min(armClear[i],Math.hypot(q.x,q.z)-robeR(q.y)-.08)}
 const d=hd.clone().sub(el).normalize(),wrist=hd.clone().addScaledVector(d,-.085);span(a.up,sh,el);span(a.low,el,wrist);a.elbow.position.copy(el);a.c.position.copy(wrist);a.c.quaternion.setFromUnitVectors(V(0,1,0),d)})}
/* head with fuller cheeks and a small nose */
const head=new T.Group();head.position.set(0,1.64,.02);body.add(head);
/* head built from a human front outline and side profile: [height, half width, front, back] */
const HEAD=[[-.4,0,.2,.2],[-.392,.066,.252,.12],[-.37,.12,.29,.03],[-.33,.174,.306,-.06],[-.285,.226,.297,-.13],[-.24,.267,.302,-.19],[-.18,.306,.308,-.25],[-.1,.334,.316,-.3],[0,.35,.324,-.34],[.1,.362,.338,-.355],[.2,.342,.33,-.33],[.28,.29,.285,-.275],[.34,.205,.2,-.19],[.375,.1,.1,-.1],[.385,0,0,0]];
const HC=[1,2,3].map(k=>new T.CatmullRomCurve3(HEAD.map((r,i)=>V(i,r[k],0))));const HY=new T.CatmullRomCurve3(HEAD.map((r,i)=>V(i,r[0],0)));
const sg=new T.BufferGeometry();
{const R=52,S=64,pos=[],uv=[],idx=[],G=(d,w)=>Math.exp(-d*d/(w*w));
 for(let i=0;i<=R;i++){const t=i/R,y=HY.getPoint(t).y,w=y<0?.35*OPT.wide*Math.sqrt(Math.max(0,1-Math.pow(-y/.4,OPT.round))):Math.max(0,HC[0].getPoint(t).y)*(1+(OPT.wide-1)*Math.max(0,1-y/.2)),F=HC[1].getPoint(t).y,B=HC[2].getPoint(t).y,c=(F+B)/2;
  for(let j=0;j<=S;j++){const a=j/S*PI*2,sn=Math.sin(a),cs=Math.cos(a);let X=w*sn,Z=cs>0?c+(F-c)*Math.pow(cs,.82):c+(B-c)*-cs;const f=Math.max(0,cs);
   Z+=f*(G(X,.02+Math.max(0,-.06-y)*.1)*(OPT.bump||0)*(.03*G(y+.15,.03)));      /* nose tip and bridge */
   Z+=f*G(X,.05)*0;            /* lips */
   for(const s of[-1,1])Z+=f*(.014*G(X-s*.17,.1)*G(y+.18,.08)); /* sockets, cheeks */
   const yy=y<-.1?-.1+(y+.1)*OPT.chin:y;pos.push(X,yy,Z);uv.push(.5+X/.9,.5+y/.9)}}
 for(let i=0;i<R;i++)for(let j=0;j<S;j++){const a=i*(S+1)+j,b=a+S+1;idx.push(a,a+1,b,b,a+1,b+1)}
 sg.setAttribute('position',new T.Float32BufferAttribute(pos,3));sg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));sg.setIndex(idx);sg.computeVertexNormals();
 /* close the shading seam at the back */
 const n=sg.attributes.normal;for(let i=0;i<=R;i++){const a=i*(S+1),b=a+S;for(const q of['X','Y','Z']){const m=(n['get'+q](a)+n['get'+q](b))/2;n['set'+q](a,m);n['set'+q](b,m)}}}
const skull=mesh(sg,skinM,head,null,false);skull.receiveShadow=false;skull.castShadow=false;
/* neck: planted in the collar, its top always follows the head, which turns from there */
const neckM=L({color:'#84695c',emissive:'#ffd6be',emissiveIntensity:.56}),neck=mesh(new T.CylinderGeometry(.105,.115,1,28),neckM,body,null,false),NECK=V(0,-.27,0),neckBase=V(0,1.17,-.02);
function poseHead(y){head.position.set(0,0,0).sub(NECK.clone().applyEuler(head.rotation)).add(NECK).add(V(0,y,.02));const top=NECK.clone().add(V(0,y+.06,.02));span(neck,neckBase,top)}
/* hair: shaded locks */
const hairM=L({map:hairT,side:T.DoubleSide,emissive:'#0c4034',emissiveIntensity:.5});
function lock(pts,wid,th=.035){const c=new T.CatmullRomCurve3(pts),N=14,R=7,pos=[],uv=[],idx=[];for(let i=0;i<=N;i++){const t=i/N,q=c.getPoint(t),tg=c.getTangent(t),out=q.clone().setY(q.y*.4).normalize(),side=tg.clone().cross(out).normalize(),nor=side.clone().cross(tg).normalize();
  const k=Math.pow(Math.sin(PI*(.2+t*.8)),.95);for(let j=0;j<=R;j++){const a=j/R*PI*2,pt=q.clone().addScaledVector(side,Math.cos(a)*wid*k).addScaledVector(nor,Math.sin(a)*th*k);pos.push(pt.x,pt.y,pt.z);uv.push(j/R,1-t)}}
 for(let i=0;i<N;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(g,hairM,head,null,false)}
const on=(az,el,r)=>V(Math.sin(az)*Math.cos(el)*r,Math.sin(el)*r,Math.cos(az)*Math.cos(el)*r*.98);
mesh(new T.SphereGeometry(.402,32,16,0,PI*2,0,PI*.53),hairM,head,null,false).rotation.x=-.6;
for(const [a0,a1,e1,w,r] of [[-.25,-1.12,-.1,.085,.4],[-.2,-.86,.1,.08,.412],[-.12,-.6,.2,.078,.42],[-.05,-.36,.16,.07,.424],[.02,-.14,.24,.066,.426],[.08,.07,.05,.055,.43],[.14,.28,.22,.07,.424],[.22,.52,.17,.078,.42],[.3,.8,.12,.08,.412],[.36,1.1,-.1,.085,.4]])
 lock([on(a0,1.25,.4),on(a0*.4+a1*.6,.85,r+.01),on(a1*.95,(e1+.62)/2,r+.006),on(a1*1.02,e1,r-.012)],w,.03);
const sway=[];
for(const s of[-1,1]){const n=head.children.length;lock([on(s*.85,.75,.4),on(s*1.02,.15,.425),on(s*.92,-.42,.43),on(s*.72,-.78,.46),on(s*.8,-1.02,.5)],.075);lock([on(s*1.15,.6,.39),on(s*1.25,0,.41),on(s*1.15,-.55,.42),on(s*1.3,-.82,.44)],.07);sway.push(...head.children.slice(n))}
const cloths=[rg,hem&&hem.geometry].filter(Boolean).map(g=>({g,b:g.attributes.position.array.slice()}));
/* hood: wraps the face, soft peak, open at the throat */
const gam=b=>PI*(.325-.055*Math.pow(Math.max(0,Math.cos(b)),6)+.2*Math.pow(Math.max(0,-Math.cos(b)),2));
function hoodPoint(n){const p=n.clone().multiplyScalar(.478);p.x*=1.07*(1-Math.max(0,-n.y)*.14);const lip=Math.max(0,(n.z-.3)/.4);p.multiplyScalar(1+lip*.03);p.z+=Math.pow(Math.max(0,n.y),3)*lip*.09;
 p.addScaledVector(V(0,-.02,-.1),Math.pow(Math.max(0,n.dot(V(0,.3,-.95).normalize())),5));p.y-=Math.max(0,-n.z)*Math.max(0,n.y)*.05;if(p.y<-.34)p.y=-.34+(p.y+.34)*.15;return p}
const hdir=(b,g)=>V(Math.sin(b)*Math.sin(g),Math.cos(b)*Math.sin(g),Math.cos(g));
const hg=new T.PlaneGeometry(1,1,56,28);
{const p=hg.attributes.position,uv=hg.attributes.uv;for(let i=0;i<p.count;i++){const u=uv.getX(i),s=1-uv.getY(i),b=u*PI*2,g0=gam(b),q=hoodPoint(hdir(b,g0+s*(PI-g0)));p.setXYZ(i,q.x,q.y,q.z)}hg.computeVertexNormals()}
C.hood.side=T.DoubleSide;mesh(hg,C.hood,head,V(0,.015,-.015),false);
const rimPts=Array.from({length:73},(_,i)=>{const b=i/72*PI*2;return hoodPoint(hdir(b,gam(b))).add(V(0,.015,-.015))});
tube(rimPts,.017,C.trim,head);
const peak=rimPts[0];sph(.042,C.trim,head,V(0,peak.y-.01,peak.z+.012),[1,1.3,.55]);sph(.027,C.gem,head,V(0,peak.y-.01,peak.z+.038),[1,1.4,.5],false);
/* dragon horns growing from the hood */
for(const s of[-1,1]){horn([V(s*.36,.3,.03),V(s*.6,.43,-.02),V(s*.66,.68,-.1),V(s*.53,.9,-.14)],.095,C.horn,head);horn([V(s*.45,.13,-.1),V(s*.64,.13,-.22),V(s*.73,.25,-.36)],.05,C.horn,head);ring(.092,.018,C.trim,head,V(s*.42,.33,.02),PI/2).rotation.z=s*1.0;
 for(const [a,b,c,r] of [[.57,.43,-.02,.066],[.63,.58,-.07,.052]])ring(r,.009,C.trim,head,V(s*a,b,c)).rotation.z=-s*.25}
for(let i=0;i<4;i++){const d=V(0,Math.cos(.35+i*.42),-Math.sin(.35+i*.42));const q=hoodPoint(d);const m=mesh(new T.ConeGeometry(.045-i*.006,.13,8),C.bone,head,q.clone().addScaledVector(d,.04),false);m.quaternion.setFromUnitVectors(V(0,1,0),d)}
/* cape */
const cg=new T.PlaneGeometry(1,1,20,24),base=[];
{const p=cg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),d=.5-p.getY(i);const tear=d>.98?Math.abs(Math.sin(x*22))*.12:0;const v=V(x*(.32+d*.68),1.13-d*1.0+tear,-.22-d*.34-Math.cos(x*3.1)*.06-Math.sin(x*25)*.022*d);p.setXYZ(i,v.x,v.y,v.z);base.push(v.clone())}cg.computeVertexNormals()}
const capeMesh=mesh(cg,C.cape,body,null,false);
const edgeAt=(s,d)=>V(s*.5*(.32+d*.68),1.13-d,-.22-d*.34);
for(const s of[-1,1])tube([0,.25,.5,.75,.99].map(d=>edgeAt(s,d)),.016,C.trim,body);
/* wyrm maw crossbow (points +z): one dragon head, one pair of ribbed wings */
const bow=new T.Group();bow.position.set(.4,.82,.26);body.add(bow);
const wy=new T.Group();wy.scale.setScalar(.84);bow.add(wy);
const box=(w,h,d,m,p,rx=0)=>{const o=mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.34),m,wy,p);o.rotation.x=rx;return o};
const fang=(x,y,z,l,r,up)=>{const c=mesh(new T.ConeGeometry(r,l,8),C.bone,wy,V(x,y,z),false);c.rotation.x=up?0:PI;return c};
/* stock and grip */
box(.09,.26,.12,C.leather,V(0,-.14,0),.3);ring(.06,.012,C.trim,wy,V(0,-.24,-.03),PI/2);
box(.17,.19,.3,C.rail,V(0,0,-.4));box(.13,.27,.13,C.dark,V(0,-.04,-.57));box(.2,.16,.76,C.rail,V(0,.04,.03));
box(.215,.03,.62,C.trim,V(0,.125,0));box(.215,.03,.62,C.trim,V(0,-.045,.03));
for(let i=0;i<5;i++){const c=mesh(new T.ConeGeometry(.04,.13,6),C.bone,wy,V(0,.18,-.44+i*.14),false);c.rotation.x=-.65}
/* ribbed wings with gold bones and claws */
for(const s of[-1,1]){const w=shapeMesh([[s*.08,.12],[s*.55,.14,s*.8,-.34],[s*.64,-.2,s*.52,-.34],[s*.45,-.14,s*.32,-.26],[s*.24,-.07,s*.08,-.12]],C.wing,wy,.035);w.rotation.x=PI/2;w.position.set(0,.06,.36);
 horn([V(s*.08,.09,.47),V(s*.45,.11,.47),V(s*.8,.09,.02)],.055,C.trim,wy);
 for(const [x,z] of[[.52,.02],[.32,.1]])rod(V(s*.3,.08,.45),V(s*x,.07,z),.014,.008,C.trim,wy,false);
 horn([V(s*.5,.11,.45),V(s*.58,.16,.52),V(s*.57,.15,.62)],.026,C.bone,wy);sph(.038,C.gem,wy,V(s*.45,.13,.47),null,false);
 rod(V(s*.79,.09,.03),V(0,.14,-.24),.006,.006,C.fur,wy,false)}
/* dragon head: brow, upper snout, open lower jaw */
box(.34,.2,.3,C.rail,V(0,.1,.52));box(.27,.12,.27,C.dark,V(0,.14,.76),.08);box(.2,.08,.14,C.dark,V(0,.12,.92),.14);
box(.23,.075,.42,C.rail,V(0,-.11,.7),.3);box(.25,.03,.36,C.trim,V(0,-.153,.67),.3);
box(.1,.035,.3,C.trim,V(0,.215,.62),.08);
for(const s of[-1,1]){sph(.05,C.gem,wy,V(s*.165,.16,.62),[.7,1,1.2],false);
 horn([V(s*.13,.21,.66),V(s*.19,.24,.56),V(s*.2,.2,.46)],.03,C.trim,wy);
 horn([V(s*.1,.19,.48),V(s*.19,.33,.36),V(s*.23,.42,.14)],.055,C.bone,wy);horn([V(s*.15,.08,.46),V(s*.25,.1,.32),V(s*.3,.17,.18)],.032,C.bone,wy);
 sph(.022,C.crack,wy,V(s*.055,.165,.98),null,false);
 for(const [z,l] of[[.68,.09],[.79,.07],[.9,.12]])fang(s*.085,.08-(z>.85?.02:0)-l*.25,z,l,.024,false);
 for(const [z,l] of[[.66,.07],[.77,.09]])fang(s*.078,-.095-(z-.66)*.3+l*.3,z,l,.021,true);fang(s*.072,-.135,.88,.12,.025,true)}
/* one loaded bolt held in the jaws */
rod(V(0,.005,-.14),V(0,.005,.9),.016,.016,C.bone,wy,false);{const h=mesh(new T.ConeGeometry(.055,.19,8),C.crack,wy,V(0,.005,.99),false);h.rotation.x=PI/2}
/* a side handle under the wing, so the left hand shows */
rod(V(.08,-.02,.24),V(.31,-.07,.24),.028,.028,C.rail,wy);rod(V(.31,-.05,.24),V(.31,-.27,.24),.034,.03,C.leather,wy);
sph(.042,C.trim,wy,V(.31,-.285,.24),null,false);
for(let i=0;i<4;i++)sph(.03,handM,wy,V(.318,-.11-i*.042,.272),[1.7,.85,.95]);
const tips=[];{const tip=new T.Object3D();tip.position.set(0,.005,1.06);wy.add(tip);tips.push(tip)}
const veins=new T.Group();wy.add(veins);
for(const s of[-1,1]){tube([V(s*.105,.07,-.3),V(s*.112,.1,-.05),V(s*.108,.02,.18),V(s*.115,.06,.38)],.008,C.crack,veins);tube([V(s*.175,.06,.42),V(s*.18,.1,.54),V(s*.14,.09,.68)],.008,C.crack,veins)}

/* ---------- black dragon flame ---------- */
const flameU={t:{value:0}};
const noise=`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
const fireColour=`vec3 rim=mix(vec3(.95,.62,1.),vec3(.45,.07,.86),smoothstep(0.,.13,d));vec3 col=mix(rim,vec3(.035,.0,.075),smoothstep(.11,.34,d));`;
/* one continuous sheet of fire along a line, rising in world space */
const ribbons=[];
function ribbon(par,pts,h,seed,group){const curve=new T.CatmullRomCurve3(pts),N=56,local=curve.getSpacedPoints(N),g=new T.PlaneGeometry(1,1,N,1),len=curve.getLength();
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{t:flameU.t,seed:{value:seed},len:{value:len}},transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float t,seed,len;varying vec2 u;${noise}
  void main(){float s=u.x*len*7.,y=u.y;
   float w=(n(vec2(s*.55+seed,y*2.-t*2.4))-.5)*1.1*y;float x=s+w;
   float tongue=.3+.7*pow(n(vec2(x*1.15-t*.9+seed,t*1.3)),1.3);
   float k=n(vec2(x*2.4,y*4.-t*4.6))*.65+n(vec2(x*5.,y*9.-t*7.))*.35;
   float ends=smoothstep(0.,.1,u.x)*smoothstep(0.,.1,1.-u.x);
   float d=(tongue*(.45+.55*ends)-y)*.62+(k-.55)*(.18+.55*y);
   if(d<0.)discard;${fireColour}
   gl_FragColor=vec4(col,smoothstep(0.,.04,d)*(1.-smoothstep(.7,1.,y))*.94);}`}));
 m.frustumCulled=false;m.renderOrder=3;scene.add(m);ribbons.push({m,par,local,h,group,N})}
function updateRibbons(){const v=V(0,0,0);for(const r of ribbons){const p=r.m.geometry.attributes.position;for(let i=0;i<=r.N;i++){v.copy(r.local[i]);r.par.localToWorld(v);p.setXYZ(i,v.x,v.y+r.h*hero.scale.y,v.z);p.setXYZ(i+r.N+1,v.x,v.y-.035*hero.scale.y,v.z)}p.needsUpdate=true}}
ribbon(wy,[V(-.8,.09,.02),V(-.5,.11,.44),V(-.16,.1,.48),V(0,.16,.3),V(.16,.1,.48),V(.5,.11,.44),V(.8,.09,.02)],.21,3.1);
ribbon(wy,[V(0,.2,.5),V(0,.24,.7),V(0,.17,.94)],.11,9.4);
ribbon(wy,[V(0,.17,-.45),V(0,.18,-.15),V(0,.17,.12)],.2,5.7);
ribbon(body,Array.from({length:9},(_,i)=>{const x=i/8-.5;return V(x*1.0,.19,-.57-Math.cos(x*3.1)*.06)}),.42,2.2);
for(const s of[-1,1])ribbon(body,[.3,.55,.78,.98].map(d=>edgeAt(s,d)),.24,s*5.1);

/* ---------- back accessories ---------- */
const wingRoot=new T.Group();wingRoot.position.set(0,1.02,-.3);body.add(wingRoot);
const painted=(a,b)=>L({map:canvasTex(64,256,(x,w,h)=>vgrad(x,w,h,[[0,a],[1,b]])),side:T.DoubleSide,emissive:'#111'});
function leaf(par,len,wid,m,ang,z=0){const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(len*.35,wid,len,0);s.quadraticCurveTo(len*.55,-wid*.8,0,0);const g=new T.ShapeGeometry(s,10);const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,.5,1-p.getX(i)/len);const o=mesh(g,m,par,V(0,0,z),false);o.rotation.z=ang;
 tube([V(0,0,0),V(len*.35,wid*.5,0),V(len,0,0)],.008,C.trim,o);return o}
const WINGS={
 'Drake wings':g=>{shapeMesh([[0,0],[.2,.55,.95,.62],[.76,.4,.92,.16],[.66,.18,.62,-.08],[.44,.02,.34,-.22],[.22,-.06,0,-.12]],painted('#8b45c9','#2a1050'),g,.012);horn([V(0,0,0),V(.34,.52,0),V(.96,.63,0)],.04,C.trim,g);for(const e of[[.9,.17],[.62,-.07],[.34,-.21]])tube([V(.34,.46,0),V((.34+e[0])/2+.04,(.46+e[1])/2,0),V(...e,0)],.014,C.trim,g)},
 'Raven plumes':g=>{const a=painted('#8fb8c8','#16323f'),b=painted('#f3ead8','#b79b72');for(let i=0;i<7;i++)leaf(g,.9-i*.07,.12,a,.85-i*.26,-i*.004);for(let i=0;i<5;i++)leaf(g,.45-i*.03,.09,b,.55-i*.26,.02);sph(.07,C.trim,g,V(.02,0,.03))},
 'Frost crystals':g=>{const m=new T.MeshPhongMaterial({color:'#9fe4ff',emissive:'#1a5a8a',shininess:120,transparent:true,opacity:.85,flatShading:true});for(const [a,l,r] of [[1.05,.85,.09],[.55,1.0,.1],[0,.75,.085],[-.55,.55,.07]]){const o=mesh(new T.OctahedronGeometry(1),m,g,V(Math.cos(a)*l*.55,Math.sin(a)*l*.55,0),false);o.scale.set(l*.5,r,.035);o.rotation.z=a}ring(.11,.022,C.trim,g,V(.02,0,.02),0)},
 'Moon moth':g=>{const a=painted('#fff0a8','#e07a1c'),b=painted('#ffd0ee','#9b3b8f');leaf(g,.82,.36,a,.62);leaf(g,.58,.28,b,-.55,-.01);for(const [x,y] of[[.36,.3],[.48,.38],[.27,-.2]])sph(.038,C.fur,g,V(x,y,.012),[1,1,.2],false)},
 'No wings':g=>{}};
const wingPairs={};
for(const [name,make] of Object.entries(WINGS)){const pair=new T.Group();for(const s of[1,-1]){const side=new T.Group(),inner=new T.Group();side.scale.x=s;side.position.x=s*.08;make(inner);side.add(inner);pair.add(side);(pair.userData.flap||(pair.userData.flap=[])).push(inner)}pair.visible=false;wingRoot.add(pair);wingPairs[name]=pair}

/* embers: small diamonds rising */
const EN=110,eg=new T.BufferGeometry(),ep=new Float32Array(EN*3),es=[];eg.setAttribute('position',new T.BufferAttribute(ep,3));
const embers=new T.Points(eg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=34./-m.z;gl_Position=projectionMatrix*m;}',
 fragmentShader:'void main(){vec2 p=gl_PointCoord-.5;float d=abs(p.x)*2.2+abs(p.y);if(d>.5)discard;gl_FragColor=vec4(.85,.45,1.,1.-d*1.4);}'}));embers.frustumCulled=false;scene.add(embers);
const spawnEmber=i=>{const f=ribbons[(Math.random()*ribbons.length)|0];const p=f.par.localToWorld(f.local[(Math.random()*f.local.length)|0].clone());es[i]={p:p.add(V(rnd(-.08,.08),rnd(0,.2),rnd(-.08,.08))),v:V(rnd(-.1,.1),rnd(.25,.6),rnd(-.1,.1)),l:rnd(.4,1.4)}};

/* motions: keyframes of crossbow place/turn and body turn/lean/drop */
const REST={bp:[.3,.84,.42],br:[.16,.14,0],ry:0,rx:0,y:0,z:0,hx:0,hy:0,hz:0,wf:0,look:0};
const K=(t,o)=>({t,...REST,...o});
/* little idle moments */
const MOVES={
 look:{idle:true,fire:[],keys:[K(0,{}),K(.5,{look:1,hz:.2,bp:[.32,.8,.42],br:[.34,.2,0]}),K(1.1,{look:1,hz:.22,y:.03,bp:[.32,.8,.42],br:[.34,.2,0]}),K(1.35,{look:1,hz:.22,y:-.02,bp:[.32,.8,.42],br:[.34,.2,0]}),K(2.3,{look:1,hz:.18,bp:[.32,.8,.42],br:[.34,.2,0]}),K(2.9,{})]},
 check:{idle:true,fire:[],keys:[K(0,{}),K(.6,{bp:[.34,.96,.46],br:[-.3,-.7,.25],hx:.22,hy:.2}),K(1.3,{bp:[.34,.98,.46],br:[-.2,-.9,-.3],hx:.2,hy:.1,hz:-.1}),K(2.0,{bp:[.34,.95,.46],br:[-.35,-.5,.3],hx:.24,hy:.25,hz:.08}),K(2.7,{})]},
 stretch:{idle:true,fire:[],keys:[K(0,{}),K(.45,{y:-.09,rx:.12,hx:.12}),K(1.0,{y:.11,rx:-.16,hx:-.3,wf:1,bp:[.34,.76,.42],br:[.55,.3,0]}),K(1.7,{y:.1,rx:-.14,hx:-.28,wf:1,hz:.1,bp:[.34,.76,.42],br:[.55,.3,0]}),K(2.4,{})]}};
/* attacks: the 3-hit combo split into its three taps, then the dragon blast (poses from the preview) */
const AIM={bp:[.16,.98,.38],br:[0,-.04,0]},KICK={...AIM,bp:[.08,1.06,.3],br:[-.24,0,0],rx:-.06};
Object.assign(MOVES,{
 hit1:{chain:.22,at:[[.12,'shot']],keys:[K(0,{}),K(.1,AIM),K(.16,KICK),K(.3,AIM),K(.5,{})]},
 hit2:{chain:.34,at:[[.17,'sweep']],keys:[K(0,{}),K(.09,{bp:[.42,1.08,.14],br:[-.25,1.2,-.5],ry:-.7}),K(.23,{bp:[-.24,.94,.36],br:[.25,-1.2,.5],ry:.75,rx:.14,z:.14}),K(.39,{bp:[-.1,.96,.34],br:[.2,-.6,.2],ry:.35}),K(.62,{})]},
 hit3:{chain:.55,at:[[.27,'rise']],keys:[K(0,{}),K(.14,{bp:[.08,.74,.4],br:[.6,0,0],y:-.1,rx:.24}),K(.3,{bp:[.08,1.3,.34],br:[-.62,0,0],y:.14,rx:-.16}),K(.45,{bp:[.08,1.16,.3],br:[-.3,0,0],y:.04}),K(.75,{})]},
 blast:{chain:1.1,at:[[.76,'blast']],keys:[K(0,{}),K(.28,{bp:[.08,.9,.34],br:[0,0,0],y:-.14,rx:.12}),K(.75,{bp:[.08,.9,.3],br:[0,0,0],y:-.18,rx:.16,z:-.04}),K(.82,{bp:[.08,1.04,.12],br:[-.42,0,0],y:-.1,rx:-.24,z:-.3}),K(1.15,{bp:[.08,.96,.24],br:[-.14,0,0],z:-.2}),K(1.55,{})],}
});
const events=[];
const smooth=k=>k*k*(3-2*k);
let wingK=0,idleK=1,cur=null,forced=null,blinkIn=2,blinkT=9,blinks=1,gaze=0,gazeIn=1.5,idleIn=3.5,bag=[],happy=0;
const idleStart=name=>{move={name,t:0}};
function faceNow(dt){
 if((blinkIn-=dt)<0){blinkT=0;blinkIn=rnd(1.8,4.5);blinks=Math.random()<.25?2:1}
 blinkT+=dt;if(blinkT>.17&&blinks>1){blinks--;blinkT=-.07}
 if((gazeIn-=dt)<0){gaze=[0,0,0,-1,1][(Math.random()*5)|0];gazeIn=rnd(.8,2.6)}
 const M=move&&MOVES[move.name],fight=M&&!M.idle;happy=Math.max(0,happy-dt);
 let k=fight?'fierce':move&&move.name==='look'&&move.t>.4?(move.t>1.1&&move.t<2.1?'happy':'smile'):move&&move.name==='stretch'&&move.t>.7&&move.t<1.9?'happy':null;
 if(!k){const b=blinkT>=0&&blinkT<.17;k=b?(blinkT>.04&&blinkT<.12?'shut':'half'):gaze<0?'left':gaze>0?'right':'calm'}
 const f=FACES[forced||k];if(skinM.map!==f)skinM.map=skinM.emissiveMap=f}
function animate(dt){runK+=((running&&!move?1:0)-runK)*Math.min(1,dt*9);
 if(running&&move&&MOVES[move.name].idle)move=null;
 if(!move&&!running&&(idleIn-=dt)<0){if(!bag.length)bag=['look','check','stretch'].sort(()=>Math.random()-.5);idleStart(bag.pop());idleIn=rnd(5,8)}
 let p=REST;
 if(move){const M=MOVES[move.name],was=move.t;move.t+=dt;const keys=M.keys,t=move.t;let i=0;while(i<keys.length-2&&keys[i+1].t<t)i++;const A=keys[i],B=keys[i+1],k=smooth(T.MathUtils.clamp((t-A.t)/(B.t-A.t),0,1)),mix=(a,b)=>a+(b-a)*k;
  p={};for(const n in REST)p[n]=Array.isArray(REST[n])?A[n].map((v,j)=>mix(v,B[n][j])):mix(A[n],B[n]);
  for(const [at,what] of M.at||[])if(was<at&&t>=at)events.push(what);
  if(t>=keys[keys.length-1].t)move=null}
 /* ease between poses so interruptions never jump */
 const ease=Math.min(1,dt*24);if(!cur){cur={};for(const n in REST)cur[n]=Array.isArray(REST[n])?[...REST[n]]:REST[n]}
 for(const n in REST){if(Array.isArray(cur[n]))cur[n]=cur[n].map((v,j)=>v+(p[n][j]-v)*ease);else cur[n]+=(p[n]-cur[n])*ease}p=cur;
 idleK+=((!move&&!running?1:0)-idleK)*Math.min(1,dt*4);wingK=p.wf;
 const cyc=t*10.5,breathe=Math.sin(t*2.2),sx=Math.sin(t*1.15)*idleK,bob=Math.abs(Math.cos(t*1.15))*.022*idleK;
 boots.forEach((b,i)=>{const s=i?1:-1,a=cyc+i*PI,lift=Math.pow(Math.max(0,-s*sx),3);b.position.set(s*.13,Math.max(0,Math.sin(a))*.15*runK+lift*.035,.05+Math.cos(a)*.24*runK);b.rotation.set(-Math.sin(a)*.5*runK-lift*.18,0,0)});
 /* turn toward the camera when looking at the player */
 const toYou=turnTo(Math.atan2(camera.position.x-hero.position.x,camera.position.z-hero.position.z)-hero.rotation.y),lk_=T.MathUtils.clamp(toYou,-1.2,1.2)*p.look;
 body.position.set(sx*.045,p.y+Math.abs(Math.sin(cyc))*.06*runK+breathe*.008+bob,p.z);
 body.rotation.set(p.rx+.17*runK,p.ry+Math.sin(cyc)*.09*runK+Math.sin(t*.55)*.08*idleK+lk_*.35,Math.sin(cyc)*.035*runK-sx*.045);
 head.rotation.set(-p.rx*.6-.1*runK+p.hx+Math.sin(t*.83)*.05*idleK,-p.ry*.5+p.hy+lk_*.6+(Math.sin(t*.47)*.22+Math.sin(t*.23+1)*.14)*idleK,p.hz+sx*.07+Math.sin(t*.61)*.04*idleK);poseHead(1.63+breathe*.006);
 bow.position.set(p.bp[0],p.bp[1]+breathe*.022+Math.sin(cyc*2)*.02*runK,p.bp[2]+Math.sin(t*1.15+1)*.012*idleK);bow.rotation.set(p.br[0]+.18*runK+Math.sin(t*2.2+.8)*.035*idleK,p.br[1],p.br[2]+sx*.04);poseArms();
 sway.forEach((m,i)=>{m.rotation.x=Math.sin(t*2.1+i)*.025-runK*.05;m.rotation.z=-head.rotation.z*.45+Math.sin(t*1.7+i*2)*.016});
 for(const c of cloths){const a=c.g.attributes.position;for(let i=0;i<a.count;i++){const x=c.b[i*3],y=c.b[i*3+1],z=c.b[i*3+2],k=Math.max(0,(.7-y)/.6);a.setXYZ(i,x+(Math.sin(t*1.9+z*7)*.016-sx*.022)*k,y,z+Math.sin(t*2.3+x*8)*(.014+runK*.03)*k-runK*.07*k)}a.needsUpdate=true}
 const pos=cg.attributes.position;for(let i=0;i<pos.count;i++){const b=base[i],d=1.13-b.y;pos.setZ(i,b.z+Math.sin(t*(2.6+runK*7)+b.x*7+d*4)*(.06+runK*.025+p.wf*.04)*d-runK*.22*d*d)}pos.needsUpdate=true;cg.computeVertexNormals();
 faceNow(dt)}
const robeT={c:robeTex('#776b5e','#453d36','#b9ad98','#e0d8c8','#55483f'),l:robeTex('#3f2362','#150a28',GOLD,GOLD2,'#5c1f72')};
const hoodT={c:hoodTex('#7d7064','#4b4239','#b9ad98','#e0d8c8'),l:hoodTex('#43286a','#1a0c30',GOLD,GOLD2)};
function setTier(){C.cloth.map=robeT.l;C.hood.map=hoodT.l;
 C.cape.color.set('#fff');C.cape.map=capeT;C.cape.emissive.set('#1c0424');C.trim.color.set(GOLD);C.trim.emissive.set('#4a3000');
 C.rail.color.set('#1d1030');C.wing.color.set('#5b1f8a');C.wing.emissive.set('#2c0a50');C.horn.color.set('#f6ecd2');C.crack.color.set('#e39bff');C.gem.color.set('#ff6adf')}

for(const [n,p] of Object.entries(wingPairs))p.visible=n==='Drake wings';
setTier();
for(const m of [...Object.values(C),hairM])if(m.isMeshLambertMaterial)rim(m);

/* ---------- merge everything that moves together into one piece per material ---------- */
merge(body,[robeMesh,hem,capeMesh,head,neck,bow,wingRoot,...arms.flatMap(a=>[a.up,a.low,a.elbow,a.c])]);
merge(head,sway);merge(wy,[veins,...tips]);merge(veins);
for(const b of boots)merge(b);
for(const a of arms)merge(a.c);
for(const p of Object.values(wingPairs))for(const i of p.userData.flap)merge(i);

function update(dt,moving){running=moving;const lift=hero.position.y;t+=dt;wingPhase+=dt*(1+runK*3.5+wingK*1.6);flameU.t.value=t;
 animate(dt);
 for(const q of Object.values(wingPairs))if(q.visible)for(const i of q.userData.flap)i.rotation.y=.35+Math.sin(wingPhase)*(.08+runK*.07+wingK*.2);
 if(lift>0)for(const b of boots)b.position.y+=.07; // feet tuck in mid-air
 hero.updateMatrixWorld(true);updateRibbons();
 const fired=events.splice(0);
 for(let i=0;i<EN;i++){if(!es[i]||(es[i].l-=dt)<0||es[i].p.y>lift+1.3*hero.scale.y)spawnEmber(i);const e=es[i];e.p.addScaledVector(e.v,dt);ep.set([e.p.x,e.p.y,e.p.z],i*3)}eg.attributes.position.needsUpdate=true;return fired}
const fighting=()=>move&&!MOVES[move.name].idle?move:null;
// start an attack; false while the one in progress can't be cut short yet
function act(name){const m=fighting();if(m&&m.t<MOVES[m.name].chain)return false;move={name,t:0};return true}
const stop=()=>{move=null;events.length=0};
const tip=()=>tips[0].getWorldPosition(new T.Vector3());
return{group:hero,update,act,stop,fighting,tip};
}
