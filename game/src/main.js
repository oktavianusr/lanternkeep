// Puts it together: the picture, the controls, walking, and the loop.
import * as T from 'three';
import {makeHall,MAPS} from './hall.js';
import {makeHero} from './hero.js';
import {makeFight,wavePlan,MONSTERS,WAVES,BLAST_WAIT,OIL,big} from './fight.js';
import {makeInfo} from './info.js';
import {makeDebug} from './debug.js';
import {makeMinimap} from './minimap.js';
import {makeBuild} from './build.js';
import {OLD,setLook} from './style.js';
import {makeSound} from './sound.js';

const $=id=>document.getElementById(id);
const SPEED=7,RADIUS=.6,SIZE=1.3,PI=Math.PI;
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
document.body.prepend(renderer.domElement);
const el=renderer.domElement,camera=new T.PerspectiveCamera(50,1,.1,250);
// the map is in the address (#spiral), so a map can be bookmarked and changing it is a fresh start
const slug=m=>m.name.toLowerCase().replace(' ','-'),mapNow=Math.max(0,MAPS.findIndex(m=>'#'+slug(m)===location.hash));
const hall=makeHall(mapNow),scene=hall.scene;
const hero=makeHero(scene,camera),body=hero.group,p=body.position;
body.scale.setScalar(SIZE);body.rotation.order='YXZ';
p.set(hall.start[0]+(mapNow?0:1.5),0,hall.start[1]+(mapNow?0:3));body.rotation.y=PI;
// the hall's shadows never move, so they are drawn once; the hero has a soft spot underfoot
renderer.shadowMap.needsUpdate=true;
const spot=new T.Mesh(new T.CircleGeometry(.75,24),new T.MeshBasicMaterial({color:0x140a22,transparent:true,opacity:.4,depthWrite:false}));
spot.rotation.x=-PI/2;scene.add(spot);
const sound=makeSound($),fight=makeFight(hall,hero,camera,$('nums'),sound.play),me=fight.me,info=makeInfo(hall,hero,fight,camera,$);
const build=makeBuild(hall,fight,body,$);
const minimap=makeMinimap(hall,fight,body,$('map'));
const debug=makeDebug(renderer,()=>fight.alive().length+' · '+scene.children.length,$);

/* ---------- controls: the bottom-left quarter walks, everywhere else turns the view, a tap shows a card ---------- */
let yaw=0,pitch=.55,dist=14;
const look=(dy,dp,z=1)=>{yaw+=dy;pitch=Math.min(1.35,Math.max(.08,pitch+dp));dist=Math.min(28,Math.max(5,dist*z))};
const keys=new Set(),views=new Map(),taps=new Map(),stick={id:null,x:0,y:0,ox:0,oy:0};
let gap=0;
const knob=$('knob'),base=$('stick');
el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);taps.set(e.pointerId,[e.clientX,e.clientY,e.timeStamp]);
 if(e.pointerType!=='mouse'&&stick.id===null&&e.clientX<innerWidth/2&&e.clientY>innerHeight/2){Object.assign(stick,{id:e.pointerId,x:0,y:0,ox:e.clientX,oy:e.clientY});base.style.cssText=`display:block;left:${e.clientX}px;top:${e.clientY}px`;knob.style.transform=''}
 else{views.set(e.pointerId,[e.clientX,e.clientY]);gap=0}});
el.addEventListener('pointermove',e=>{
 const s=taps.get(e.pointerId);if(s&&Math.hypot(e.clientX-s[0],e.clientY-s[1])>10)taps.delete(e.pointerId);
 if(e.pointerId===stick.id){const dx=e.clientX-stick.ox,dy=e.clientY-stick.oy,k=Math.min(1,55/(Math.hypot(dx,dy)||1));knob.style.transform=`translate(${dx*k}px,${dy*k}px)`;stick.x=dx*k/55;stick.y=dy*k/55;if(Math.hypot(dx,dy)>30)$('zone').classList.add('used');return}
 const v=views.get(e.pointerId);if(!v)return;const dx=e.clientX-v[0],dy=e.clientY-v[1];views.set(e.pointerId,[e.clientX,e.clientY]);
 if(views.size===1)look(-dx*.006,dy*.004);else{const[a,b]=[...views.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap&&g)look(0,0,gap/g);gap=g}});
const up=e=>{const s=taps.get(e.pointerId);taps.delete(e.pointerId);
 if(e.pointerId===stick.id){stick.id=null;stick.x=stick.y=0;base.style.display='none'}views.delete(e.pointerId);gap=0;
 if(s&&e.type==='pointerup'&&e.timeStamp-s[2]<400&&!info.pick(e.clientX,e.clientY)&&e.pointerType==='mouse')fight.press('attack')};
el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
el.addEventListener('wheel',e=>{e.preventDefault();look(0,0,Math.exp(e.deltaY*.001))},{passive:false});
let rise=0;
const jump=()=>{if(p.y===0&&!me.down)rise=10};
const DO={jump,attack:()=>fight.press('attack'),blast:()=>fight.press('blast'),dodge:()=>{const d=heading();fight.press('dodge');if(d&&me.dodge===.4)[me.dx,me.dz]=d}};
for(const n in DO)$(n).addEventListener('pointerdown',e=>{e.preventDefault();DO[n]()});
// the menu: pauses while it is open
let paused=false;
const frozen=()=>paused||fight.wave.won;
const menu=open=>{if(fight.wave.won)return;paused=open;$('menu').hidden=!open;keys.clear()};
$('menuBtn').onclick=()=>menu(true);$('resume').onclick=()=>menu(false);
$('menu').onclick=e=>{if(e.target===$('menu'))menu(false)};
$('reset').onclick=()=>{fight.reset();menu(false)};$('newGame').onclick=$('again').onclick=()=>location.reload();
$('onward').onclick=()=>fight.onward();
$('go').onclick=()=>{fight.start();build.show(false)};
const button=(name,on,act)=>{const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',on);b.onclick=act;return b};
$('maps').append(...MAPS.map((m,i)=>button(m.name,i===mapNow,()=>{if(i===mapNow)return menu(false);history.replaceState(null,'','#'+slug(m));location.reload()})));
$('looks').append(...[['Old','old'],['New','new']].map(([n,id])=>{const on=OLD===(id==='old');return button(n,on,()=>{if(on)return menu(false);setLook(id);location.reload()})}));
// [turn, height, distance]; the view keeps following the hero, and dragging still works
const VIEWS={Battle:[0,.55,14],'Close up':[0,.2,7],'From above':[0,1.35,28],'Enemy side':[PI,.3,14]};
$('views').append(...Object.keys(VIEWS).map(n=>button(n,n==='Battle',()=>{[yaw,pitch,dist]=VIEWS[n];for(const b of $('views').children)b.setAttribute('aria-pressed',b.textContent===n);menu(false)})));
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP')menu(!paused)});
const KEYS={Space:'jump',KeyJ:'attack',KeyK:'blast',ShiftLeft:'dodge',ShiftRight:'dodge'};
addEventListener('keydown',e=>{keys.add(e.code);if(e.repeat||frozen())return;
 const n=e.key>='1'&&e.key<='9'?e.key-1:-1;if(e.code==='KeyB')build.show(!build.open());else if(e.code==='Enter'&&build.open()){e.preventDefault();build.place()}else if(build.ids[n]){build.show(true);build.choose(build.ids[n])}});
addEventListener('keydown',e=>{if(KEYS[e.code]&&!frozen()){e.preventDefault();if(!e.repeat)DO[KEYS[e.code]]()}});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());

/* ---------- walking, jumping, dodging ---------- */
// where the stick or the keys point, in the hall; up means away from the camera
function heading(){let x=stick.x+keys.has('KeyD')-keys.has('KeyA'),y=stick.y+keys.has('KeyS')-keys.has('KeyW');
 const l=Math.hypot(x,y);if(l<.15)return null;if(l>1){x/=l;y/=l}return[x*Math.cos(yaw)+y*Math.sin(yaw),-x*Math.sin(yaw)+y*Math.cos(yaw)]}
function go(dx,dz,far){ // small steps, so a slow frame can't carry the hero through something
 const n=Math.ceil(far/.2);for(let i=0;i<n;i++){p.x+=dx*far/n;p.z+=dz*far/n;
  for(const s of hall.solids){const ax=p.x-s.x,az=p.z-s.z,d=Math.hypot(ax,az),min=s.r+RADIUS;if(d<min&&d>0){p.x=s.x+ax/d*min;p.z=s.z+az/d*min}}
  p.x=Math.max(-10.6,Math.min(10.6,p.x));p.z=Math.max(-27,Math.min(10.8,p.z))}}
const turn=(want,k)=>{const now=body.rotation.y;body.rotation.y=now+Math.atan2(Math.sin(want-now),Math.cos(want-now))*Math.min(1,k)};
function walk(dt){
 if(rise||p.y){rise-=30*dt;p.y+=rise*dt;if(p.y<=0){p.y=0;rise=0}}
 body.rotation.x=me.down?-1.4:me.dodge>0?.35:0;if(me.down){p.y=.35;rise=0;return false}
 if(me.dodge>0){go(me.dx,me.dz,12*dt);turn(Math.atan2(me.dx,me.dz),dt*30);return true}
 const d=heading(),hitting=hero.fighting();
 if(hitting&&me.aim&&!me.aim.dead)turn(Math.atan2(me.aim.x-p.x,me.aim.z-p.z),dt*28);
 if(!d)return false;
 go(d[0],d[1],SPEED*dt*(hitting?.35:1));if(!hitting)turn(Math.atan2(d[0],d[1]),dt*14);return true}

/* ---------- numbers on screen ---------- */
// what the next wave brings, by door; hidden during a wave and while a card is open
let shownNext='';
function next(){const w=fight.wave,on=!w.on&&!w.won&&!info.selected();$('next').hidden=!on;if(!on||shownNext===String(w.n))return;shownNext=String(w.n);
 const doors=hall.routes.map(r=>r.get(0).x),left=Math.min(...doors),rows=[];
 doors.forEach((x,way)=>{if(doors.length>1)rows.push(['dt',x===left?'Left door':'Right door','door']);const n={};
  for(const m of wavePlan(w.n,doors.length))if(m.way===way){const name=m.boss?'Boss mushroom':MONSTERS[m.kind].name;n[name]=(n[name]||0)+1}
  for(const k in n)rows.push(['dt',k],['dd',n[k]])});
 $('nextTitle').textContent='Wave '+w.n+' brings';
 $('nextRows').replaceChildren(...rows.map(([tag,text,cls])=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e}))}
function win(){const on=fight.wave.won;if($('win').hidden===!on)return;$('win').hidden=!on;if(!on)return;keys.clear();
 $('winText').textContent='The lantern still burns. You beat all '+WAVES+' waves on '+hall.name+'.';
 $('winLamp').textContent=fight.lamp.hp+' / '+fight.lamp.max;$('winStopped').textContent=big(fight.stopped())}
const last={};const put=(id,k,v)=>{if(last[id+k]!==v){last[id+k]=v;k==='text'?$(id).textContent=v:$(id).style.setProperty(k,v)}};
function hud(){next();win();put('hp','width',me.hp/me.max*100+'%');put('hpText','text',me.down?'Back in '+Math.ceil(me.down):big(me.hp)+' / '+big(me.max));
 put('lampHp','width',fight.lamp.hp+'%');put('waveText','text','Wave '+fight.wave.n+(fight.wave.n>WAVES?'':'/'+WAVES)+' · '+(fight.wave.on?fight.foes.filter(f=>!f.dead).length+' left':fight.wave.rest>0?'in '+Math.ceil(fight.wave.rest)+' s':'get ready'));
 put('note','text',me.down?'Knocked out':fight.wave.note||(!fight.wave.on&&!fight.towers.length&&!build.picked()?'Build your towers, then start the wave':''));
 put('oil','text',big(fight.bank.oil));put('space','text','Space '+fight.space()+' / '+OIL.space);put('go','display',fight.wave.on?'none':'block');put('go','text','Start wave '+fight.wave.n+(fight.early()?' · +'+fight.early()+' oil':''));put('hurt','opacity',(me.flash*.7).toFixed(2));
 put('blast','--wait',(me.blastWait/BLAST_WAIT).toFixed(2));put('blastText','text',me.blastWait>0?String(Math.ceil(me.blastWait)):'Dragon blast');put('dodge','--wait',me.dodgeWait.toFixed(2))}

/* ---------- loop ---------- */
const target=new T.Vector3();
let fired=[];
function step(dt){
 const moving=walk(dt);fight.update(dt,fired);minimap(dt);
 target.lerp(new T.Vector3(p.x,2,p.z),Math.min(1,dt*10));
 camera.position.set(target.x+Math.sin(yaw)*Math.cos(pitch)*dist,target.y+Math.sin(pitch)*dist,target.z+Math.cos(yaw)*Math.cos(pitch)*dist);
 camera.lookAt(target);
 spot.position.set(p.x,.13,p.z);spot.scale.setScalar(1-p.y*.22);
 fired=hero.update(dt,moving);hall.update(dt,camera,p);info.update();build.update();hud()}
function draw(){const k=me.shake*.5,x=(Math.random()-.5)*k,y=(Math.random()-.5)*k;camera.position.x+=x;camera.position.y+=y;renderer.render(scene,camera);camera.position.x-=x;camera.position.y-=y}
let stale=true;
const size=()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<1?60:50;camera.updateProjectionMatrix();stale=true};
addEventListener('resize',size);size();addEventListener('visibilitychange',()=>{stale=true});
target.copy(p).setY(2);
let then=0,held=false;
renderer.setAnimationLoop(now=>{const raw=(now-then)/1000||0;then=now;if(held)return;const a=performance.now();const still=frozen();if(!still)step(Math.min(.05,raw));const b=performance.now();if(!still||stale)draw();stale=false; // a paused picture is not drawn again and again
 debug.frame(raw,b-a,performance.now()-b)});
build.show(true);$('loading').remove();$('start').hidden=false;
// the first tap or key starts the sound
const begin=()=>{sound.begin();$('start').hidden=true;removeEventListener('keydown',begin)};
$('start').onclick=begin;addEventListener('keydown',begin);

// for the tests: stop the loop and advance time by hand
window.lk={hold:v=>held=v,run(sec){for(let i=0;i<Math.round(sec*60);i++)step(1/60);draw()},keys,look,view(y,q,d){yaw=y;pitch=q;dist=d},do:DO,jump,
 hero:body,hall,fight,info,build,sound,begin,renderer,scene,camera};
