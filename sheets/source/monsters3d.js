// 3D models of the first six proposed monsters, with the same materials and outlines as defenses3d.js.
// shot(id, look): look 0 stands, 1 shows the skill. lineup() puts all six beside today's small mushroom, at game size.
import * as T from 'three';
const grad=(()=>{const t=new T.DataTexture(new Uint8Array([90,90,90,255,150,150,150,255,215,215,215,255,255,255,255,255]),4,1);t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const cache={},M=c=>cache[c]||(cache[c]=new T.MeshToonMaterial({color:c,gradientMap:grad}));
const G=(c,i=1)=>cache[c+'g'+i]||(cache[c+'g'+i]=new T.MeshToonMaterial({color:c,emissive:c,emissiveIntensity:i,gradientMap:grad}));
const flat=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o===1,side:2});
const INK=new T.MeshBasicMaterial({color:0x1a0f26,side:T.BackSide});INK.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*.035;')};
function add(geo,mat,p,x=0,y=0,z=0,line=true){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=!mat.transparent;p.add(o);if(line)o.add(new T.Mesh(geo,INK));return o}
const PI=Math.PI,V=a=>new T.Vector3(...a),ball=(r,w=24,h=16)=>new T.SphereGeometry(r,w,h),cyl=(a,b,h,n=24)=>new T.CylinderGeometry(a,b,h,n),cone=(r,h,n=14)=>new T.ConeGeometry(r,h,n),tor=(r,t,a=PI*2)=>new T.TorusGeometry(r,t,10,36,a),cap=(r,l)=>new T.CapsuleGeometry(r,l,6,14);
const tube=(p,pts,r,m,line=true)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(V)),24,r,10),m,p,0,0,0,line);
const group=(p,x=0,y=0,z=0,k=1)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(k);p.add(g);return g};
const half=(r,a=PI/2)=>new T.SphereGeometry(r,30,16,0,PI*2,0,a);
// a cone standing on a ball's surface, pointing out along d
function spike(p,c,d,at,r,h,m){const n=V(d).normalize(),o=add(cone(r,h,10),m,p);o.position.copy(V(c)).addScaledVector(n,at+h/2-.06);o.quaternion.setFromUnitVectors(V([0,1,0]),n);return o}
function eyes(g,x,y,z,r,c=0xfff27a,brow=0x24102c,tilt=.4){for(const s of[-1,1]){add(ball(r,16,12),G(c,.7),g,s*x,y,z);add(ball(r*.48,10,8),M(0x24102c),g,s*x*.92,y-r*.05,z+r*.76,false);
 if(brow!==null){const b=add(cap(r*.22,r*1.5),M(brow),g,s*x,y+r*.95,z+r*.6,false);b.rotation.z=PI/2+s*tilt}}}
function flame(p,x,y,z,k=1){for(const[c,r,dy]of[[0xff5a1f,.26,0],[0xffb02e,.18,.1],[0xfff2a8,.09,.16]])add(cone(r*k,r*3.2*k,10),G(c,.9),p,x,y+dy*k+r*1.6*k-.1,z+dy*k*.9,false)}
const leaf=(w,h)=>{const s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(w,h*.25,w*.8,h*.75,0,h);s.bezierCurveTo(-w*.8,h*.75,-w,h*.25,0,0);return new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1})};
const GOLD=0xffd257,BONE=0xfff4e0,WOOD=0x9a6236;
function thornBall(p,x,y,z,r){const b=group(p,x,y,z);add(ball(r,16,12),M(0x8a4fc0),b);for(let i=0;i<14;i++){const h=1-2*(i+.5)/14,a=i*2.4,q=Math.sqrt(1-h*h);spike(b,[0,0,0],[Math.cos(a)*q,h,Math.sin(a)*q],r,r*.24,r*.75,M(BONE))}return b}

const MODEL={
hound(g,k){const GR=0x5c8a4c,DK=0x3d6340,VINE=0x7a3b56;if(k){g=group(g,0,.62,-.1);g.rotation.x=-.3}
 const leg=(x,z,tx,tz,y=0)=>{tube(g,[[x,.95,z],[x*1.1,.6,(z+tz)/2],[tx,.2+y,tz]],.17,M(DK));const p=add(ball(.24,16,12),M(GR),g,tx,.16+y,tz+.1);p.scale.set(1,.7,1.25)};
 if(k){for(const s of[-1,1]){leg(s*.45,.65,s*.55,1.75,.62);leg(s*.42,-.75,s*.5,-1.6,.15)}}else for(const s of[-1,1]){leg(s*.45,.6,s*.55,.75);leg(s*.42,-.7,s*.5,-.75)}
 const b=add(ball(.72),M(GR),g,0,1.12,-.1);b.scale.set(.95,.86,1.45);
 for(const z of[-.72,-.2,.32]){const t=add(tor(.67-Math.abs(z+.15)*.16,.065),M(VINE),g,0,1.12,z);t.rotation.y=.18}
 for(let i=0;i<5;i++)for(const s of i%2?[-.32,.32]:[0])spike(g,[0,1.1,.45-i*.32],[s,1,-.35],.6,.1,.42,M(BONE));
 for(const q of[-1,1])for(const[z,a]of[[.3,.15],[-.15,.5],[-.55,.1],[-.85,.55]])spike(g,[0,1.12,z],[q,a,-.25],.6,.1,.38,M(BONE));
 for(let i=0;i<9;i++){const a=-.5+i/8*(PI+1);spike(g,[0,1.42,.62],[Math.cos(a),Math.sin(a),.05],.56,.1,.42,M(BONE))}
 const h=group(g,0,1.62,.98,k?1.08:1);h.rotation.x=k?.22:0;const s0=add(ball(.6),M(GR),h);s0.scale.set(1.08,.92,.95);
 const sn=add(ball(.36),M(0x79a85e),h,0,-.08,.56);sn.scale.set(1.05,.68,1.05);add(ball(.13,14,10),M(0x24102c),h,0,.1,.92,false).scale.set(1.3,.85,.8);
 const j=add(ball(.32),M(DK),h,0,k?-.46:-.33,.48);j.scale.set(1,.42,1.1);j.rotation.x=k?.45:.1;
 if(k){const m=add(ball(.27),M(0x8a2440),h,0,-.27,.5,false);m.scale.set(1,.7,1)}
 for(const s of[-1,1]){spike(h,[s*.2,-.2,.72],[s*.05,-1,.05],.0,.065,.24,M(BONE));const e=add(leaf(.3,.85),M(DK),h,s*.38,.32,-.05);e.rotation.set(-.35,s*.3,-s*.62)}
 eyes(h,.26,.2,.47,.15,k?0xff9a5a:0xfff27a,0x24102c,.45);
 tube(g,[[0,1.35,-1.05],[0,1.85,-1.45],[0,2.3,-1.35],[.05,2.5,-1.1]],.075,M(DK));
 const r=group(g,.05,2.58,-1.02);for(let i=0;i<5;i++){const a=i*1.257;add(ball(.17,12,10),M(0xe0476f),r,Math.cos(a)*.17,0,Math.sin(a)*.17)}add(ball(.15,12,10),M(0xff86a4),r,0,.13,0)},
beetle(g,k){if(k)g.rotation.y=PI*1.02;const BL=0x3f62b5,DK=0x2b2f5e;
 for(const s of[-1,1])for(const z of[-.7,-.05,.6])tube(g,[[s*.7,.75,z],[s*1.3,.85,z*1.15],[s*1.5,.08,z*1.3]],.11,M(DK));
 const u=add(ball(1.05),M(DK),g,0,.85,-.1);u.scale.set(1,.55,1.15);
 for(const s of[-1,1]){const w=add(new T.SphereGeometry(1.18,24,16,s>0?PI/2:-PI/2,PI,0,PI/2),M(BL),g,s*(k?.24:.03),.88,-.12);w.scale.set(1,.98,1.14);w.rotation.z=-s*(k?.3:0);if(!k||1)for(const[a,b]of[[.62,.45],[.98,-.35],[.45,-.75]]){const n=V([s*Math.sin(a),Math.cos(a),b]).normalize(),d=add(ball(.15,14,10),M(0x7fa4ec),w,n.x*1.17,n.y*1.17,n.z*1.17,false);d.scale.setScalar(1);d.lookAt(d.position.clone().multiplyScalar(2));d.scale.z=.25}}
 // the soft, unarmoured back
 const b=add(ball(.8),M(0xff9ab0),g,0,.9,-.98);b.scale.set(1,.82,.75);for(const y of[-.22,.02,.26]){const t=add(tor(.6-Math.abs(y)*.4,.04,PI),M(0xd8607e),g,0,.9+y,-1.06,false);t.rotation.set(-PI/2,0,0);t.scale.y=.95}
 if(k){add(tor(.85,.05),flat(0xa92f4d),g,0,.95,-1.62,false);add(tor(1.05,.03),flat(0xa92f4d),g,0,.95,-1.62,false)}
 const h=add(ball(.58),M(DK),g,0,1.5,1.05);h.scale.set(1.1,1,.9);eyes(g,.28,1.9,1.38,.22,0xfff27a,0x24102c,.3);
 for(const s of[-1,1]){tube(g,[[s*.25,1.95,.95],[s*.45,2.5,1.05],[s*.8,2.65,1.3]],.05,M(DK));add(ball(.11,12,10),M(GOLD),g,s*.8,2.65,1.3)}
 const f=group(g,0,.84,1.72,.86);f.rotation.x=-.12;const d=add(cyl(.98,.98,.16,32),M(0xb8475f),f);d.rotation.x=PI/2;add(tor(.98,.11),M(GOLD),f);
 const boss=add(ball(.3,18,12),M(GOLD),f,0,0,.08);boss.scale.z=.6;for(let i=0;i<4;i++){const a=i*PI/2+PI/4;add(cap(.06,.36),M(GOLD),f,Math.cos(a)*.6,Math.sin(a)*.6,.09,false).rotation.z=a+PI/2}for(let i=0;i<8;i++)add(ball(.06,8,6),M(BONE),f,Math.cos(i*.785)*.98,Math.sin(i*.785)*.98,.1,false)},
slinger(g,k){const GR=0x6fa35a,DK=0x47753f,PU=0xa05ad8;
 for(const s of[-1,1]){tube(g,[[s*.25,.6,0],[s*.36,.3,.05],[s*.45,.1,.2]],.13,M(DK));add(ball(.2,14,10),M(WOOD),g,s*.46,.13,.27).scale.set(1,.65,1.4)}
 const b=add(ball(.82),M(GR),g,0,1.15,0);b.scale.set(1,.98,.95);
 for(let r=0;r<2;r++)for(let i=0;i<9;i++){const a=i*.698+r*.35;if(Math.sin(a)>.35&&r===0)continue;spike(g,[0,1.15,0],[Math.cos(a),r?-.55:.15,Math.sin(a)],.76,.075,.22,M(0xd6eab0))}
 for(let i=0;i<9;i++){const a=i*.698,l=add(leaf(.17,.5),M(DK),g,Math.cos(a)*.5,1.72,Math.sin(a)*.5);l.rotation.order='YXZ';l.rotation.set(.75,PI/2-a,0)}
 add(ball(.5),M(0x7a3fb0),g,0,1.92,0).scale.y=.75;
 for(let r=0;r<4;r++){const n=[1,7,11,14][r],t=[0,.38,.72,1.05][r];for(let i=0;i<n;i++){const a=i/n*PI*2+r*.4;spike(g,[0,1.88,0],[Math.cos(a)*Math.sin(t),Math.cos(t),Math.sin(a)*Math.sin(t)],.42,.1,.72-r*.07,M(r%2?PU:0xc987ff))}}
 eyes(g,.29,1.32,.66,.19,0xfff27a,0x2f4d2c,.42);const m=add(tor(.17,.035,PI),M(0x24102c),g,.02,.86,.79,false);m.rotation.z=.12;
 // slingshot in one hand, the other pulls the thorn ball
 const H=k?[-.95,1.55,1]:[-1.08,1.05,.65];tube(g,[[-.68,1.1,.25],[(H[0]-.68)/2-.1,(H[1]+1.1)/2-.12,(H[2]+.25)/2],H],.105,M(DK));add(ball(.17,14,10),M(GR),g,...H);
 const s=group(g,H[0],H[1]+.08,H[2],1.15);add(cap(.075,.45),M(WOOD),s,0,.08,0);for(const q of[-1,1])tube(s,[[0,.32,0],[q*.26,.45,0],[q*.3,.82,0]],.07,M(WOOD));
 if(k){const P=[.72,1.72,-.15];tube(g,[[.7,1.15,.1],[1.12,1.35,-.2],P],.105,M(DK));const tip=q=>[H[0]+q*.345,H[1]+.98,H[2]];const c=[-.15,2.35,.62];for(const q of[-1,1])tube(g,[tip(q),[(tip(q)[0]+c[0])/2,(tip(q)[1]+c[1])/2,(tip(q)[2]+c[2])/2],c],.03,M(0x24102c),false);
  thornBall(g,-1.35,2.75,2.1,.3);for(const[a,b,z]of[[-1.12,2.72,1.62],[-1.22,2.6,1.66],[-1.02,2.85,1.6]])tube(g,[[a,b,z],[a+.07,b-.02,z-.18],[a+.14,b-.05,z-.36]],.025,flat(0x8a4fc0),false)}
 else{tube(g,[[.7,1.1,.2],[1,.8,.45],[.98,.68,.75]],.105,M(DK));thornBall(g,.98,.72,.95,.26);tube(s,[[-.3,.82,0],[0,.6,.12],[.3,.82,0]],.028,M(0x24102c),false)}},
priest(g,k){const WAX=0xfff0cf,RO=0x6b3a94,RD=0x4c2870;
 const pts=[[1.05,0],[1,.12],[.8,.6],[.62,1.15],[.5,1.45]].map(a=>new T.Vector2(...a));const c=add(new T.LatheGeometry(pts,28),M(RO),g);c.material.side=2;add(tor(1.02,.07),M(GOLD),g,0,.1,0).rotation.x=PI/2;
 const st=add(cap(.1,.9),M(GOLD),g,0,.72,.78,false);st.rotation.x=-.38;st.scale.z=.4;
 add(cyl(.52,.55,1.15,28),M(WAX),g,0,1.95,0);add(tor(.6,.13),M(GOLD),g,0,1.45,0).rotation.x=PI/2;
 for(const[a,l]of[[.35,.42],[1.05,.2],[2.1,.3],[2.75,.55],[3.7,.35],[4.6,.5],[5.5,.28]]){add(cap(.115,l),M(0xfffaf0),g,Math.cos(a)*.52,2.5-l/2,Math.sin(a)*.52)}add(cyl(.5,.54,.14,28),M(0xfffaf0),g,0,2.54,0);
 add(cyl(.035,.035,.22,8),M(0x24102c),g,0,2.7,0,false);flame(g,0,2.78,0,1.15);
 eyes(g,.21,1.98,.45,.15,0xfff27a,0x8a6a4a,-.3);const m=add(ball(.09,12,8),M(0x4a1430),g,0,1.7,.55,false);m.scale.set(k?1.1:1.5,k?1.3:.45,.5);
 const hand=(s,p)=>{tube(g,[[s*.45,1.3,.1],[(s*.6+p[0])/2+s*.12,(1.2+p[1])/2-.06,(p[2]+.1)/2],p],.16,M(RD));add(ball(.17,14,10),M(WAX),g,...p)};
 if(k){hand(-1,[-1.15,2.05,.35]);hand(1,[1.15,2.05,.35]);for(const[r,t,o]of[[1.95,.07,1],[1.6,.035,1]])add(tor(r,t),flat(0x3fae6a,o),g,0,.06,0,false).rotation.x=PI/2;
  for(const[x,y,z,q]of[[-1.65,1.05,.8,1],[1.7,1.3,.4,1.15],[-1.45,2.75,-.2,.85],[1.4,2.75,.1,.8],[.55,.75,1.65,.9]]){const p=group(g,x,y,z,q);p.rotation.y=.48;add(new T.BoxGeometry(.42,.15,.12),flat(0x3fae6a),p);add(new T.BoxGeometry(.15,.42,.12),flat(0x3fae6a),p)}}
 else{hand(-1,[-.72,1.12,.85]);hand(1,[.72,1.12,.85]);const d=group(g,.76,1.22,.98);add(cyl(.32,.22,.1,20),M(GOLD),d);add(cyl(.12,.12,.32,14),M(WAX),d,0,.2,0);flame(d,0,.42,0,.5);const b=add(new T.BoxGeometry(.5,.62,.16),M(0x8a2440),g,-.8,1.28,1.02);b.rotation.set(-.3,.25,.1)}},
bats(g,k){const SO=0x4a4163,WI=0x6d5c92;
 const wing=(()=>{const s=new T.Shape();s.moveTo(0,.12);s.quadraticCurveTo(.45,.75,1.15,.62);s.quadraticCurveTo(1.05,.3,1.12,-.08);s.quadraticCurveTo(.9,.08,.78,-.2);s.quadraticCurveTo(.55,.02,.42,-.24);s.quadraticCurveTo(.2,-.05,0,-.18);return new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false})})();
 const bat=(x,y,z,s,rx,ry,rz,flap=.25)=>{const b=group(g,x,y,z,s);b.rotation.set(rx,ry,rz);add(ball(.5),M(SO),b).scale.set(1,.95,.92);
  for(const q of[-1,1]){const w=add(wing,M(WI),b,q*.38,.05,-.05);w.material.side=2;w.scale.x=q;w.rotation.set(0,-q*.25,q*flap);const e=add(cone(.19,.55,10),M(SO),b,q*.27,.58,0);e.rotation.z=-q*.28;add(cone(.1,.34,8),M(0xd98a94),b,q*.27,.55,.1,false).rotation.z=-q*.28;spike(b,[q*.12,-.14,.42],[0,-1,.12],0,.05,.2,M(BONE));add(ball(.09,10,8),M(0x2f2744),b,q*.17,-.47,.1)}
  eyes(b,.19,.1,.38,.15,0xffb257,0x24102c,.4);add(ball(.055,8,6),M(0xd98a94),b,0,-.03,.47,false);return b};
 if(k){bat(-.45,1.3,1.3,1.2,.12,.42,.3,.8);for(const[a,b]of[[-.1,.15],[.25,.1],[.6,-.1]])tube(g,[[a,2.05+b,1],[a+.25,2.5+b,.6],[a+.6,2.85+b,.1]],.035,flat(0x6d5c92),false);bat(1.35,3.2,-.3,.66,0,.1,-.1);bat(-.35,3.55,-.5,.6,0,.1,.1);bat(1.75,2.05,-.6,.58,0,.1,.12)}
 else{bat(-.95,1.5,.7,.95,.05,.15,.08);bat(1.05,1.75,.4,.88,0,-.1,-.12,.05);bat(-.25,2.9,-.1,.82,0,.1,-.06,.4);bat(1.35,3.35,-.4,.66,0,-.1,.12)}},
wisp(g,k){const y=k?2.35:1.95,b=group(g,k?.35:0,y,k?-.3:0);if(k)b.rotation.set(.2,-.12,0);
 // a flame: round below, a tip that curls over to one side
 const lick=(r,h,curl,m,x=0,y=0,z=0,line=true)=>{const p=[];for(let i=0;i<=30;i++){const t=i/30;p.push(new T.Vector2(Math.max(.001,t<.3?r*Math.sin(t/.3*PI/2):r*Math.pow(1-(t-.3)/.7,1.25)),t<.3?-r*Math.cos(t/.3*PI/2):(t-.3)/.7*h))}
  const q=new T.LatheGeometry(p,26),v=q.attributes.position;for(let i=0;i<v.count;i++){const u=Math.max(0,v.getY(i)/h);v.setX(i,v.getX(i)+curl*(Math.sin(u*PI*1.35)*.55-u*u*.75))}q.computeVertexNormals();return add(q,m,b,x,y,z,line)};
 const RE=M(0xff5a1f),OR=G(0xff9a2e,.25),YE=G(0xffd257,.4);
 lick(.98,2.1,.75,RE,0,0,-.1);
 lick(.42,1.35,.6,RE,-.72,.1,-.1).rotation.z=.32;lick(.4,1.2,-.6,RE,.74,.05,-.1).rotation.z=-.36;lick(.34,1.15,-.4,RE,.36,.72,-.3).rotation.z=-.2;
 lick(.8,1.45,.5,OR,0,-.1,.24,false);lick(.62,.95,.3,YE,0,-.16,.46,false);
 eyes(b,.27,.02,.93,.18,0xfffbe0,0x8a1f1a,.5);const m=add(ball(.15,14,10),M(0x7a1a1a),b,0,-.36,1.02,false);m.scale.set(k?1.15:1.4,k?1.2:.5,.5);
 if(!k)for(const s of[-1,1])add(cone(.04,.12,6),M(BONE),b,s*.1,-.33,1.1,false).rotation.x=PI;
 for(const s of[-1,1]){tube(b,[[s*.78,-.15,.1],[s*1.1,-.3,.25],[s*1.2,k?.1:-.1,.45]],.075,M(0x4a3a4a));add(ball(.15,12,10),G(0xffb93e,.4),b,s*1.2,k?.14:-.06,.47)}
 for(let i=0;i<5;i++){const a=i*1.257+.3;const c=add(new T.DodecahedronGeometry(.17),M(0x3a2f42),b,Math.cos(a)*.62,-.92-(i%2)*.14,Math.sin(a)*.5);c.rotation.set(a,a,0)}
 for(const[x,q,z,r]of[[-1.3,.95,0,.08],[1.35,1.15,-.1,.1],[-1,1.55,-.2,.06],[1.05,1.75,0,.06]])add(ball(r,10,8),G(0xffb02e,.8),b,x,q,z);
 if(k){const p=group(g,-1.05,0,1.75);const d=add(cyl(1.0,1.0,.04,28),M(0x3a1f2a),p,0,.03,0,false);d.scale.z=.8;add(cyl(.72,.72,.05,28),G(0xff5a1f,.4),p,0,.045,0,false).scale.z=.75;for(const[x,z,s]of[[-.5,.1,.9],[.05,-.2,1.15],[.5,.12,.85],[.02,.35,.75]])flame(p,x,.08,z,s);
  const s=group(g,-.35,1.45,1.05);add(ball(.27,16,12),M(0xff6a26),s);add(ball(.2,14,10),G(0xffd257,.6),s,-.05,-.05,.12,false);for(const[a,b2]of[[.12,.05],[.0,.14],[.2,-.08]])tube(s,[[a+.1,b2+.2,-.2],[a+.22,b2+.38,-.42],[a+.3,b2+.52,-.6]],.03,flat(0xff6a26),false)}},
mushroom(g){add(cap(.45,.45),M(0xf0e0c4),g,0,.72,0);const d=add(half(1),M(0xd9446a),g,0,1.18,-.05);d.scale.y=.82;d.rotation.x=-.12;add(tor(.93,.1),M(0xf0e0c4),g,0,1.18,-.05).rotation.x=PI/2-.12;
 for(let i=0;i<9;i++){const a=i*.7,b=.4+(i%4)*.22;add(ball(.13,10,8),M(0xfff4e8),g,Math.sin(b)*Math.cos(a)*.95,1.2+Math.cos(b)*.8,Math.sin(b)*Math.sin(a)*.95,false).scale.y=.6}
 eyes(g,.19,.92,.42,.13,0xfff27a,0x3a1638,.4);for(const s of[-1,1]){add(cap(.13,.3),M(0xf0e0c4),g,s*.6,.6,.15).rotation.z=s*.9;add(ball(.19),M(0x6a3455),g,s*.25,.14,.12).scale.set(1,.7,1.4)}}
};
// size and place in its own picture, so nothing is cut off
const FIT={beetle0:[.86,.1,.3],beetle1:[.92,0,.2],slinger1:[.9,.55,0],bats0:[.94,-.1,0],bats1:[.84,-.1,.2],wisp0:[.95,0,0],wisp1:[.82,.35,.25],priest1:[.95,0,.15],hound0:[1.1,0,0],hound1:[1.08,0,0]};
// size in the game, next to the small mushroom at 1
const SIZE={hound:.85,beetle:.92,slinger:.8,priest:.88,bats:.62,wisp:.8,mushroom:1};
const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.setClearColor(0,0);document.body.append(r.domElement);
function stage(w,h,wide){r.setSize(w,h,false);const S=new T.Scene();S.add(new T.HemisphereLight(0xd8d8ff,0x8a6a58,2));const sun=new T.DirectionalLight(0xffe4c4,2.3);sun.position.set(-5,9,7);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-wide,right:wide,top:6,bottom:-5});S.add(sun);
 const f=new T.Mesh(new T.PlaneGeometry(60,30),new T.ShadowMaterial({color:0x2a1840,opacity:.3}));f.rotation.x=-PI/2;f.receiveShadow=true;S.add(f);return S}
const shoot=(S,c)=>{r.render(S,c);return r.domElement.toDataURL('image/png')};
window.shot=(id,look,w=1120,h=1050)=>{const S=stage(w,h,5),t=group(S),g=group(t);t.rotation.y=-.48;MODEL[id](g,look);const[q,x,y]=FIT[id+look]||[1,0,0];t.scale.setScalar(q);t.position.set(x,y,0);const c=new T.PerspectiveCamera(24,w/h,.1,60);c.position.set(0,5.2,11.4);c.lookAt(0,1.78,0);return shoot(S,c)};
window.lineup=(ids,w=2600,h=620)=>{const S=stage(w,h,14),gap=3.25;ids.forEach((id,i)=>{const t=group(S,(i-(ids.length-1)/2)*gap,0,0,SIZE[id]);t.rotation.y=-.3;MODEL[id](group(t),0)});const H=2.75,c=new T.OrthographicCamera(-H*w/h,H*w/h,H,-H,.1,80);c.position.set(0,8,22);c.lookAt(0,1.3,0);return shoot(S,c)};
window.ready=1;
