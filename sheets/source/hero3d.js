import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const grad=(()=>{const d=new Uint8Array([105,105,105,255, 185,185,185,255, 255,255,255,255]);const t=new T.DataTexture(d,3,1,T.RGBAFormat);t.magFilter=t.minFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const M=(c,o={})=>new T.MeshToonMaterial({color:c,gradientMap:grad,...o});
const GM=c=>new T.MeshBasicMaterial({color:c});
const lineMat=(w)=>{const m=new T.MeshBasicMaterial({color:0x1a0f26,side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normalize(normal)*${w.toFixed(4)};`)};m.customProgramCacheKey=()=>'o'+w;return m};
const OL=lineMat(.022);
function mesh(g,m,p,parent,outline=true){const o=new T.Mesh(g,m);if(p)o.position.copy(p);if(outline)o.add(new T.Mesh(g,OL));parent&&parent.add(o);return o}
const sph=(r,m,p,par,s,ol)=>{const o=mesh(new T.SphereGeometry(r,28,20),m,p,par,ol);if(s)o.scale.set(...s);return o};
const box=(w,h,d,r,m,p,par,ol)=>mesh(new RoundedBoxGeometry(w,h,d,4,r),m,p,par,ol);
function between(o,a,b){const d=b.clone().sub(a);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
function limb(a,b,r,m,par){const l=a.distanceTo(b);const o=mesh(new T.CapsuleGeometry(r,l,6,16),m,null,par);between(o,a,b);return o}
function cone(a,b,r,m,par,flat=1){const o=mesh(new T.ConeGeometry(r,a.distanceTo(b),12),m,null,par);between(o,a,b);o.scale.z=flat;return o}
function horn(pts,r,m,par){const c=new T.CatmullRomCurve3(pts);const n=7;for(let i=0;i<n;i++){const a=c.getPoint(i/n),b=c.getPoint((i+1)/n),r0=r*(1-i/n),r1=r*(1-(i+1)/n);const g=new T.CylinderGeometry(Math.max(r1,.004),r0,a.distanceTo(b)*1.12,12);const o=mesh(g,m,null,par);between(o,a,b)}}
function shape(pts,th,m,par){const s=new T.Shape();s.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1)){p.length===4?s.quadraticCurveTo(...p):s.lineTo(...p)}const g=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});g.translate(0,0,-th/2);return mesh(g,m,null,par)}
function glowSprite(col,s,par,p,op=.85){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.3,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,opacity:op}));sp.scale.set(s,s,1);sp.position.copy(p);par.add(sp);return sp}

export const STYLES=[
 {key:'cadet',hair:'#e8463c',eye:'#1f9e74',coat:'#34467a',coat2:'#222c52',trim:'#f0bb45',pants:'#5a4640',boot:'#7a4329',accent:'#ff8a3d'},
 {key:'bomb',hair:'#463d5c',eye:'#e89a12',coat:'#69758a',coat2:'#465064',trim:'#e0913c',pants:'#45424f',boot:'#35303f',accent:'#d2473d'},
 {key:'sky',hair:'#e6ebfa',eye:'#2f6fd6',coat:'#f4ead4',coat2:'#c9b58d',trim:'#2f74bd',pants:'#2e4064',boot:'#8a5438',accent:'#27a3cc'},
 {key:'drake',hair:'#35b892',eye:'#c23fd8',coat:'#472762',coat2:'#2c1742',trim:'#dcae45',pants:'#343040',boot:'#241d31',accent:'#9a45e0'}];

function faceTex(eye){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');const E=(cx,cy,rx,ry,f)=>{x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fillStyle=f;x.fill()};
 for(const [cx,s] of [[316,-1],[708,1]]){E(cx,470,112,150,'#fff');const g=x.createLinearGradient(0,350,0,610);g.addColorStop(0,'#160c28');g.addColorStop(.45,eye);g.addColorStop(1,'#d8fff4');E(cx-s*8,488,84,122,g);E(cx-s*8,488,42,66,'#160c28');E(cx-38,420,30,38,'#fff');E(cx+30,552,15,17,'#fff');
  x.lineCap='round';x.strokeStyle='#221230';x.lineWidth=40;x.beginPath();x.moveTo(cx-122,388);x.quadraticCurveTo(cx,268,cx+122,388);x.stroke();x.lineWidth=22;x.beginPath();x.moveTo(cx+s*118,382);x.lineTo(cx+s*150,352);x.stroke();
  x.lineWidth=24;x.beginPath();x.moveTo(cx-90,238);x.quadraticCurveTo(cx,200+s*0,cx+90,232-s*0);x.stroke();
  E(cx+s*92,668,72,32,'rgba(255,110,110,.45)')}
 x.strokeStyle='#8a2f3a';x.lineWidth=20;x.beginPath();x.moveTo(458,742);x.quadraticCurveTo(512,792,572,736);x.stroke();
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}

// crossbow pointing +z, grip at origin
export function crossbow(v=0,{fire=false,body='#2f2647',trim='#d9a545',glow='#b25cff'}={}){
 const g=new T.Group(),B=M(body),Tr=M(trim),Bone=M('#efe6cf');
 box(.1,.3,.15,.04,Tr,V(0,-.14,0),g).rotation.x=.3;
 box(.17,.2,.3,.06,B,V(0,0,-.42),g);box(.13,.28,.14,.05,B,V(0,-.04,-.58),g);
 box(.2,.17,.78,.06,B,V(0,.06,.02),g);
 const zl=.36;
 const wing=(side,pts,m,y=.06,th=.06)=>{const o=shape(pts.map(p=>p.map((n,i)=>i%2===0?n*side:n)),th,m,g);o.rotation.x=Math.PI/2;o.position.set(0,y,zl);return o};
 const string=(sp,back)=>{for(const s of[-1,1]){const a=V(s*sp,.1,zl-back),b=V(0,.17,fire?.34:-.2);const o=new T.Mesh(new T.CylinderGeometry(.009,.009,a.distanceTo(b),6),GM('#fff2cf'));between(o,a,b);g.add(o)}};
 const spread=fire?1.07:1;
 if(v===0){for(const s of[-1,1]){wing(s,[[.08,.12],[.55*spread,.14,.78*spread,-.34],[.6,-.22,.52,-.3],[.46,-.16,.32,-.22],[.26,-.08,.08,-.1]],M('#5b3f92'));horn([V(s*.08,.1,.46),V(s*.44,.11,.45),V(s*.78*spread,.1,.02)],.055,Tr,g)}string(.76,.34);
   box(.3,.14,.34,.06,B,V(0,.13,.58),g);box(.22,.1,.26,.04,B,V(0,.14,.8),g);box(.22,.07,.34,.03,B,V(0,-.07,.66),g).rotation.x=.22;
   for(const s of[-1,1]){sph(.04,GM(glow),V(s*.15,.19,.62),g,0,false);horn([V(s*.09,.2,.5),V(s*.15,.34,.36),V(s*.17,.4,.18)],.045,Bone,g);for(const z of[.7,.84])cone(V(s*.085,.09,z),V(s*.085,-.01,z),.022,Bone,g);cone(V(s*.075,-.06,.76),V(s*.075,.04,.77),.018,Bone,g)}}
 else if(v===1){for(const s of[-1,1]){wing(s,[[.06,.14],[.55,.3,1.12*spread,-.06],[.86,-.12,.8,-.44],[.66,-.24,.52,-.46],[.42,-.24,.22,-.36],[.14,-.16,.06,-.12]],M('#7d35ab'));horn([V(s*.08,.1,.5),V(s*.56,.12,.6),V(s*1.12*spread,.1,.3)],.065,Tr,g);for(const e of[[.8,-.08],[.52,-.1]])limb(V(s*.4,.09,.55),V(s*e[0],.09,.36+e[1]),.018,Tr,g)}string(1.08*spread,.08);
   cone(V(0,.08,.4),V(0,.08,.88),.11,Tr,g);sph(.08,GM(glow),V(0,.17,.34),g,0,false)}
 else if(v===2){for(const s of[-1,1]){wing(s,[[.16,.08],[.5,.06,.66*spread,-.3],[.42,-.12,.16,-.1]],Tr)}string(.64,.3);
   const b=mesh(new T.CylinderGeometry(.2,.23,.8,24),B,V(0,.14,.4),g);b.rotation.x=Math.PI/2;
   for(const z of[.1,.45]){mesh(new T.TorusGeometry(.225,.035,10,28),Tr,V(0,.14,z),g)}
   const m=mesh(new T.CylinderGeometry(.31,.25,.2,24),Tr,V(0,.14,.86),g);m.rotation.x=Math.PI/2;sph(.2,M('#140d22'),V(0,.14,.96),g,[1,1,.15],false);
   for(const z of[.0,.28,.56])cone(V(0,.3,z),V(0,.52,z-.06),.06,Bone,g);for(const s of[-1,1])sph(.09,GM(glow),V(s*.21,.16,.28),g,[.5,1,1],false)}
 else if(v===3){for(const y of[.17,-.07]){for(const s of[-1,1])wing(s,[[.08,.08],[.48,.1,.68*spread,-.32],[.52,-.16,.44,-.2],[.3,-.06,.08,-.1]],M('#27687c'),y);box(.19,.1,.8,.04,B,V(0,y,.12),g);
     limb(V(0,y+.075,-.06),V(0,y+.075,.66),.022,Bone,g);cone(V(0,y+.075,.66),V(0,y+.075,.84),.055,GM(glow),g)}string(.66,.3);box(.1,.14,.4,.04,Tr,V(0,.05,.1),g);for(const s of[-1,1])sph(.06,GM(glow),V(s*.1,.05,.36),g,0,false)}
 else if(v===4){for(const s of[-1,1])wing(s,[[.08,.1],[.52,.12,.66*spread,-.36],[.4,-.14,.08,-.1]],M('#a5323f'));string(.64,.35);
   horn([V(0,.02,-.52),V(0,-.04,-.86),V(0,.3,-.98),V(0,.42,-.74),V(0,.24,-.66)],.13,M('#6b2638'),g);
   for(let i=0;i<6;i++)cone(V(0,.13,-.26+i*.15),V(0,.36-i*.018,-.32+i*.15),.055,Tr,g);
   box(.26,.1,.34,.04,B,V(0,.12,.62),g).rotation.x=-.16;box(.2,.07,.3,.03,B,V(0,-.04,.62),g).rotation.x=.2;for(const s of[-1,1])sph(.04,GM(glow),V(s*.13,.17,.55),g,0,false)}
 else{for(const s of[-1,1])wing(s,[[.2,.1],[.6,.14,.64*spread,-.34],[.44,-.1,.18,-.08]],M('#f1ecff'));string(.62,.33);
   const r=mesh(new T.TorusGeometry(.27,.055,14,36),Tr,V(0,.08,.28),g);r.rotation.y=Math.PI/2;sph(.14,GM(glow),V(0,.08,.28),g,0,false);glowSprite(glow,.5,g,V(.0,.08,.28),.6);
   box(.14,.12,.34,.04,B,V(0,.06,.66),g);cone(V(0,.06,.8),V(0,.06,1.0),.07,Tr,g)}
 const by=v===2?.14:v===3?.05:.17;
 if(fire){limb(V(0,by,.7),V(0,by,1.6),.035,GM('#ffffff'),g);cone(V(0,by,1.55),V(0,by,1.95),.13,GM(glow),g);glowSprite(glow,1.3,g,V(0,by,1.2),.8)}
 else if(v!==3){limb(V(0,.19,-.16),V(0,.19,.6),.024,Bone,g);cone(V(0,.19,.6),V(0,.19,.8),.062,GM(glow),g)}
 return g}

export const POSES={
 stand:{hip:[0,.72,0],lean:0,legs:[[[-.2,.42,.02],[-.24,.14,.03]],[[.2,.42,.02],[.24,.14,.03]]],arms:[[[-.52,.34,0],[-.56,.04,.08]],[[.5,.36,.08],[.5,.14,.34]]],bow:[.72,.82,.26],rot:[.78,.42,0]},
 aim:{hip:[0,.66,0],lean:.1,legs:[[[-.3,.4,.2],[-.34,.14,.34]],[[.28,.36,-.12],[.34,.14,-.34]]],arms:[[[-.36,.26,.34],[-.02,.3,.62]],[[.44,.2,.06],[.2,.24,.34]]],bow:[.14,.98,.5],rot:[0,0,0],fire:true},
 run:{hip:[0,.74,0],lean:.3,legs:[[[-.18,.5,.36],[-.2,.24,.44]],[[.18,.42,-.22],[.2,.42,-.6]]],arms:[[[-.46,.3,.3],[-.1,.2,.54]],[[.48,.18,-.12],[.3,.16,.24]]],bow:[.2,.92,.5],rot:[.12,-.1,0]},
 bash:{hip:[0,.62,0],lean:.24,legs:[[[-.32,.36,.22],[-.4,.14,.36]],[[.32,.34,-.1],[.4,.14,-.3]]],arms:[[[-.38,.2,.3],[0,.04,.6]],[[.48,.14,.14],[.22,0,.42]]],bow:[.14,.7,.54],rot:[1.0,-.5,0]},
 rise:{hip:[0,.72,0],lean:-.12,legs:[[[-.26,.44,.14],[-.3,.14,.22]],[[.26,.42,-.08],[.3,.14,-.22]]],arms:[[[-.42,.44,.26],[-.04,.6,.42]],[[.48,.3,.06],[.22,.52,.26]]],bow:[.16,1.34,.36],rot:[-.75,0,0],fire:true},
 kneel:{hip:[0,.46,0],lean:.18,legs:[[[-.3,.3,.36],[-.32,.14,.3]],[[.3,.14,-.2],[.34,.14,-.66]]],arms:[[[-.4,.24,.36],[-.04,.24,.66]],[[.46,.18,.06],[.22,.2,.34]]],bow:[.16,.76,.52],rot:[0,0,0],fire:true},
 dodge:{hip:[0,.46,0],lean:.75,legs:[[[-.22,.28,.42],[-.24,.14,.56]],[[.22,.38,-.42],[.26,.4,-.86]]],arms:[[[-.5,.18,.2],[-.24,.02,.5]],[[.5,.12,-.16],[.34,0,.2]]],bow:[.24,.5,.66],rot:[.25,-.15,0]}};

export function hero(si,{pose='stand',bow=0,tier=null,bowOpt={}}={}){
 const s={...STYLES[si],...(tier?.colors||{})},k=s.key,P=POSES[pose],root=new T.Group();
 const Coat=M(s.coat),Coat2=M(s.coat2),Trim=M(s.trim),Pants=M(s.pants),Boot=M(s.boot),Skin=M('#ffd7b5'),Hair=M(s.hair),Glove=M('#5a4030'),Bone=M('#efe6cf');
 const hip=V(...P.hip);
 for(const [i,[kn,ft]] of P.legs.entries()){const x=i?1:-1,a=V(x*.17,hip.y,0),K=V(...kn),F=V(...ft);limb(a,K,.13,Pants,root);limb(K,F,.125,Pants,root);
   box(.33,.27,.46,.12,Boot,F.clone().add(V(0,-.01,.06)),root);const c=mesh(new T.TorusGeometry(.14,.05,10,22),Trim,F.clone().add(V(0,.13,0)),root);c.rotation.x=Math.PI/2;box(.35,.08,.48,.03,M('#2a2030'),F.clone().add(V(0,-.13,.06)),root,false)}
 const up=new T.Group();up.position.copy(hip);up.rotation.x=P.lean;root.add(up);
 mesh(new T.CylinderGeometry(.25,.34,.56,24),Coat,V(0,.24,0),up);sph(.255,Coat,V(0,.5,0),up,[1,.55,.9]);
 mesh(new T.CylinderGeometry(.34,.42,.18,24,1,true),M(s.coat,{side:T.DoubleSide}),V(0,-.06,0),up,false);
 mesh(new T.TorusGeometry(.315,.055,10,30),Trim,V(0,.08,0),up).rotation.x=Math.PI/2;sph(.07,GM(s.accent),V(0,.08,.36),up,[1,1,.5]);
 cone(V(0,.58,.22),V(0,.24,.34),.13,Coat2,up,.3);
 const collar=mesh(new T.TorusGeometry(.2,.065,10,26),Trim,V(0,.55,0),up);collar.rotation.x=Math.PI/2;
 const L=P.arms.map(a=>a.map(p=>V(...p)));
 for(const [i,[el,hd]] of L.entries()){const x=i?1:-1,sh=V(x*.29,.46,0);limb(sh,el,.105,Coat,up);limb(el,hd,.1,Coat,up);const c=mesh(new T.CylinderGeometry(.14,.12,.14,18),Trim,null,up);between(c,el.clone().lerp(hd,.62),el.clone().lerp(hd,.86));sph(.13,Glove,hd,up)}
 const pad=(x,scale=1)=>{const o=mesh(new T.SphereGeometry(.22*scale,24,14,0,Math.PI*2,0,Math.PI*.55),M(s.trim,{side:T.DoubleSide}),V(x*.37,.48,0),up);o.rotation.z=-x*.55;const r=mesh(new T.TorusGeometry(.215*scale,.028,8,30),Coat2,V(0,-.02,0),o);r.rotation.x=Math.PI/2;return o};
 const lvl=tier?tier.lvl:2;
 pad(-1,1.12);if(lvl>=2)pad(1,1);if(k==='drake'||k==='cadet')cone(V(-.47,.66,0),V(-.66,.88,-.04),.06,Bone,up);
 if(lvl>=3){sph(.09,GM(s.accent),V(0,.36,.3),up,[1,1.3,.6]);glowSprite(s.accent,.42,up,V(0,.36,.36),.55)}
 if(lvl>=4){for(const x of[-1,1]){const w=shape([[x*.1,0],[x*.5,.95,x*1.35,.8],[x*1.05,.62,x*1.22,.32],[x*.9,.36,x*.98,.04],[x*.66,.14,x*.6,-.16],[x*.4,.04,x*.12,-.2]],.04,M('#44235e'),up);w.position.set(0,.32,-.36);w.rotation.y=x*.28;horn([V(x*.1,.34,-.34),V(x*.66,1.02,-.5),V(x*1.3,1.12,-.6)],.05,Trim,up)}}
 if(k==='bomb'){const d=mesh(new T.CylinderGeometry(.3,.3,.3,24),M('#9a7440'),V(0,.3,-.4),up);d.rotation.x=Math.PI/2;sph(.11,Trim,V(0,.3,-.57),up,[1,1,.6]);box(.42,.3,.14,.06,M('#97a2b4'),V(0,.36,.25),up)}
 if(k==='sky'){for(const x of[-1,1]){const t=shape([[x*.04,.02],[x*.34,.04],[x*.54,-.7],[x*.16,-.54]],.04,Coat2,up);t.position.set(0,0,-.3);t.rotation.x=.3}}
 if(k==='drake'){const g=new T.PlaneGeometry(.9,1.05,8,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),d=(.52-y)/1.05;p.setXYZ(i,x*(.62+d*.65),y<-.5?y+(Math.abs(Math.round(x*9))%2?.16:0):y,-d*.55-Math.cos(x*3.4)*.08)}g.computeVertexNormals();mesh(g,M('#a02f4c',{side:T.DoubleSide}),V(0,.02,-.32),up,false)}
 const head=new T.Group();head.position.set(0,1.12,.02);head.rotation.x=-P.lean*.8;up.add(head);
 const R=.56;sph(R,Skin,V(0,0,0),head,[1,.93,.95]);
 const face=new T.Mesh(new T.SphereGeometry(R*1.006,48,32,Math.PI/2-.92,1.84,Math.PI*.34,Math.PI*.48),new T.MeshBasicMaterial({map:faceTex(s.eye),transparent:true}));face.scale.set(1,.93,.95);head.add(face);
 for(const x of[-1,1])sph(.11,Skin,V(x*.54,-.08,0),head,[.6,1,.8]);
 const HD=M(s.hair,{side:T.DoubleSide});
 mesh(new T.SphereGeometry(R*1.08,36,20,0,Math.PI*2,0,Math.PI*.3),HD,V(0,0,0),head);
 mesh(new T.SphereGeometry(R*1.075,36,24,Math.PI/2+1.42,Math.PI*2-2.84,0,Math.PI*.72),HD,V(0,0,0),head);
 const on=(az,el,r=R*1.05)=>V(Math.sin(az)*Math.cos(el)*r,Math.sin(el)*r,Math.cos(az)*Math.cos(el)*r);
 for(const [az,el,tz,te] of [[-.75,.72,-1.02,.02],[-.34,.8,-.52,.28],[.04,.82,-.1,.36],[.4,.8,.3,.24],[.78,.72,.98,.05]])cone(on(az,el),on(tz,te,R*1.1),.17,Hair,head,.5);
 const hooded=k==='bomb'||k==='drake';
 if(!hooded)for(const x of[-1,1])cone(on(x*1.3,.34),on(x*1.18,-.62,R*1.1),.13,Hair,head,.55);
 if(!hooded)for(const [az,y] of [[2.5,-.2],[3.14,-.32],[-2.5,-.2],[1.9,-.1],[-1.9,-.1]])cone(on(az,.0),on(az,y-.35,R*1.2),.17,Hair,head,.6);
 if(k==='cadet'){for(const [az,el,h,daz] of [[0,1.25,1.0,.0],[-.9,1.0,.96,-.2],[.9,1.0,.96,.2],[-2.0,.9,.98,0],[2.0,.9,.98,0],[3.14,.75,1.0,0],[2.6,.4,.95,0],[-2.6,.4,.95,0]])cone(on(az,el,R*.92),on(az+daz,el+.18,R*(1+h*.55)),.2,Hair,head,.7);
   const band=mesh(new T.TorusGeometry(R*1.0,.05,10,48),M('#3b2b33'),V(0,.26,0),head);band.rotation.x=Math.PI/2-.28;
   for(const x of[-1,1]){const p=on(x*.27,.6,R*1.17);const r=mesh(new T.TorusGeometry(.13,.045,10,24),Trim,p,head);r.lookAt(head.localToWorld?p.clone().multiplyScalar(2):p);const lens=sph(.11,GM('#9fe8ff'),p,head,[1,1,.35],false);lens.lookAt(p.clone().multiplyScalar(2))}}
 if(k==='bomb'){const hood=mesh(new T.SphereGeometry(R*1.2,36,24,Math.PI/2+.95,Math.PI*2-1.9,0,Math.PI*.74),M(s.coat,{side:T.DoubleSide}),V(0,.02,-.03),head);mesh(new T.SphereGeometry(R*1.2,36,16,0,Math.PI*2,0,Math.PI*.25),Coat,V(0,.02,-.03),head,false);
   const mk=mesh(new T.SphereGeometry(R*1.07,30,12,Math.PI/2-.8,1.6,Math.PI*.66,Math.PI*.16),M('#97a2b4',{side:T.DoubleSide}),V(0,0,0),head);for(const x of[-.12,0,.12])box(.035,.14,.03,.012,M('#33303f'),on(x*1.6,-.58,R*1.09),head,false);cone(V(0,.6,0),V(0,.98,-.12),.11,M(s.accent),head)}
 if(k==='sky'){const b=sph(.5,M(s.accent),V(-.06,.46,-.03),head,[1.12,.42,1.05]);b.rotation.z=.2;sph(.07,Trim,on(.75,.72,R*1.16),head);horn([on(.8,.74,R*1.14),V(.58,.82,.1),V(.74,1.02,-.2)],.075,M('#ffffff'),head);
   let p=V(0,.12,-.6);for(let i=0;i<16;i++){sph(.21-i*.0105,Hair,p.clone(),head,[1,1.3,1],i%2===0);p.add(V(0,-.07-i*.0016,-.043+i*.0033))}mesh(new T.TorusGeometry(.14,.045,8,24),Trim,V(0,.14,-.58),head).rotation.x=1.1}
 if(k==='drake'){mesh(new T.SphereGeometry(R*1.19,36,24,Math.PI/2+1.0,Math.PI*2-2.0,0,Math.PI*.68),M(s.coat,{side:T.DoubleSide}),V(0,.02,-.02),head);mesh(new T.SphereGeometry(R*1.19,36,16,0,Math.PI*2,0,Math.PI*.24),Coat,V(0,.02,-.02),head,false);
   for(const x of[-1,1]){horn([V(x*.38,.46,.1),V(x*.78,.66,.06),V(x*.82,1.02,-.04),V(x*.66,1.28,-.08)],.14,Bone,head);sph(.05,GM(s.accent),on(x*.3,.86,R*1.22),head,0,false)}
   for(const el of[1.45,2.0,2.55])cone(on(0,el,R*1.17),on(0,el+.06,R*1.5),.09,Bone,head)}
 const bw=crossbow(bow,{fire:!!P.fire,...bowOpt});
 if(P===POSES.stand){bw.position.set(...P.bow);bw.rotation.set(...P.rot);bw.scale.setScalar(.8);root.add(bw)}
 else{bw.position.set(...P.bow);bw.rotation.set(...P.rot);root.add(bw)}
 if(lvl>=3){const c=s.accent;const r=new T.Mesh(new T.TorusGeometry(.86,.035,8,60),GM(c));r.rotation.x=Math.PI/2;r.position.y=.02;root.add(r);const d=new T.Mesh(new T.CircleGeometry(.86,48),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.2,depthWrite:false}));d.rotation.x=-Math.PI/2;d.position.y=.01;root.add(d)}
 return root}

const R3=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
function lights(sc){sc.add(new T.HemisphereLight(0xfff4ea,0x6a5a90,1.5));const d=new T.DirectionalLight(0xffffff,1.9);d.position.set(-2,4,5);sc.add(d);const r=new T.DirectionalLight(0x9fc2ff,1.2);r.position.set(3,2,-4);sc.add(r)}
function shot(sc,cam,w,h){R3.setSize(w,h,false);R3.render(sc,cam);return R3.domElement.toDataURL('image/png')}
function frame(w,h,worldH,target,elev=.09,yawCam=0){const fov=20,cam=new T.PerspectiveCamera(fov,w/h,.1,200);const d=worldH/2/Math.tan(fov*Math.PI/360);cam.position.set(target[0]+Math.sin(yawCam)*Math.cos(elev)*d,target[1]+Math.sin(elev)*d,target[2]+Math.cos(yawCam)*Math.cos(elev)*d);cam.lookAt(...target);return cam}
window.figure=(si,opt,yaw,w,h,worldH,ty,shadow=true,tx=0)=>{const sc=new T.Scene();lights(sc);const g=hero(si,opt);g.rotation.y=yaw;sc.add(g);
 if(shadow){const d=new T.Mesh(new T.CircleGeometry(.62,40),new T.MeshBasicMaterial({color:0x2a1c40,transparent:true,opacity:.22,depthWrite:false}));d.rotation.x=-Math.PI/2;d.position.y=-.01;sc.add(d)}
 return shot(sc,frame(w,h,worldH,[tx,ty,0]),w,h)};
window.bowShot=(v,opt,w,h)=>{const sc=new T.Scene();lights(sc);const g=crossbow(v,opt);const yaw=new T.Group();yaw.add(g);yaw.rotation.y=Math.PI/2-.3;sc.add(yaw);
 return shot(sc,frame(w,h,opt.fire?2.5:2.5,[.34,.04,0],.9),w,h)};
window.fold=(w,h)=>{const sc=new T.Scene();sc.background=new T.Color('#2a2146');sc.fog=new T.Fog('#2a2146',16,32);lights(sc);
 const fl=new T.Mesh(new T.PlaneGeometry(60,60),M('#6f6488'));fl.rotation.x=-Math.PI/2;sc.add(fl);
 const rd=new T.Mesh(new T.PlaneGeometry(4.4,40),M('#b89f7e'));rd.rotation.x=-Math.PI/2;rd.position.set(0,.01,-12);sc.add(rd);
 for(let z=4;z>-20;z-=3.4)for(const x of[-5.2,5.2]){box(1,3.6,1,.12,M('#8b80a6'),V(x,1.8,z),sc);box(1.3,.3,1.3,.08,M('#a89ec2'),V(x,3.7,z),sc);sph(.2,GM('#ffb545'),V(x*.86,2.5,z),sc,0,false);glowSprite('#ff8a2a',1.3,sc,V(x*.86,2.5,z),.7)}
 for(const [x,z,s] of [[-1.5,-3.4,1],[1.6,-4.6,1],[.1,-10,1.55],[-1.4,-7.4,.9],[1.4,-9,.9]]){const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);sc.add(g);sph(.45,M('#f3e4c4'),V(0,.45,0),g,[1,1.1,1]);mesh(new T.SphereGeometry(.72,28,16,0,Math.PI*2,0,Math.PI*.52),M('#d8483d',{side:T.DoubleSide}),V(0,.72,0),g);for(const e of[-.17,.17])sph(.08,GM('#2a1430'),V(e,.5,.43),g,0,false);for(const [a,b] of [[-.3,.4],[.34,.2],[0,-.3]])sph(.11,M('#fff1dc'),V(a,1.3-Math.abs(a)*.4,b),g,[1,.4,1],false)}
 const hr=hero(0,{pose:'stand'});hr.rotation.y=Math.PI;hr.position.set(0,0,.6);sc.add(hr);
 const cam=new T.PerspectiveCamera(46,w/h,.1,100);cam.position.set(0,5.2,7.6);cam.lookAt(0,.6,-2.2);return shot(sc,cam,w,h)};
window.ready=true;
