// How the six new monsters move and fight. fight.js walks everyone along the road; a monster with a `move` comes here first.
// The rules (sheet 17): only the hero and the lantern get hurt, every attack shows a warning, and they take turns.
import * as T from 'three';
import {thornBall} from './monster-models.js';

export function makeMoves({S,hall,me,p,foes,alive,hurtMe,pop,bit,num,mid,rnd}){
const V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI,balls=[],patches=[],rings=[];
const far=f=>Math.hypot(p.x-f.x,p.z-f.z),toward=f=>Math.atan2(p.x-f.x,p.z-f.z);
/* ---------- taking turns: at most one close hit, two shots and one heavy hit are on their way at once ---------- */
const LIMIT={close:1,shot:2,heavy:1},kindOf=f=>f.K.shoots?'shot':f.kind===2?'heavy':'close';
const mayHit=f=>{const k=kindOf(f);let n=0;for(const o of foes)if(o!==f&&!o.dead&&o.warn>0&&kindOf(o)===k)n++;return n<LIMIT[k]};
const pace=f=>f.K.speed*Math.min(f.slow>0?.45:1,1-f.sticky);

/* ---------- marks on the floor and things in the air ---------- */
const ringGeo=new T.RingGeometry(.86,1,36).rotateX(-PI/2),discGeo=new T.CircleGeometry(1,28).rotateX(-PI/2);
const redM=new T.MeshBasicMaterial({color:0xff3f5e,transparent:true,opacity:.95,depthWrite:false}),greenM=new T.MeshBasicMaterial({color:0x6fe0a8,transparent:true,opacity:.9,depthWrite:false});
const fireM=new T.MeshBasicMaterial({color:0xff6a1f,transparent:true,opacity:.62,depthWrite:false}),emberM=new T.MeshBasicMaterial({color:0xffa53a}),waxM=new T.MeshBasicMaterial({color:0xffe9b0});
function mark(x,z,r,left,m=redM){const o=new T.Mesh(ringGeo,m);o.position.set(x,.17,z);o.scale.setScalar(r);S.add(o);rings.push({o,r,left,all:left})}
const ballGeo=new T.IcosahedronGeometry(1,1),thorns=new T.Group();thornBall(thorns,[0,0,0],.27);
// thrown at a spot: it lands there after `time`, whether you are still there or not
function lob(from,x,z,time,high,m,land){m.position.copy(from);S.add(m);mark(x,z,1.3,time);balls.push({m,from:from.clone(),to:V(x,.25,z),t:0,time,high,land})}
// flies straight on, slowly enough to step aside
function drift(from,dir,speed,m,hit){m.position.copy(from);S.add(m);balls.push({m,dir,speed,left:2.4,hit})}
const near=(x,z,r)=>Math.hypot(p.x-x,p.z-z)<r&&p.y<1.2;
function burn(x,z){const o=new T.Mesh(discGeo,fireM);o.position.set(x,.16,z);S.add(o);patches.push({o,x,z,r:1.5,left:4,tick:.5})}
function update(dt){
 for(let i=rings.length-1;i>=0;i--){const r=rings[i];r.left-=dt;if(r.left<=0){S.remove(r.o);rings.splice(i,1);continue}r.o.scale.setScalar(r.r*(1+.25*r.left/r.all))}
 for(let i=balls.length-1;i>=0;i--){const b=balls[i];let done=false;b.m.rotation.x+=dt*7;b.m.rotation.y+=dt*4;
  if(b.to){b.t+=dt;const k=Math.min(1,b.t/b.time);b.m.position.lerpVectors(b.from,b.to,k);b.m.position.y+=Math.sin(k*PI)*b.high;if(k>=1){b.land(b.to.x,b.to.z);done=true}}
  else{b.left-=dt;b.m.position.addScaledVector(b.dir,b.speed*dt);const q=b.m.position;if(!me.down&&Math.hypot(q.x-p.x,q.z-p.z)<.95&&p.y<1.4){b.hit();pop(q.x,q.y,q.z,0xffe9b0,8,3);done=true}else if(b.left<=0)done=true}
  if(done){S.remove(b.m);balls.splice(i,1)}}
 for(let i=patches.length-1;i>=0;i--){const u=patches[i];u.left-=dt;if(u.left<=0){S.remove(u.o);patches.splice(i,1);continue}u.o.scale.setScalar(u.r*Math.min(1,u.left*2));
  if(Math.random()<dt*22){const a=rnd(0,6.28),d=rnd(0,u.r);bit(u.x+Math.cos(a)*d,.2,u.z+Math.sin(a)*d,Math.random()<.5?0xff7a1f:0xffc247,.16,0,4,0,.5)}
  if((u.tick-=dt)<=0){u.tick=.5;if(near(u.x,u.z,u.r+.2)&&p.y<.4)hurtMe(30)}}}
function clear(){for(const l of [rings,patches])for(const r of l)S.remove(r.o);for(const b of balls)S.remove(b.m);rings.length=patches.length=balls.length=0}

/* ---------- leaving the road and coming back ---------- */
const spot=f=>{const q=f.route.get(f.s);return[q.x-q.dz*f.lane,q.z+q.dx*f.lane]};
function goTo(f,x,z,speed,dt){const a=x-f.x,b=z-f.z,d=Math.hypot(a,b),k=Math.min(d,speed*dt);if(d>.01){f.x+=a/d*k;f.z+=b/d*k}if(!f.K.fly)around(f);return d-k}
// what walks goes round towers and stays in the hall; what flies goes over
function around(f){for(const s of hall.solids){const a=f.x-s.x,b=f.z-s.z,d=Math.hypot(a,b),m=s.r+.55;if(d<m&&d>0){f.x=s.x+a/d*m;f.z=s.z+b/d*m}}f.x=Math.max(-10.6,Math.min(10.6,f.x));f.z=Math.max(-27,Math.min(10.8,f.z))}
// true while it hunts the hero; otherwise it goes back to where it left the road
function hunts(f,see,keep){const [x,z]=spot(f);return !me.down&&far(f)<(f.free?keep:see)&&Math.hypot(p.x-x,p.z-z)<keep+2}
function back(f,dt){const [x,z]=spot(f);f.face=Math.atan2(x-f.x,z-f.z);if(goTo(f,x,z,f.K.speed*1.2,dt)<.15)f.free=false}

/* ---------- each one's own way. Answers how far it leans, or null to walk on along the road ---------- */
const MOVE={
 // crouches, leaps past you, then stands still for a second
 hunt(f,dt){
  if(f.mode==='rest'){if((f.t-=dt)<=0)f.mode='';return .12}
  if(f.mode==='crouch'){f.warn+=dt;f.face=toward(f);if(f.warn>=.6){f.mode='leap';f.t=.42;f.bit=false;const d=Math.min(6,far(f)+1.9);f.dash=[Math.sin(f.face)*d/.42,Math.cos(f.face)*d/.42]}return -.38}
  if(f.mode==='leap'){f.t-=dt;f.x+=f.dash[0]*dt;f.z+=f.dash[1]*dt;around(f);f.hop=Math.sin(PI*Math.max(0,f.t)/.42)*1.1;if(!f.bit&&!me.down&&near(f.x,f.z,1.25)){f.bit=true;hurtMe(f.K.hit)}
   if(f.t<=0){f.mode='rest';f.t=1;f.hop=0;f.warn=0;f.cool=1.2}return .3}
  if(!hunts(f,7,10)){if(f.free){f.step+=dt*12;back(f,dt);return 0}return null}
  f.free=true;f.face=toward(f);
  if(far(f)<3.6&&f.cool<=0&&mayHit(f)){f.mode='crouch';f.warn=.001;return 0}
  if(far(f)>2.6){f.step+=dt*13;goTo(f,p.x,p.z,pace(f)*1.25,dt)}return 0},
 // stops and slings a thorn ball at where you stand. Too close, and it can't
 sling(f,dt){const d=far(f);
  if(f.warn>0){f.warn+=dt;f.face=toward(f);if(f.warn>=.9){f.warn=0;f.cool=3.4;f.lunge=.25;lob(V(f.x,1.9,f.z),p.x,p.z,.85,2.4,thorns.clone(),(x,z)=>{pop(x,.4,z,0x9a5cff,12,4);if(near(x,z,1.35))hurtMe(f.K.hit)})}return -.32}
  if(!me.down&&d<8&&d>2.4&&f.cool<=0&&mayHit(f)){f.warn=.001;return 0}return null},
 // heals whoever is hurt nearby, unless you hit it. In between it throws slow wax
 heal(f,dt){f.heal-=dt;
  if(f.cast>0){f.cast+=dt;if(f.cast>=1.1){f.cast=0;f.heal=6;for(const o of alive())if(o.hp<o.max&&Math.hypot(o.x-f.x,o.z-f.z)<5){const n=Math.min(o.max-o.hp,Math.round(o.max*.15));o.hp+=n;num(o.x,mid(o)+1.3,o.z,'+'+Math.ceil(n).toLocaleString('en'),'#6fe0a8');pop(o.x,mid(o),o.z,0x6fe0a8,8,3)}}
   return Math.sin(f.cast*14)*.1}
  if(f.heal<=0&&alive().some(o=>o.hp<o.max&&Math.hypot(o.x-f.x,o.z-f.z)<5)){f.cast=.001;mark(f.x,f.z,5,1.1,greenM);return 0}
  if(f.warn>0){f.warn+=dt;f.face=toward(f);if(f.warn>=.7){f.warn=0;f.cool=4;f.lunge=.25;const m=new T.Mesh(ballGeo,waxM);m.scale.setScalar(.26);drift(V(f.x,1.1,f.z),V(p.x-f.x,0,p.z-f.z).normalize(),6,m,()=>hurtMe(f.K.hit))}return -.25}
  if(!me.down&&far(f)<9&&f.cool<=0&&mayHit(f)){f.warn=.001;return 0}return null},
 // circles over your head, then dives through you, one bat at a time
 dive(f,dt){
  if(f.mode==='squeak'){f.warn+=dt;f.face=toward(f);if(f.warn>=.65){f.mode='down';f.t=0;f.bit=false;const a=toward(f),d=far(f)+2.6;f.from=[f.x,f.z];f.dash=[Math.sin(a)*d,Math.cos(a)*d]}return Math.sin(f.warn*40)*.2}
  if(f.mode==='down'){f.t+=dt/.75;const k=Math.min(1,f.t);f.x=f.from[0]+f.dash[0]*k;f.z=f.from[1]+f.dash[1]*k;f.y=f.K.fly*Math.abs(2*k-1)**1.5;if(!f.bit&&!me.down&&f.y<1.3&&Math.hypot(p.x-f.x,p.z-f.z)<1.15&&p.y<1.6){f.bit=true;hurtMe(f.K.hit)}
   if(k>=1){f.mode='';f.warn=0;f.cool=rnd(2.2,3.8);f.y=f.K.fly}return k<.5?.6:-.4}
  f.y+=(f.K.fly-f.y)*Math.min(1,dt*4);
  if(!hunts(f,9,12)){if(f.free){back(f,dt);return 0}return null}
  f.free=true;f.turn+=dt*1.5;goTo(f,p.x+Math.cos(f.turn)*3.3,p.z+Math.sin(f.turn)*3.3,Math.max(2,pace(f)*2),dt);f.face=toward(f);
  if(f.cool<=0&&far(f)<4.6&&mayHit(f)){f.mode='squeak';f.warn=.001;pop(f.x,mid(f)+.6,f.z,0xffe28a,5,2)}return 0},
 // hovers and spits fire; the floor burns where it lands
 spit(f,dt){f.y=f.K.fly+Math.sin(f.turn+=dt*3)*.18;
  if(f.warn>0){f.warn+=dt;f.face=toward(f);if(Math.random()<dt*30)bit(f.x+rnd(-.4,.4),mid(f)+rnd(-.3,.3),f.z+rnd(-.4,.4),0xffb02e,.13,0,1,0,.3);if(f.warn>=1){f.warn=0;f.cool=4.2;f.lunge=.25;const m=new T.Mesh(ballGeo,emberM);m.scale.setScalar(.34);lob(V(f.x,mid(f),f.z),p.x,p.z,.75,.3,m,(x,z)=>{pop(x,.4,z,0xff8a2a,16,5);if(near(x,z,1.3))hurtMe(f.K.hit);burn(x,z)})}return -.3}
  if(!me.down&&far(f)<9&&f.cool<=0&&mayHit(f)){f.warn=.001;return 0}return null}};
// a hit from the hero breaks off healing; a knock-back breaks off anything on the ground
function struck(f){if(f.K.move==='heal'){if(f.cast>0)pop(f.x,mid(f),f.z,0xfff4e8,8,3);f.cast=0;f.heal=6}}
function shoved(f){if(f.K.fly)return false;f.warn=f.cast=f.hop=0;if(f.mode){f.mode='';f.cool=Math.max(f.cool,.8)}return true}
// pushed away from the hero while off the road
function slide(f,dt){const a=toward(f);f.x-=Math.sin(a)*9*dt;f.z-=Math.cos(a)*9*dt;around(f)}
return{turn:(f,dt)=>MOVE[f.K.move](f,dt),mayHit,update,clear,struck,shoved,slide,balls,patches,rings};
}
