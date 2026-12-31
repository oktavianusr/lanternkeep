// The ground of a map: flat beside every road, level steps with cliffs elsewhere, and chasms that roads cross on bridges.
import * as T from 'three';
import {lay} from '../../game/src/look.js';
const X0=-25.5,Z0=-77,W=51,D=89,C=.5,NX=W/C+1,NZ=D/C+1;
export function makeLand(MAP,routes,dotsOf){
let seed=MAP.name.length*7919+3;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const dots=routes.flatMap(dotsOf),near=(x,z)=>{let m=1e9,y=0;for(const d of dots){const a=d[0]-x,b=d[1]-z,c=a*a+b*b;if(c<m){m=c;y=d[2]}}return[Math.sqrt(m),y]};
const pit=(x,z,r=0)=>(MAP.pits||[]).some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]+r),marks=Object.values(MAP.marks),hall=!MAP.place;
// level steps: each patch of ground belongs to its nearest centre
const patches=[];for(let x=-22;x<=23;x+=7.4)for(let z=-73;z<=11;z+=7.6){const a=x+(rnd()-.5)*5,b=z+(rnd()-.5)*5,[d,y]=near(a,b),up=d<5?0:[0,0,1.8,2.6,3.6,-1.4,2.2][Math.floor(rnd()*7)];patches.push([a,b,Math.max(MAP.place==='roof'?-1:0,Math.min(hall?5:10,y+up))])}
const grid=new Float32Array(NX*NZ);
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*C,z=Z0+j*C,[d,y]=near(x,z);let h;
 const q=(MAP.pits||[]).find(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]),m=marks.find(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]+.7);
 if(q)h=q[3];else if(d<2.95||MAP.lamps.some(l=>Math.hypot(l[0]-x,l[1]-z)<3.2))h=y-(d<1.9?.07:0);else if(m)h=m[3];
 else if(hall&&(Math.abs(x)>22.4||z>10.2||z<-73.5))h=0;
 else{let b=1e9;h=0;const wx=x+Math.sin(z*.7)*.5,wz=z+Math.sin(x*.8)*.5;for(const p of patches){const c=(p[0]-wx)**2+(p[1]-wz)**2;if(c<b){b=c;h=p[2]}}}
 grid[j*NX+i]=h}
const at=(i,j)=>grid[Math.max(0,Math.min(NZ-1,j))*NX+Math.max(0,Math.min(NX-1,i))];
// outside the map the land is at zero
function H(x,z){if(x<X0-1.6||x>X0+W+1.6||z<Z0-1.6||z>Z0+D+1.6)return 0;const u=Math.max(0,Math.min(NX-1.001,(x-X0)/C)),v=Math.max(0,Math.min(NZ-1.001,(z-Z0)/C)),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;return(at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b}
const level=(x,z,r)=>{let lo=99,hi=-99;for(const k of[r,r*.5])for(let i=0;i<8;i++){const h=H(x+Math.cos(i*.785)*k,z+Math.sin(i*.785)*k);lo=Math.min(lo,h);hi=Math.max(hi,h)}return hi-lo};
// tower spots: level ground beside the road, where the most road is in reach
function spots(n,away){const c=[],out=[];for(let x=-22;x<=22;x++)for(let z=-71;z<=9;z++){const d=away(x,z);if(d<2.75||d>5||pit(x,z,1.4)||level(x,z,1.3)>.3)continue;if(marks.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]+1.4)||MAP.lamps.some(l=>Math.hypot(l[0]-x,l[1]-z)<4)||Math.hypot(MAP.hero[0]-x,MAP.hero[1]-z)<3)continue;c.push([dots.filter(q=>Math.hypot(q[0]-x,q[1]-z)<9.5).length,x,z])}
 for(const t of c.sort((a,b)=>b[0]-a[0]))if(out.length<n&&out.every(p=>Math.hypot(p[1]-t[1],p[2]-t[2])>10))out.push(t);const K=['bolt','cannon','frost'];return out.map((p,i)=>[K[i%3],p[1],p[2]])}
// two pieces: level ground, and the cliffs with a skirt down the outside
function mesh(top,cliff,foot){const P=[[],[]],U=[],v=(i,j)=>[X0+i*C,at(i,j),Z0+j*C];
 const tri=(a,b,c)=>{const steep=Math.max(a[1],b[1],c[1])-Math.min(a[1],b[1],c[1])>.42;P[steep?1:0].push(...a,...b,...c);if(!steep)for(const p of[a,b,c])U.push((p[0]-X0)/W,(p[2]-Z0)/D)};
 for(let j=0;j<NZ-1;j++)for(let i=0;i<NX-1;i++){const a=v(i,j),b=v(i+1,j),c=v(i,j+1),d=v(i+1,j+1);if(Math.abs(a[1]-d[1])<Math.abs(b[1]-c[1])){tri(a,c,d);tri(a,d,b)}else{tri(a,c,b);tri(b,c,d)}}
 const side=(a,b)=>{const p=[a[0],foot,a[2]],q=[b[0],foot,b[2]];if(a[1]>foot||b[1]>foot)P[1].push(...a,...p,...b,...b,...p,...q)};
 for(let i=0;i<NX-1;i++){side(v(i,NZ-1),v(i+1,NZ-1));side(v(i+1,0),v(i,0))}for(let j=0;j<NZ-1;j++){side(v(0,j),v(0,j+1));side(v(NX-1,j+1),v(NX-1,j))}
 return P.map((p,k)=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();if(k)g=lay(g,1);else{g.setAttribute('uv',new T.Float32BufferAttribute(U,2));}
  const o=new T.Mesh(g,k?cliff:top);o.receiveShadow=true;o.castShadow=!!k;o.userData.dyn=1;return o})}
return{H,pit,level,spots,mesh}}
