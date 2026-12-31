// Part A: walk the hall, turn, zoom. Walls in the way hide.
import * as T from 'three';
import {makeHall} from './hall.js';
import {makeHero} from './hero.js';

const $=id=>document.getElementById(id);
const SPEED=7,RADIUS=.6,SIZE=1.3,PI=Math.PI;
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
document.body.prepend(renderer.domElement);
const el=renderer.domElement,camera=new T.PerspectiveCamera(50,1,.1,250);
const hall=makeHall(),scene=hall.scene;
const hero=makeHero(scene,camera);
hero.group.scale.setScalar(SIZE);
hero.group.position.set(hall.start[0]+1.5,0,hall.start[1]+3);
hero.group.rotation.y=PI;
// the hall's shadows never move, so they are drawn once; the hero has a soft spot underfoot
renderer.shadowMap.needsUpdate=true;
const spot=new T.Mesh(new T.CircleGeometry(.75,24),new T.MeshBasicMaterial({color:0x140a22,transparent:true,opacity:.4,depthWrite:false}));
spot.rotation.x=-PI/2;scene.add(spot);

/* ---------- controls ---------- */
let yaw=0,pitch=.55,dist=14;
const look=(dy,dp,z=1)=>{yaw+=dy;pitch=Math.min(1.35,Math.max(.08,pitch+dp));dist=Math.min(28,Math.max(5,dist*z))};
const keys=new Set(),views=new Map(),stick={id:null,x:0,y:0,ox:0,oy:0};
let gap=0;
const knob=$('knob'),base=$('stick');
el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);
 if(e.pointerType!=='mouse'&&stick.id===null&&e.clientX<innerWidth*.45){Object.assign(stick,{id:e.pointerId,x:0,y:0,ox:e.clientX,oy:e.clientY});base.style.cssText=`display:block;left:${e.clientX}px;top:${e.clientY}px`;knob.style.transform=''}
 else{views.set(e.pointerId,[e.clientX,e.clientY]);gap=0}});
el.addEventListener('pointermove',e=>{
 if(e.pointerId===stick.id){const dx=e.clientX-stick.ox,dy=e.clientY-stick.oy,k=Math.min(1,55/(Math.hypot(dx,dy)||1));knob.style.transform=`translate(${dx*k}px,${dy*k}px)`;stick.x=dx*k/55;stick.y=dy*k/55;return}
 const p=views.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];views.set(e.pointerId,[e.clientX,e.clientY]);
 if(views.size===1)look(-dx*.006,dy*.004);else{const[a,b]=[...views.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap&&g)look(0,0,gap/g);gap=g}});
const up=e=>{if(e.pointerId===stick.id){stick.id=null;stick.x=stick.y=0;base.style.display='none'}views.delete(e.pointerId);gap=0};
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
el.addEventListener('wheel',e=>{e.preventDefault();look(0,0,Math.exp(e.deltaY*.001))},{passive:false});
addEventListener('keydown',e=>keys.add(e.code));addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>keys.clear());

/* ---------- walking ---------- */
function walk(dt){
 let x=stick.x+keys.has('KeyD')-keys.has('KeyA'),y=stick.y+keys.has('KeyS')-keys.has('KeyW');
 const l=Math.hypot(x,y);if(l<.15)return false;if(l>1){x/=l;y/=l}
 // up on the stick means away from the camera
 const dx=x*Math.cos(yaw)+y*Math.sin(yaw),dz=-x*Math.sin(yaw)+y*Math.cos(yaw),p=hero.group.position;
 // small steps, so a slow frame can't carry the hero through something
 const n=Math.ceil(SPEED*dt/.2);
 for(let i=0;i<n;i++){p.x+=dx*SPEED*dt/n;p.z+=dz*SPEED*dt/n;
  for(const s of hall.solids){const ax=p.x-s.x,az=p.z-s.z,d=Math.hypot(ax,az),min=s.r+RADIUS;if(d<min&&d>0){p.x=s.x+ax/d*min;p.z=s.z+az/d*min}}
  p.x=Math.max(-10.6,Math.min(10.6,p.x));p.z=Math.max(-27,Math.min(10.8,p.z))}
 const want=Math.atan2(dx,dz),now=hero.group.rotation.y;
 hero.group.rotation.y=now+Math.atan2(Math.sin(want-now),Math.cos(want-now))*Math.min(1,dt*14);
 return true}

/* ---------- loop ---------- */
const target=new T.Vector3();
function step(dt){
 const moving=walk(dt),p=hero.group.position;
 target.lerp(new T.Vector3(p.x,2,p.z),Math.min(1,dt*10));
 camera.position.set(target.x+Math.sin(yaw)*Math.cos(pitch)*dist,target.y+Math.sin(pitch)*dist,target.z+Math.cos(yaw)*Math.cos(pitch)*dist);
 camera.lookAt(target);
 spot.position.set(p.x,.13,p.z);
 hero.update(dt,moving);hall.update(dt,camera,p)}
const size=()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<1?60:50;camera.updateProjectionMatrix()};
addEventListener('resize',size);size();
target.copy(hero.group.position).setY(2);
let last=0,frames=0,since=0,held=false;
renderer.setAnimationLoop(now=>{const raw=(now-last)/1000||0;last=now;if(held)return;step(Math.min(.05,raw));renderer.render(scene,camera);
 // frames per second, to judge smoothness on the phone
 frames++;since+=raw;if(since>=.5){$('fps').textContent=Math.round(frames/since)+' fps';frames=since=0}});
$('tip').textContent=matchMedia('(pointer:coarse)').matches?'Left thumb: walk · Right side: drag to turn, pinch to zoom':'W A S D: walk · Drag to turn · Scroll to zoom';

// for the tests: stop the loop and advance time by hand
window.lk={hold:v=>held=v,run(sec){for(let i=0;i<sec*60;i++)step(1/60);renderer.render(scene,camera)},keys,look,view(y,p,d){yaw=y;pitch=p;dist=d},
 hero:hero.group,hall,renderer,scene,camera};
