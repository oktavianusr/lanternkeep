// The scenery of the three new places. Each one is built from the same helpers as the castle hall.
import {decor} from './decor.js';
const PI=Math.PI;
export const places={garden,cave,roof};

// a tile painted with soft spots, so no surface is one flat colour
function ground(h,base,spots,extra){return h.tex(512,512,x=>{x.fillStyle=base;x.fillRect(0,0,512,512);
 for(let i=0;i<150;i++){const X=h.rnd(0,512),Y=h.rnd(0,512),r=h.rnd(16,70),c=h.pick(spots);for(const a of[-512,0,512])for(const b of[-512,0,512]){if(X+a+r<0||X+a-r>512||Y+b+r<0||Y+b-r>512)continue;const g=x.createRadialGradient(X+a,Y+b,0,X+a,Y+b,r);g.addColorStop(0,`rgba(${c},.3)`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X+a-r,Y+b-r,r*2,r*2)}}
 extra&&extra(x)},10,17)}
// scenery that was drawn for the first, smaller size: pushed out to the new edges
const wide=l=>l.map(([x,z,...o])=>[x+(Math.abs(x)>7?Math.sign(x)*13:0),12-(12-z)*2.05,...o]);
function sky(h,top,low,hemi,sunC,sunI,at,fog=[85,210]){const {T,S}=h;S.background=new T.Color(low);S.fog=new T.Fog(low,...fog);
 S.add(new T.HemisphereLight(hemi[0],hemi[1],hemi[2]));const sun=new T.DirectionalLight(sunC,sunI);sun.position.set(...at);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;Object.assign(sun.shadow.camera,{left:-32,right:32,top:28,bottom:-82,far:150});S.add(sun);
 const dome=new T.Mesh(new T.SphereGeometry(190,24,14),new T.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color(top)},b:{value:new T.Color(low)}},vertexShader:'varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying float y;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(0.,.55,y)),1.);\n#include <colorspace_fragment>\n}'}));dome.userData.dyn=1;dome.renderOrder=-2;S.add(dome)}
// specks that drift: stars stand still, fireflies wander, snow falls
function specks(h,list,color,size,move){const {T,S,clockU}=h,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(list.flat(),3));
 const o=new T.Points(g,new T.ShaderMaterial({uniforms:{t:clockU,c:{value:new T.Color(color)}},transparent:true,depthWrite:false,vertexShader:`uniform float t;varying float a;void main(){vec3 p=position;float s=fract(sin(dot(position,vec3(12.9,78.2,37.7)))*43758.5);a=1.;${move}vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=min(26.,${size});gl_Position=projectionMatrix*m;}`,fragmentShader:'uniform vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(c,a*(1.-d*d));}'}));o.frustumCulled=false;o.userData.dyn=1;S.add(o)}
// the sides of cliffs
const cliffs=(h,map,color)=>{const m=map.clone();m.repeat.set(.16,.16);return new h.T.MeshLambertMaterial({map:m,color})};
const water=(h,color)=>{for(const p of h.MAP.pits||[]){const m=new h.T.Mesh(new h.T.CircleGeometry(p[2]+.4,30),new h.T.MeshBasicMaterial({color}));m.rotation.x=-PI/2;m.position.set(p[0],p[3]+.35,p[1]);h.S.add(m)}};
// the land around a map, with an opening where the map itself goes
const outside=(h,map,far,color)=>{const {T}=h,a=new T.Shape([[-far,-far],[far,-far],[far,far],[-far,far]].map(p=>new T.Vector2(...p)));a.holes.push(new T.Path([[-25.2,-44.2],[-25.2,44.2],[25.2,44.2],[25.2,-44.2]].map(p=>new T.Vector2(...p))));const m=map.clone();m.repeat.set(.11,.11);const o=new T.Mesh(new T.ShapeGeometry(a),new T.MeshLambertMaterial({map:m,color}));o.rotation.x=-PI/2;o.position.set(0,-.06,-32.5);o.receiveShadow=true;o.userData.dyn=1;h.S.add(o)};
const scatter=(h,n,x,y,z)=>Array.from({length:n},()=>[h.rnd(...x),h.rnd(...y),h.rnd(...z)]);
function rough(h,r,k,sx=1,sy=1,sz=1){const g=new h.T.IcosahedronGeometry(r,1),p=g.attributes.position,seen={};for(let i=0;i<p.count;i++){const id=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join(),q=seen[id]||(seen[id]=1+h.rnd(-k,k));p.setXYZ(i,p.getX(i)*q*sx,p.getY(i)*q*sy,p.getZ(i)*q*sz)}g.computeVertexNormals();return g}
const painted=(h,map,color,o={})=>new h.T.MeshLambertMaterial({map,color,...o});

/* ---------- the castle garden at night ---------- */
function garden(h){const {T,S,add,rbox,cyl,cone,ball,group,M,G,flat,glowDisc,rnd,pick,hit,flame,look,away,gate,road,light,MAP,clear,land}=h;
 sky(h,'#131a4a','#3a4a86',[0xb9c8ff,0x31503c,1.7],0xcfdcff,2.2,[-9,24,-4]);
 const grass=ground(h,'#4d8a5c',['30,84,66','120,176,104','70,140,96'],x=>{for(let i=0;i<900;i++){const X=rnd(0,512),Y=rnd(0,512);x.strokeStyle=pick(['rgba(24,70,52,.5)','rgba(166,212,128,.4)']);x.lineWidth=2;x.beginPath();x.moveTo(X,Y);x.lineTo(X+rnd(-4,4),Y-rnd(6,14));x.stroke()}});
 {const r=ground(h,'#bdb0b4',['90,76,104','226,214,200','140,124,120']);S.add(...land.mesh(new T.MeshLambertMaterial({map:grass}),cliffs(h,r,0xffffff),-2));water(h,0x3f78c0)}outside(h,grass,130,0x6f8fa0);
 road();for(const g of MAP.gates)gate(...g);
 const leaf=ground(h,'#5d9a63',['28,80,60','140,196,110'],x=>{for(let i=0;i<700;i++){x.fillStyle=pick(['rgba(24,74,54,.55)','rgba(150,206,116,.5)','rgba(76,142,86,.6)']);x.beginPath();x.ellipse(rnd(0,512),rnd(0,512),9,5,rnd(0,3),0,7);x.fill()}});leaf.repeat.set(1,1);
 const green=painted(h,leaf,0xb4d6b0),dark=painted(h,leaf,0x7fae9a);
 // clipped hedges round the lawn, with stone posts
 const hedge=(x,z,w,d)=>add(rbox(w,2.1,d,.25),green,S,x,1.05,z);
 for(const s of[-1,1]){for(let z=-75;z<=12;z+=2.4){if(MAP.gates.some(g=>Math.abs(g[0]-s*25)<1&&Math.abs(g[1]-z)<4))continue;hedge(s*24.9,z,1.3,2.5);if(Math.round((z+75)/2.4)%4===0){add(rbox(1.6,2.9,1.6,.12),M(0x9c8fb0),S,s*24.9,1.45,z);add(ball(.62,14,10),green,S,s*24.9,3.4,z)}}}
 for(let x=-23;x<=23;x+=2.4)for(const z of[-76.4,11.8])if(z>0||Math.abs(x+8)>6)hedge(x,z,2.5,1.3);
 
 // trees behind the hedges
 for(const [x,z,k] of wide([[-17,-26,1.3],[-16.5,-14,1.05],[-18,-4,1.25],[-17,12,1.1],[17,-24,1.15],[16.5,-13,1.3],[18,-3,1.1],[17,11,1.25],[-10,-37,1.2],[11,-38,1.35],[-18,3,1.1],[18,4,1.2],[-17.5,-20,1.2],[17.5,-18.5,1.1],[-18,-9,1.15],[17,-8,1.3]])){const g=group(x,0,z,k);add(cyl(.45,.75,4.4,9),M(0x5a3524),g,0,2.2,0);for(const [a,b,c,r] of[[0,5.6,0,2.4],[1.6,4.7,.5,1.6],[-1.5,4.9,-.4,1.7],[.2,7.2,.2,1.6]])add(rough(h,r,.09),pick([green,dark]),g,a,b,c)}
 // cone trees, flowers, knights, braziers and a pond with the moon in it
 for(let i=0;i<14;i++)for(let t=0;t<30;t++){const x=rnd(-21,21),z=rnd(-71,9);if(!clear(x,z,.8)||away(x,z)>5.5)continue;hit(x,z,3.5);look.brazier(S,x,z);flame(x,1.65,z,1.35);glowDisc(x,.12,z,3,0xff8a2a,.4);break}
 for(let i=0;i<7;i++)for(let t=0;t<30;t++){const x=rnd(-21,21),z=rnd(-70,8);if(!clear(x,z,1))continue;hit(x,z,1.1);look.knight(S,x,z,Math.atan2(7-x,-30-z));break}
 const px=17,pz=-69;for(let i=0;i<14;i++){const a=i/14*PI*2;add(rbox(.95,.4,.55,.1),M(0xb0a3c2),S,px+Math.sin(a)*2.1,.2,pz+Math.cos(a)*2.1).rotation.y=a}
 {const w=new T.Mesh(new T.CircleGeometry(2,28),new T.MeshBasicMaterial({color:0x35579c}));w.rotation.x=-PI/2;w.position.set(px,land.H(px,pz)+.14,pz);S.add(w);const m=new T.Mesh(new T.CircleGeometry(.6,20),new T.MeshBasicMaterial({color:0xf3edd0}));m.rotation.x=-PI/2;m.position.set(px-.5,land.H(px,pz)+.17,pz+.4);S.add(m)}
 for(let i=0;i<330;i++){const x=rnd(-23.4,23.4),z=rnd(-73,10.5);if(!clear(x,z,.3))continue;const c=pick([0xffd1e6,0xbfa2ff,0xfff0b8]);for(let k=0;k<3;k++)add(ball(.11,6,5),G(c),S,x+rnd(-.35,.35),.22,z+rnd(-.35,.35),false)}
 // the castle behind, and the moon
 const wall=M(0x554a7c),roofC=M(0x3d4f86);const keep=(x,z,r,y)=>{add(cyl(r,r*1.08,y,12),wall,S,x,y/2,z);add(cone(r*1.3,r*2.1,12),roofC,S,x,y+r,z);for(const k of[.5,.72]){const w=new T.Mesh(new T.PlaneGeometry(.7,1.3),new T.MeshBasicMaterial({color:0xffc766}));w.position.set(x,y*k,z+r*1.09);S.add(w)}};
 add(rbox(84,9,2,.2),wall,S,0,4.5,-98);for(let x=-40;x<=40;x+=2.6)add(rbox(1.3,1.2,2,.1),wall,S,x,9.6,-98);keep(-26,-98,3.4,17);keep(-5,-101,3,22);keep(8,-101,4,19);keep(28,-98,3,15);
 const moon=new T.Mesh(new T.CircleGeometry(6,40),new T.MeshBasicMaterial({color:0xfff6dc,fog:false}));moon.position.set(-30,56,-140);moon.userData.dyn=1;S.add(moon);
 specks(h,Array.from({length:160},()=>{const a=rnd(0,7),y=rnd(.18,.9),r=Math.sqrt(1-y*y)*170;return[Math.cos(a)*r,y*170,Math.sin(a)*r]}),'#ffffff','2.+s*3.','a=.5+.5*sin(t*(1.+s)+s*40.);');
 specks(h,scatter(h,150,[-24,24],[.6,3],[-72,10]),'#ffe98a','90./-m.z','p+=vec3(sin(t*.6+s*30.),sin(t*.9+s*50.)*.5,cos(t*.5+s*20.));a=.5+.5*sin(t*2.+s*60.);');
 light(0xffb060,34,20,-6,3.4,-62);light(0xffb060,34,20,-4,3.4,-8);decor({...h,rough:(...a)=>rough(h,...a)},'garden',{green,dark})}

/* ---------- the glowing cave under the castle ---------- */
function cave(h){const {T,S,add,rbox,cyl,cone,ball,group,M,flat,glowDisc,rnd,pick,hit,away,gate,road,light,MAP,clear,land}=h;
 sky(h,'#0c1a38','#173a5c',[0x9fd8f0,0x3a2c5c,1.75],0xbfe6ff,1.35,[6,26,8],[115,240]);
 const rock=ground(h,'#6d86a0',['30,50,84','150,190,206','92,84,140'],x=>{for(let i=0;i<60;i++){let X=rnd(0,512),Y=rnd(0,512);x.strokeStyle=pick(['rgba(20,30,60,.5)','rgba(200,230,240,.22)']);x.lineWidth=rnd(1,4);x.beginPath();x.moveTo(X,Y);for(let k=0;k<4;k++)x.lineTo(X+=rnd(-34,34),Y+=rnd(-34,34));x.stroke()}});
 S.add(...land.mesh(new T.MeshLambertMaterial({map:rock,color:0xa8c0d2}),cliffs(h,rock,0xb4c4f0),-2));water(h,0x35bcd0);outside(h,rock,95,0x6f86a4);road();for(const g of MAP.gates)gate(...g);
 const wallT=rock.clone();wallT.repeat.set(1,1);const stoneA=painted(h,wallT,0x7f98b8,{flatShading:true}),stoneB=painted(h,wallT,0x6c78a8,{flatShading:true});
 // rough walls: big boulders piled along each side
 for(const s of[-1,1])for(let z=-76;z<=13;z+=4.2)for(let y=0;y<3;y++){if(s>0&&Math.abs(z+58)<5&&y<2)continue;add(rough(h,3.3,.16,.9,1,1),pick([stoneA,stoneB]),S,s*(27.4+y*.7+rnd(-.2,.5)),1.4+y*4.2,z+rnd(-.6,.6))}
 for(let x=-25;x<=25;x+=4.2)for(let y=0;y<4;y++){if(Math.abs(x+10)<5.4&&y<3)continue;add(rough(h,3.3,.16,1,1,.9),pick([stoneA,stoneB]),S,x,1.4+y*4.2,-79-y*.5)}
 for(let x=-25;x<=25;x+=3.8)add(rough(h,2.2,.16,1,.8,.8),pick([stoneA,stoneB]),S,x,.8,13.4);
 // hanging rocks at the back
 for(let i=0;i<16;i++){const x=-24+i*3.2;add(cone(rnd(.6,1),rnd(2.6,4.6),7),stoneB,S,x,13,-76+rnd(0,1.5)).rotation.x=PI}
 // glowing mushrooms
 const tex=c=>h.tex(256,128,x=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.fillStyle=g;x.fillRect(0,0,256,128);for(let i=0;i<34;i++){x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(rnd(0,256),rnd(8,100),rnd(3,9),rnd(3,7),0,0,7);x.fill()}});
 const caps=[['#7ff5e2','#1b8f9c'],['#ff9ede','#8a2f96'],['#b9a0ff','#4a3bb4']].map(c=>{const t=tex(c);return new T.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.55})}),stem=painted(h,wallT,0xf0e2d8,{emissive:0x3a4a58});
 const shroom=(x,z,k,c,lean=0)=>{const g=group(x,0,z,k);g.rotation.z=lean;add(cyl(.24,.4,2.4,10),stem,g,0,1.2,0);const cap=add(new T.SphereGeometry(1.25,20,9,0,PI*2,0,PI/2),caps[c],g,0,2.2,0,true,true);cap.scale.y=.85;const u=add(cyl(1.2,.3,.22,20),stem,g,0,2.12,0,false);u.userData.x=1;glowDisc(x,.09,z,k*2.2,[0x4fe8d8,0xff7ad0,0x9a80ff][c],.42)};
 for(const [x,z,k,c,l] of wide([[-10.6,-24,2.3,0,.08],[10.7,-25,1.9,1,-.1],[-10.8,-14.5,1.7,2,.1],[10.8,-15,2.2,0,-.08],[-10.7,-3,2.1,1,.08],[10.6,-2.5,1.7,2,-.1],[-10.8,10.2,1.8,0,.1],[10.8,10,2.2,1,-.08],[-3.8,-25,1,1,.1],[4,-25.4,1.2,2,-.1],[-10.7,-19,1.6,1,.1],[10.7,-9,1.8,1,-.1],[-10.8,4,1.5,2,.08],[10.7,4.5,1.6,0,-.08],[-10.7,-29,2,1,.08],[10.8,-28,1.7,2,-.1],[-5.4,-13.6,1.3,0,.08],[5.6,-8,1.4,2,-.08],[-6,7,1.2,1,.1]])){if(!clear(x,z,k*.6,1))continue;hit(x,z,k*.55);shroom(x,z,k,c,l)}
 for(let i=0;i<190;i++){const x=rnd(-23.4,23.4),z=rnd(-73,10.5);if(!clear(x,z,.4))continue;shroom(x,z,rnd(.16,.34),i%3,rnd(-.2,.2))}
 // crystals
 const gem=[new T.MeshLambertMaterial({color:0x8f7bff,emissive:0x4a2fc0,flatShading:true}),new T.MeshLambertMaterial({color:0x7fe0ff,emissive:0x1f6fa8,flatShading:true})];
 for(const [x,z] of wide([[-10.4,-21.6],[10.5,-22],[-10.6,-9.6],[10.6,-12],[-2.8,10.6],[3,10.8],[-1.5,-26.5],[-10.5,-3],[10.5,-1],[-4,-9],[5,-14.4],[-10.4,-27]])){if(!clear(x,z,.9))continue;hit(x,z,.9);const m=pick(gem);for(const [a,b,l,r] of[[0,0,2.2,0],[.6,.2,1.4,-.45],[-.6,.1,1.5,.42],[.1,.6,1.1,.1]]){const c=add(cone(.38,l,6),m,S,x+a,l/2,z+b);c.rotation.z=r}}
 light(0xff7ad0,80,28,-18,5,-14);light(0x57c8ff,80,28,18,5,-24);light(0x9a80ff,80,28,-16,5,-58);
 specks(h,scatter(h,230,[-25,25],[.5,7],[-74,11]),'#9dfcee','70./-m.z','p+=vec3(sin(t*.4+s*30.)*.8,mod(t*.25+s*6.,6.)-3.,cos(t*.35+s*20.)*.8);a=.35+.45*sin(t*1.4+s*60.);');decor({...h,rough:(...a)=>rough(h,...a)},'cave',{stoneA,stoneB,gem,shroom})}

/* ---------- the castle roof in the snow ---------- */
function roof(h){const {T,S,add,rbox,cyl,cone,ball,group,M,G,flat,glowDisc,rnd,pick,hit,flame,look,away,gate,road,light,MAP,clear,land}=h;
 sky(h,'#3b4c93','#c9a9c8',[0xd4dcff,0x6a6c9c,1.35],0xffd2b8,1.6,[10,20,8],[90,230]);
 const slabs=h.tex(1024,1024,x=>{x.fillStyle='#8792b4';x.fillRect(0,0,1024,1024);for(let r=0;r<4;r++)for(let i=-1;i<4;i++){const X=i*256+(r&1?128:0),Y=r*256;x.fillStyle=pick(['#a9b4d0','#9faac8','#b6c0d9','#a3adc9']);x.beginPath();x.roundRect(X+7,Y+7,242,242,16);x.fill();x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=7;x.beginPath();x.moveTo(X+14,Y+240);x.lineTo(X+14,Y+14);x.lineTo(X+240,Y+14);x.stroke()}
  for(let i=0;i<46;i++){const X=rnd(0,1024),Y=rnd(0,1024),r=rnd(50,170);for(const a of[-1024,0,1024])for(const b of[-1024,0,1024]){const g=x.createRadialGradient(X+a,Y+b,0,X+a,Y+b,r);g.addColorStop(0,'rgba(247,250,255,.85)');g.addColorStop(.6,'rgba(240,245,255,.5)');g.addColorStop(1,'rgba(240,245,255,0)');x.fillStyle=g;x.fillRect(X+a-r,Y+b-r,r*2,r*2)}}},6,10);
 {const w=look.surfaces.wall()(1,1);S.add(...land.mesh(new T.MeshLambertMaterial({map:slabs,color:0xdde3f5}),cliffs(h,w,0xe6dcf6),-13))}road();for(const g of MAP.gates)gate(...g);
 const snowT=ground(h,'#f3f6ff',['196,208,240','255,255,255']);snowT.repeat.set(1,1);const snow=painted(h,snowT,0xffffff,{emissive:0x10142a}),stone=M(0x9c8fb0),stone2=M(0x6f6390);
 // the building underneath, and battlements with snow on top
 const tooth=(x,z,w,d)=>{add(rbox(w*1.5,1.1,d*1.5,.08),stone2,S,x,.5,z);add(rbox(w,1.1,d,.08),stone,S,x,1.5,z);add(rbox(w*1.06,.26,d*1.06,.11),snow,S,x,2.18,z,false)};
 for(const s of[-1,1])for(let z=-75;z<=11;z+=2.7)tooth(s*24.8,z,1.1,1.6);
 for(const z of[-76.2,11.4])for(let x=-22.6;x<=23;x+=2.7){if(z<0&&Math.abs(x-10)<6)continue;tooth(x,z,1.6,1.1)}
 // corner towers
 const spireIn=g=>{add(cyl(2.7,3,6.4,14),stone2,g,0,3.2,-17);add(cyl(3.3,3.1,.8,14),stone,g,0,6.4,-17);add(cone(3.7,6,14),M(0x3d4f86),g,0,9.7,-17);add(cone(2.4,3.9,14),snow,g,0,10.9,-17,false);for(let i=0;i<4;i++){const a=i*PI/2+.4,w=new T.Mesh(new T.PlaneGeometry(.9,1.5),new T.MeshBasicMaterial({color:0xffc766}));w.position.set(Math.sin(a)*2.95,4.2,-17+Math.cos(a)*2.95);w.rotation.y=a;g.add(w)}};
 const spire=(x,z,r,y,b=0)=>{add(cyl(r,r*1.06,y-b,14),stone2,S,x,(y+b)/2,z);add(cyl(r*1.18,r*1.1,.7,14),stone,S,x,y,z);add(cone(r*1.35,r*2.3,14),M(0x3d4f86),S,x,y+.3+r*1.15,z);add(cone(r*.88,r*1.5,14),snow,S,x,y+.42+r*1.62,z,false);const w=new T.Mesh(new T.PlaneGeometry(r*.36,r*.6),new T.MeshBasicMaterial({color:0xffc766}));w.position.set(x,y-r*.9,z+r*1.05);S.add(w)};
 spire(-27.4,-78,2.8,8,-14);spire(27.4,-78,2.8,11,-14);spire(-27.4,13,2.6,5,-14);spire(27.4,13,2.6,5,-14);;
 // chimneys, a stair hut, snow heaps, crates of firewood, banners
 for(let i=0;i<16;i++)for(let t=0;t<30;t++){const x=rnd(-21,21),z=rnd(-71,9);if(!clear(x,z,.8)||away(x,z)>5.5)continue;hit(x,z,3.5);look.brazier(S,x,z);flame(x,1.65,z,1.35);glowDisc(x,.12,z,3,0xff8a2a,.4);break}
 for(let i=0;i<6;i++)for(let t=0;t<30;t++){const x=rnd(-21,21),z=rnd(-70,8);if(!clear(x,z,1))continue;hit(x,z,1.1);look.knight(S,x,z,Math.atan2(-12-x,2-z));break}
 // the town below, and mountains far away
 for(let i=0;i<46;i++){const a=rnd(0,7),r=rnd(42,95),x=Math.cos(a)*r,z=-33+Math.sin(a)*r*1.1;if(Math.abs(x)<33&&z>-86&&z<21)continue;const w=rnd(3,5);add(rbox(w,5,w,.1),pick([stone2,M(0x8a5638)]),S,x,-13,z,false);const c=add(cone(w*.85,2.6,4),snow,S,x,-9.2,z,false);c.rotation.y=PI/4}
 const field=flat(380,380,snowT.clone(),0,-15.5,-33,-PI/2,0,{color:0xb9c3e6});field.material.map.repeat.set(20,20);
 for(let i=0;i<15;i++){const a=i/15*PI*2,k=rnd(16,30);add(cone(k*.95,k*1.25,6),painted(h,snowT,0x98a4d2,{flatShading:true}),S,Math.cos(a)*140,-15+k*.6,-33+Math.sin(a)*140,false)}
 light(0xff9a50,34,18,-6,3.4,2);light(0xff9a50,34,18,-9,3.4,-34);light(0xff9a50,34,18,8,3.4,-58);
 specks(h,scatter(h,1000,[-32,32],[0,18],[-82,18]),'#ffffff','(70.+s*60.)/-m.z','p.y=mod(position.y-t*(1.1+s),16.);p.x+=sin(t*.8+s*40.)*.7;a=.9;');decor({...h,rough:(...a)=>rough(h,...a)},'roof',{snow})}
