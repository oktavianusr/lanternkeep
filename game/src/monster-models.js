// Phone-light 3D models of the six new monsters, in the hall's painted look. The detailed ones are in ../../sheets/source/monsters-painted3d.js.
// Each stands on the floor facing +z, about as tall as the small mushroom; fight.js lifts the ones that fly. Parts named "wing" stay apart, so fight.js can flap them.
import * as T from 'three';
import {kit,fires as painted,capeT} from './look.js';
import {OLD} from './style.js';
import {merge} from './merge.js';
const {put,horn,block,cyl,tor,spin,grp,stone,wood,gold,iron,bone,flesh,leather,glow,soft,shiny,tint,paint,shieldT}=kit;
const fires=OLD?(await import('./look-old.js')).fires:painted;
const PI=Math.PI,Z=[0,0,0],N={line:false};
const sph=(r,w=12,h=9)=>new T.SphereGeometry(r,w,h),dot=r=>new T.IcosahedronGeometry(r,1),cone=(r,h,n=5)=>new T.ConeGeometry(r,h,n);
// a flat leaf or tuft that hangs from its top end
function leaf(p,at,l,w,m,rx,ry,rz,o=N){const g=new T.OctahedronGeometry(1,1);g.translate(0,-1,0);return put(p,g,m,at,[rx,ry,rz],{scale:[w,l/2,w*.3],low:.6,high:1.15,...o})}
// a thorn standing on a ball: centre c, direction d, how far out, width, length
function thorn(p,c,d,out,r,h,m=bone()){const n=new T.Vector3(...d).normalize(),x=put(p,cone(r,h),m,[c[0]+n.x*(out+h*.4),c[1]+n.y*(out+h*.4),c[2]+n.z*(out+h*.4)],Z,N);x.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n)}
function eyes(p,x,y,z,r,dark,o={}){const{c='#ffd86a',e='#e88a1c',tilt=.6}=o;for(const s of[-1,1]){put(p,sph(r*1.3,10,7),dark,[s*x,y,z-r*.35],Z,{...N,scale:[1,.95,.6]});put(p,sph(r,10,7),glow(c,e,.7),[s*x*.98,y,z],Z,{...N,scale:[1,1,.6]});put(p,dot(r*.42),stone('#2a0f2a'),[s*x*.9,y-r*.05,z+r*.5],Z,{...N,scale:[.75,1.25,.5]});
 horn(p,[[s*x*.25,y+r*(1-tilt),z+r*.5],[s*x,y+r*1.05,z+r*.6],[s*(x+r*1.25),y+r*(1+tilt),z-r*.3]],r*.42,r*.28,dark,{n:4,...N})}}
const foot=(p,x,z,r,m)=>{put(p,sph(r,10,7),m,[x,r*.55,z],Z,{scale:[1,.62,1.35]});for(const k of[-1,0,1])put(p,cone(r*.2,r*.7,4),bone(),[x+k*r*.6,r*.25,z+r*1.4],[PI/2+.3,0,0],N)};
const emberT=paint(32,128,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);for(const[t,c]of[[0,'#ffe08a'],[.22,'#ffb03a'],[.5,'#f26a1c'],[.8,'#c9301a'],[1,'#8a1a1c']])g.addColorStop(t,c);x.fillStyle=g;x.fillRect(0,0,w,h)});

const BUILD={
hound(g){const A=stone('#6f9a58'),B=stone('#4c7446'),C=stone('#8fb56a'),vine=wood('#7a4038'),dark=stone('#2c3a28');
 for(const s of[-1,1])for(const[z,f]of[[.55,.7],[-.7,-.8]]){horn(g,[[s*.42,1.05,z],[s*.5,.6,f],[s*.5,.2,f]],.24,.15,B,{n:5,sides:6});foot(g,s*.5,f+.03,.2,A)}
 put(g,sph(.68,14,10),B,[0,1.14,-.1],Z,{scale:[.95,.9,1.5],low:.55});
 for(let j=0;j<4;j++)for(let i=0;i<6;i++){const a=(i-2.5)*.5+(j%2)*.22,z=.5-j*.4,R=.64*Math.sqrt(Math.max(.2,1-((z+.1)/1.05)**2));leaf(g,[Math.sin(a)*R,1.14+Math.cos(a)*R*.95,z],.62,.19,[A,B,C][(i+j*2)%3],1.2,0,Math.sin(a)*1.1)}
 for(let i=0;i<10;i++){const a=-1.25+(i%5)*.62;thorn(g,[0,1.14,i<5?.2:-.5],[Math.sin(a),Math.cos(a),-.35],.56,.075,.42)}
 for(const z of[.36,-.45])put(g,tor(.66,.05,PI*2,20),vine,[0,1.13,z],[0,.2,0],N);
 const h=grp(g,0,1.68,.98);put(h,sph(.52,14,10),A,Z,Z,{scale:[1.1,.95,1],low:.62});
 for(let i=0;i<7;i++){const a=-1.5+i*.5;leaf(h,[Math.sin(a)*.42,Math.cos(a)*.38,-.18],.6,.18,i%2?B:C,.5,0,PI-a)}for(const a of[-1.2,-.4,.4,1.2])thorn(h,[0,0,-.15],[Math.sin(a),Math.cos(a),-.3],.5,.07,.4);
 put(h,sph(.32,10,8),C,[0,-.08,.48],Z,{scale:[1.05,.72,1.15],low:.7});put(h,sph(.12,8,6),dark,[0,.06,.83],Z,{scale:[1.35,.9,.8],...N});put(h,sph(.27,10,6),B,[0,-.27,.42],Z,{scale:[1,.42,1.2],...N});
 for(const s of[-1,1]){put(h,cone(.05,.26),bone(),[s*.19,-.3,.68],[PI,0,0],N);const e=grp(h,s*.33,.3,-.02);e.rotation.set(-.2,s*.35,-s*.5);leaf(e,Z,.95,.22,B,PI,0,0,{});leaf(e,[0,.1,.05],.66,.12,stone('#c98a86'),PI,0,0)}
 eyes(h,.23,.17,.44,.12,dark);
 horn(g,[[0,1.35,-1.0],[0,1.8,-1.45],[0,2.25,-1.4],[.04,2.52,-1.2]],.1,.06,B,{n:6,sides:5});for(let i=0;i<5;i++){const a=i*1.257;put(g,sph(.16,8,6),stone(i%2?'#c9405f':'#a82a4c'),[.05+Math.cos(a)*.17,2.6,-1.14+Math.sin(a)*.17],Z,N)}put(g,sph(.16,8,6),stone('#e0607a'),[.05,2.7,-1.12])},
beetle(g){const sh=tint(shiny('beetle',{shininess:46,specular:'#9ab4e8'}),'#3f66b4'),D=iron('#4a4a72'),pink=flesh('#ec9aa4');
 for(const s of[-1,1])for(const z of[-.75,-.05,.6])horn(g,[[s*.65,.8,z],[s*1.2,1.05,z*1.15],[s*1.5,.55,z*1.28],[s*1.55,.05,z*1.36]],.13,.05,D,{n:7,sides:5});
 put(g,sph(1,14,8),D,[0,.88,-.1],Z,{scale:[1.02,.6,1.18]});
 for(const s of[-1,1]){put(g,new T.SphereGeometry(1.16,9,8,s>0?PI/2:-PI/2,PI,0,PI/2),sh,[s*.03,.9,-.14],Z,{scale:[1,1,1.14],low:.5,high:1.25});for(const[a,z]of[[.6,.45],[1,-.05],[.55,-.55]]){const n=new T.Vector3(s*Math.sin(a),Math.cos(a),z).normalize(),d=put(g,sph(.17,8,5),stone('#a9c0ee'),[n.x*1.15,.9+n.y*1.15,-.14+n.z*1.31],Z,{...N,scale:[1,1,.2]});d.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),n)}}
 const rim=[];for(let i=0;i<=8;i++){const a=i/8*PI;rim.push([0,.9+Math.sin(a)*1.18,-.14+Math.cos(a)*1.34])}horn(g,rim,.05,.05,gold(),{n:14,...N});
 // the soft back: seen from behind, it says "hit here"
 put(g,sph(.72,12,9),pink,[0,.86,-1.02],Z,{scale:[1,.8,.7],low:.7});for(const y of[-.2,.05])horn(g,[[-.42,.88+y,-1.42],[0,.82+y,-1.55],[.42,.88+y,-1.42]],.03,.03,stone('#b85a70'),{n:5,...N});
 put(g,sph(.56),D,[0,1.5,1.02],Z,{scale:[1.12,1,.9],low:.7});eyes(g,.27,1.86,1.36,.17,stone('#23203f'));
 for(const s of[-1,1]){horn(g,[[s*.22,1.95,.95],[s*.42,2.5,1.02],[s*.8,2.7,1.28]],.065,.035,D,{n:6});put(g,dot(.12),gold(),[s*.82,2.71,1.3],Z,N)}
 const f=grp(g,0,.84,1.74,0,.94);f.rotation.x=-.12;put(f,cyl(.92,.92,.14,24),wood('#7a4a30'),Z,[PI/2,0,0]);put(f,new T.CircleGeometry(.9,24),soft('crest',{map:shieldT}),[0,0,.09],Z,{uv:1,...N,low:.85,high:1.05});put(f,tor(.93,.1,PI*2,32),gold(),[0,0,.04]);for(let i=0;i<6;i++){const a=i*PI/3+.5;put(f,new T.OctahedronGeometry(.08),iron('#8a86a4'),[Math.cos(a)*.93,Math.sin(a)*.93,.14],Z,N)}for(const s of[-1,1])horn(f,[[s*.6,.68,.02],[s*.82,.98,.04],[s*.74,1.22,.14]],.1,.012,bone(),{n:5})},
slinger(g){const A=stone('#7da35c'),B=stone('#54803f'),P=stone('#8f55c4'),Q=stone('#b98ae6'),W=wood('#8a5636'),dark=stone('#2c3a22');
 for(const s of[-1,1]){horn(g,[[s*.28,.65,0],[s*.4,.38,.06],[s*.44,.12,.12]],.17,.13,B,{n:4,sides:6});for(const q of[-.5,0,.5])horn(g,[[s*.44,.16,.12],[s*(.48+q*.3),.09,.3],[s*(.5+q*.62),.03,.5]],.1,.02,W,{n:3,...N})}
 put(g,sph(.8,16,11),A,[0,1.15,0],Z,{scale:[1.02,.98,.96],low:.52});
 for(let j=0;j<2;j++)for(let i=0;i<9;i++){const a=i*.698+j*.35,b=.25-j*.75;if(Math.cos(a)>.5&&!j)continue;thorn(g,[0,1.15,0],[Math.cos(b)*Math.sin(a),Math.sin(b),Math.cos(b)*Math.cos(a)],.72,.055,.26)}
 for(let i=0;i<9;i++){const a=i*.698;leaf(g,[Math.sin(a)*.3,1.92,Math.cos(a)*.3],.64,.17,i%2?B:stone('#97bd6c'),-1,a,0)}
 put(g,sph(.44),stone('#6a3a94'),[0,1.98,0],Z,{scale:[1,.8,1]});for(let j=0;j<4;j++){const n=[1,6,10,12][j],t=[0,.42,.8,1.15][j];for(let i=0;i<n;i++){const a=i/n*PI*2+j*.4;thorn(g,[0,1.95,0],[Math.sin(a)*Math.sin(t),Math.cos(t)+.12,Math.cos(a)*Math.sin(t)],.3,.09,.8-j*.07,j%2?P:Q)}}
 eyes(g,.27,1.33,.71,.155,dark);horn(g,[[-.2,.84,.74],[0,.95,.8],[.22,.86,.73]],.032,.032,dark,{n:4,...N});
 const H=[-1.12,1.08,.65];horn(g,[[-.66,1.15,.25],[-1,.98,.45],H],.13,.1,B,{n:5,sides:6});put(g,sph(.17,8,6),A,H);const s=grp(g,...H,0,1.15);horn(s,[[0,-.3,0],[0,.36,0]],.085,.075,W,{n:2,sides:6});for(const q of[-1,1])horn(s,[[0,.32,0],[q*.24,.46,0],[q*.31,.9,0]],.075,.06,W,{n:5,sides:6});horn(s,[[-.31,.86,0],[0,.55,.14],[.31,.86,0]],.028,.028,leather(),{n:5,...N});
 horn(g,[[.68,1.12,.2],[1.05,.85,.4],[1,.72,.72]],.13,.1,B,{n:5,sides:6});thornBall(g,[1,.68,.98],.25)},
priest(g,clock){const wax=flesh('#fbe6bd'),robe=stone('#6d3f8e'),R2=stone('#4d2a6c'),dark=stone('#6a4634');
 put(g,spin([[0,0],[1.08,0],[1.1,.06],[.9,.4],[.72,.85],[.58,1.25],[.5,1.5]],28),robe,Z,Z,{low:.5,high:1.15});put(g,tor(1.08,.055,PI*2,32),gold(),[0,.07,0],[PI/2,0,0],N);
 put(g,new T.PlaneGeometry(.5,1.3),soft('scarf',{map:capeT,side:T.DoubleSide}),[0,.77,.87],[-.42,0,0],{uv:1,...N,low:.9,high:1.1});for(const s of[-1,1])horn(g,[[s*.26,1.36,.63],[s*.26,.17,1.14]],.03,.03,gold(),{n:2,...N});
 put(g,cyl(.5,.54,1.15,20),wax,[0,1.98,0],Z,{low:.68});for(let i=0;i<8;i++){const a=i*.785+.3,l=[.3,.6,.4,.7,.35,.55,.65,.45][i];if(Math.cos(a)>.7&&l>.42)continue;put(g,new T.CapsuleGeometry(.09,l,2,6),wax,[Math.sin(a)*.53,2.52-l/2,Math.cos(a)*.53],Z,N)}
 put(g,spin([[0,0],[.3,.02],[.44,.1],[.52,.06],[.5,-.04]],20),glow('#ffe9b0','#e09a3a',.35),[0,2.54,0],Z,N);
 put(g,tor(.58,.13,PI*2,22),R2,[0,1.46,0],[PI/2,0,0]);put(g,tor(.66,.04,PI*2,24),gold(),[0,1.45,0],[PI/2,0,0],N);put(g,new T.OctahedronGeometry(.1),glow('#d46a9a','#8a1e5c',.6),[0,1.42,.7],Z,N);
 eyes(g,.2,2.06,.5,.125,dark,{tilt:-.45});put(g,sph(.09,8,6),stone('#4a1a24'),[0,1.76,.54],Z,{scale:[1.5,.6,.4],...N});
 for(const s of[-1,1]){horn(g,[[s*.42,1.32,.1],[s*.76,1.12,.4],[s*.74,1.1,.74]],.17,.22,robe,{n:5,sides:8});put(g,sph(.14,8,6),wax,[s*.74,1.1,.86],Z,N)}
 const d=grp(g,.78,1.14,.98);put(d,cyl(.32,.18,.12,14),gold(),[0,.08,0]);put(d,cyl(.11,.12,.34,8),wax,[0,.28,0]);
 const w=grp(g,-.8,1.2,1.0,.25);w.rotation.x=-.35;put(w,block(.56,.7,.2,.03),stone('#8a2a4e'),Z);put(w,new T.OctahedronGeometry(.13),gold(),[0,0,.11],Z,{scale:[1,1.4,.4],...N});
 return[fires([[0,2.68,0,.95],[.78,1.57,.98,.42]],clock)]},
bats(g){const fur=stone('#5a5070'),pink=stone('#c07a86'),bn=stone('#3a324e'),skin=soft('batwing',{color:'#6b4a86',side:T.DoubleSide}),y=1.05;
 const b=grp(g,0,y,0,0,1.25);put(b,sph(.46,12,9),fur,Z,Z,{scale:[1.02,.98,.92],low:.55});for(let i=0;i<3;i++)put(b,cone(.05,.22,4),fur,[(i-1)*.1,.52,.05],[-.2,0,-(i-1)*.4],N);
 for(const q of[-1,1]){horn(b,[[q*.24,.3,.02],[q*.38,.66,.02],[q*.44,.98,-.04]],.17,.012,fur,{n:4,sides:6});horn(b,[[q*.25,.36,.12],[q*.36,.62,.12],[q*.41,.82,.06]],.085,.01,pink,{n:3,...N});put(b,cone(.035,.2,4),bone(),[q*.1,-.24,.43],[PI,0,0],N);put(b,dot(.08),bn,[q*.16,-.46,.1],Z,N)}
 eyes(b,.17,.1,.395,.115,bn,{c:'#ffb85a',e:'#e0601c',tilt:.75});put(b,dot(.07),pink,[0,-.02,.47],Z,N);
 return[-1,1].map(q=>{const w=new T.Group();w.name='wing';w.userData.side=q;w.position.set(q*.42,y+.08,-.06);
  // a leathery fan: skin between three fingers, with a hollow edge
  const W=[q*.5,.5],tips=[[q*1.45,.55],[q*1.35,-.12],[q*.75,-.42],[0,-.28]],pos=[],V=(a,b)=>[a,b,0];for(let i=0;i<3;i++){const A=tips[i],B=tips[i+1],m=[(A[0]+B[0])/2*.78+W[0]*.22,(A[1]+B[1])/2*.78+W[1]*.22];pos.push(...V(...W),...V(...A),...V(...m),...V(...W),...V(...m),...V(...B))}
  const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(pos,3));s.computeVertexNormals();put(w,s,skin,Z,Z,{...N,low:.7,high:1.15});
  horn(w,[[0,0,0],[W[0]*.5,.32,0],[W[0],W[1],0]],.09,.07,bn,{n:3});for(const t of tips.slice(0,3))horn(w,[[W[0],W[1],0],[(W[0]+t[0])/2,(W[1]+t[1])/2+.06,.03],[t[0],t[1],0]],.05,.012,bn,{n:3,...N});merge(w);return w})},
wisp(g,clock){const fire=soft('ember',{map:emberT,emissive:'#7a2608'}),coal=stone('#4a3a48'),b=grp(g,0,1.15,0,0,.92);
 const lick=(r,h,curl,x=0,y=0,z=0,rz=0,n=9)=>{const p=[];for(let i=0;i<=10;i++){const t=i/10;p.push(new T.Vector2(Math.max(.001,t<.3?r*Math.sin(t/.3*PI/2):r*Math.pow(1-(t-.3)/.7,1.2)),t<.3?-r*Math.cos(t/.3*PI/2):(t-.3)/.7*h))}const q=new T.LatheGeometry(p,n),v=q.attributes.position;for(let i=0;i<v.count;i++){const u=Math.max(0,v.getY(i)/h);v.setX(i,v.getX(i)+curl*(Math.sin(u*PI*1.35)*.5-u*u*.7))}q.computeVertexNormals();put(b,q,fire,[x,y,z],[0,0,rz],{uv:1,low:.95,high:1.05})};
 lick(.95,2.0,.7,0,0,-.1,0,16);lick(.4,1.3,.55,-.68,.08,-.1,.35);lick(.38,1.15,-.55,.7,.04,-.1,-.4);lick(.32,1.2,-.4,.34,.75,-.3,-.18);
 put(b,sph(.66,14,9),glow('#ffc65a','#e07a14',.55),[0,-.2,.38],Z,{scale:[1,.85,.8],...N,low:.95,high:1.1});
 eyes(b,.26,0,.89,.15,stone('#7a1c1a'),{c:'#fff4cc',e:'#e8a83a',tilt:.8});put(b,sph(.14,8,6),stone('#6a1418'),[0,-.4,.89],Z,{scale:[1.5,.55,.45],...N});
 for(const s of[-1,1]){horn(b,[[s*.75,-.2,.1],[s*1.12,-.38,.25],[s*1.2,-.12,.5]],.085,.07,coal,{n:4});put(b,new T.DodecahedronGeometry(.15),coal,[s*1.2,-.12,.5],Z,N)}
 for(let i=0;i<7;i++){const a=i*.9,q=i%2?.62:.42;put(b,new T.DodecahedronGeometry(.2),i%3?coal:glow('#5a2a24','#b8330f',.7),[Math.cos(a)*q,-.88-(i%2?0:.12),Math.sin(a)*q],[i,i*2,0],N)}
 return[fires([[-1.1,1.12,.46,.5],[1.1,1.12,.46,.5]],clock)]}};

// a ball of thorns: in the Slinger's hand, and in the air
export function thornBall(p,at,r){const b=grp(p,...at);put(b,dot(r),stone('#8f55c4'),Z,Z,{low:.6});for(let i=0;i<10;i++){const h=1-2*(i+.5)/10,a=i*2.4,q=Math.sqrt(1-h*h);thorn(b,Z,[Math.cos(a)*q,h,Math.sin(a)*q],r*.85,r*.22,r*.9)}return b}

// which model each new kind uses, and its size next to the small mushroom
export const NEW=[['hound',.88],['beetle',.95],['slinger',.88],['priest',.9],['bats',.8],['wisp',.85]];
export function makeMonster(i,clock){const [id,k]=NEW[i],g=new T.Group(),apart=BUILD[id](g,clock)||[];merge(g);if(apart.length)g.add(...apart);g.scale.setScalar(k);g.userData.k=k;return g}
