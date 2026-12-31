// Shows one map at a time: turn, zoom, and watch the monsters walk. Nothing here is the game itself.
import * as T from 'three';
import {MAPS,makeHall} from './hall.js';
import {makeHero} from './hero.js';

const $=id=>document.getElementById(id),PI=Math.PI;
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
document.body.prepend(renderer.domElement);
const el=renderer.domElement,camera=new T.PerspectiveCamera(50,1,.5,420);
let hall,hero,walkers=[],open=1,now=0,yaw=0,pitch=.62,dist=26,follow=false;
const target=new T.Vector3(),want=new T.Vector3();
const KIND=[1.9,2.3,1.15];

const button=(name,act)=>{const b=document.createElement('button');b.textContent=name;b.onclick=act;return b};
const press=(row,i)=>[...$(row).children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
const slug=m=>m.name.toLowerCase().replace(' ','-');

const VIEWS=[['Whole map',()=>{want.set(0,2,-31);yaw=0;pitch=.86;dist=camera.aspect<.8?142:camera.aspect<1?122:114}],
 ['Like in the game',()=>{const q=hall.start;want.set(q[0],hall.H(q[0],q[1])+2,q[1]);yaw=hall.map.look||0;pitch=.42;dist=14}],
 ['Monster side',()=>{const q=hall.routes[0].get(3);want.set(q.x,q.y+1.5,q.z+3);yaw=PI;pitch=.36;dist=15}],
 ['Bridge',()=>{const b=hall.map.pits.at(-1),q=hall.routes.map(r=>{let m=null,d=99;for(let s=0;s<r.len;s+=.5){const k=r.get(s),e=Math.hypot(k.x-b[0],k.z-b[1]);if(e<d){d=e;m=k}}return[d,m]}).sort((a,c)=>a[0]-c[0])[0][1];want.set(q.x,q.y,q.z);yaw=Math.atan2(-q.dz,q.dx)+(Math.cos(Math.atan2(-q.dz,q.dx))<0?PI:0);pitch=.62;dist=21}],
 ['From above',()=>{want.set(0,0,-32);yaw=0;pitch=1.5;dist=camera.aspect<.8?142:camera.aspect<1?126:122}]];
$('views').append(...VIEWS.map(([n,f],i)=>button(n,()=>{if(!hall)return;f();press('views',i)})));
$('maps').append(...MAPS.map((m,i)=>button(m.name,()=>{if(i===now)return;history.replaceState(null,'','#'+slug(m));load(i)})));

function setWave(i){open=i+1;hall.doors(hall.map.waves?open:9);press('waves',i);for(const w of walkers)w.g.visible=!hall.map.waves||w.way<open}
function drop(){if(!hall)return;hall.scene.traverse(o=>{o.geometry?.dispose();for(const m of [].concat(o.material||[]))m.dispose()});renderer.renderLists.dispose()}
function load(i){now=i;$('wait').hidden=false;press('maps',i);
 requestAnimationFrame(()=>setTimeout(()=>{drop();hall=makeHall(i);const S=hall.scene,m=hall.map;
  hero=makeHero(S,camera);hero.group.scale.setScalar(1.3);hero.group.position.set(m.hero[0],hall.H(...m.hero),m.hero[1]);hero.group.rotation.y=PI;
  for(const t of m.towers)hall.place(t[0],t[1],t[2],.9);
  walkers=[];hall.routes.forEach((r,way)=>{const n=m.place==='roof'?3:m.place==='garden'?6:5;for(let k=0;k<n;k++){const kind=m.place==='roof'?(k===1?2:1):k===2&&way===0?2:k%2,g=hall.monster(kind);S.add(g);walkers.push({g,r,way,end:hall.ends[way],s:(k+way/hall.routes.length)/n*hall.ends[way],v:1.7,k:g.userData.k,step:k*2,side:(k%3-1)*.7})}});
  $('name').textContent=m.name;$('place').textContent=m.where;$('rule').textContent=m.rule;
  $('waves').hidden=!m.waves;$('waves').replaceChildren(...(m.waves||[]).map((w,k)=>button('Wave '+w,()=>setWave(k))));setWave(m.waves?m.waves.length-1:0);
  renderer.shadowMap.needsUpdate=true;VIEWS[0][1]();press('views',0);target.copy(want);$('wait').hidden=true},30))}

const views=new Map();let gap=0;
const turn=(a,b,z=1)=>{yaw+=a;pitch=Math.min(1.5,Math.max(.1,pitch+b));dist=Math.min(150,Math.max(6,dist*z));press('views',-1)};
el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);views.set(e.pointerId,[e.clientX,e.clientY]);gap=0});
el.addEventListener('pointermove',e=>{const v=views.get(e.pointerId);if(!v)return;const dx=e.clientX-v[0],dy=e.clientY-v[1];views.set(e.pointerId,[e.clientX,e.clientY]);
 if(views.size===1)turn(-dx*.006,dy*.004);else{const [a,b]=[...views.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap&&g)turn(0,0,gap/g);gap=g}});
for(const n of['pointerup','pointercancel'])el.addEventListener(n,e=>{views.delete(e.pointerId);gap=0});
el.addEventListener('wheel',e=>{e.preventDefault();turn(0,0,Math.exp(e.deltaY*.001))},{passive:false});

function step(dt){if(!hall)return;target.lerp(want,Math.min(1,dt*6));
 camera.position.set(target.x+Math.sin(yaw)*Math.cos(pitch)*dist,target.y+Math.sin(pitch)*dist,target.z+Math.cos(yaw)*Math.cos(pitch)*dist);camera.lookAt(target);
 for(const w of walkers){w.s+=dt*w.v;if(w.s>w.end)w.s=0;const q=w.r.get(w.s);w.step+=dt*w.v*3.7;w.g.position.set(q.x-q.dz*w.side,q.y+Math.abs(Math.sin(w.step))*.22*w.k,q.z+q.dx*w.side);w.g.rotation.set(0,Math.atan2(q.dx,q.dz),Math.sin(w.step)*.12);w.g.scale.setScalar(w.k*Math.min(1,w.s/1.5+.05,(w.end-w.s)/1.5+.05))}
 hero.update(dt,false);hall.update(dt,camera,{x:target.x,y:target.y-1.6,z:target.z})}
const size=()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<1?60:50;camera.updateProjectionMatrix()};addEventListener('resize',size);size();
let then=0;renderer.setAnimationLoop(t=>{const dt=Math.min(.05,(t-then)/1000||0);then=t;if(!hall||!$('wait').hidden)return;step(dt);renderer.render(hall.scene,camera)});
const pick=()=>Math.max(0,MAPS.findIndex(m=>'#'+slug(m)===location.hash));addEventListener('hashchange',()=>pick()!==now&&load(pick()));
load(pick());
window.pv={go:load,view:i=>$('views').children[i].click(),step:s=>{for(let i=0;i<s*30;i++)step(1/30);renderer.render(hall.scene,camera)},info:()=>renderer.info.render,cam:(y,p,d)=>{yaw=y;pitch=p;dist=d},wave:setWave};
