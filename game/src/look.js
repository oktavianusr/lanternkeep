// The look of the hall (sheets/other/16-new-look.jpg): painted surfaces, and models that match the Drake Hunter.
// hall.js places these; every model is built around x, z in the group it is given.
import * as T from 'three';
import {ConvexGeometry} from 'three/addons/geometries/ConvexGeometry.js';
import {merge} from './merge.js';
import {OLD} from './style.js';

const PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z);
let seed=11;const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed/2147483647)},pick=a=>a[Math.floor(rnd(0,a.length))];

/* ---------- painted surfaces: light greys, tinted by each piece's own colour ---------- */
function paint(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const blob=(x,cx,cy,r,rgb,a)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)};
// drawn nine times round, so the edges of the tile meet
const wrap=(x,w,h,f)=>{const s=seed;for(const dx of[-w,0,w])for(const dy of[-h,0,h]){seed=s;x.save();x.translate(dx,dy);f();x.restore()}};
function crack(x,cx,cy,l,a0){let a=a0;x.beginPath();x.moveTo(cx,cy);for(let i=0;i<7;i++){a+=rnd(-.7,.7);cx+=Math.cos(a)*l/7;cy+=Math.sin(a)*l/7;x.lineTo(cx,cy)}x.stroke()}
function cracks(x,n,w,h,l=70){for(let i=0;i<n;i++){const cx=rnd(0,w),cy=rnd(0,h),a=rnd(0,7),s=seed;x.strokeStyle='rgba(40,24,58,.6)';x.lineWidth=2.4;crack(x,cx,cy,l,a);seed=s;x.strokeStyle='rgba(255,250,255,.45)';x.lineWidth=1.3;crack(x,cx+1.6,cy+2,l,a)}}
const stoneT=OLD?null:paint(512,512,(x,w,h)=>{x.fillStyle='#d9d5de';x.fillRect(0,0,w,h);
 wrap(x,w,h,()=>{for(let i=0;i<46;i++)blob(x,rnd(0,w),rnd(0,h),rnd(30,100),pick(['255,250,240','120,100,150','150,130,170','255,255,255']),rnd(.12,.3));
  for(let i=0;i<150;i++){x.fillStyle=pick(['rgba(60,40,80,.22)','rgba(255,255,255,.35)']);x.beginPath();x.ellipse(rnd(0,w),rnd(0,h),rnd(1,5),rnd(1,3),rnd(0,3),0,7);x.fill()}cracks(x,7,w,h)})});
const woodT=OLD?null:paint(256,512,(x,w,h)=>{x.fillStyle='#d8cfc6';x.fillRect(0,0,w,h);
 wrap(x,w,h,()=>{for(let i=0;i<70;i++){const X=rnd(0,w),k=rnd(3,12);x.strokeStyle=pick(['rgba(70,34,20,.3)','rgba(70,34,20,.16)','rgba(255,244,220,.4)']);x.lineWidth=rnd(1,4);x.beginPath();x.moveTo(X,0);x.bezierCurveTo(X+k,h*.3,X-k,h*.7,X,h);x.stroke()}
  for(let i=0;i<3;i++){const X=rnd(0,w),Y=rnd(0,h);for(let r=4;r<17;r+=4){x.strokeStyle='rgba(60,28,18,.42)';x.lineWidth=2;x.beginPath();x.ellipse(X,Y,r*.6,r*1.5,0,0,7);x.stroke()}}})});
const metalT=OLD?null:paint(256,256,(x,w,h)=>{x.fillStyle='#dcdae0';x.fillRect(0,0,w,h);
 wrap(x,w,h,()=>{for(let i=0;i<40;i++)blob(x,rnd(0,w),rnd(0,h),rnd(14,46),pick(['255,255,250','90,70,110']),rnd(.12,.3));
  for(let i=0;i<34;i++){x.strokeStyle=pick(['rgba(50,30,70,.3)','rgba(255,255,255,.6)']);x.lineWidth=rnd(.8,1.8);const X=rnd(0,w),Y=rnd(0,h),a=rnd(-.5,.5);x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*rnd(8,36),Y+Math.sin(a)*20);x.stroke()}})});
const slateT=OLD?null:paint(256,256,(x,w,h)=>{x.fillStyle='#3a3560';x.fillRect(0,0,w,h);for(let r=8;r>=-1;r--)for(let i=-1;i<5;i++){const X=i*64+(r&1?32:0),Y=r*32,g=x.createLinearGradient(0,Y,0,Y+50),k=pick(['#dfe3f4','#c3c6e0','#f0eefc','#b5b6d6']);g.addColorStop(0,'#77739c');g.addColorStop(1,k);x.fillStyle=g;x.strokeStyle='#352f58';x.lineWidth=4;x.beginPath();x.moveTo(X+2,Y);x.lineTo(X+62,Y);x.lineTo(X+62,Y+26);x.quadraticCurveTo(X+56,Y+46,X+32,Y+52);x.quadraticCurveTo(X+8,Y+46,X+2,Y+26);x.closePath();x.fill();x.stroke();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;x.beginPath();x.moveTo(X+10,Y+34);x.quadraticCurveTo(X+32,Y+54,X+54,Y+34);x.stroke()}});
// stones laid in rows, each with its own tint, worn edges and chips
function masonry(rows,cols,colours,mortar,gap){return paint(1024,1024,(x,w,h)=>{x.fillStyle=mortar;x.fillRect(0,0,w,h);const bh=h/rows,bw=w/cols;
 for(let r=0;r<rows;r++){const off=(r%2)*bw/2,tint=Array.from({length:cols},()=>[pick(colours),seed=(seed*7)%2147483647||5]);
  for(let i=-1;i<=cols;i++){const [c,s]=tint[(i+cols)%cols];seed=s;const X=i*bw+off+gap+rnd(0,3),Y=r*bh+gap+rnd(0,3),W=bw-gap*2-rnd(0,5),H=bh-gap*2-rnd(0,5),R=()=>rnd(6,20);
   x.save();x.beginPath();x.roundRect(X,Y,W,H,[R(),R(),R(),R()]);x.fillStyle=c;x.fill();x.clip();
   for(let k=0;k<7;k++)blob(x,X+rnd(0,W),Y+rnd(0,H),rnd(20,W*.55),pick(['255,226,196','40,20,64','130,110,170']),rnd(.08,.2));
   for(let k=0;k<11;k++){x.fillStyle=pick(['rgba(30,16,48,.2)','rgba(255,240,230,.2)']);x.beginPath();x.ellipse(X+rnd(0,W),Y+rnd(0,H),rnd(1,6),rnd(1,3),rnd(0,3),0,7);x.fill()}
   if(rnd()<.42){const cx=X+rnd(0,W),cy=Y+rnd(0,H),a=rnd(0,7),q=seed;x.strokeStyle='rgba(28,14,44,.6)';x.lineWidth=2.6;crack(x,cx,cy,W*.6,a);seed=q;x.strokeStyle='rgba(255,235,225,.24)';x.lineWidth=1.4;crack(x,cx+2,cy+2,W*.6,a)}
   x.lineWidth=9;x.strokeStyle='rgba(255,232,214,.2)';x.beginPath();x.moveTo(X+4,Y+H);x.lineTo(X+4,Y+4);x.lineTo(X+W,Y+4);x.stroke();
   x.lineWidth=12;x.strokeStyle='rgba(22,10,40,.26)';x.beginPath();x.moveTo(X+W-3,Y);x.lineTo(X+W-3,Y+H-3);x.lineTo(X,Y+H-3);x.stroke();x.restore()}}})}
const emblem=(x,cx,cy,k,gold)=>{ // our own dragon crest: horned head over spread wings
 x.save();x.translate(cx,cy);x.scale(k,k);x.fillStyle=gold;for(const s of[-1,1]){x.save();x.scale(s,1);x.beginPath();x.moveTo(6,8);x.bezierCurveTo(24,-30,60,-44,92,-40);x.quadraticCurveTo(78,-24,82,-4);x.quadraticCurveTo(66,-12,58,12);x.quadraticCurveTo(44,0,34,26);x.quadraticCurveTo(22,14,6,30);x.fill();
  x.beginPath();x.moveTo(4,-30);x.bezierCurveTo(24,-40,34,-62,24,-88);x.bezierCurveTo(48,-60,40,-30,14,-14);x.fill();x.restore()}
 x.beginPath();x.moveTo(-17,-34);x.lineTo(17,-34);x.lineTo(20,-8);x.lineTo(8,34);x.lineTo(0,42);x.lineTo(-8,34);x.lineTo(-20,-8);x.fill();x.fillStyle='rgba(30,8,44,.9)';for(const s of[-1,1]){x.beginPath();x.moveTo(s*4,-8);x.lineTo(s*14,-17);x.lineTo(s*13,-7);x.fill()}
 x.fillStyle=gold;x.beginPath();x.moveTo(0,52);x.lineTo(9,74);x.lineTo(0,100);x.lineTo(-9,74);x.fill();x.restore()};
const swirl=(x,cx,cy,r,d,lw,c)=>{x.strokeStyle=c;x.lineWidth=lw;x.lineCap='round';x.beginPath();for(let i=0;i<=36;i++){const t=i/36,a=d*t*PI*2.5,q=r*(1-t*.82);x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.stroke()};
export const capeT=paint(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8a2458');g.addColorStop(1,'#4c0f3c');x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<7;i++){const X=i*w/6,q=x.createLinearGradient(X-40,0,X+40,0);q.addColorStop(0,'rgba(20,0,30,0)');q.addColorStop(.5,'rgba(20,0,30,.32)');q.addColorStop(1,'rgba(20,0,30,0)');x.fillStyle=q;x.fillRect(X-40,0,80,h)}
 emblem(x,w/2,h*.4,1.75,'#e9bd4e');for(const s of[-1,1]){swirl(x,w/2+s*150,h*.72,38,s,8,'#e9bd4e');swirl(x,w/2+s*74,h*.78,26,-s,6,'#e9bd4e')}x.fillStyle='#e9bd4e';x.fillRect(0,h*.88,w,8)});
const shieldT=paint(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#8f2f52');g.addColorStop(1,'#4a1440');x.fillStyle=g;x.fillRect(0,0,w,h);emblem(x,w/2,h*.46,1,'#e3b552')});
const capT=(a,b,c)=>paint(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.55,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let i=0;i<120;i++){const X=rnd(0,w);x.strokeStyle=pick(['rgba(40,4,40,.2)','rgba(255,220,230,.12)']);x.lineWidth=rnd(2,7);x.beginPath();x.moveTo(X,h);x.quadraticCurveTo(X+rnd(-14,14),h*.7,X,h*rnd(.35,.7));x.stroke()}
 });

/* ---------- materials: soft shading like the hero's ---------- */
const mats={};
// the old look: every surface is one flat colour in four steps of light
export const grad=(()=>{const t=new T.DataTexture(new Uint8Array([90,90,90,255,150,150,150,255,215,215,215,255,255,255,255,255]),4,1);t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const toon=({specular,shininess,...o})=>new T.MeshToonMaterial({vertexColors:true,gradientMap:grad,...o});
export const matte=o=>OLD?new T.MeshToonMaterial({gradientMap:grad,...o}):new T.MeshLambertMaterial(o);
const soft=(name,o)=>mats[name]||(mats[name]=OLD?toon(o):new T.MeshLambertMaterial({vertexColors:true,...o}));
const shiny=(name,o)=>mats[name]||(mats[name]=OLD?toon(o):new T.MeshPhongMaterial({vertexColors:true,map:metalT,shininess:38,specular:'#8a7a90',...o}));
// one shared material per kind of surface; the colour itself goes into the piece, so a whole tower joins into a few parts
const tint=(m,c)=>({m,c:new T.Color(c)});
const stone=(c='#8f83a6')=>tint(soft('stone',{map:stoneT}),c),wood=(c='#8a5636')=>tint(soft('wood',{map:woodT}),c);
const gold=()=>shiny('gold',{color:'#d8a03e',specular:'#ffdf9a',emissive:'#3a2200'}),iron=(c='#5d5878')=>tint(shiny('metal',{}),c),steel=()=>iron('#a9adc6');
const bone=()=>tint(soft('bone',{map:woodT,emissive:'#4a3f30'}),'#f0dfba'),flesh=c=>tint(soft('flesh',{map:stoneT,emissive:'#4c3a2e'}),c),leather=()=>stone('#6a4030');
const glow=(c,e,i=1)=>soft('gl'+c+e+i,{color:c,emissive:e,emissiveIntensity:i});
export function ink(){const m=new T.MeshBasicMaterial({color:OLD?'#1a0f26':'#2a1428',side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normalize(normal)*${OLD?'0.035':'0.014'};`)};m.customProgramCacheKey=()=>'ink';return m}
export const line=ink();
// the hall's own simple pieces: one flat colour each, drawn as painted wood, stone, gold or metal
const WOOD=[0x6a4030,0x8a5638,0xb57a42,0x5a3524,0x9a6236,0x7a4524,0x8a4a2a,0xa8603a],STONE=[0xb0a3c2,0x6f6390,0x554a7c,0x6a5c94,0x6a4a8a,0x9c8fb0],GOLD=[0xd8a63c,0xffd257],plain={};
const calm=c=>{const k=new T.Color(c),h={};k.getHSL(h);return k.setHSL(h.h,h.s*.72,h.l)};
export const M=c=>plain[c]||(plain[c]=GOLD.includes(c)?new T.MeshPhongMaterial({map:metalT,color:'#c9953c',specular:'#ffdf9a',shininess:34,emissive:'#2c1a00'}):new T.MeshLambertMaterial({map:WOOD.includes(c)?woodT:STONE.includes(c)?stoneT:metalT,color:calm(c)}));
export const G=c=>plain['g'+c]||(plain['g'+c]=new T.MeshLambertMaterial({color:calm(c),emissive:calm(c),emissiveIntensity:.6}));

/* ---------- building ---------- */
// texture laid flat on whichever side each point faces, so its size is the same on every piece
export function lay(g0,scale){const g=g0.index?g0.toNonIndexed():g0,p=g.attributes.position,uv=new Float32Array(p.count*2),A=V(),B=V(),C=V();
 for(let i=0;i<p.count;i+=3){A.fromBufferAttribute(p,i);B.fromBufferAttribute(p,i+1).sub(A);C.fromBufferAttribute(p,i+2).sub(A);B.cross(C);const a=Math.abs(B.x),b=Math.abs(B.y),c=Math.abs(B.z);
  for(let j=i;j<i+3;j++){const x=p.getX(j),y=p.getY(j),z=p.getZ(j),q=b>a&&b>c?[x,z]:a>c?[z,y]:[x,y];uv.set([q[0]*scale,q[1]*scale],j*2)}}g.setAttribute('uv',new T.BufferAttribute(uv,2));g.userData.box=g0.userData.box;return g}
// painted light: darker towards the foot of a piece, brighter on its worn edges
function shade(g,{low=.55,high=1.12,edge=0}={},tone){if(OLD){low=high=1;edge=0;if(tone){const h={};tone.getHSL(h);tone=new T.Color().setHSL(h.h,Math.min(1,h.s*1.2),Math.min(.95,h.l*1.25))}}g.computeBoundingBox();const {min,max}=g.boundingBox,p=g.attributes.position,n=g.attributes.normal,c=new Float32Array(p.count*3);
 for(let i=0;i<p.count;i++){const k=(p.getY(i)-min.y)/(max.y-min.y||1),m=Math.max(Math.abs(n.getX(i)),Math.abs(n.getY(i)),Math.abs(n.getZ(i))),e=edge&&m<.97?edge:0,v=low+(high-low)*Math.sqrt(k)+e;c.set([v*(1-(1-k)*.04*!OLD)*(tone?tone.r:1),v*(1-(1-k)*.08*!OLD)*(tone?tone.g:1),v*(1+(1-k)*.08*!OLD)*(tone?tone.b:1)],i*3)}
 g.setAttribute('color',new T.BufferAttribute(c,3));return g}
function put(p,g,mt,at=[0,0,0],rot=[0,0,0],o={}){const m=mt.m||mt;if(o.scale)g.scale(...o.scale);if(!o.uv)g=lay(g,o.tile||.55);shade(g,o,mt.c);const x=new T.Mesh(g,m);x.position.set(...at);x.rotation.set(...rot);x.castShadow=x.receiveShadow=true;p.add(x);if(o.line!==false){let e=g;if(g.userData.box){e=g.clone();const q=e.attributes.position,n=e.attributes.normal;for(let i=0;i<q.count;i++)n.setXYZ(i,Math.sign(q.getX(i)),Math.sign(q.getY(i)),Math.sign(q.getZ(i)))}const l=new T.Mesh(e,line);l.userData.ink=1;x.add(l)}return x}
// a box with its edges cut off, so they catch the light
function block(w,h,d,r=.05){r=Math.min(r,w/2.1,h/2.1,d/2.1);if(r<.025)return new T.BoxGeometry(w,h,d);const q=[];for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1]){const a=x*w/2,b=y*h/2,c=z*d/2;q.push(V(a-x*r,b-y*r,c),V(a-x*r,b,c-z*r),V(a,b-y*r,c-z*r))}const g=new ConvexGeometry(q);g.userData.box=1;return g}
const few=(n,k,m)=>Math.max(m,Math.round(n*k)),cyl=(a,b,h,n=16)=>new T.CylinderGeometry(a,b,h,n>8?few(n,.75,8):n),ball=(r,w=18,h=12)=>r<.09?new T.IcosahedronGeometry(r,1):new T.SphereGeometry(r,few(w,.7,8),few(h,.6,5)),tor=(r,t,a=PI*2,n=28)=>new T.TorusGeometry(r,t,5,few(n,r<.3?.45:.7,8),a),spin=(pts,n=24)=>new T.LatheGeometry(pts.map(q=>new T.Vector2(...q)),n>8?few(n,.7,10):n);
// a box with rounded edges
export function rbox(w,h,d,r=.12){const s=new T.Shape(),x=-w/2+r,y=-h/2+r,X=w/2-r,Y=h/2-r;s.moveTo(x,y-r);s.lineTo(X,y-r);s.quadraticCurveTo(X+r,y-r,X+r,y);s.lineTo(X+r,Y);s.quadraticCurveTo(X+r,Y+r,X,Y+r);s.lineTo(x,Y+r);s.quadraticCurveTo(x-r,Y+r,x-r,Y);s.lineTo(x-r,y);s.quadraticCurveTo(x-r,y-r,x,y-r);const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r*.6,bevelThickness:r,bevelSegments:2,curveSegments:4});g.translate(0,0,-(d-2*r)/2);return g}
const E={edge:.32,low:.72,high:1.02};
export const grp=(p,x=0,y=0,z=0,ry=0,k=1)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(k);p.add(g);return g};
// a tapering bent tube: horns, claws, bow limbs, plumes
function horn(p,pts,r0,r1,m,o={}){const c=new T.CatmullRomCurve3(pts.map(q=>V(...q))),n=few(o.n||14,.6,2),S=o.sides||(r0<.05?4:6),g=new T.TubeGeometry(c,n,1,S),a=g.attributes.position,s=S+1;for(let i=0;i<=n;i++){const q=c.getPointAt(i/n),r=r0+(r1-r0)*(i/n)+(o.ribs&&i%2?r0*.1*(1-i/n):0);for(let j=0;j<s;j++){const k=i*s+j;a.setXYZ(k,q.x+(a.getX(k)-q.x)*r,q.y+(a.getY(k)-q.y)*r*(o.flat||1),q.z+(a.getZ(k)-q.z)*r)}}g.computeVertexNormals();return put(p,g,m,[0,0,0],[0,0,0],{low:.7,...o})}
const rivets=(p,r,y,n,s=.035)=>{for(let i=0;i<n;i++){const a=i/n*PI*2;put(p,new T.OctahedronGeometry(s*1.15),gold(),[Math.cos(a)*r,y,Math.sin(a)*r],[0,0,0],{line:false})}};
// a ring of separate, slightly uneven stones
function stones(p,r,y,h,d,n,c,wob=1){for(let i=0;i<n;i++){const a=(i+.5)/n*PI*2,w=2*PI*r/n*.97,k=rnd(.94,1.06);put(p,block(w,h*(1+(k-1)*wob),d,.06),stone(pick(c)),[Math.sin(a)*(r-d/2+rnd(0,.03)),y+h/2,Math.cos(a)*(r-d/2+rnd(0,.03))],[0,a,0],E)}}
const GREYS=['#8f83a6','#7f7398','#9d90b0','#87799c'];

function plinth(g,accent){put(g,cyl(1.05,1.12,.16,20),stone('#6a5f84'),[0,.08,0]);stones(g,1.22,.05,.36,.34,11,GREYS);put(g,cyl(.98,1,.12,24),wood(accent),[0,.42,0]);put(g,tor(1,.045),gold(),[0,.45,0],[PI/2,0,0]);
 for(let i=0;i<4;i++){const a=i*PI/2+PI/4,c=grp(g,Math.sin(a)*1.12,.36,Math.cos(a)*1.12,a);horn(c,[[0,.2,-.2],[0,.18,.05],[0,-.02,.2],[0,-.3,.24]],.1,.03,gold(),{n:8});for(const s of[-1,1])horn(c,[[s*.05,.18,-.05],[s*.13,.06,.12],[s*.15,-.22,.17]],.06,.02,gold(),{n:6,line:false})}}

// parts that turn stay apart from the rest: `spin` and `bob` are read by hall.js
function turning(g,spin,bob){merge(g);for(const o of g.children)o.userData.dyn=1;Object.assign(g.userData,{spin,bob});return g}

export function bolt(p,x,z,ax,az){const g=grp(p,x,0,z);plinth(g,'#6b3f2c');
 for(let i=0;i<8;i++){const a=i*PI/4;put(g,block(.29,1.25,.16,.04),wood(pick(['#8a5636','#7a4a30','#96613e'])),[Math.sin(a)*.42,1.08,Math.cos(a)*.42],[-.1,a,0],{...E,tile:.8})}
 for(const [y,r] of[[.72,.55],[1.46,.47]]){put(g,tor(r,.055),iron(),[0,y,0],[PI/2,0,0]);rivets(g,r+.05,y,8)}
 put(g,cyl(.52,.4,.18,16),iron(),[0,1.75,0]);
 const h=grp(g,0,2.1,0,Math.atan2(ax-x,az-z));
 put(h,block(.44,.34,1.7,.08),wood('#8a5636'),[0,0,-.1],[0,0,0],{...E,tile:.8});for(const s of[-1,1]){put(h,block(.08,.42,1.35,.03),wood('#5f3626'),[s*.25,.03,-.1],[0,0,0],E);put(h,block(.1,.07,1.42,.02),gold(),[s*.25,.27,-.1],[0,0,0],{line:false});
  for(const z of[-.62,-.1,.4])put(h,ball(.05,8,6),gold(),[s*.3,.03,z],[0,0,0],{line:false})}
 put(h,cyl(.2,.2,.66,14),iron(),[0,.0,-.86],[0,0,PI/2]);for(const s of[-1,1])for(let i=0;i<4;i++){const a=i*PI/2+.4;horn(h,[[s*.36,0,-.86],[s*.38,Math.sin(a)*.3,-.86+Math.cos(a)*.3]],.035,.045,wood('#6b3f2c'),{n:2,sides:6})}
 // a horned dragon head at the front, like the hero's crossbow
 put(h,block(.52,.36,.44,.12),iron('#4a3f6a'),[0,.02,.86],[0,0,0],E);put(h,block(.4,.2,.42,.08),iron('#4a3f6a'),[0,.1,1.18],[.1,0,0],E);put(h,block(.34,.1,.44,.04),iron('#3c3358'),[0,-.17,1.12],[.32,0,0],E);put(h,block(.13,.05,.62,.02),gold(),[0,.23,1.02],[.12,0,0],{line:false});
 for(const s of[-1,1]){horn(h,[[s*.18,.17,.82],[s*.36,.36,.66],[s*.42,.62,.44]],.1,.02,bone(),{ribs:1});horn(h,[[s*.24,.02,.8],[s*.42,.04,.62],[s*.5,.14,.46]],.06,.015,bone(),{n:8});put(h,ball(.06,10,8),glow('#ffb84a','#ff8a1e',.8),[s*.24,.1,1.02],[0,0,0],{line:false,scale:[.6,.8,1.3]});
  for(const z of[1.14,1.24,1.34])put(h,new T.ConeGeometry(.028,.11,6),bone(),[s*.15,-.03,z],[PI,0,0],{line:false});
  // layered bow limbs
  horn(h,[[s*.2,.16,.62],[s*.62,.2,.74],[s*1.02,.2,.5],[s*1.24,.2,.08]],.13,.05,wood('#7a4a30'),{flat:.7,n:16});horn(h,[[s*.2,.24,.66],[s*.6,.28,.79],[s*.98,.27,.56]],.06,.03,gold(),{n:12});
  put(h,tor(.12,.03),gold(),[s*.62,.2,.72],[0,PI/2,0],{line:false});horn(h,[[s*1.2,.2,.14],[s*1.32,.22,-.06],[s*1.24,.26,-.2]],.07,.015,gold(),{n:8});
  horn(h,[[s*1.24,.21,.02],[0,.27,-.56]],.014,.014,bone(),{n:2,line:false,sides:5})}
 // the loaded bolt
 put(h,cyl(.04,.04,1.7,8),wood('#c9a071'),[0,.31,.3],[PI/2,0,0]);put(h,new T.ConeGeometry(.1,.36,4),steel(),[0,.31,1.3],[PI/2,0,0]);for(let i=0;i<3;i++)put(h,block(.02,.17,.34,.01),wood('#a8325a'),[Math.sin(i*2.1)*.09,.31+Math.cos(i*2.1)*.09,-.42],[0,0,-i*2.1],{line:false});return g}

function shard(p,at,r,l,rot,m){const g=new T.CylinderGeometry(r*.72,r,l,6,1).toNonIndexed(),t=new T.ConeGeometry(r*.72,r*1.9,6).toNonIndexed();g.computeVertexNormals();t.computeVertexNormals();const q=grp(p,...at);q.rotation.set(...rot);put(q,g,m,[0,0,0],[0,0,0],{low:.6,high:1.15});put(q,t,m,[0,l/2+r*.95,0],[0,0,0],{low:.95,high:1.5});return q}
export function frost(p,x,z){const g=grp(p,x,0,z),ice=glow('#7fc4e8','#1c5f9a',.75),pale=glow('#bfeaf8','#3c8fc0',.6);plinth(g,'#3d4f86');
 put(g,spin([[.62,0],[.5,.2],[.36,.55],[.33,1],[.42,1.3],[.56,1.42],[.5,1.5]],8).toNonIndexed(),stone('#6f7db0'),[0,.48,0],[0,0,0],{tile:.7});
 for(let i=0;i<4;i++){const a=i*PI/2;const c=grp(g,0,0,0,a);horn(c,[[0,1.8,.4],[0,2.1,.66],[0,2.55,.62],[0,2.85,.36]],.09,.02,gold(),{n:12});horn(c,[[0,.6,.6],[.08,1.1,.42],[0,1.6,.46]],.05,.035,gold(),{n:8,line:false})}
 put(g,tor(.5,.07),gold(),[0,1.92,0],[PI/2,0,0]);
 for(const [a,r,l,t] of[[.3,.13,.5,.5],[1.5,.1,.36,.6],[2.6,.14,.55,.42],[3.9,.1,.34,.62],[5.1,.13,.46,.5]])shard(g,[Math.sin(a)*.62,.72,Math.cos(a)*.62],r,l,[Math.cos(a)*t,0,-Math.sin(a)*t],ice);
 const c=grp(g,0,2.75,0);shard(c,[0,.06,0],.27,.55,[0,0,0],pale);const d=shard(c,[0,-.32,0],.27,.1,[PI,0,0],ice);for(const [a,l] of[[.4,.4],[2.5,.34],[4.6,.38]])shard(c,[Math.sin(a)*.2,-.08,Math.cos(a)*.2],.12,l,[Math.cos(a)*.35,0,-Math.sin(a)*.35],ice);turning(c,.8,3);
 const o=grp(g,0,2.75,0);for(let i=0;i<5;i++){const a=i*1.257;put(o,new T.OctahedronGeometry(.13),pale,[Math.cos(a)*1.02,Math.sin(i*2)*.3,Math.sin(a)*1.02],[0,a,0],{scale:[1,1.8,1],line:false})}turning(o,1.1);return g}

export function lantern(p,x,z){const g=grp(p,x,0,z,PI/8);
 put(g,cyl(2.05,2.15,.2,8),stone('#6a5f84'),[0,.1,0]);stones(g,2.15,.05,.4,.5,14,GREYS);put(g,cyl(1.75,1.8,.36,8),stone('#83769c'),[0,.3,0]);stones(g,1.66,.45,.36,.42,11,['#a094b6','#93869f','#ab9dbb']);put(g,cyl(1.34,1.4,.3,8),stone('#94879f'),[0,.68,0]);
 put(g,spin([[1.3,0],[1.3,.08],[1.06,.14],[.9,.34],[1,.42],[.55,.48],[.0,.48]],24),gold(),[0,.82,0]);
 for(let i=0;i<8;i++){const a=i*PI/4;put(g,ball(.085,10,8),glow('#d46a9a','#8a1e5c',.6),[Math.sin(a)*1.02,1.06,Math.cos(a)*1.02],[0,0,0],{line:false})}
 // four pillars, each held by a horned bracket
 for(let i=0;i<4;i++){const c=grp(g,0,0,0,i*PI/2+PI/4+PI/8);put(c,block(.36,.3,.36,.06),stone('#7d7096'),[0,1.0,1.12],[0,0,0],E);put(c,spin([[.17,0],[.12,.12],[.09,.3],[.085,1.5],[.12,1.72],[.18,1.84]],12),iron('#4a3f6a'),[0,1.12,1.12]);
  for(const y of[1.42,2.62])put(c,tor(.125,.04),gold(),[0,y,1.12],[PI/2,0,0]);horn(c,[[0,1.45,1.2],[.09,1.8,1.23],[-.09,2.2,1.23],[0,2.6,1.2]],.035,.03,gold(),{n:14,line:false,sides:6});
  for(const s of[-1,1])horn(c,[[s*.06,2.5,1.1],[s*.24,2.82,1.04],[s*.62,2.98,.84]],.06,.03,gold(),{n:8})}
 put(g,tor(1.22,.08,PI*2,32),gold(),[0,3.02,0],[PI/2,0,0]);
 // slate roof with a gentle curve, gold ridges and horn tips
 const roof=[[1.72,0],[1.36,.24],[1.02,.56],[.7,.98],[.44,1.42],[.2,1.72]],rg=spin(roof,8).toNonIndexed();rg.computeVertexNormals();{const u=rg.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*16,(1-u.getY(i))*3)}
 const slate=soft('slate',{map:slateT,color:'#6f7fc0',side:T.DoubleSide});put(g,rg,slate,[0,3.06,0],[0,0,0],{uv:1,low:.62,high:1.1});
 put(g,cyl(1.3,1.66,.12,8),wood('#5f3626'),[0,3.05,0]);
 for(let i=0;i<8;i++){const c=grp(g,0,3.08,0,i*PI/4);horn(c,[...roof].reverse().map(([r,y])=>[0,y+.03,r]).concat([[0,.06,1.9],[0,.24,2.02]]),.05,.035,gold(),{n:18,sides:6})}
 put(g,spin([[.26,0],[.3,.08],[.14,.16],[.1,.3],[.2,.42],[.16,.56],[.0,.62]],16),gold(),[0,4.74,0]);for(const s of[-1,1])horn(g,[[s*.1,5.02,0],[s*.34,5.16,0],[s*.38,5.5,0],[s*.24,5.7,0]],.075,.015,bone(),{ribs:1});
 // the light itself: a cut crystal in a soft flame
 const gem=grp(g,0,2.1,0);const fire=glow('#ffc766','#ff7a10',.3),core=new T.OctahedronGeometry(.46,0);core.scale(1,1.7,1);core.computeVertexNormals();put(gem,core,fire,[0,0,0],[0,.4,0],{low:.6,high:1.5,line:false});{const c=gem.children[0].geometry.attributes.color;for(let i=0;i<c.count;i++){const v=[1.5,.75,1.2,.95][Math.floor(i/3)%4];c.setXYZ(i,v,v,v)}}
 const rings=grp(g,0,2.1,0);for(let i=0;i<3;i++)put(rings,tor(.72,.022,PI*1.2),gold(),[0,0,0],[PI/2+.35*Math.cos(i*2.1),.35*Math.sin(i*2.1),i*2.1],{line:false});
 turning(gem,.9);turning(rings,-1.4);return g}

/* ---------- fire, always facing the camera: all flames of one wall are one piece ---------- */
// list: [x, y, z, size]
export function fires(list,clock){const pos=[],at=[],idx=[];list.forEach(([x,y,z,k],i)=>{for(const [glow,w,h] of[[1,1.7,1.7],[0,.36,.5]]){const n=pos.length/3;for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]]){pos.push(x,y+k*.42,z);at.push(a*w*k,b*h*k,glow,i*1.7+1)}idx.push(n,n+1,n+2,n,n+2,n+3)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('at',new T.Float32BufferAttribute(at,4));g.setIndex(idx);
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{t:clock},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
  vertexShader:'attribute vec4 at;varying vec2 u;varying float s,glow;void main(){u=sign(at.xy)*.5+.5;s=at.w;glow=at.z;vec4 m=modelViewMatrix*vec4(position,1.);m.xyz*=1.-.4/length(m.xyz);m.xy+=at.xy;gl_Position=projectionMatrix*m;}',
  fragmentShader:`uniform float t;varying vec2 u;varying float s,glow;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){if(glow>.5){float d=max(0.,1.-length(u-.5)*2.);gl_FragColor=vec4(vec3(1.,.5,.2)*d*d*(.36+.05*sin(t*9.+s*3.)),0.);return;}
   vec2 q=vec2(u.x-.5,u.y);q.x+=(n(vec2(q.y*3.-t*2.4,s))-.5)*.4*q.y;float w=.38*pow(max(0.,1.-q.y),.75)*smoothstep(-.04,.2,q.y),d=w-abs(q.x)+(n(vec2(q.x*9.+s,q.y*6.-t*5.))-.5)*.2*(.25+q.y);if(d<0.)discard;
   vec3 c=mix(vec3(.78,.16,.08),vec3(1.,.48,.1),smoothstep(0.,.07,d));c=mix(c,vec3(1.,.8,.32),smoothstep(.07,.17,d));c=mix(c,vec3(1.,.96,.8),smoothstep(.2,.3,d));float a=smoothstep(0.,.03,d)*.95;gl_FragColor=vec4(c*a,a);}`}));m.frustumCulled=false;m.renderOrder=3;return m}

export function brazier(p,x,z){const g=grp(p,x,0,z);for(let i=0;i<3;i++){const c=grp(g,0,0,0,i*2.094);horn(c,[[0,1.18,.3],[0,.8,.16],[0,.35,.26],[0,.04,.5]],.06,.045,iron('#4a3f5e'),{n:10});put(c,ball(.09,8,6),gold(),[0,.06,.52],[0,0,0],{scale:[1,.6,1.4]})}
 put(g,tor(.2,.035),gold(),[0,.72,0],[PI/2,0,0]);put(g,spin([[.0,0],[.3,.04],[.5,.18],[.6,.4],[.66,.42],[.64,.48],[.52,.4],[.4,.24],[.0,.2]],18),iron('#6a5a50'),[0,1.12,0]);put(g,tor(.63,.045),gold(),[0,1.57,0],[PI/2,0,0]);
 for(let i=0;i<6;i++){const c=grp(g,0,1.4,0,i*PI/3);horn(c,[[0,0,.56],[0,.18,.72],[0,.42,.68]],.055,.012,bone(),{n:7})}
 for(let i=0;i<14;i++)put(g,new T.DodecahedronGeometry(.15),glow('#5a2a24','#b8330f',.7),[Math.cos(i*2.4)*.115*Math.sqrt(i),1.5-.008*i,Math.sin(i*2.4)*.115*Math.sqrt(i)],[i,i,0],{line:false});return g}

export function mushroom(p,purple){const g=grp(p),skin=flesh('#f6dcb4'),dark=stone('#8a4c68');
 // a plump, creased body
 const b=spin([[0,.08],[.4,.1],[.52,.26],[.5,.5],[.4,.78],[.34,1.05],[.38,1.25],[0,1.3]],26);{const q=b.attributes.position;for(let i=0;i<q.count;i++){const X=q.getX(i),Y=q.getY(i),Z=q.getZ(i),a=Math.atan2(X,Z),r=1+Math.sin(a*9)*.022+Math.max(0,Math.cos(a))*.1*Math.max(0,1-Math.abs(Y-.42)*2.4);q.setXYZ(i,X*r,Y,Z*r)}b.computeVertexNormals()}put(g,b,skin,[0,0,0],[0,0,0],{low:.55,high:1.1});
 // ragged skirt under the cap
 const sk=new T.CylinderGeometry(.36,.56,.24,18,1,true);{const q=sk.attributes.position;for(let i=0;i<q.count;i++)if(q.getY(i)<-.1){q.setY(i,q.getY(i)-Math.abs(Math.sin(Math.atan2(q.getX(i),q.getZ(i))*4.5))*.1)}sk.computeVertexNormals()}const sm=soft('skirt',{map:stoneT,color:'#cdb18e',side:T.DoubleSide});put(g,sk,sm,[0,1.12,-.02],[0,0,0],{line:false});
 // heavy cap: painted top, folded rim, gills below
 const prof=[[0,.92],[.3,.89],[.62,.76],[.86,.54],[1.0,.26],[1.03,.08],[.97,-.04],[.86,-.02]],cg=spin(prof.reverse(),36);{const q=cg.attributes.position,u=cg.attributes.uv;for(let i=0;i<q.count;i++){const X=q.getX(i),Y=q.getY(i),Z=q.getZ(i),a=Math.atan2(X,Z),f=Math.max(0,1-Y/.6);q.setXYZ(i,X*(1+Math.sin(a*5+1)*.035*f),Y+Math.sin(a*3)*.05*f+Math.sin(a*7)*.02*f,Z*(1+Math.sin(a*5+1)*.035*f));}cg.computeVertexNormals()}
 const cm=mats['cap'+purple]||(mats['cap'+purple]=new T.MeshPhongMaterial({vertexColors:true,map:purple?capT('#a86cc4','#74409e','#3d1f63'):capT('#d65a70','#a92f52','#5f1a44'),shininess:26,specular:'#6a4858'}));
 const head=grp(g,0,1.2,-.05);head.rotation.x=-.1;put(head,cg,cm,[0,0,0],[0,0,0],{uv:1,low:.7,high:1.1});for(const [a,e,q] of[[.35,.5,.17],[-.75,.75,.13],[1.45,.62,.15],[2.5,.45,.18],[3.7,.7,.14],[4.8,.48,.16],[-.15,1.12,.15],[.95,.2,.1],[-.6,.24,.11],[3.1,.18,.12],[1.9,1.05,.1],[4.2,.2,.1]]){const c=grp(head,0,0,0,a);put(c,new T.SphereGeometry(q,9,3,0,PI*2,0,PI/2),stone('#fff0d6'),[0,Math.sin(e)*.89+.02,Math.cos(e)*1.0],[PI/2-e,0,0],{scale:[1,.32,1.1],low:.75,line:false})}
 put(head,cyl(.9,.3,.14,30),dark,[0,-.04,0],[0,0,0],{line:false});for(let i=0;i<14;i++){const a=i/14*PI*2;put(head,new T.BoxGeometry(.03,.12,.5),skin,[Math.sin(a)*.63,-.07,Math.cos(a)*.63],[-.2,a,0],{line:false,low:.5,high:.8})}
 // hooded glowing eyes, heavy brow, crooked mouth with tusks
 for(const s of[-1,1]){put(g,ball(.15,14,10),dark,[s*.19,.86,.36],[0,0,0],{line:false,scale:[1,.95,.6]});put(g,ball(.115,14,10),glow('#ffd86a','#e88a1c',.75),[s*.185,.85,.41],[0,0,0],{line:false,scale:[1,1,.6]});put(g,ball(.05,8,6),stone('#2a0f2a'),[s*.165,.84,.475],[0,0,0],{line:false,scale:[.7,1.3,.5]});
  horn(g,[[s*.03,.9,.5],[s*.17,.97,.5],[s*.34,1.06,.36]],.065,.045,dark,{n:6});
  horn(g,[[s*.13,.5,.52],[s*.17,.56,.6],[s*.16,.68,.61]],.04,.008,bone(),{n:5});
  // arms with three claws, and stubby toed feet
  const am=grp(g,s*.46,.72,.05);horn(am,[[0,0,0],[s*.2,-.08,.08],[s*.28,-.24,.24]],.11,.13,skin,{n:8});for(const c of[-1,0,1])horn(am,[[s*.28+c*.07,-.3,.3],[s*.28+c*.1,-.36,.42],[s*.28+c*.09,-.46,.45]],.035,.008,bone(),{n:4,line:false});
  put(g,ball(.2,14,10),dark,[s*.24,.12,.12],[0,s*.2,0],{scale:[1,.65,1.35]});for(const c of[-1,0,1])put(g,ball(.055,8,6),bone(),[s*.24+c*.09,.07,.37],[0,0,0],{line:false})}
 horn(g,[[-.17,.55,.53],[0,.5,.57],[.17,.55,.53]],.028,.028,dark,{n:6,line:false});
 // little mushrooms on its back and side
 for(const [X,Y,Z,r] of[[.4,.42,-.28,.12],[-.36,.36,-.34,.09]]){put(g,cyl(.03,.045,.16,8),skin,[X,Y,Z],[0,0,X>0?-.7:.7],{line:false});put(g,new T.SphereGeometry(r,12,7,0,PI*2,0,PI/2),stone('#c84c64'),[X*1.18,Y+.05,Z*1.05],[0,0,X>0?-.6:.6])}
 return g}

export function knight(p,x,z,ry){const g=grp(p,x,0,z,ry,1.12);
 for(const s of[-1,1])for(const f of[-1,1])put(g,block(.8,.3,.8,.06),stone(pick(GREYS)),[s*.4,.15,f*.4],[0,0,0],E);put(g,block(1.3,.26,1.3,.06),stone('#a094b6'),[0,.42,0],[0,0,0],E);put(g,block(.7,.12,.04,.02),gold(),[0,.42,.66],[0,0,0],{line:false});
 const k=grp(g,0,.55,0);
 for(const s of[-1,1]){put(k,block(.22,.14,.38,.06),steel(),[s*.18,.07,.05]);put(k,cyl(.12,.1,.4,12),steel(),[s*.17,.32,0]);put(k,ball(.125,12,8),gold(),[s*.17,.53,.04],[0,0,0],{scale:[1,.8,1]});put(k,cyl(.17,.13,.3,12),iron(),[s*.17,.7,0]);
  put(k,block(.24,.3,.08,.04),steel(),[s*.17,.86,.2],[-.22,s*.25,0])}
 put(k,spin([[.3,0],[.26,.12],[.27,.3],[.36,.52],[.34,.7],[.17,.78],[0,.79]],20),steel(),[0,.88,0],[0,0,0],{scale:[1,1,.82]});put(k,tor(.27,.05),leather(),[0,1.0,0],[PI/2,0,0],{scale:[1,.82,1]});put(k,ball(.07,10,8),gold(),[0,1.0,.24],[0,0,0],{scale:[1,1,.5]});
 horn(k,[[-.24,1.5,.18],[0,1.36,.3],[.24,1.5,.18]],.03,.03,gold(),{n:8,line:false});put(k,block(.05,.34,.05,.02),gold(),[0,1.26,.28],[.12,0,0],{line:false});
 for(const s of[-1,1]){for(let i=0;i<3;i++)put(k,new T.SphereGeometry(.23-i*.025,16,8,0,PI*2,0,PI/2),i?steel():gold(),[s*(.4+i*.04),1.5-i*.09,0],[0,0,-s*(.35+i*.18)],{scale:[1,.75,1.05]})}
 horn(k,[[.44,1.42,0],[.56,1.16,.04],[.5,.98,.28]],.1,.09,steel(),{n:8});horn(k,[[-.44,1.42,0],[-.56,1.16,.06],[-.38,1.02,.34]],.1,.09,steel(),{n:8});put(k,ball(.11,10,8),leather(),[.5,.98,.3]);
 // helmet with a slit visor, gold crest, horns and a flowing plume
 const h=grp(k,0,1.72,.02);put(h,spin([[.2,0],[.28,.08],[.32,.26],[.3,.44],[.18,.58],[0,.64]],20),steel());put(h,block(.4,.1,.12,.03),stone('#1c1230'),[0,.29,.27],[0,0,0],{line:false});for(const s of[-1,1])put(h,ball(.03,8,6),glow('#c58aff','#9a4fff',.9),[s*.09,.29,.335],[0,0,0],{line:false});
 put(h,block(.46,.07,.2,.03),gold(),[0,.385,.22]);horn(h,[[0,.1,.36],[0,.26,.37],[0,.5,.25],[0,.64,0],[0,.56,-.22]],.035,.035,gold(),{n:12});for(const y of[.08,.14,.2])for(const s of[-1,1])put(h,block(.09,.022,.03,.008),stone('#1c1230'),[s*.1,y,.29],[0,s*.35,0],{line:false});
 for(const s of[-1,1])horn(h,[[s*.28,.38,0],[s*.46,.46,-.02],[s*.52,.68,-.06]],.07,.012,bone(),{ribs:1,n:10});for(const [a,l] of[[-.12,.9],[0,1],[.12,.85]])horn(h,[[a*.3,.62,-.04],[a,.88,-.18],[a*1.6,.74,-.46],[a*1.8,.3*l,-.56]],.07,.02,wood('#b83464'),{n:12});
 // shield with the dragon crest, and a halberd
 const sh=new T.Shape();sh.moveTo(-.4,.42);sh.quadraticCurveTo(0,.56,.4,.42);sh.quadraticCurveTo(.46,-.2,0,-.62);sh.quadraticCurveTo(-.46,-.2,-.4,.42);const rim=new T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelSize:.045,bevelThickness:.03,bevelSegments:2,curveSegments:10}),f=new T.ShapeGeometry(sh,12);{const q=f.attributes.position,u=f.attributes.uv;for(let i=0;i<q.count;i++)u.setXY(i,.5+q.getX(i)/1.1,.54+q.getY(i)/1.2)}
 const S=grp(k,-.36,1.02,.48,-.18);put(S,rim,gold());put(S,f,soft('shield',{map:shieldT}),[0,0,.095],[0,0,0],{uv:1,line:false,low:.8});
 put(k,cyl(.035,.035,2.7,8),wood('#5f3626'),[.53,1.1,.34]);horn(k,[[.53,2.4,.34],[.53,2.98,.34]],.07,.006,steel(),{n:4,sides:4});const ax=new T.Shape();ax.moveTo(0,-.12);ax.quadraticCurveTo(.2,-.12,.34,-.32);ax.quadraticCurveTo(.46,0,.34,.32);ax.quadraticCurveTo(.2,.12,0,.12);put(k,new T.ExtrudeGeometry(ax,{depth:.03,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1}),steel(),[.55,2.2,.32]);put(k,cyl(.06,.06,.36,8),gold(),[.53,2.2,.34]);return g}


export function cannon(p,x,z){const g=grp(p,x,0,z);plinth(g,'#5a2438');
 // wooden carriage with spoked wheels
 for(const s of[-1,1]){put(g,block(.14,.5,1.5,.04),wood('#8a5636'),[s*.4,.85,-.1],[.12,0,0],{...E,tile:.8});put(g,block(.06,.08,1.3,.02),gold(),[s*.48,1.05,-.1],[.12,0,0],{line:false});
  const w=grp(g,s*.62,.92,.1);put(w,tor(.42,.075),wood('#6b3f2c'),[0,0,0],[0,PI/2,0]);put(w,cyl(.12,.12,.16,10),gold(),[0,0,0],[0,0,PI/2]);for(let i=0;i<3;i++)put(w,new T.BoxGeometry(.05,.78,.07),wood('#8a5636'),[0,0,0],[i*PI/3,0,0],{line:false})}
 put(g,block(.7,.14,.3,.04),wood('#6b3f2c'),[0,.72,-.6],[0,0,0],E);
 // the barrel is a dragon's neck, its open jaws the mouth
 const b=grp(g,0,1.4,.05);b.rotation.x=1.22;put(b,spin([[0,-.98],[.12,-.95],[.16,-.86],[.1,-.8],[.36,-.74],[.42,-.55],[.36,0],[.3,.5],[.34,.62],[.36,.86],[.24,.88],[.22,.5],[0,.5]],22),iron('#4a4170'));
 for(const [y,r] of[[-.52,.42],[-.05,.37],[.48,.32]])put(b,tor(r,.05),gold(),[0,y,0],[PI/2,0,0]);
 for(const y of[-.35,.12,.34])horn(b,[[0,y,-.32],[0,y-.06,-.5],[0,y-.22,-.6]],.08,.012,bone(),{n:5});
 for(const s of[-1,1]){horn(b,[[s*.22,.56,-.24],[s*.42,.4,-.4],[s*.46,.1,-.5]],.1,.015,bone(),{ribs:1,n:10});put(b,ball(.075,10,8),glow('#ffb84a','#ff8a1e',.8),[s*.27,.66,-.2],[0,0,0],{line:false});horn(b,[[s*.14,.62,-.34],[s*.27,.74,-.3],[s*.36,.72,-.16]],.045,.03,gold(),{n:6,line:false});
  for(const a of[.5,1,2.2,2.7])put(b,new T.ConeGeometry(.04,.16,4),bone(),[s*Math.sin(a)*.3,.92,-Math.cos(a)*.3],[0,0,0],{line:false})}
 put(b,cyl(.23,.23,.02,14),glow('#4a1a14','#b8330f',.55),[0,.6,0],[0,0,0],{line:false});return g}

export function spikes(p,x,z){const g=grp(p,x,0,z);put(g,block(2,.18,2,.06),iron('#4f486a'),[0,.12,0],[0,0,0],E);for(const s of[-1,1]){put(g,block(2.08,.12,.16,.03),gold(),[0,.2,s*.95],[0,0,0],{line:false});put(g,block(.16,.12,2.08,.03),gold(),[s*.95,.2,0],[0,0,0],{line:false});for(const t of[-1,1])horn(g,[[s*.92,.2,t*.92],[s*1.08,.36,t*1.08],[s*1.02,.62,t*1.02]],.09,.015,gold(),{n:6})}
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){put(g,cyl(.17,.22,.12,8),iron('#38324e'),[i*.56,.25,j*.56],[0,0,0],{line:false});horn(g,[[i*.56,.24,j*.56],[i*.58,.7,j*.56],[i*.54+j*.03,1.2,j*.6]],.13,.008,(i+j)%2?steel():bone(),{n:6,ribs:!((i+j)%2)})}return g}

export function torch(p,x,z,ry){const g=grp(p,x,3.3,z,ry);put(g,spin([[0,-.5],[.07,-.4],[.1,-.1],[.24,.1],[.28,.26],[.2,.24],[0,.16]],12),iron('#4a3f5e'));put(g,tor(.26,.04),gold(),[0,.22,0],[PI/2,0,0]);for(const q of[-1,0,1])horn(g,[[q*.14,-.05,.12],[q*.26,.12,.26],[q*.26,.42,.22]],.05,.012,bone(),{n:6});horn(g,[[0,-.35,0],[0,-.45,-.25],[0,-.1,-.5]],.05,.05,gold(),{n:6})}

export function chest(p,x,z,ry){const g=grp(p,x,0,z,ry);put(g,block(1.3,.62,.85,.06),wood('#8a5030'),[0,.36,0],[0,0,0],{...E,tile:.8});put(g,new T.CylinderGeometry(.44,.44,1.28,12,1,false,0,PI),wood('#9a5c38'),[0,.66,0],[0,0,PI/2],{tile:.8});
 for(const s of[-.46,0,.46]){put(g,tor(.45,.045,PI,20),gold(),[s,.66,0],[0,PI/2,0],{line:false});put(g,block(.1,.6,.9,.02),gold(),[s,.36,0],[0,0,0],{line:false})}put(g,block(1.36,.09,.92,.03),iron(),[0,.66,0]);
 for(const s of[-1,1])for(const f of[-1,1])horn(g,[[s*.6,.2,f*.4],[s*.74,.1,f*.52],[s*.7,0,f*.6]],.09,.03,gold(),{n:4});
 put(g,block(.24,.3,.08,.03),gold(),[0,.6,.46]);put(g,ball(.06,8,6),glow('#d46a9a','#8a1e5c',.6),[0,.6,.52],[0,0,0],{line:false});for(let i=0;i<14;i++)put(g,cyl(.13,.13,.045,8),gold(),[rnd(-1,1),.03+rnd(0,.09),rnd(.6,1.15)],[rnd(-.3,.3),0,rnd(-.3,.3)],{line:false})}

// a carved bookcase, built around its own foot
export function shelf(p,x,z,ry){const g=grp(p,x,0,z,ry),W='#6b4029';put(g,block(3,3.5,.16,.03),wood('#452a20'),[0,1.8,-.26],[0,0,0],{line:false});for(const s of[-1,1]){put(g,block(.2,3.6,.56,.05),wood(W),[s*1.45,1.8,-.05],[0,0,0],E);put(g,ball(.13,10,8),gold(),[s*1.45,3.98,-.05]);put(g,block(.26,.3,.62,.05),wood('#5a3524'),[s*1.45,.15,-.05],[0,0,0],E)}
 for(let r=0;r<4;r++)put(g,block(2.8,.12,.5,.03),wood(W),[0,.22+r*1.1,-.05],[0,0,0],E);put(g,block(3.2,.22,.66,.06),wood(W),[0,3.7,-.05],[0,0,0],E);put(g,block(3.1,.05,.68,.02),gold(),[0,3.56,-.04],[0,0,0],{line:false});horn(g,[[-.5,3.8,.2],[0,4.05,.22],[.5,3.8,.2]],.06,.06,gold(),{n:8,line:false});
 for(let r=0;r<3;r++){let X=-1.3;while(X<1.18){const w=rnd(.13,.27),h=rnd(.62,.88),t=rnd()<.12?.16:0,c=pick(['#9c3448','#34558f','#48744a','#b08436','#6a4690','#8a5a3a']);put(g,block(w,h,.32,.03),stone(c),[X+w/2,.3+r*1.1+h/2,.02],[0,0,-t],{low:.7,high:1.05});if(w>.17)for(const k of[.18,.82])put(g,new T.BoxGeometry(w*.98,.035,.33),gold(),[X+w/2,.3+r*1.1+h*k,.025],[0,0,-t],{line:false});X+=w+.025+t*.6}}}

// the monsters' gate: two rune towers and a horned arch
export function portal(g){for(const x of[-4.6,4.6]){for(let r=0;r<7;r++)put(g,block(r%2?2.05:2.2,1.18,r%2?2.05:2.2,.12),stone(pick(['#5d5284','#544a78','#665a8e'])),[x,.62+r*1.2,0],[0,0,0],{...E,tile:.35});put(g,block(2.5,.34,2.5,.1),stone('#6d6194'),[x,8.6,0],[0,0,0],E);put(g,block(2.35,.12,2.35,.04),gold(),[x,8.38,0],[0,0,0],{line:false});
  const f=new T.ConeGeometry(1.75,2.6,6);put(g,f,stone('#8e2f5a'),[x,10.05,0],[0,PI/6,0],{tile:.4});put(g,ball(.2,10,8),gold(),[x,11.4,0]);for(const [a,b] of[[-1,1],[1,1],[-1,-1],[1,-1]])horn(g,[[x+a*1.05,8.7,b*1.05],[x+a*1.4,9.1,b*1.4],[x+a*1.3,9.8,b*1.3]],.16,.02,bone(),{n:8,ribs:1});
  for(let i=0;i<4;i++){const y=1.5+i*1.8;put(g,new T.OctahedronGeometry(.32),glow('#c86bff','#a03cf0',.9),[x,y,1.08],[0,0,0],{scale:[.8,1.2,.4],line:false});put(g,tor(.42,.05,PI*2,20),gold(),[x,y,1.06],[0,0,0],{line:false})}}
 for(let i=0;i<11;i++){const a=(i+.5)/11*PI;put(g,block(1.3,1.12,1.5,.12),stone(pick(['#6a5c94','#5f5288','#74669e'])),[Math.cos(a)*4.3,3.8+Math.sin(a)*4.3,0],[0,0,a+PI/2],{...E,tile:.4})}
 for(let i=1;i<10;i++){const a=i/10*PI,s=Math.cos(a);horn(g,[[s*3.8,3.8+Math.sin(a)*3.8,.5],[s*3.35,3.8+Math.sin(a)*3.35,.75],[s*3.0,3.8+Math.sin(a)*3.0,.55]],.17,.015,bone(),{n:6})}
 // dragon skull at the top of the arch
 const k=grp(g,0,8.35,.75,0,1.7);k.rotation.x=.25;put(k,block(.62,.5,.5,.14),bone(),[0,0,0],[0,0,0],E);put(k,block(.42,.5,.42,.1),bone(),[0,-.38,.16],[0,0,0],E);for(const s of[-1,1]){put(k,ball(.1,10,8),glow('#d88aff','#b04cff',1),[s*.17,.02,.25],[0,0,0],{line:false});horn(k,[[s*.25,.2,0],[s*.6,.42,-.05],[s*.78,.9,-.1],[s*.6,1.2,-.1]],.14,.015,bone(),{ribs:1});horn(k,[[s*.3,-.05,0],[s*.55,-.05,.05],[s*.7,.12,.05]],.07,.01,bone(),{n:7});horn(k,[[s*.12,-.58,.32],[s*.12,-.7,.38],[s*.11,-.84,.34]],.045,.008,bone(),{n:4,line:false})}}

/* ---------- floor, road, walls and banners ---------- */
const surface=(t,x,y)=>{t.repeat.set(x,y);return t};
export const surfaces={
 floor:()=>surface(masonry(4,4,['#6b5f7c','#625673','#74677f','#5c506e'],'#2c2240',7),4.6,7.8),
 wall:()=>{const t=masonry(8,4,['#8a7c9f','#7a6d92','#95869f','#80729a'],'#34294c',6);return(x,y)=>surface(t.clone(),x*.8,y*.8)},
 road:()=>masonry(5,4,['#c3a585','#b59479','#cfb28e','#ad8f7c'],'#4f3a40',7),
 banner:c=>paint(256,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<5;i++)blob(x,i*64,h/2,46,'20,0,30',.25);x.strokeStyle='#e3b552';x.lineWidth=12;x.strokeRect(12,12,w-24,h-24);emblem(x,w/2,h*.42,1,'#e3b552')})};

// a thin edge of light from above, so the dark hero stands out from the floor
export function rim(m){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','float rimK=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.6);outgoingLight+=vec3(.62,.46,.95)*rimK*.34*smoothstep(-.2,.7,normalize(vNormal).y);\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'rim'}
// the pieces above, for models in other files
export const kit={put,block,cyl,ball,tor,spin,E,grp,horn,rivets,stones,plinth,stone,wood,gold,iron,steel,bone,flesh,leather,glow,soft,shiny,tint,paint,emblem,shieldT,slateT,pick};
