// 3D models of the nine new defenses, drawn with the same materials, outlines and base as the towers in game/src/hall.js.
// shot(id, look) gives a picture: look 0 is level 1, 1 is level 2, 2 is branch A, 3 is branch B.
import * as T from 'three';
const grad=(()=>{const t=new T.DataTexture(new Uint8Array([90,90,90,255,150,150,150,255,215,215,215,255,255,255,255,255]),4,1);t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const cache={},M=c=>cache[c]||(cache[c]=new T.MeshToonMaterial({color:c,gradientMap:grad}));
const G=(c,i=1.2)=>cache[c+'g'+i]||(cache[c+'g'+i]=new T.MeshToonMaterial({color:c,emissive:c,emissiveIntensity:i,gradientMap:grad}));
const see=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:2});
const INK=new T.MeshBasicMaterial({color:0x1a0f26,side:T.BackSide});INK.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*.04;')};
function add(geo,mat,p,x=0,y=0,z=0,line=true){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=!mat.transparent;p.add(o);if(line)o.add(new T.Mesh(geo,INK));return o}
const ball=(r,w=24,h=16)=>new T.SphereGeometry(r,w,h),cyl=(a,b,h,n=24)=>new T.CylinderGeometry(a,b,h,n),cone=(r,h,n=16)=>new T.ConeGeometry(r,h,n),tor=(r,t,a=Math.PI*2)=>new T.TorusGeometry(r,t,10,36,a),oct=r=>new T.OctahedronGeometry(r),cap=(r,l)=>new T.CapsuleGeometry(r,l,6,14);
function rbox(w,h,d,r=.12){const s=new T.Shape(),x=-w/2+r,y=-h/2+r,X=w/2-r,Y=h/2-r;s.moveTo(x,y-r);s.lineTo(X,y-r);s.quadraticCurveTo(X+r,y-r,X+r,y);s.lineTo(X+r,Y);s.quadraticCurveTo(X+r,Y+r,X,Y+r);s.lineTo(x,Y+r);s.quadraticCurveTo(x-r,Y+r,x-r,Y);s.lineTo(x-r,y);s.quadraticCurveTo(x-r,y-r,x,y-r);const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r*.6,bevelThickness:r,bevelSegments:2,curveSegments:4});g.translate(0,0,-(d-2*r)/2);return g}
const group=(p,x=0,y=0,z=0,k=1)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(k);p.add(g);return g};
const PI=Math.PI,GOLD=0xffd257,BRASS=0xd8a63c,WOOD=0x9a6236,DARK=0x7a4524,STONE=0x6f6390,IRON=0x4a4668,BONE=0xfff4e0;
// between two points
function rod(p,a,b,r,mat,line=true){const A=new T.Vector3(...a),B=new T.Vector3(...b),o=add(cyl(r,r,A.distanceTo(B),10),mat,p,0,0,0,line);o.position.copy(A).lerp(B,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return o}
function base(g,c,look){add(cyl(1.05,1.3,.35,10),M(STONE),g,0,.18,0);add(cyl(.85,1,.3,10),M(c),g,0,.48,0);for(let i=0;i<6;i++)add(ball(.09,8,6),M(GOLD),g,Math.cos(i*1.047)*1.02,.38,Math.sin(i*1.047)*1.02,false);
 for(let i=0;i<Math.min(look,2);i++)add(tor(1.24+.1*i,.065),G(GOLD,.4),g,0,.36-.2*i,0,false).rotation.x=PI/2}
function flame(p,x,y,z,k=1){for(const[c,r,dy]of[[0xff5a1f,.26,0],[0xffb02e,.18,.1],[0xfff2a8,.09,.16]])add(cone(r*k,r*3.2*k,10),G(c,1),p,x,y+dy*k+r*1.6*k-.1,z+dy*k*.9,false)}
function zap(p,a,b,r=.05,c=0x59c8ff){const n=5,q=[a];for(let i=1;i<n;i++)q.push(a.map((v,k)=>v+(b[k]-v)*i/n+(k===1?1:.6)*(i%2?.17:-.17)));q.push(b);for(let i=0;i<n;i++)rod(p,q[i],q[i+1],r,new T.MeshBasicMaterial({color:c}),true)}
const eyes=(g,x,y,z,r,c=0xfff27a)=>{for(const s of[-1,1]){add(ball(r,14,10),G(c,.8),g,s*x,y,z);add(ball(r*.5,8,6),M(0x24102c),g,s*x,y,z+r*.75,false)}};

const MODEL={
tar(g,k){base(g,0x5a3f7a,k);const w=k===2?1.2:1;
 const pot=add(ball(.95),M(k===3?0x5a2f38:0x3f3a62),g,0,1.35,0);pot.scale.set(w,.85,w);add(tor(.72*w,.13),M(k?BRASS:IRON),g,0,1.98,0).rotation.x=PI/2;
 add(cyl(.68*w,.68*w,.1),k===3?G(0xff7a1f,.8):M(0x1a1028),g,0,2,0,false);
 for(const[x,z,r]of[[.25,.25,.17],[-.3,.1,.12],[.02,-.3,.14]])add(ball(r,12,8),k===3?G(0xffb02e,.9):M(0x35224e),g,x*w,2.06,z*w);
 for(const[a,l]of[[.5,.55],[1.15,.85],[1.9,.45]])add(cap(.11,l*(k===2?1.2:1)),k===3?G(0xff8a2a,.7):M(0x1a1028),g,Math.cos(a)*.93*w,1.62-l*.28,Math.sin(a)*.93*w,false);
 for(const s of[-1,1])add(tor(.2,.06),M(BRASS),g,s*1*w,1.55,0).rotation.y=PI/2;
 const arms=k===2?[-.55,.55]:[0];for(const s of arms){rod(g,[s,1.9,-.35],[s*1.5,3.05,-.95],.075,M(DARK));const l=add(new T.SphereGeometry(.34,16,10,0,PI*2,PI/2,PI/2),M(BRASS),g,s*1.5,3.2,-.95);l.material.side=2;add(ball(.27,14,10),k===3?G(0xff7a1f,.8):M(0x1a1028),g,s*1.5,3.24,-.95,false)}
 if(k===3){flame(g,0,2.05,.1,1.3);flame(g,.42,2.02,-.1,.85);flame(g,-.42,2.02,0,.9);flame(g,0,3.3,-.95,.8)}
 if(k===2){const u=add(cyl(1.9,1.9,.06,28),M(0x1a1028),g,.25,.03,.35,false);u.scale.z=.95}},
bell(g,k){base(g,0x4d7fc0,k);const big=k===3?1.25:1;for(const s of[-1,1]){rod(g,[s*1.02,.55,0],[s*.88,3.15,0],.13,M(WOOD));add(ball(.17),M(GOLD),g,s*.9,3.42,0)}
 add(rbox(2.3,.26,.36,.08),M(DARK),g,0,3.15,0);
 const shape=[[0,1],[.2,.98],[.34,.85],[.4,.5],[.5,.2],[.68,0],[.72,-.1],[.62,-.1]].map(q=>new T.Vector2(...q));
 const one=(x,y,s,c)=>{const b=group(g,x,y,0,s),m=add(new T.LatheGeometry(shape,28),M(c),b);m.material.side=2;add(tor(.7,.06),M(GOLD),b,0,-.03,0).rotation.x=PI/2;add(tor(.41,.045),k>0?G(0x6fc8ff,.8):M(GOLD),b,0,.5,0,false).rotation.x=PI/2;add(tor(.13,.05),M(GOLD),b,0,1.08,0);const c2=add(oct(.2),G(0x8fdcff,1),b,0,-.22,0);c2.scale.y=1.5};
 one(0,k===3?1.62:1.85,big*1.05,k===3?0x7a5aa8:0xc9803a);
 if(k===2)for(const s of[-1,1]){rod(g,[s*.9,2.9,0],[s*1.75,3.1,0],.09,M(DARK));one(s*1.7,2.32,.55,0xc9803a)}
 if(k===3){add(tor(1.55,.06),G(0x8fdcff,1),g,0,.12,0,false).rotation.x=PI/2;add(tor(1.85,.035),G(0x8fdcff,1),g,0,.1,0,false).rotation.x=PI/2}
 zap(g,[.25,1.6,.4],[1.25,.75,1.05]);zap(g,[-.25,1.6,.4],[-1.2,.9,1]);if(k>0)zap(g,[0,3.4,0],[.55,4.15,.1]);if(k===2){zap(g,[1.75,2.1,.2],[2.15,1,.6]);zap(g,[-1.75,2.1,.2],[-2.15,1.1,.6])}},
gate(g,k){const st=k===3,c=st?0x9a93b0:k===2?0x6a3a52:0x5a5a82,q=k?1.08:1;g=group(g,0,0,0,.92*q);
 for(const s of[-1,1]){add(rbox(.55,.75,.8,.14),M(st?0x7d7698:IRON),g,s*1.05,.36,.1);add(rbox(.6,.2,.9,.07),M(k?GOLD:BRASS),g,s*1.05,.14,.18)}
 const b=add(ball(1.3),M(c),g,0,1.45,-.15);b.scale.set(1.28,.86,.85);
 if(!st)for(const s of[-.95,0,.95]){const t=add(tor(1.13,.07,PI),M(k?GOLD:BRASS),g,s,1.42,-.15);t.rotation.y=PI/2;t.scale.set(.88,Math.abs(s)>.5?.78:1,1)}
 const h=add(ball(.78),M(c),g,0,1.35,.85);h.scale.set(1.1,.92,.8);add(cyl(.38,.44,.42),M(st?0xb8b2cc:0xd98a94),g,0,1.18,1.5).rotation.x=PI/2;
 for(const s of[-1,1]){add(ball(.09,10,8),M(0x24102c),g,s*.15,1.2,1.72,false);const t=add(cone(.15,k?.95:.7,12),M(BONE),g,s*.62,1.32,1.4);t.rotation.set(.45,0,-s*.35);const e=add(cone(.24,.5,10),M(c),g,s*.6,2.1,.7);e.rotation.z=-s*.4;add(rbox(.36,.11,.12,.04),M(0x24102c),g,s*.34,1.77,1.42,false).rotation.z=s*.35}
 eyes(g,.34,1.58,1.38,.15,st?0x8ff0c8:0xfff27a);
 if(!st)for(let i=0;i<(k===2?15:5);i++){const r=k===2?Math.floor(i/5):0,a=(i%5-2)*.42,z=-.05-r*.42,t=add(cone(k===2?.17:.14,k===2?.85:.5,10),M(k===2?0xdfe6f4:BRASS),g,Math.sin(a)*1.55,1.5+Math.cos(a)*1.18-r*.14,z);t.rotation.set(-.2-r*.35,0,-a)}
 if(st){for(const[x,y,z,s]of[[-.95,2.25,-.05,.5],[0,2.6,-.2,.62],[.95,2.25,-.05,.5]])add(rbox(s*1.4,s,s*1.3,.1),M(0x857da2),g,x,y,z);for(const s of[-1,1]){add(tor(.24,.05),G(0x8ff0c8,.9),g,s*1.12,1.55,.72,false).rotation.y=s*.65;}add(ball(.3,12,8),M(0x6fae6a),g,.55,2.82,-.1).scale.y=.45;add(ball(.24,12,8),M(0x6fae6a),g,-1.05,2.56,0).scale.y=.45}},
mimic(g,k){const gold=k===2,W=gold?0xe0a02e:0xa8603a,D=gold?0xb87a1c:0x8a4a2a;
 const one=(p,sc)=>{const c=group(p,0,0,0,sc);add(rbox(2.1,1,1.4,.14),M(D),c,0,.62,0);for(const s of[-.7,.7])add(rbox(.24,1.08,1.5,.06),M(GOLD),c,s,.62,0,false);
  add(rbox(1.86,.1,1.16,.04),M(0x4a1430),c,0,1.12,0,false);
  const l=group(c,0,1.2,-.66);l.rotation.x=-1;const lid=add(new T.CylinderGeometry(.72,.72,2.1,22,1,false,-PI/2,PI),M(W),l,0,.02,.7);lid.rotation.set(0,0,PI/2);lid.rotation.order='ZXY';lid.rotation.set(PI*0,PI*0,PI/2);
  add(rbox(1.95,.1,1.3,.04),M(0x4a1430),l,0,0,.7,false);
  for(const s of[-.7,.7]){const t=add(tor(.73,.09,PI),M(GOLD),l,s,.02,.7,false);t.rotation.y=PI/2}
  for(let i=0;i<7;i++){const x=-.81+i*.27;add(cone(.12,.36,8),M(BONE),c,x,1.28,.6);const u=add(cone(.12,.36,8),M(BONE),l,x,-.16,1.3);u.rotation.x=PI}
  for(const s of[-1,1]){add(ball(.2,16,12),G(0xfff27a,.8),l,s*.45,.62,1.14);add(ball(.1,8,6),M(0x24102c),l,s*.45,.6,1.32,false)}
  const t=add(cap(.24,.75),M(0xff6f8f),c,.1,1.1,.78);t.rotation.x=1.25;t.scale.z=.45;const t2=add(cap(.23,.32),M(0xff6f8f),c,.1,.78,1.12);t2.scale.z=.5;
  if(k===1||k===3)for(const s of[-1,1]){const h=add(cone(.14,.55,10),M(BONE),l,s*.85,.95,.6);h.rotation.z=-s*.5}
  return{c,l}};
 if(k===3){const a=one(g,.86);a.c.position.set(-.78,0,.25);a.c.rotation.y=.28;const b=one(g,.86);b.c.position.set(1,0,-.35);b.c.rotation.y=-.3}
 else{const{l}=one(g,k?1.18:1.1);if(gold){add(cyl(.42,.36,.24,20),M(GOLD),l,0,.98,.62);for(let i=0;i<6;i++){const a=i*1.047;add(cone(.1,.32,8),M(GOLD),l,Math.cos(a)*.38,1.2,.62+Math.sin(a)*.38);}add(ball(.1),G(0xff4f7a,.6),l,0,1.0,1.02,false)}}
 const n=gold?26:7;for(let i=0;i<n;i++){const a=.2+i*2.4,r=1.15+(i%5)*.16;add(cyl(.15,.15,.06,14),G(GOLD,.35),g,Math.cos(a)*r*1.15,.05+(gold&&i%3===0?.08:0),.35+Math.abs(Math.sin(a))*r,true).rotation.set((i%3)*.12,0,(i%4)*.1)}},
bellows(g,k){const C=k===2?0x2f8f9a:k===3?0xb0322a:0x9a4a5a;base(g,k===2?0x2f6f8a:0x8e2f5a,k);const h=group(g,.62,1.75,-.1,.84);h.rotation.set(-.04,-.62,0,'YXZ');add(cyl(.3,.45,.9,12),M(DARK),g,0,1,-.2);
 for(let i=0;i<5;i++){const z=-1.05+i*.3;add(cyl(.86-i*.05,.86-i*.05,.17,22),M(i%2?C:new T.Color(C).multiplyScalar(.72).getHex()),h,0,0,z).rotation.x=PI/2}
 add(cyl(.98,.98,.14,22),M(WOOD),h,0,0,-1.28).rotation.x=PI/2;add(cyl(.74,.74,.14,22),M(WOOD),h,0,0,.42).rotation.x=PI/2;for(const s of[-1,1])rod(h,[s*.4,.2,-1.3],[s*.55,.75,-1.75],.07,M(DARK));
 const d=group(h,0,.08,.95,k?1.12:1),B=k===3?0xd0702e:k===2?0xb8c4d8:0xc9803a;add(ball(.55),M(B),d,0,.08,0).scale.set(1,.95,1.05);
 const up=add(rbox(.66,.34,.85,.12),M(B),d,0,.12,.62);up.rotation.x=-.18;const lo=add(rbox(.56,.18,.7,.07),M(B),d,0,-.36,.5);lo.rotation.x=.3;
 for(const s of[-1,1]){add(ball(.09,8,6),M(0x24102c),d,s*.17,.36,.98,false);const n=add(cone(.13,.75,10),M(BONE),d,s*.34,.62,-.25);n.rotation.set(-.75,0,-s*.3);add(cone(.055,.2,8),M(BONE),d,s*.22,-.08,.98,false).rotation.x=PI}
 eyes(d,.33,.4,.38,.13);
 if(k===2)for(const s of[-1,1]){const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(1.35,.95);sh.lineTo(1.15,.3);sh.lineTo(1.3,-.05);sh.lineTo(.8,-.05);sh.lineTo(.65,-.4);sh.lineTo(0,-.3);const w=add(new T.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:false}),M(0x5cc0c8),h,s*.7,.35,-.6);w.scale.x=s;w.material.side=2;w.rotation.y=-s*.25}
 if(k===3){for(const[x,y,z,s]of[[0,-.1,1.6,1.7],[.2,.08,1.6,1.1],[-.2,-.2,1.6,1.1]]){const f=group(h,x,y,z);f.rotation.x=PI/2;flame(f,0,0,0,s)}}
 else for(let i=0;i<(k?4:3);i++){const q=[];for(let j=0;j<=26;j++){const t=j/26,c=t>.6?(t-.6)/.4*5:0,R=.24;q.push(new T.Vector3(0,(i-1.2)*.3+(t>.6?R*(1-Math.cos(c)):0)+Math.sin(t*5+i)*.05-.05,2+(i%2)*.15+Math.min(t,.6)*1.5+(t>.6?R*Math.sin(c):0)))}add(new T.TubeGeometry(new T.CatmullRomCurve3(q),40,.045,8),new T.MeshBasicMaterial({color:k===2?0xa8f4ff:0xffffff}),h).castShadow=false}},
lens(g,k){base(g,0xb8862e,k);const n=k===3?0x7a5ac8:0xc98a2e;add(cyl(.26,.52,.95,12),M(n),g,0,1.05,0);add(ball(.3),M(GOLD),g,0,1.6,0);
 const h=group(g,0,2.65,0);h.rotation.y=.5;add(tor(.98,.14),M(GOLD),h);add(tor(.8,.05),M(DARK),h,0,0,.03,false);for(const s of[-1,1])rod(h,[s*.22,-1.12,0],[s*.7,-.78,0],.1,M(BRASS));
 if(k===3){const p=add(new T.CylinderGeometry(.62,.62,.5,3),G(0xd9c8ff,.35),h,0,-.05,0);p.rotation.x=PI/2;[[0xff6f8f,-.42],[0xffd257,0],[0x6fe6ff,.42]].forEach(([c,a])=>{const e=[Math.sin(a)*3,-.75,Math.cos(a)*2.8];rod(h,[Math.sin(a)*.3,-.05,.3],e,.09,G(c,1),false)})}
 else{const gl=add(ball(.8,28,18),new T.MeshToonMaterial({color:0xffc95c,emissive:0xff9a2a,emissiveIntensity:.55,gradientMap:grad,transparent:true,opacity:.86}),h,0,0,0,false);gl.scale.z=.24;add(ball(.2,14,10),new T.MeshBasicMaterial({color:0xfffbe0}),h,-.28,.3,.2,false).scale.set(1.2,.7,.3);
  const r=k===2?.19:k?.12:.085,e=[0,-.95,2.9];rod(h,[0,0,.2],e,r,G(0xff7a1f,1),false);rod(h,[0,.02,.25],[0,-.93,2.95],r*.5,G(0xfff2a8,1),false);const s=add(oct(k===2?.42:.26),G(0xffd36b,1),h,...e,false);s.scale.y=.7}
 const rays=k===2?12:k===1?4:0;for(let i=0;i<rays;i++){const a=i/rays*PI*2+(k===1?PI/4:0),t=add(cone(.15,i%2&&k===2?.42:.62,8),k===2?G(0xffa02e,.5):M(GOLD),h,Math.cos(a)*1.32,Math.sin(a)*1.32,0);t.rotation.z=a-PI/2}
 const lamp=group(h,0,-.15,-.95);add(cyl(.2,.26,.2,10),M(BRASS),lamp,0,-.25,0);flame(lamp,0,-.1,0,.75);rod(h,[0,-1.05,0],[0,-.5,-.95],.07,M(BRASS))},
drum(g,k){base(g,0x8e2f3f,k);const one=(x,y,z,s,c,tilt=.55)=>{const d=group(g,x,y,z,s);d.rotation.x=tilt;add(cyl(.98,.86,1.15,26),M(c),d);add(cyl(.93,.93,.08,26),M(0xfff0d0),d,0,.6,0,false);for(const v of[.55,-.52])add(tor(v>0?1:.88,.1),M(GOLD),d,0,v,0).rotation.x=PI/2;
  for(let i=0;i<9;i++){const a=i/9*PI*2,b=a+PI/9;rod(d,[Math.cos(a)*1.02,.5,Math.sin(a)*1.02],[Math.cos(b)*.93,-.48,Math.sin(b)*.93],.035,M(0xfff0d0),false);rod(d,[Math.cos(b)*.93,-.48,Math.sin(b)*.93],[Math.cos(a+PI*2/9)*1.02,.5,Math.sin(a+PI*2/9)*1.02],.035,M(0xfff0d0),false)}return d};
 const d=one(0,1.75,0,k===2?1:1.12,k===3?0xb0325f:0xc2384f);
 if(k===2)for(const s of[-1,1])one(s*1.5,1.1,.35,.55,0x2f62c9);
 if(k===3){const sh=new T.Shape();sh.moveTo(0,-.55);sh.bezierCurveTo(-.95,.1,-.5,.75,0,.32);sh.bezierCurveTo(.5,.75,.95,.1,0,-.55);const h=add(new T.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:true,bevelSize:.04,bevelThickness:.04}),G(0xff5a8a,.55),d,0,.64,.05);h.rotation.x=-PI/2;for(const r of[1.35,1.62])add(tor(r,.045),G(0xff8fb0,.8),g,0,.12,0,false).rotation.x=PI/2}
 else{const e=add(cyl(.42,.42,.04,24),M(k?GOLD:0xc2384f),d,0,.65,0,false);}
 for(const s of[-1,1]){rod(d,[s*.35,.85,.1],[s*1.05,1.75,-.35],.06,M(WOOD));add(ball(.17),M(BONE),d,s*.33,.83,.12)}
 if(k){for(const s of k===2?[-1,1]:[0]){rod(g,[s*.95,.5,-.95],[s*.95,3.9,-.95],.06,M(DARK));const f=new T.Shape();f.moveTo(0,0);f.lineTo(1,-.22);f.lineTo(.72,-.5);f.lineTo(1,-.8);f.lineTo(0,-1);const b=add(new T.ExtrudeGeometry(f,{depth:.05,bevelEnabled:false}),M(k===3?0xff6f9a:0x2f62c9),g,s*.95,3.8,-.97);b.material.side=2;if(s<0)b.scale.x=-1;add(ball(.12),M(GOLD),g,s*.95,3.98,-.95)}}},
moth(g,k){base(g,0x5a4a9a,k);add(cyl(.16,.26,1.35,10),M(DARK),g,0,1.2,0);const R=k===2?0x8fb8e8:k===3?0x7a3fa8:0x2f62c9,house=(x,y,s)=>{const h=group(g,x,y,0,s);add(cyl(.62,.52,.9,8),M(WOOD),h);add(cone(.95,.75,8),M(R),h,0,.82,0);add(ball(.13),M(GOLD),h,0,1.22,0);add(cyl(.27,.27,.1,20),G(0xffd36b,.9),h,0,.05,.55).rotation.x=PI/2;add(tor(.28,.06),M(GOLD),h,0,.05,.6,false);add(cyl(.05,.05,.35,8),M(DARK),h,0,-.33,.65,false).rotation.x=PI/2;return h};
 house(0,2.2,1);if(k===3)for(const s of[-1,1]){rod(g,[0,1.2,0],[s*1.05,1.35,0],.08,M(DARK));house(s*1.12,1.65,.55)}if(k===1)add(tor(.63,.06),M(GOLD),g,0,1.85,0,false).rotation.x=PI/2;
 const wing=(a,b)=>{const s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(a*.3,b*1.2,a*1.2,b*1.1,a,b*.3);s.bezierCurveTo(a*.9,-b*.2,a*.3,-b*.2,0,0);return new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false})};
 const A=k===2?0xeef6ff:k===3?0xe0a0ff:0xffe0a0,B2=k===2?0xa8d4ff:k===3?0xff8fc0:0xffb35c;
 const fly=(x,y,z,s,ry,rz)=>{const m=group(g,x,y,z,s);m.rotation.set(.2,ry,rz);add(cap(.12,.34),M(0x6a4a5a),m).rotation.x=.3;add(ball(.15),M(0xfff0d8),m,0,.3,.1);for(const q of[-1,1]){const u=add(wing(.85,.62),G(A,.35),m,q*.08,.08,0);u.scale.x=q;u.material.side=2;u.rotation.y=-q*.3;const l=add(wing(.6,-.5),G(B2,.35),m,q*.08,0,0);l.scale.x=q;l.material.side=2;l.rotation.y=-q*.3;add(ball(.1,10,8),M(R),m,q*.48,.33,.17,false).scale.z=.3;rod(m,[q*.05,.4,.12],[q*.2,.62,.2],.02,M(0x24102c),false);add(ball(.045,8,6),M(0x24102c),m,q*.07,.32,.23,false)}return m};
 fly(-1.35,2.95,.55,1,.35,.25);fly(1.4,2.45,.7,1.05,-.4,-.2);fly(.6,3.55,.3,.8,-.1,-.1);if(k===3){fly(-.7,3.6,.1,.7,.3,.2);fly(-1.55,1.35,.9,.85,.4,.1)}
 if(k===2)for(const[a,b]of[[[-1.35,2.8,.5],[-.3,1,1.1]],[[1.4,2.3,.7],[.3,.9,1.2]],[[-1.35,2.8,.5],[-1.5,.6,1]],[[1.4,2.3,.7],[1.5,.5,1]]])rod(g,a,b,.025,new T.MeshBasicMaterial({color:0xffffff}),true)}};

MODEL.knight=(g,k)=>{base(g,k===3?0x8e2f5a:0x4d6a9a,k);const st=k===3?0x5a5478:k===0?0x9aa2ba:0xc4cce0,arm=M(st),pl=k===3?0xc2384f:k===2?0x2f8f9a:0x2f62c9,b=group(g,0,.6,0,k===3?1.08:1);
 for(const s of[-1,1]){add(cap(.17,.3),arm,b,s*.25,.36,0);add(rbox(.34,.2,.5,.07),M(k?GOLD:BRASS),b,s*.26,.12,.08)}
 const t=add(ball(.56),arm,b,0,1.05,0);t.scale.set(1,1.05,.86);add(tor(.5,.075),M(k?GOLD:BRASS),b,0,.72,0).rotation.x=PI/2;add(rbox(.5,.55,.1,.04),M(pl),b,0,1.02,.47);add(tor(.13,.035),M(GOLD),b,0,1.06,.55,false);
 const h=group(b,0,1.92,0);add(ball(.52),arm,h).scale.set(1,1,.95);add(cyl(.535,.535,.12,24),M(k?GOLD:BRASS),h,0,.1,0,false);add(rbox(.72,.2,.2,.05),M(0x1a1028),h,0,-.05,.42,false);for(const s of[-1,1])add(ball(.085,12,8),G(k===3?0xff6f6f:0xffe27a,.9),h,s*.17,-.05,.53,false);
 for(let i=0;i<4;i++){const p=add(cap(.11,.28),M(pl),h,0,.62-i*.05,.12-i*.2);p.rotation.x=-.5-i*.35}
 // the key in its back
 const y=group(b,.12,1.15,-.5);rod(y,[0,0,0],[.12,0,-.45],.06,M(GOLD));for(const s of[-1,1])add(tor(.19,.065),M(GOLD),y,.14+s*.2,0,-.55).rotation.y=.25;
 for(const s of[-1,1])add(ball(.25),M(k===3?0x3f3a62:st),b,s*.62,1.42,0);
 const sword=(from,to,w=1)=>{const A=new T.Vector3(...from),D=new T.Vector3(...to).sub(A),L=D.length(),q=group(b,...from);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),D.normalize());add(cap(.075,.2),M(DARK),q,0,0,0);add(rbox(.5*w,.12,.16,.04),M(GOLD),q,0,.2,0);add(rbox(.2*w,L-.4,.07,.03),M(0xeef3ff),q,0,.2+(L-.4)/2,0);const e=add(cone(.1*w*1.35,.3,4),M(0xeef3ff),q,0,L-.05,0);e.scale.z=.4};
 const R=[.98,1.05,.42];rod(b,[.62,1.4,0],R,.12,arm);add(ball(.16),M(k?GOLD:BRASS),b,...R);
 if(k===3){add(cap(.09,1.5),M(DARK),b,1.12,1.55,.2);const m=add(rbox(1.05,.62,.62,.12),M(0x3f3a62),b,1.3,2.55,.2);for(const s of[-1,1])add(rbox(.14,.68,.68,.05),M(GOLD),b,1.3+s*.42,2.55,.2,false);for(const[x,z]of[[-1.55,.9],[1.75,.85],[.2,1.75]]){const c=add(oct(.17),M(st),g,x,.2,z);c.scale.set(1.2,.6,1);c.rotation.y=x}}
 else sword(R,k===0?[2.05,1.75,-.1]:[2.4,2.15,-.35],k?1.25:1);
 if(k)for(const s of[-1,1]){const e=add(cone(.13,.42,10),M(GOLD),b,s*.72,1.72,0);e.rotation.z=-s*.45}
 if(k===1||k===2)for(const s of[-1,1]){const e=add(cone(.12,.5,10),M(BONE),h,s*.5,.42,0);e.rotation.z=-s*.55}
 const Q=[-.92,.98,.38];rod(b,[-.62,1.4,0],Q,.12,arm);add(ball(.16),M(k?GOLD:BRASS),b,...Q);
 if(k===2)sword(Q,[-2.05,1.7,1.0],1.15);
 else{const s=new T.Shape();s.moveTo(-.42,.45);s.lineTo(.42,.45);s.lineTo(.42,-.1);s.quadraticCurveTo(.36,-.5,0,-.68);s.quadraticCurveTo(-.36,-.5,-.42,-.1);const d=add(new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSize:.04,bevelThickness:.04}),M(pl),b,-1,1.02,.5);d.rotation.y=-.35;const e=add(ball(.13),M(GOLD),b,-1.03,1.06,.64);e.scale.z=.5}
 // the sweep of its spin
 if(k!==3)for(let i=0;i<(k===2?2:1);i++){const w=add(tor(1.75,.05,1.15),new T.MeshBasicMaterial({color:k===2?0xa8f4ff:0xffffff}),g,0,1.55+i*.35,0);w.rotation.set(PI/2,0,i?1.75:.2);w.castShadow=false}};

const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.setClearColor(0,0);document.body.append(r.domElement);
window.shot=(id,look,w=640,h=600)=>{r.setSize(w,h,false);const S=new T.Scene();S.add(new T.HemisphereLight(0xd8d8ff,0x8a6a58,2));const sun=new T.DirectionalLight(0xffe4c4,2.3);sun.position.set(-5,9,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-5,right:5,top:6,bottom:-4});S.add(sun);
 const g=new T.Group();g.rotation.y=-.48;S.add(g);MODEL[id](g,look);const f=new T.Mesh(new T.CircleGeometry(6,48),new T.ShadowMaterial({color:0x2a1840,opacity:.3}));f.rotation.x=-PI/2;f.receiveShadow=true;S.add(f);
 const c=new T.PerspectiveCamera(24,w/h,.1,60);c.position.set(0,5.2,12.2);c.lookAt(0,1.72,0);r.render(S,c);return r.domElement.toDataURL('image/png')};
window.ready=1;
