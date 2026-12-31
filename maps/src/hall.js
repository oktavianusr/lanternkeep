// The castle hall and the Winding map, copied from ../../battle/index.html.
// New here: each wall, and each tall thing, is its own batch that can fade out of the way.
import * as T from 'three';
import {merge} from './merge.js';
import * as look from './look.js';
import {places} from './places.js';
import {decor} from './decor.js';
import {makeLand} from './land.js';

// each map: the monsters' ways (all end at the lantern), towers, spikes and where the hero starts
export const MAPS=[{"name":"Two paths","where":"Castle hall","rule":"Two doors on different sides. Roads climb onto the upper floor, cross a bridge and split. The lantern stands off to the right.","hero":[5,9],"ways":[[[-14,-74,0],[-14,-64,0],[4,-64,3],[11,-56,4.5],[10,-48,4.5],[-4,-48,3],[-18,-42,0],[-18,-28,0],[-8,-22,2],[-8,-10,2],[-18,-4,0],[-13,5,0],[9,5,1]],[[24.5,-38,0],[15,-38,0],[12,-30,0],[18,-22,1],[17,-12,3],[9,-8,2],[9,5,1]],[[-14,-74,0],[-14,-64,0],[4,-64,3],[11,-56,4.5],[10,-48,4.5],[-4,-48,3],[-4,-34,3],[2,-26,4.5],[2,-16,4.5],[9,-8,2],[9,5,1]],[[24.5,-38,0],[15,-38,0],[-4,-34,3],[2,-26,4.5],[2,-16,4.5],[9,-8,2],[9,5,1]]],"lamps":[[9,5]],"gates":[[-14,-75.6,0,0.85],[25,-38,-1.5708,0.42]],"pits":[[2,-21,4.4,0]],"marks":{"library":[18,-60,5,3],"feast":[-14,-54,5,1.5],"throne":[-1,-56,3.2,5],"forge":[-16,-15.5,3.6,0],"treasure":[18.5,2,3.6,3.2],"armoury":[4,-41.4,1.8,3],"study":[-19,-70,2.6,2.4],"house":[-1,-4.5,3.1,2]}},{"name":"Moonlit garden","place":"garden","where":"Castle garden at night","rule":"The lantern stands on a hill, with five doors around it. A new one opens every wave, up to wave 5.","hero":[3,-24.6],"ways":[[[-8,-74,0],[-8,-65,1],[8,-60,4],[8,-50,6],[-4,-46,6],[-4,-38,4],[7,-30,5]],[[-24.5,2,0],[-12,2,0],[-5,-5,1.5],[-16,-12,3.5],[-16,-20,3.5],[-4,-20,2],[7,-18,2.5],[7,-30,5]],[[24.5,-58,7],[16,-58,7],[16,-46,5],[20,-38,3],[14,-30,4.5],[7,-30,5]],[[-24.5,-44,2],[-15,-44,2],[-19,-32,0],[-8,-28,1.5],[7,-30,5]],[[24.5,-2,3],[15,-2,3],[9,5,0],[1,1,0],[4,-9,1],[17,-12,4],[7,-18,2.5],[7,-30,5]]],"lamps":[[7,-30]],"gates":[[-8,-74.8,0,0.85],[-25.2,2,1.5708,0.5],[25.2,-58,-1.5708,0.5],[-25.2,-44,1.5708,0.5],[25.2,-2,-1.5708,0.5]],"waves":[1,2,3,4,5],"pits":[[12.2,-14.9,3.6,-1.4],[8,-55,4.1,-0.6]],"marks":{"maze":[-17,-60,5.4,3],"fountain":[-5,-55,3,4],"greenhouse":[18.5,7,3.4,1.5],"pond":[17,-69,3.4,2],"beds":[19.5,-24,3,5],"gazebo":[-19,-5.5,2.6,5.5],"oak":[8,-41,2.6,7],"cottage":[2,-68.5,2.6,4],"mill":[-9.5,8,2.6,3.5]}},{"name":"Mushroom cave","place":"cave","where":"Under the castle","rule":"One door high up, one down low. Roads cross chasms on bridges towards three lanterns. You lose if any goes out.","hero":[-1,7.6],"ways":[[[-10,-74,6],[-10,-64,6],[-19,-58,4],[-19,-47,3],[-6,-42,3],[-14,-32,1],[-20,-24,0],[-12,-14,3],[-17,-5,1],[-17,3,1]],[[24.5,-58,0],[14,-58,0],[8,-50,1.5],[-6,-42,3],[-2,-32,5],[-2,-20,5],[8,-14,2],[-1,-6,0],[4,6,0]],[[24.5,-58,0],[14,-58,0],[8,-50,1.5],[10,-40,4],[20,-36,6],[18,-22,6]],[[-10,-74,6],[-10,-64,6],[-19,-58,4],[-19,-47,3],[-6,-42,3],[-2,-32,5],[-2,-20,5],[8,-14,2],[-1,-6,0],[4,6,0]]],"lamps":[[-17,3],[4,6],[18,-22]],"gates":[[-10,-74.8,0,0.85],[25.2,-58,-1.5708,0.5]],"pits":[[-2,-26,4.6,-1.5],[15,-38,4.2,-0.5]],"marks":{"lake":[16,-3,6,-0.6],"bones":[3,-65,5,2.5],"giant":[-9,-23,2.4,5],"camp":[-7,4,3,2.4],"cart":[20,-47.5,2.4,3],"totem":[7,-27,2.4,2.5],"falls":[-21,-68,2.6,2.4],"huts":[-21,-36.4,2.6,3.4]}},{"name":"Snowy rooftop","place":"roof","where":"On top of the castle","rule":"The road starts on the highest roof and winds down past towers and houses, splitting twice. Fewer, much tougher monsters.","hero":[-7.5,7],"ways":[[[10,-74,8],[10,-66,8],[-14,-62,5],[-18,-50,5],[-8,-40,3],[-2,-32,4],[-2,-24,4],[-16,-20,2],[-19,-8,0],[-12,2,0]],[[10,-74,8],[10,-66,8],[19,-58,6],[19,-45,3],[8,-38,3],[-2,-32,4],[-2,-24,4],[12,-20,6],[17,-8,3],[8,0,0],[-12,2,0]],[[10,-74,8],[10,-66,8],[-14,-62,5],[-18,-50,5],[-8,-40,3],[-2,-32,4],[-2,-24,4],[12,-20,6],[17,-8,3],[8,0,0],[-12,2,0]],[[10,-74,8],[10,-66,8],[19,-58,6],[19,-45,3],[8,-38,3],[-2,-32,4],[-2,-24,4],[-16,-20,2],[-19,-8,0],[-12,2,0]]],"lamps":[[-12,2]],"gates":[[10,-74.8,0,0.85]],"pits":[[-2,-64,4,1],[5,-22,4.2,-1.5]],"marks":{"keep":[0,-10.5,3.4,2],"bell":[3,-51,3.4,7],"catapult":[-8,-53,3,7.5],"dome":[9.5,-29,2.7,1.5],"nest":[19,4,3.4,5],"hut":[-19,-69,3,3],"hall":[20.5,-70,3.6,9],"scope":[-13.5,-31,2.2,5.5],"snowman":[1,8,1.4,1]}}];

export function makeHall(index=0){
const V=(x,y,z)=>new T.Vector3(x,y,z),V2=(x,y)=>new T.Vector2(x,y);let seed=7;
const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed/2147483647)},pick=a=>a[Math.floor(rnd(0,a.length))];
const {M,G,ink,line:INK,lay}=look;let S;const cache={};
function add(geo,mat,p,x=0,y=0,z=0,line=true,own=false){if(mat.map&&!own)geo=lay(geo,.45);const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);if(line){const l=new T.Mesh(geo,INK);l.userData.ink=1;o.add(l)}return o}
const ball=(r,w=20,h=14)=>new T.SphereGeometry(r,w,h),cyl=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n),cone=(r,h,n=20)=>new T.ConeGeometry(r,h,n),cap=(r,l)=>new T.CapsuleGeometry(r,l,6,14),tor=(r,t,a=Math.PI*2)=>new T.TorusGeometry(r,t,8,28,a);
function rbox(w,h,d,r=.12){const s=new T.Shape(),x=-w/2+r,y=-h/2+r,X=w/2-r,Y=h/2-r;s.moveTo(x,y-r);s.lineTo(X,y-r);s.quadraticCurveTo(X+r,y-r,X+r,y);s.lineTo(X+r,Y);s.quadraticCurveTo(X+r,Y+r,X,Y+r);s.lineTo(x,Y+r);s.quadraticCurveTo(x-r,Y+r,x-r,Y);s.lineTo(x-r,y);s.quadraticCurveTo(x-r,y-r,x,y-r);const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r*.6,bevelThickness:r,bevelSegments:2,curveSegments:4});g.translate(0,0,-(d-2*r)/2);return g}
const group=(x,y,z,k=1,p=S)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(k);p.add(g);return g};
function light(c,i,d,x,y,z,p=S){const l=new T.PointLight(c,i,d);l.position.set(x,y,z);p.add(l)}
// fire moves in the graphics chip, so merged flames can flicker at no extra cost
const clockU={value:0},sparks=[],flames=[];
function wobble(m){m.userData.fire=1;m.onBeforeCompile=s=>{s.uniforms.ft=clockU;s.vertexShader='uniform float ft;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n float fp=position.x*.9+position.z*.7;transformed.x+=sin(ft*9.+position.y*4.+fp)*.07;transformed.z+=cos(ft*7.+position.y*4.+fp)*.06;transformed.y+=sin(ft*13.+fp)*.08;')};m.customProgramCacheKey=()=>'fire';return m}
function flame(x,y,z,k=1){flames.push([x,y,z,k]);for(let i=0;i<5;i++)sparks.push([x+rnd(-.3,.3)*k,y+rnd(.4,1.2)*k,z+rnd(-.2,.2)])}
const bannerM={};
function banner(x,y,z,ry,c){const g=group(x,y,z);g.rotation.y=ry;add(cyl(.07,.07,1.5,8),M(0xd8a63c),g,0,0,0).rotation.z=Math.PI/2;const s=new T.Shape();s.moveTo(-.55,0);s.lineTo(.55,0);s.lineTo(.55,-2.1);s.lineTo(0,-1.65);s.lineTo(-.55,-2.1);const geo=new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false});{const p=geo.attributes.position,u=geo.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/1.1,1+p.getY(i)/2.1)}bannerM[c]=bannerM[c]||new T.MeshLambertMaterial({map:look.surfaces.banner(c===0xc2384f?['#9c2f48','#5c1636']:['#35549c','#1f2c62'])});add(geo,bannerM[c],g,0,-.05,0,false,true)}
function tex(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
function flat(w,h,map,x,y,z,rx,ry,extra={},basic=false){const key=basic&&map.uuid+JSON.stringify(extra),m=cache[key]||(basic?cache[key]=new T.MeshBasicMaterial({map,...extra}):new T.MeshLambertMaterial({map,...extra}));const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.receiveShadow=!basic;if(!basic)o.userData.dyn=1;S.add(o);return o}
let halo;function glowDisc(x,y,z,r,col,a=.5,rx=-Math.PI/2,ry=0){halo=halo||tex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#fff');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});flat(r*2,r*2,halo,x,y,z,rx,ry,{color:col,transparent:true,opacity:a,depthWrite:false,blending:T.AdditiveBlending},true)}
const solid=(o)=>{o.traverse(k=>k.castShadow=false);return o};
function makeRoute(WAY){const pts=[],at=[0],P=WAY.map(a=>new T.Vector2(a[0],a[1])),n=WAY.length,put=(v,y)=>pts.push({x:v.x,z:v.y,y});let last=P[0];put(P[0],WAY[0][2]);
for(let i=1;i<n;i++){const b=P[i],a=P[i-1],r=i<n-1?Math.min(2.2,a.distanceTo(b)/2,P[i+1].distanceTo(b)/2):0,s=b.clone().add(a.clone().sub(b).setLength(r)),y0=WAY[i-1][2],y1=WAY[i][2];
 for(let k=1;k<=12;k++){const t=k/12;put(last.clone().lerp(s,t),y0+(y1-y0)*t*t*(3-2*t))}last=s;
 if(i<n-1){const e=b.clone().add(P[i+1].clone().sub(b).setLength(r));for(const q of new T.QuadraticBezierCurve(s,b,e).getPoints(10).slice(1))put(q,y1);last=e}}
for(let i=1;i<pts.length;i++)at.push(at[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].z-pts[i-1].z));const len=at.at(-1);
return{len,get(d){d=Math.max(0,Math.min(len,d));let i=1;while(i<pts.length-1&&at[i]<d)i++;const a=pts[i-1],b=pts[i],f=at[i]-at[i-1]||1,t=(d-at[i-1])/f,dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1;return{x:a.x+dx*t,z:a.z+dz*t,y:a.y+(b.y-a.y)*t,up:(b.y-a.y)/f,dx:dx/l,dz:dz/l}}}}
// how far a point is from the nearest route
const dots=new Map(),dotsOf=R=>{if(!dots.has(R)){const l=[];for(let d=0;d<=R.len;d+=.5){const q=R.get(d);l.push([q.x,q.z,q.y])}dots.set(R,l)}return dots.get(R)};
const away=(x,z,list=ROUTES)=>{let m=9801;for(const R of list)for(const q of dotsOf(R)){const a=q[0]-x,b=q[1]-z,c=a*a+b*b;if(c<m)m=c}return Math.sqrt(m)};
const kerbStone=(()=>{const g=new T.CylinderGeometry(.2,.235,.26,4,1);g.rotateY(Math.PI/4);g.scale(1,1,2);return g.toNonIndexed()})();kerbStone.computeVertexNormals();
// where a road leaves the ground it becomes a bridge: deck, railing and stone legs
const box1=new T.BoxGeometry(1,1,1);
function rail(x,y,z,q){const p=add(new T.CylinderGeometry(.13,.16,1.5,6),M(0x6a4030),S,x,y+.75,z);p.rotation.y=0;const b=add(new T.BoxGeometry(.14,.16,1.9),M(0x8a5638),S,x,y+1.25,z,false);b.rotation.set(-Math.atan(q.up),Math.atan2(q.dx,q.dz),0,'YXZ')}
function bridges(){const seen=[];for(const R of ROUTES)for(let d=0;d<R.len;d+=.8){const q=R.get(d);if(!land.pit(q.x,q.z,.5)||seen.some(k=>Math.hypot(k[0]-q.x,k[1]-q.z)<.6))continue;seen.push([q.x,q.z]);const turn=[-Math.atan(q.up),Math.atan2(q.dx,q.dz),0,'YXZ'];
 const b=add(new T.BoxGeometry(4.7,.42,.86),M(seen.length%2?0x8a5638:0x7a4524),S,q.x,q.y-.16,q.z);b.rotation.set(...turn);
 if(seen.length%4===2)for(const s of[-1,1]){const x=q.x-q.dz*s*1.7,z=q.z+q.dx*s*1.7,f=land.H(x,z),h=q.y-.3-f;if(h>.6){add(new T.CylinderGeometry(.34,.46,h,8),M(0x6f6390),S,x,f+h/2,z)}}}}
let roadM;function road(){bridges();const laid=[];ROUTES.forEach((ROUTE,ri)=>{const W=2,edge={},pos=[],uv=[],idx=[],n=Math.ceil(ROUTE.len/.35);for(let i=0;i<=n;i++){const d=ROUTE.len*i/n,q=ROUTE.get(d);for(const s of[-1,1]){let e=[q.x-q.dz*s*W,q.z+q.dx*s*W];const w=edge[s];if(w&&(e[0]-w[0])*q.dx+(e[1]-w[1])*q.dz<0)e=w;edge[s]=e; // the inner edge waits in a tight bend, so the road never folds over itself
 pos.push(e[0],q.y+.13-ri*.012,e[1]);uv.push((s+1)/2,d/4)}if(i<n){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.setAttribute('normal',new T.Float32BufferAttribute(pos.map((v,i)=>i%3===1?1:0),3)); // always up: tight bends used to turn dark
roadM=roadM||new T.MeshLambertMaterial({map:look.surfaces.road(),side:2});const o=new T.Mesh(g,roadM);o.receiveShadow=true;o.userData.dyn=1;S.add(o);
const kerb={};for(let d=.4;d<ROUTE.len;d+=.85){const q=ROUTE.get(d);for(const s of[-1,1]){const kx=q.x-q.dz*s*2.15,kz=q.z+q.dx*s*2.15;if(away(kx,kz)<1.95||kerb[s]&&Math.hypot(kx-kerb[s][0],kz-kerb[s][1])<.62||laid.some(q=>q[2]!==ri&&Math.abs(q[0]-kx)<.6&&Math.abs(q[1]-kz)<.6))continue;kerb[s]=[kx,kz];laid.push([kx,kz,ri]);const k=add(kerbStone,M(0x6a4a8a),S,kx,q.y+.14,kz);k.rotation.set(-Math.atan(q.up),Math.atan2(q.dx,q.dz),0,'YXZ');if(land.pit(q.x,q.z)&&laid.length%2)rail(kx,q.y,kz,q)}}})}
const MAP=MAPS[index];
const ROUTES=MAP.ways.map(makeRoute),LP=MAP.ways[0][MAP.ways[0].length-1],END=ROUTES.map(R=>R.len-2.8);
const S0=S=new T.Scene(),solids=[],hit=(x,z,r)=>solids.push({x,z,r});
const land=makeLand(MAP,ROUTES,dotsOf);
MAP.towers=[];MAP.towers=land.spots(9,(x,z)=>away(x,z));
// free, level ground: for scenery
const clear=(x,z,r,rough=.3)=>away(x,z)>2.5+r&&!land.pit(x,z,r)&&Object.values(MAP.marks).every(m=>Math.hypot(m[0]-x,m[1]-z)>m[2]+r)&&MAP.towers.every(t=>Math.hypot(t[1]-x,t[2]-z)>1.7+r)&&MAP.lamps.every(l=>Math.hypot(l[0]-x,l[1]-z)>3.2+r)&&Math.hypot(MAP.hero[0]-x,MAP.hero[1]-z)>1.6+r&&MAP.gates.every(l=>Math.hypot(l[0]-x,l[1]-z)>7*l[3]+r)&&solids.every(q=>Math.hypot(q.x-x,q.z-z)>q.r+r)&&land.level(x,z,r)<rough;
// everything in the scenery stands on the ground, whatever its height
function helpers(){const H=land.H,up=(p,x,z)=>p===S?H(x,z):0;return{T,S,MAP,rbox,cyl,cone,ball,tor,M,G,tex,away,rnd,pick,hit,solid,road,clockU,cache,clear,land,flat,
 add:(g,m,p,x=0,y=0,z=0,...o)=>add(g,m,p,x,y+up(p,x,z),z,...o),group:(x,y,z,k=1,p=S)=>group(x,y+up(p,x,z),z,k,p),light:(c,i,d,x,y,z)=>light(c,i,d,x,y+H(x,z),z),flame:(x,y,z,k)=>flame(x,y+H(x,z),z,k),
 glowDisc:(x,y,z,...o)=>glowDisc(x,y+H(x,z),z,...o),gate:(x,z,ry,k)=>gate(x,z,ry,k),
 look:new Proxy(look,{get:(o,n)=>typeof o[n]==='function'&&['knight','brazier','chest','shelf'].includes(n)?(p,x,z,...a)=>{if(p!==S)return o[n](p,x,z,...a);const g=group(0,H(x,z),0);o[n](g,x,z,...a);return g}:o[n]})}}
const gates=[];
function roughStone(r,k,sx=1,sy=1,sz=1){const g=new T.IcosahedronGeometry(r,1),p=g.attributes.position,seen={};for(let i=0;i<p.count;i++){const id=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join(),q=seen[id]||(seen[id]=1+rnd(-k,k));p.setXYZ(i,p.getX(i)*q*sx,p.getY(i)*q*sy,p.getZ(i)*q*sz)}g.computeVertexNormals();return g}
function world(){if(MAP.place){places[MAP.place](helpers());return}
S.background=new T.Color(0x171033);S.fog=new T.Fog(0x2a1b4a,85,210);
S.add(new T.HemisphereLight(0xe0d8f4,0x6a4c54,2));const sun=new T.DirectionalLight(0xffdcb8,2.1);sun.position.set(-7,26,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;Object.assign(sun.shadow.camera,{left:-32,right:32,top:28,bottom:-80,far:140});S.add(sun);
const wallT=look.surfaces.wall();
{const f=look.surfaces.floor();f.repeat.set(9.2,16);const w=look.surfaces.wall()(1,1);w.repeat.set(.16,.16);S.add(...land.mesh(new T.MeshLambertMaterial({map:f}),new T.MeshLambertMaterial({map:w,color:0xf0e0ff}),0))}
road();
// four walls with a dark wooden wainscot, pillars and gold trim
const H=13,W=wallT(18,3),E=wallT(10,3);
flat(89,H,W,-25.5,H/2,-32.5,0,Math.PI/2);flat(89,H,W,25.5,H/2,-32.5,0,-Math.PI/2);flat(51,H,E,0,H/2,-77,0,0);flat(51,H,E,0,H/2,12,0,Math.PI);
for(const s of[-1,1]){solid(add(rbox(.35,.5,89,.08),M(0x6a4030),S,s*25.3,1.5,-33));add(rbox(.2,.14,89,.05),M(0xd8a63c),S,s*25.1,1.85,-33,false);solid(add(rbox(.6,.7,89,.12),M(0xb0a3c2),S,s*25.3,11.4,-33));
for(let z=-70;z<=11;z+=8){solid(add(cyl(.62,.72,11,12),M(0x6f6390),S,s*25,5.5,z));add(rbox(1.7,.55,1.7,.12),M(0xb0a3c2),S,s*25,.28,z);add(rbox(1.7,.55,1.7,.12),M(0xb0a3c2),S,s*25,11,z);add(tor(.66,.08),M(0xd8a63c),S,s*25,2.3,z,false).rotation.x=Math.PI/2}
// balcony with railing
solid(add(rbox(1.7,.35,89,.08),M(0x8a5638),S,s*24.7,5.4,-33));solid(add(rbox(.14,.14,89,.04),M(0xd8a63c),S,s*23.95,6.35,-33));for(let z=-76;z<=11;z+=1.2)solid(add(cyl(.07,.09,.9,6),M(0xb57a42),S,s*23.95,5.9,z,false));
for(let z=-72;z<=8;z+=8)solid(add(rbox(1.3,.3,.3,.06),M(0x5a3524),S,s*24.9,5.05,z))}
// stained glass with light spilling in
const glass=tex(256,384,g=>{g.fillStyle='#241a3d';g.beginPath();g.moveTo(8,384);g.lineTo(8,130);g.arc(128,130,120,Math.PI,0);g.lineTo(248,384);g.fill();g.save();g.beginPath();g.moveTo(22,372);g.lineTo(22,130);g.arc(128,130,106,Math.PI,0);g.lineTo(234,372);g.clip();for(let y=20;y<384;y+=40)for(let x=20;x<240;x+=36){g.fillStyle=pick(['#ffcf5c','#ff7a8a','#5cc8ff','#9d7bff','#6fe0a8']);g.beginPath();g.moveTo(x+18,y);g.lineTo(x+34,y+20);g.lineTo(x+18,y+40);g.lineTo(x+2,y+20);g.fill()}g.restore();g.strokeStyle='#241a3d';g.lineWidth=8;g.beginPath();g.moveTo(128,20);g.lineTo(128,384);g.stroke()});
for(const s of[-1,1])for(let z=-66;z<=6;z+=8){flat(3,4.5,glass,s*25.42,8.6,z,0,-s*Math.PI/2,{transparent:true},true);glowDisc(s*25.3,8.6,z,3.4,0xffb8d0,.22,0,-s*Math.PI/2);glowDisc(s*22,.07,z+.5,2.6,0xc79bff,.3)}
// banners, torches, braziers
for(const s of[-1,1])for(let z=-62;z<=2;z+=8){banner(s*24.2,9.6,z,-s*Math.PI/2,s<0?0xc2384f:0x2f62c9)}
for(const s of[-1,1])for(let z=-62;z<=2;z+=8){look.torch(S,s*24.25,z,-s*Math.PI/2);flame(s*24.25,3.55,z,1.05);glowDisc(s*24.4,3.8,z,2.4,0xff8a2a,.4,0,-s*Math.PI/2);glowDisc(s*23.2,.08,z,2.2,0xff9a3a,.35)}
for(const[x,z]of[[-22.8,-72],[22.8,-72],[-6,11],[6,11]]){if(away(x,z)<2.8)continue;hit(x,z,.7);look.brazier(S,x,z);flame(x,1.65,z,1.35);glowDisc(x,.09,z,3,0xff8a2a,.45)}
for(const[x,z]of[[-20,-6],[20,-30],[-20,-56]])light(0xff8a2a,40,13,x,3.5,z);
// chandeliers
for(const[cx,z]of[[-22,-14],[22,-6],[22,-40],[-22,-52]]){const R=S;S=group(0,0,0);S.userData.occ={x:cx,z,r:1.7,y0:8.6,y1:11};add(cyl(.05,.05,3,5),M(0x3a2f45),S,cx,10.6,z,false);add(tor(1.3,.12),M(0xd8a63c),S,cx,9.1,z).rotation.x=Math.PI/2;for(let i=0;i<8;i++){const a=i*.785,x=cx+Math.cos(a)*1.3,Z=z+Math.sin(a)*1.3;add(cyl(.09,.09,.45,6),M(0xfff0d8),S,x,9.4,Z,false);add(cone(.11,.3,6),wobble(G(0xffc247,2.2)),S,x,9.8,Z,false)}S=R;glowDisc(cx*.7,.1,z,3.6,0xffd590,.22)}
// clutter: barrels, crates, chests, coins, bookshelves, weapon racks, knight statues
const free=(x,z,r)=>away(x,z)>2.2+r&&MAP.towers.every(t=>Math.hypot(t[1]-x,t[2]-z)>1.3+r);
function barrel(x,y,z){if(!y)hit(x,z,.55);add(cyl(.5,.44,1.1,12),M(0x9a6236),S,x,y+.55,z);for(const h of[.25,.85])add(tor(.5,.05),M(0x4a3a4a),S,x,y+h,z,false).rotation.x=Math.PI/2}
function crate(x,y,z,k,a){hit(x,z,k*.6);const g=group(x,y+k/2,z);g.rotation.y=a;add(rbox(k,k,k,.07),M(0xb57a42),g);for(const h of[-1,1])add(rbox(k*1.04,.12,k*1.04,.03),M(0x7a4524),g,0,h*k*.38,0,false)}
function chest(x,z,a){hit(x,z,.75);look.chest(S,x,z,a)}
for(const s of[-1,1]){for(const z of[-59,-46,-24,-5,8])if(free(s*22.9,z,1)){barrel(s*23.3,0,z);barrel(s*23.6,0,z+1.1);barrel(s*23.4,1.1,z+.5);crate(s*22.3,0,z-.6,.9,rnd(0,1))}
if(free(s*22.6,-2+s*.6,.8))chest(s*22.6,-2+s*.6,-s*1.3);if(free(s*22.8,-20,.8))chest(s*22.8,-20,-s*1.6);
for(const z of[-70,-38,-14,2]){hit(s*24.7,z-.9,.7);hit(s*24.7,z+.9,.7);look.shelf(S,s*24.7,z,-s*Math.PI/2)}
for(const z of[-62,-32]){if(!free(s*23.4,z,.6))continue;hit(s*23.4,z,.9);look.knight(S,s*23.4,z,-s*Math.PI/2)}}
// portals set into the back wall
for(const g of MAP.gates)gate(...g);
{const h=helpers();decor({...h,rough:roughStone},'hall',{rug:c=>{const k='rug'+c;return cache[k]||(cache[k]=look.surfaces.banner(c===0xa83a52?['#b0455c','#6a1c3c']:['#4a68b0','#22356e']))}})}
// great door behind the hero
for(const s of[-1,1]){add(rbox(2.6,6,.4,.1),M(0x7a4524),S,s*1.35,3,11.7);for(const y of[1,3,5])add(rbox(2.5,.22,.15,.04),M(0x3a2f45),S,s*1.35,y,11.45,false);add(tor(.3,.07),M(0xffd257),S,s*.5,2.8,11.4,false)}add(tor(2.9,.45,Math.PI),M(0xb0a3c2),S,0,6,11.7)}
// a monsters' door that can stand anywhere, open or shut
function gate(x,z,ry,k){const Y=land.H(x,z),g=group(x,Y,z,k);g.rotation.y=ry;look.portal(g);solid(g);
const c=tex(512,512,q=>{const rg=q.createRadialGradient(256,256,10,256,256,256);rg.addColorStop(0,'#fff0ff');rg.addColorStop(.3,'#d66bff');rg.addColorStop(1,'#3d136e');q.fillStyle=rg;q.fillRect(0,0,512,512);q.strokeStyle='rgba(255,220,255,.65)';q.lineWidth=14;for(let a=0;a<6;a++){q.beginPath();for(let t=0;t<1;t+=.02){const an=a*1.047+t*4.5;q.lineTo(256+Math.cos(an)*t*250,256+Math.sin(an)*t*250)}q.stroke()}});
c.wrapS=c.wrapT=T.ClampToEdgeWrapping;c.center.set(.5,.5);const back=new T.Mesh(new T.CircleGeometry(4,40),new T.MeshBasicMaterial({color:0x1d1033}));back.position.set(0,3.8,-.5);g.add(back);
const d=new T.Mesh(new T.CircleGeometry(3.9,40),new T.MeshBasicMaterial({map:c}));d.position.set(0,3.8,-.4);d.userData.dyn=1;d.userData.portal=1;g.add(d);
const l=new T.PointLight(0xb45bff,90*k,20);l.position.set(x+Math.sin(ry)*2.6,Y+3.5*k+.6,z+Math.cos(ry)*2.6);S.add(l);gates.push({disc:d,light:l,power:90*k})}
function lantern(x,z){const Y=land.H(x,z);S.position.y=Y;look.lantern(S,x,z);for(let i=0;i<5;i++)flame(x+Math.cos(i*1.257)*.6,Y+1.26,z+Math.sin(i*1.257)*.6,.62);light(0xffb050,20,12,x,2.4,z)}
world();
const own=(x,z,r,y1,build)=>{const R=S,g=S=group(0,0,0);build();S=R;g.userData.occ={x,z,r,y0:land.H(x,z),y1:y1+land.H(x,z)};hit(x,z,r);return g};
for(const [x,z] of MAP.lamps)own(x,z,2.2,5.6,()=>lantern(x,z));
// arrows that light up in turn, showing which way the monsters walk (nine steps of light, each one mesh)
const arrows=[];{const sh=new T.Shape();sh.moveTo(0,.55);sh.lineTo(.6,-.1);sh.lineTo(.6,-.45);sh.lineTo(0,.15);sh.lineTo(-.6,-.45);sh.lineTo(-.6,-.1);const g=new T.ShapeGeometry(sh);g.rotateX(Math.PI/2);
 const lit=Array.from({length:9},()=>new T.MeshBasicMaterial({color:0xff3f7e,transparent:true,depthWrite:false,side:2})),all=new T.Group();let i=0;
 ROUTES.forEach((ROUTE,ri)=>{for(let d=3;d<END[ri];d+=2){const q=ROUTE.get(d);if(ri&&away(q.x,q.z,ROUTES.slice(0,ri))<1)continue;const m=new T.Mesh(g,lit[i++%9]);m.position.set(q.x,q.y+.2,q.z);m.rotation.set(-Math.atan(q.up),Math.atan2(q.dx,q.dz),0,'YXZ');all.add(m)}})
 merge(all);all.userData.dyn=1;S.add(all);arrows.push(...lit)}

/* ---------- batches: one per wall, one per tall thing, one for the rest ---------- */
const sides={west:new T.Group(),east:new T.Group(),back:new T.Group(),door:new T.Group()},clutter={west:new T.Group(),east:new T.Group()},rest=new T.Group(),occ=[],portals=[];
S.traverse(o=>{if(o.userData.portal)portals.push(o)});
for(const o of [...S.children]){if(o.isLight||o.userData.occ||o.userData.dyn&&o.isGroup)continue;const p=o.position;
 (p.x<=-23.7?sides.west:p.x>=23.7?sides.east:p.z<=-73.5?sides.back:p.z>=11?sides.door:p.y>.15&&p.x<=-21.9?clutter.west:p.y>.15&&p.x>=21.9?clutter.east:rest).add(o)}
const tall=S.children.filter(o=>o.userData.occ);
S.add(rest,...Object.values(sides),...Object.values(clutter));
// its own copy of each material, so fading one batch leaves the others alone
function batch(g){merge(g,[],o=>o.userData.dyn);const own=new Map();g.traverse(o=>{if(!o.isMesh)return;let m=own.get(o.material);if(!m){m=o.userData.ink?ink():o.material.clone();if(m.userData.fire)wobble(m);m.userData.base=m.opacity;m.userData.clear=m.transparent;own.set(o.material,m)}o.material=m;o.castShadow=!o.userData.ink&&!m.transparent;o.receiveShadow=!o.userData.ink});return{mats:[...own.values()],k:1}}
merge(rest,[],o=>o.userData.dyn);
for(const n in sides)sides[n]=batch(sides[n]);
for(const n in clutter)clutter[n]=batch(clutter[n]);
for(const g of tall)occ.push({...g.userData.occ,...batch(g)});
/* ---------- the mushroom monsters ---------- */
const KINDS=[[1,false],[1,true],[2.1,true]],made=[];
// built once per kind, then copied, so a wave is cheap
function monster(kind){if(!made[kind]){const R=S;S=new T.Group();const g=look.mushroom(S,KINDS[kind][1]);g.scale.setScalar(KINDS[kind][0]);merge(g);g.removeFromParent();S=R;made[kind]=g}const c=made[kind].clone();c.userData.k=KINDS[kind][0];return c}

/* ---------- towers the player builds ---------- */
const shade=new T.MeshBasicMaterial({color:0x140a22,transparent:true,opacity:.35,depthWrite:false}),shadeGeo=new T.CircleGeometry(1.45,24).rotateX(-Math.PI/2);
function model(kind,x,z,k){const R=S,g=S=group(0,0,0),m={bolt:()=>look.bolt(g,x,z,0,z-4),frost:()=>look.frost(g,x,z),cannon:()=>look.cannon(g,x,z),spikes:()=>look.spikes(g,x,z)}[kind]();S=R;if(kind==='cannon')m.rotation.y=.6;m.scale.setScalar(k);
 return g}
function place(kind,x,z,k){const Y=land.H(x,z),g=model(kind,x,z,k);g.position.y=Y;const b={...batch(g),x,z,r:1.35*k,y0:Y,y1:Y+3.8},solid={x,z,r:1.35*k},turning=[];g.traverse(o=>{if(o.isMesh)o.castShadow=false;if(o.userData.spin||o.userData.turn)turning.push({o,y:o.position.y})});
 const s=new T.Mesh(shadeGeo,shade);s.position.set(x,Y+.05,z);s.scale.setScalar(k);if(kind!=='spikes'){S0.add(s);occ.push(b);solids.push(solid)}moving.push(...turning);
 return()=>{S0.remove(g,s);g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});for(const [list,out] of [[occ,[b]],[solids,[solid]],[moving,turning]])for(const v of out){const i=list.indexOf(v);if(i>=0)list.splice(i,1)}}}
// the see-through preview while choosing a spot
function ghost(kind,mat){const g=model(kind,0,0,1);merge(g);const kids=[...g.children];g.clear();for(const o of kids)if(o.isMesh&&!o.userData.ink){o.material=mat;g.add(o)}return g}

/* ---------- moving things ---------- */
// sparks rise from every torch and brazier; each wall keeps its own, so they hide with it
const sparkM=new T.ShaderMaterial({uniforms:{t:clockU,scale:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'uniform float t,scale;varying float a;void main(){float s=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);float k=fract(t*(.5+s*.6)+s);vec3 p=position+vec3(sin(t*2.+s*30.)*.15*k,k*1.4-.5,cos(t*1.7+s*20.)*.15*k);a=1.-k;vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=scale*(.5+s*.6)/-m.z;gl_Position=projectionMatrix*m;}',
 fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(1.,.62,.2,a*(1.-d*1.2));}'});
const cloud=list=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(list.flat(),3));const o=new T.Points(g,sparkM);o.frustumCulled=false;S0.add(o);return o};
const where=([x,,z])=>x<=-23.7?'west':x>=23.7?'east':z<=-73.5?'back':z>=11?'door':'rest';
const clouds={},fire={};for(const n of ['west','east','back','door','rest']){clouds[n]=cloud(sparks.filter(p=>where(p)===n));const f=flames.filter(p=>where(p)===n);if(f.length)S0.add(fire[n]=look.fires(f,clockU))}
let clock=0;const moving=[],glows=new Map();
S0.traverse(o=>{if(o.userData.spin||o.userData.turn)moving.push({o,y:o.position.y});
 const m=o.material;if(o.isMesh&&m.isMeshBasicMaterial&&m.color&&(m.color.getHex()===0xff8a2a||m.color.getHex()===0xff9a3a))glows.set(m,m.color.clone())});
function animate(dt){
 for(const {o,y} of moving){o.rotation[o.userData.turn&&o.geometry?'z':'y']+=dt*(o.userData.spin||o.userData.turn);if(o.userData.bob)o.position.y=y+Math.sin(clock*o.userData.bob)*.14}
 let i=0;for(const [m,c] of glows){i++;m.color.copy(c).multiplyScalar(1+Math.sin(clock*9+i*2.1)*.14+Math.sin(clock*23+i)*.08)}
 for(const n in sides){clouds[n].visible=sides[n].k>.5;if(fire[n])fire[n].visible=clouds[n].visible}
 sparkM.uniforms.scale.value=innerHeight*.14}
function fade(b,to,dt){const k=b.k+(to-b.k)*Math.min(1,dt*10);if(Math.abs(k-b.k)<1e-4)return;b.k=Math.abs(k-to)<.01?to:k;
 for(const m of b.mats){const see=b.k<1||m.userData.clear;if(m.transparent!==see){m.transparent=see;m.needsUpdate=true}m.opacity=m.userData.base*b.k;m.visible=b.k>.02}}

function update(dt,cam,hero){clock+=dt;clockU.value=clock;animate(dt);
 for(const p of portals)p.material.map.rotation=-clock*1.2;
 arrows.forEach((a,i)=>a.opacity=.3+.65*Math.max(0,Math.sin(clock*4-i*.7)));
 // a wall hides while the camera is beyond it
 const c=cam.position,out={west:c.x<-23.3,east:c.x>23.3,back:c.z<-72.8,door:c.z>10.8};
 for(const n in sides)fade(sides[n],out[n]?0:1,dt);
 // barrels and chests along that wall turn see-through, so you still know where they are
 for(const n in clutter)fade(clutter[n],out[n]?.22:1,dt);
 // a tall thing turns see-through when it stands between the camera and the hero
 for(const o of occ){let block=false;for(let i=0;i<=20&&!block;i++){const k=i/24,x=c.x+(hero.x-c.x)*k,y=c.y+((hero.y||0)+1.6-c.y)*k,z=c.z+(hero.z-c.z)*k;block=y>o.y0&&y<o.y1&&Math.hypot(x-o.x,z-o.z)<o.r}fade(o,block?.22:1,dt)}}
const doors=n=>gates.forEach((g,i)=>{g.disc.visible=i<n;g.light.intensity=i<n?g.power:0});
return{map:MAP,H:land.H,doors,scene:S0,update,moving,clockU,solids,monster,name:MAP.name,routes:ROUTES,ends:END,route:ROUTES[0],lantern:LP,spots:[...MAP.towers],away,place,ghost,start:MAP.hero,sides,occ};
}
