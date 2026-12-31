// The fight: waves of monsters, the hero's attacks and health, towers that shoot, and the lantern.
// Numbers come from ../../plan.md ("Starting numbers").
import * as T from 'three';
import {makeEffects} from './effects.js';
import {makeMoves} from './foe-moves.js';

// the first three are the mushrooms. From the fourth on, in the order of monster-models.js: fly is how high, move is its own way in foe-moves.js,
// shoots means it hits from far, shield that it stops hits from the front. Words and numbers come from ../../sheets/source/monsters.js
export const MONSTERS=[
 {name:'Small mushroom',hp:1200,speed:2.3,hit:160,bite:3,oil:6},
 {name:'Medium mushroom',hp:1800,speed:1.9,hit:240,bite:3,oil:9},
 {name:'Big mushroom',hp:8400,speed:1.15,hit:500,bite:8,oil:40},
 {name:'Bramble Hound',hp:900,speed:3.4,hit:200,bite:3,oil:6,move:'hunt',text:'Leaves the road to hunt you. Dodge its leap, then hit it while it stands still.'},
 {name:'Shield Beetle',hp:3000,speed:1.5,hit:260,bite:5,oil:12,shield:true,text:'Its shield stops every hit from the front. Get behind it: it turns slowly.'},
 {name:'Thistle Slinger',hp:1000,speed:2,hit:180,bite:3,oil:6,move:'sling',shoots:true,text:'Slings thorns from far. Step out of the red ring, then close in: it can\'t shoot up close.'},
 {name:'Candle Priest',hp:1600,speed:1.6,hit:140,bite:3,oil:12,move:'heal',shoots:true,text:'Heals monsters nearby every 6 seconds. Any hit from you stops it.'},
 {name:'Soot Bat',hp:500,speed:3.2,hit:100,bite:1,oil:2,move:'dive',fly:2.1,text:'Circles, then dives. Your sweep only reaches it while it dives.'},
 {name:'Ember Wisp',hp:1100,speed:2.1,hit:220,bite:3,oil:9,move:'spit',shoots:true,fly:1.7,text:'Spits fire that burns the floor for 4 seconds. Keep moving, and shoot it.'}];
export const TOWERS={
 bolt:{name:'Bolt tower',price:120,space:1,dmg:225,every:.9,range:9.5,y:2.3,does:'One fast shot at a time'},
 frost:{name:'Frost tower',price:130,space:1,dmg:125,every:1.4,range:9.5,y:3,does:'Slows a monster for 2 seconds'},
 cannon:{name:'Cannon',price:240,space:2,ground:true,dmg:500,every:3,range:11,y:1.7,does:'Hits every monster around the target. Can\'t hit flying ones'},
 spikes:{name:'Spike trap',price:120,space:1,road:true,ground:true,dmg:150,every:.6,range:1.4,y:0,does:'Goes on the road. Hurts everyone who walks over it, not flying ones'},
 // these change shape as they grow. looks: level 1, level 2, then level 3 as choice A or B
 tar:{name:'Tar Pot',price:130,space:1,ground:true,every:4,range:8,y:3,does:'Its tar slows monsters. Fire sets tarred monsters burning: a Cannon or your dragon blast. Flying ones pass over',looks:[
  {name:'Tar Pot',r:2,last:5,slow:.3,burn:125},{name:'Pitch Pot',r:2.5,last:7,slow:.3,burn:190},
  {name:'Black Lake',r:3.5,last:7,slow:.45,burn:190,gets:'a wider puddle that slows more'},{name:'Fire Pot',r:2.5,last:7,slow:.3,burn:300,lit:3,gets:'every third pot already burns'}]},
 bell:{name:'Storm Bell',price:160,space:1,every:2.5,range:7,y:1.9,does:'Lightning jumps between monsters close together. Hits frosted ones 50% harder. Hit the bell and it rings at once',looks:[
  {name:'Storm Bell',dmg:300,jumps:3},{name:'Thunder Bell',dmg:450,jumps:3},
  {name:'Long Peal',dmg:600,jumps:6,gets:'jumps to 6 monsters'},{name:'Deep Toll',dmg:600,jumps:3,stun:.7,gets:'stops them for a moment'}]},
 // nothing can damage a gate (the owner's rule): it holds monsters for some seconds, then lets them through for a while
 gate:{name:'Boar Gate',price:90,space:1,road:true,most:2,open:6,range:2,y:1.5,does:'Holds monsters, then ducks to let them through, then holds again. You can walk through. Flying ones pass over',looks:[
  {name:'Boar Gate',hold:6},{name:'Iron Boar',hold:9},
  {name:'Bristleback',hold:9,dmg:150,gets:'its spikes hurt whoever waits in front'},{name:'Stone Boar',hold:15,gets:'holds much longer'}]}};
export const lookOf=t=>t.level<3?t.level-1:t.branch==='b'?3:2,stats=t=>t.looks[lookOf(t)];
// oil: what you start with, what a cleared wave pays and how much more each next one does, how much fits, what selling gives back, and the most for starting early (1 a second). Prices and pay come from ../../sheets/source/defenses.js
export const OIL={start:400,wave:50,more:25,space:12,back:.7,early:30},BREAK=30;
// a map is won after this many waves; the last one brings the boss, with this many times the health
export const WAVES=6,BOSS=2;
export const waveOil=n=>OIL.wave+OIL.more*(n-1);
// the new monsters of each wave, a few more each time. They take the place of mushrooms; a 7 is a group of four bats
const NEW=[[],[3,3],[4,5,5],[7,3,3],[6,8,5,8],[4,6,7,8,4]],BATS=7;
// who comes in a wave: which monster, how many seconds in, by which way. After wave 6 the same mixes come round again
export function wavePlan(n,ways){const count=8+Math.min(n,6),list=[],extra=NEW[n>1?(n-1)%6||1:0],at=new Map(extra.map((k,i)=>[1+Math.floor((i+.5)*(count-1)/extra.length),k]));
 for(let i=0;i<count;i++){const kind=at.get(i)??(i%3===2?1:0);for(let j=0;j<(kind===BATS?4:1);j++)list.push({kind,wait:i*1.1+j*.3,way:i%ways})}
 list.push({kind:2,wait:count*.55,way:0,boss:n%WAVES===0});return list}
const round5=n=>Math.round(n/5)*5;
export const upgradePrice=t=>round5(t.price*(t.level===1?.75:1.25));
// how strong a tower is at a level: level 2 adds 60%, level 3 another 100%
export const power=(t,level=t.level)=>Math.round(t.dmg*[1,1.6,2.6][level-1]);
// what selling pays: all of what was spent since the last wave, 70% of the rest
export const sellPrice=t=>t.fresh+round5((t.paid-t.fresh)*OIL.back);
export const HITS={shot:400,sweep:500,rise:900,blast:2400},BLAST_WAIT=8,TOP_LEVEL=3;
// 2400 shows as 2,400
export const big=n=>Math.ceil(n).toLocaleString('en');
const FALL=.45,LIE=.7,SINK=.4,WARN=.6,PI=Math.PI;

export function makeFight(hall,hero,camera,layer,play){
const S=hall.scene,V=(x,y,z)=>new T.Vector3(x,y,z),rnd=(a,b)=>a+Math.random()*(b-a),fx=makeEffects(S),body=hero.group;
const me={hp:2000,max:2000,down:0,safe:0,dodge:0,dodgeWait:0,blastWait:0,combo:0,comboT:0,aim:null,flash:0,shake:0,dx:0,dz:0};
// every wave, monsters have this much more of their first-wave health
const lamp={hp:100,max:100},wave={n:1,on:false,rest:0,note:'',grow:.35,falls:0,won:false},bank={oil:OIL.start},foes=[],shots=[],bits=[],puddles=[];
let queue=null,queueT=0,calm=false,stopped=0;
const alive=()=>foes.filter(f=>!f.dead&&f.wait<=0),p=body.position;
// how close a monster comes before it swings: just outside its body and yours
const reachOf=f=>.75+f.k*1.05;
// the height of a monster's middle; one that flies is out of reach of a sweep unless it dives
const mid=f=>f.y+1.1*f.k,high=f=>f.y>1.2;

/* ---------- small bits of light, and numbers ---------- */
const bitGeo=new T.OctahedronGeometry(1),mats={},mat=c=>mats[c]||(mats[c]=new T.MeshBasicMaterial({color:c}));
function bit(x,y,z,c,s,vx=0,vy=0,vz=0,life=.5){const m=new T.Mesh(bitGeo,mat(c));m.position.set(x,y,z);m.scale.setScalar(s);S.add(m);bits.push({m,s,vx,vy,vz,life,t:life})}
function pop(x,y,z,c,n=10,v=4){for(let i=0;i<n&&bits.length<160;i++)bit(x,y,z,c,.13,rnd(-.5,.5)*v,rnd(0,.8)*v,rnd(-.5,.5)*v,rnd(.3,.6))}
function num(x,y,z,n,col){if(layer.childElementCount>14)return;const v=V(x,y,z).project(camera);if(v.z>1)return;const d=document.createElement('b');d.textContent=n;d.style.cssText=`left:${(v.x+1)*50}%;top:${(1-v.y)*50}%;color:${col}`;layer.append(d);setTimeout(()=>d.remove(),700)}

const moves=makeMoves({S,hall,me,p,foes,alive,hurtMe:n=>hurtMe(n),pop,bit,num,mid,rnd});

/* ---------- waves ---------- */
const barBg=new T.MeshBasicMaterial({color:0x1a0f26,depthTest:false}),barFg=new T.MeshBasicMaterial({color:0xff5d73,depthTest:false}),barGold=new T.MeshBasicMaterial({color:0xffc247,depthTest:false}),plane=new T.PlaneGeometry(1,.13);
const spotGeo=new T.CircleGeometry(.75,16).rotateX(-PI/2),spotM=new T.MeshBasicMaterial({color:0x140a22,transparent:true,opacity:.35,depthWrite:false});
function spawn(kind,wait,lane,way=0,boss=false){const hp=Math.round(MONSTERS[kind].hp*(boss?BOSS:1)*(1+wave.grow*(wave.n-1))),g=hall.monster(kind),k=g.userData.k,bar=new T.Group(),bg=new T.Mesh(plane,barBg),fg=new T.Mesh(plane,barFg),spot=new T.Mesh(spotGeo,spotM);
 bg.scale.set(1.08,1.5,1);bg.renderOrder=10;fg.renderOrder=11;bar.add(bg,fg);bar.scale.setScalar(k>1.5?2:1);spot.scale.setScalar(k);g.visible=bar.visible=spot.visible=false;S.add(g,bar,spot);
 foes.push({kind,K:MONSTERS[kind],boss,y:MONSTERS[kind].fly||0,mode:'',t:0,hop:0,free:false,cast:0,heal:4,turn:rnd(0,6),wings:g.children.filter(c=>c.name==='wing'),route:hall.routes[way],end:hall.ends[way],g,bar,fg,spot,k,hp,max:hp,wait,lane,s:0,x:0,z:-28,face:0,dead:0,slow:0,hit:0,bite:0,warn:0,cool:0,knock:0,step:rnd(0,6),tarred:0,burn:0,fire:0,tick:0,stun:0,sticky:0,hold:null})}
function clear(){for(const f of foes)S.remove(f.g,f.bar,f.spot);for(const s of shots)S.remove(s.m);for(const b of bits)S.remove(b.m);for(const u of puddles)S.remove(u.m);foes.length=shots.length=bits.length=puddles.length=0;fx.clear();moves.clear();me.aim=null}
// starting before the break is over pays 1 oil for every second left
const early=()=>wave.on?0:Math.min(OIL.early,Math.max(0,Math.ceil(wave.rest)));
function start(){if(wave.on)return;clear();bank.oil+=early();saved={oil:bank.oil,towers:towers.map(({kind,x,z,k,level,paid,fresh,strong,branch})=>({kind,x,z,k,level,paid,fresh,strong,branch}))};for(const t of towers)t.fresh=0;wave.falls=0;lamp.hp=lamp.max;wave.on=true;wave.won=false;wave.rest=0;wave.note='';play('wave');
 for(const m of wavePlan(wave.n,hall.routes.length))spawn(m.kind,m.wait,m.kind===2?0:rnd(-1,1),m.way,m.boss)}
// after winning: on to waves without an end
function onward(){if(!wave.won)return;wave.won=false;wave.rest=BREAK}
function wake(){me.hp=me.max;me.down=0;body.rotation.x=0;p.y=0}
// back to just before this wave: the towers and oil you had then, full health, nothing recharging
let saved=null;
function reset(){clear();if(wave.on&&saved){for(const t of [...towers])takeDown(t);for(const t of saved.towers){const n=putUp(t.kind,t.x,t.z,t.k);n.paid=t.paid;n.fresh=t.fresh;n.strong=t.strong;while(n.level<t.level)raise(n,t.branch)}bank.oil=saved.oil}wave.on=false;hero.stop();if(me.down)home();wake();me.blastWait=me.dodgeWait=me.dodge=0;lamp.hp=lamp.max;wave.rest=0;wave.note=''}
function home(){p.set(hall.lantern[0]-3.4,0,hall.lantern[1]+2.6)}

/* ---------- damage ---------- */
// hot: fire, which lights a monster covered in tar. from: where the hit comes from, for the ones with a shield
const stops=(f,from)=>f.K.shield&&from&&Math.cos(Math.atan2(from.x-f.x,from.z-f.z)-f.g.rotation.y)>.35;
function hurt(f,n,col,hot,from){if(f.dead||f.wait>0)return;if(from===p)moves.struck(f);
 if(stops(f,from)){if(!(f.clang>0)){f.clang=.25;num(f.x,2.4*f.k,f.z,'Blocked','#ffd97a');pop(f.x+Math.sin(f.g.rotation.y)*1.6*f.k,1,f.z+Math.cos(f.g.rotation.y)*1.6*f.k,0xffd257,5,3)}return}
 if(from===p)play('hit');if(hot&&f.tarred>0)f.fire=4;f.hp-=n;f.hit=.15;num(f.x,mid(f)+1.3*f.k,f.z,big(n),col);
 if(f.hp<=0){f.hp=0;f.dead=.001;stopped++;play('defeat');const pay=MONSTERS[f.kind].oil;bank.oil+=pay;num(f.x,mid(f)+1.3*f.k+.9,f.z,'+'+pay+' oil','#ffc247');pop(f.x,mid(f),f.z,f.k>1.5?0xc86bff:0xfff4e8,f.k>1.5?34:14,f.k>1.5?8:5)}}
function hurtMe(n){if(me.down||me.safe>0)return;me.hp=Math.max(0,me.hp-n);me.flash=1;me.shake=.15;play('hurt');num(p.x,3.6,p.z,'-'+big(n),'#ff7a8a');
 if(!me.hp){me.down=Math.min(15,5+3*wave.falls++);me.dodge=0;hero.stop();queue=null}}

/* ---------- the hero's attacks ---------- */
const ahead=()=>[Math.sin(body.rotation.y),Math.cos(body.rotation.y)];
// the nearest monster in front; one right behind counts only when it is close
function aim(){const [fx_,fz]=ahead();let best=null,bd=99;for(const f of alive()){const x=f.x-p.x,z=f.z-p.z,d=Math.hypot(x,z)||.01,front=(x*fx_+z*fz)/d>-.17;if(d<(front?11:4)&&d<bd){best=f;bd=d}}me.aim=best}
function press(what){if(me.down||me.dodge>0&&what!=='dodge')return;
 if(what==='dodge'){if(me.dodgeWait>0)return;hero.stop();queue=null;play('dodge');me.dodge=.4;me.safe=.25;me.dodgeWait=1;me.aim=null;[me.dx,me.dz]=ahead();return}
 if(what==='blast'&&me.blastWait>0)return;
 const name=what==='blast'?'blast':'hit'+((me.comboT>0?me.combo:0)+1);
 if(!hero.act(name)){queue=what;queueT=.25;return}
 queue=null;aim();if(what==='blast')me.blastWait=BLAST_WAIT;else{me.combo=(+name[3])%3;me.comboT=1.1}}
const DO={
 shot(){const a=hero.tip(),g=new T.Group(),shaft=new T.Mesh(new T.CylinderGeometry(.03,.03,.7,6),new T.MeshBasicMaterial({color:'#1a0528'})),tip=new T.Mesh(new T.ConeGeometry(.1,.34,6),new T.MeshBasicMaterial({color:'#f0c0ff'}));
  shaft.rotation.x=tip.rotation.x=PI/2;tip.position.z=.46;g.add(shaft,tip);g.position.copy(a);const [x,z]=ahead(),t=me.aim;let trail=0;
  fx.star(a,.4,'#e9b8ff',7,.1);
  const dir=V(x,0,z);fx.add(g,{l:.6,L:.6,tick(dt,e){if(t&&!t.dead)dir.set(t.x-g.position.x,mid(t)-g.position.y,t.z-g.position.z).normalize();
   g.quaternion.setFromUnitVectors(V(0,0,1),dir);g.position.addScaledVector(dir,26*dt);if((trail-=dt)<0){trail=.04;fx.burstFlame(g.position.clone(),.2,.32,V(0,.4,0),.22)}
   if(!e.rung)e.rung=struck(g.position.x,g.position.z,.2);
   for(const f of alive())if(Math.hypot(f.x-g.position.x,f.z-g.position.z)<1.05*f.k&&Math.abs(g.position.y-mid(f))<1.5*f.k){hurt(f,HITS.shot,'#ffe28a',false,p);spark(f,.6);e.l=0;break}}})},
 sweep(){struck(p.x,p.z,3);const m=new T.Mesh(new T.RingGeometry(1.5,3,40,1,-.4,PI*1.25),new T.MeshBasicMaterial({color:'#b35cff',transparent:true,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(p.x,p.y+1.1,p.z);fx.add(m,{l:.24,L:.24,spinY:-13});
  for(let i=0;i<9;i++){const a=i*.7;fx.burstFlame(V(p.x+Math.sin(a)*2.2,p.y+.8,p.z+Math.cos(a)*2.2),.4,.7,V(Math.sin(a),.6,Math.cos(a)),.35)}
  for(const f of alive())if(!high(f)&&Math.hypot(f.x-p.x,f.z-p.z)<3.1+.5*f.k){hurt(f,HITS.sweep,'#ffe28a',false,p);spark(f,.5)}},
 rise(){const [x,z]=ahead();struck(p.x+x*1.8,p.z+z*1.8,1.8);for(let i=0;i<12;i++)fx.burstFlame(V(p.x+x*1.8+rnd(-.6,.6),.2+i*.14,p.z+z*1.8+rnd(-.6,.6)),.6,1,V(0,rnd(1.5,3),0),.45);fx.shockRing(V(p.x+x*1.8,0,p.z+z*1.8),2.6);me.shake=.12;
  for(const f of alive()){const a=f.x-p.x,b=f.z-p.z,d=Math.hypot(a,b)||.01;if(d<3.6+.5*f.k&&(a*x+b*z)/d>.15){const held=stops(f,p);hurt(f,HITS.rise,'#ffb347',false,p);spark(f,.9);if(!held&&moves.shoved(f)&&f.k<1.5)f.knock=.3}}},
 blast(){const [x,z]=ahead(),g=fx.dragonHead(),dir=V(x,0,z),done=new Set();g.scale.setScalar(1.8);g.position.copy(hero.tip()).setY(1.5);g.quaternion.setFromUnitVectors(V(0,0,1),dir);me.shake=.45;let trail=0;
  fx.star(g.position.clone(),1.4,'#e9b8ff',9,.14);
  fx.add(g,{l:1.05,L:1.05,tick(dt,e){g.position.addScaledVector(dir,21*dt);if((trail-=dt)<0){trail=.035;for(let i=0;i<2;i++)fx.burstFlame(g.position.clone().add(V(rnd(-.7,.7),rnd(-1.1,0),rnd(-.7,.7))),rnd(.7,1.2),rnd(1,1.8),V(0,.8,0),.45)}
   if(e.l<.15)g.scale.setScalar(Math.max(.01,12*e.l));
   for(const f of alive())if(!done.has(f)&&Math.hypot(f.x-g.position.x,f.z-g.position.z)<1.7+.6*f.k){done.add(f);hurt(f,HITS.blast,'#e39bff',true,p);spark(f,1.5);fx.shockRing(V(f.x,0,f.z),2.2)}}})}};
function spark(f,size){const a=V(f.x,mid(f),f.z);fx.star(a,size,'#f3d0ff',8,.14);fx.shards(a,size>1?9:5,'#d9a0ff',3.5)}

/* ---------- towers ---------- */
const towers=[],space=()=>towers.reduce((n,t)=>n+t.space,0);
// how far along each way a spot on the road is, and which way the road runs there
function onRoad(x,z){const on=new Map();let best=1.2,ry=0;for(const R of hall.routes){let m=1.2,s=null;for(let d=0;d<=R.len;d+=.1){const q=R.get(d),k=Math.hypot(q.x-x,q.z-z);if(k<m){m=k;s=d;if(k<best){best=k;ry=Math.atan2(-q.dx,-q.dz)}}}if(s!==null)on.set(R,s)}return{on,ry}}
function putUp(kind,x,z,k){const t={kind,x,z,k,...TOWERS[kind],...(kind==='gate'?onRoad(x,z):{ry:0}),level:1,paid:TOWERS[kind].price,fresh:wave.on?0:TOWERS[kind].price,strong:false,rung:0,wait:rnd(0,.5),marks:[]};t.gone=hall.place(kind,x,z,k,0,t.ry);
 if(kind==='gate'){Object.assign(t,{held:0,up:0,prick:0});const bar=new T.Group(),bg=new T.Mesh(plane,barBg),fg=new T.Mesh(plane,barGold);bg.scale.set(1.05,1.5,1);bg.renderOrder=10;fg.renderOrder=11;bar.add(bg,fg);bar.scale.setScalar(1.7);bar.position.set(x,3.7,z);bar.visible=false;S.add(bar);t.bar=bar;t.marks.push(bar)}
 towers.push(t);return t}
function takeDown(t){t.gone();for(const m of t.marks)S.remove(m);towers.splice(towers.indexOf(t),1)}
// where a tower may stand: null is fine, otherwise the reason it can't
function why(kind,x,z){const T_=TOWERS[kind],road=hall.away(x,z);
 if(bank.oil<T_.price)return'Not enough oil';if(space()+T_.space>OIL.space)return'No space left';
 if(z<-25)return'Too close to the portal';if(Math.abs(x)>10||z>10)return'Too close to the wall';
 if(T_.most&&towers.filter(t=>t.kind===kind).length>=T_.most)return'Only '+T_.most+' on a map';
 if(T_.road){if(road>.6)return'Goes on the road';if(Math.hypot(x-hall.lantern[0],z-hall.lantern[1])<3.6)return'Too close to the lantern'}
 else if(road<2.55)return'Too close to the road';
 const r=T_.road?1:1.1;for(const s of hall.solids)if(Math.hypot(s.x-x,s.z-z)<s.r+r)return'Something is in the way';
 for(const t of towers)if((t.road||T_.road)&&Math.hypot(t.x-x,t.z-z)<2.1)return'Something is in the way';return null}
// towers right beside the road are a little smaller; a gate is as wide as the road
const sizeAt=(kind,x,z)=>kind==='gate'?1.12:!TOWERS[kind].road&&hall.away(x,z)<3.4?.8:1;
function build(kind,x,z){if(why(kind,x,z))return null;bank.oil-=TOWERS[kind].price;const t=putUp(kind,x,z,sizeAt(kind,x,z));pop(x,1.5,z,0xffd257,18,5);return t}
function sell(t){const n=sellPrice(t);bank.oil+=n;num(t.x,3,t.z,'+'+n+' oil','#ffc247');takeDown(t);pop(t.x,1.5,t.z,0xffd257,14,5)}
const goldM=new T.MeshBasicMaterial({color:0xffd257}),goldGeo=new T.TorusGeometry(1.2,.07,6,28).rotateX(PI/2);
function upgrade(t,branch='a'){if(t.level>=TOP_LEVEL||bank.oil<upgradePrice(t))return;const n=upgradePrice(t);bank.oil-=n;t.paid+=n;if(!wave.on)t.fresh+=n;raise(t,branch);pop(t.x,2,t.z,0xffd257,22,6)}
function raise(t,branch){t.level++;
 if(t.looks){if(t.level===3)t.branch=branch;t.gone();t.gone=hall.place(t.kind,t.x,t.z,t.k,lookOf(t),t.ry);return}
 const m=new T.Mesh(goldGeo,goldM);m.position.set(t.x,.42+.22*(t.level-2),t.z);m.scale.setScalar(t.k);S.add(m);t.marks.push(m)}
/* ---------- tar, lightning and the gate ---------- */
const puddleGeo=new T.CircleGeometry(1,28).rotateX(-PI/2),tarM=new T.MeshBasicMaterial({color:0x170d26,transparent:true,opacity:.86,depthWrite:false}),litM=new T.MeshBasicMaterial({color:0xff7a1f,transparent:true,opacity:.8,depthWrite:false});
function spill(t,f){const L=stats(t),q=f.route.get(f.s);t.pots=(t.pots||0)+1;const lit=!!L.lit&&t.pots%L.lit===0,m=new T.Mesh(puddleGeo,lit?litM:tarM);m.position.set(q.x,.14,q.z);m.scale.setScalar(L.r);S.add(m);pop(q.x,.3,q.z,lit?0xff8a2a:0x2c1a44,14,4);puddles.push({m,x:q.x,z:q.z,r:L.r,left:L.last,slow:L.slow,burn:L.burn,lit})}
function puddleTurn(dt){for(const f of foes)f.sticky=0;
 for(let i=puddles.length-1;i>=0;i--){const u=puddles[i];u.left-=dt;if(u.left<=0){S.remove(u.m);puddles.splice(i,1);continue}u.m.scale.setScalar(u.r*Math.min(1,u.left*2));
  if(u.lit&&Math.random()<dt*14){const a=rnd(0,6.28),d=rnd(0,u.r);bit(u.x+Math.cos(a)*d,.2,u.z+Math.sin(a)*d,0xffb02e,.14,0,3.5,0,.5)}
  for(const f of alive())if(!f.K.fly&&Math.hypot(f.x-u.x,f.z-u.z)<u.r){f.sticky=Math.max(f.sticky,u.slow);f.tarred=4;f.burn=u.burn;if(u.lit)f.fire=4}}}
const zapGeo=new T.CylinderGeometry(.07,.07,1,5),zapM=new T.MeshBasicMaterial({color:0xa8e6ff}),zaps=[];
function zap(a,b){let from=a;for(let i=1;i<=4;i++){const to=a.clone().lerp(b,i/4);if(i<4)to.add(V(rnd(-.4,.4),rnd(-.3,.3),rnd(-.4,.4)));const m=new T.Mesh(zapGeo,zapM),d=to.clone().sub(from);m.position.copy(from).add(to).multiplyScalar(.5);m.scale.y=d.length()||.01;m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());S.add(m);zaps.push({m,left:.16});from=to}}
function ring(t,first){const L=stats(t),done=new Set();let f=first,from=V(t.x,t.y,t.z);pop(t.x,t.y,t.z,0xa8e6ff,6,3);
 for(let i=0;i<L.jumps&&f;i++){done.add(f);const at=V(f.x,mid(f),f.z);zap(from,at);from=at;if(L.stun)f.stun=f.kind===2?L.stun/2:L.stun;const x=f.x,z=f.z;hurt(f,Math.round(L.dmg*(f.slow>0?1.5:1)),'#a8e6ff',false,t);
  let next=null,bd=3;for(const o of alive())if(!done.has(o)){const d=Math.hypot(o.x-x,o.z-z);if(d<bd){bd=d;next=o}}f=next}}
// the hero hits a bell: it rings at once, every 6 seconds at most
function struck(x,z,reach){let any=false;for(const t of towers)if(t.kind==='bell'&&!(t.rung>0)&&Math.hypot(t.x-x,t.z-z)<reach+1.2){const f=target(t);t.rung=f?6:1;any=true;if(f)ring(t,f);else pop(t.x,t.y,t.z,0xffd257,8,3)}return any}
// monsters queue in front of a closed gate, four to a row. The first one to arrive starts the clock
function gateTurn(dt){for(const f of foes)f.hold=null;
 for(const t of towers)if(t.kind==='gate'){const L=stats(t);let waiting=false;
  if(t.up<=0){const near=alive().filter(f=>!f.K.fly&&!f.free&&t.on.has(f.route)&&f.s<=t.on.get(f.route)&&t.on.get(f.route)-f.s<16).sort((a,b)=>t.on.get(a.route)-a.s-t.on.get(b.route)+b.s);
   near.forEach((f,i)=>{const stop=t.on.get(f.route)-1.5-f.k*.6-Math.floor(i/4)*1.5;if(f.s>=stop)waiting=true;if(!f.hold||stop<f.hold)f.hold=stop});
   if(waiting){t.held+=dt;if(L.dmg&&(t.prick-=dt)<=0){t.prick=1;for(const f of near.slice(0,4))if(f.s>=f.hold-.05)hurt(f,L.dmg,'#dfe6f4')}}
   if(t.held>=L.hold){t.held=0;t.up=t.open;pop(t.x,.6,t.z,0x8a84a8,16,5)}}
  else if((t.up-=dt)<=0)pop(t.x,.6,t.z,0x8a84a8,16,5);
  const g=t.gone.group.position,to=t.up>0?-3:0;g.y+=Math.max(-9*dt,Math.min(9*dt,to-g.y));
  const h=1-t.held/L.hold;t.bar.visible=t.held>0;t.bar.quaternion.copy(camera.quaternion);t.bar.children[1].scale.x=Math.max(.001,h);t.bar.children[1].position.x=-(1-h)/2}}
function shoot(t,f,c,size,speed,land){const m=new T.Mesh(bitGeo,mat(c));m.position.set(t.x,t.y,t.z);m.scale.setScalar(size);S.add(m);shots.push({m,f,c,speed,land})}
// who a tower shoots: the monster closest to the lantern, or the one with the most health. Frost takes one that isn't slowed yet
function target(t){let f=null,best=null;for(const o of alive()){if(t.ground&&o.K.fly||Math.hypot(o.x-t.x,o.z-t.z)>=t.range)continue;
 const score=[t.kind==='frost'&&o.slow>0?0:1,t.strong?o.hp:0,o.s-o.end];
 const i=best?score.findIndex((v,j)=>v!==best[j]):0;if(i>=0&&(!best||score[i]>best[i])){f=o;best=score}}return f}
function towerTurn(t,dt){t.wait-=dt;if(t.wait>0)return;if(t.kind==='spikes'){const on=alive().filter(o=>!o.K.fly&&Math.hypot(o.x-t.x,o.z-t.z)<t.range);if(on.length){t.wait=t.every;for(const o of on)hurt(o,power(t),'#dfe6f4')}return}
 if(t.kind==='gate')return;
 const f=target(t);if(!f)return;t.wait=t.every;
 if(t.kind==='bell')return ring(t,f);if(t.kind==='tar')return shoot(t,f,0x2c1a44,.4,12,e=>spill(t,e));
 const n=power(t);
 if(t.kind==='bolt')shoot(t,f,0xffd36b,.2,22,e=>hurt(e,n,'#fff',false,t));
 else if(t.kind==='frost')shoot(t,f,0x8fe8ff,.28,14,e=>{e.slow=2.2;hurt(e,n,'#9ff0ff',false,t)});
 else{pop(t.x,2,t.z,0xffb02e,8);shoot(t,f,0x3a3558,.42,12,e=>{pop(e.x,.8,e.z,0xff8a2a,22,7);for(const o of alive())if(!o.K.fly&&Math.hypot(o.x-e.x,o.z-e.z)<2.6)hurt(o,n,'#ffb02e',true,t)})}}

/* ---------- monsters ---------- */
const pickFire=()=>Math.random()<.5?0xff7a1f:0xffc247;
const turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*Math.min(1,k);
function foeTurn(f,dt){const K=f.K;
 if(f.wait>0){f.wait-=dt;if(f.wait<=0){f.g.visible=f.spot.visible=true;pop(f.route.get(0).x,1,-27,0xc86bff,10)}return}
 if(f.dead){f.dead+=dt;f.bar.visible=false;f.y=Math.max(0,f.y-7*dt); // fall on its back with a small bounce, lie there, then sink into the floor
  const t=Math.min(1,f.dead/FALL),down=t<.7?(t/.7)**2:1-Math.sin((t-.7)/.3*PI)*.1,sink=Math.max(0,(f.dead-FALL-LIE)/SINK);
  f.g.scale.setScalar(f.k);f.g.rotation.set(-1.42*down,f.g.rotation.y,0,'YXZ');f.g.position.y=f.y+f.k*(.5*down-1.7*sink*sink);f.spot.visible=sink<.4;f.g.visible=sink<1;if(sink>=1)f.gone=true;return}
 f.slow-=dt;f.hit-=dt;f.cool-=dt;f.tarred-=dt;f.clang-=dt;
 if(f.fire>0){f.fire-=dt;f.tick-=dt;if(Math.random()<dt*16)bit(f.x+rnd(-.5,.5)*f.k,f.y+rnd(.4,1.6)*f.k,f.z+rnd(-.5,.5)*f.k,pickFire(),.13*f.k,0,3,0,.45);if(f.tick<=0){f.tick=.5;hurt(f,Math.round(f.burn/2),'#ff9a3c');if(f.dead)return}}
 else if(f.tarred>0&&Math.random()<dt*5)bit(f.x+rnd(-.5,.5)*f.k,rnd(.6,1.5)*f.k,f.z+rnd(-.5,.5)*f.k,0x2c1a44,.1*f.k,0,0,0,.6);
 const d=Math.hypot(p.x-f.x,p.z-f.z),near=!me.down&&!K.move&&d<reachOf(f),there=f.s>=f.end;let lean=0,own=null;
 // the beetle turns its shield to a hero who comes close, but slowly
 const toMe=Math.atan2(p.x-f.x,p.z-f.z),guard=K.shield&&!me.down&&d<reachOf(f)+1.6,facing=!K.shield||Math.cos(toMe-f.g.rotation.y)>.5;
 if(f.stun>0)f.stun-=dt;
 else if(f.knock>0){f.knock-=dt;if(f.free)moves.slide(f,dt);else f.s=Math.max(0,f.s-9*dt)}
 else if(K.move&&(own=moves.turn(f,dt))!==null)lean=own;
 else if(!K.move&&f.warn>0||near&&facing&&f.cool<=0&&moves.mayHit(f)){ // stop, lean back as a warning, then hit
  f.warn+=dt;f.face=Math.atan2(p.x-f.x,p.z-f.z);lean=-.45*Math.min(1,f.warn/.35);
  if(f.warn>=WARN){f.warn=0;f.cool=1.3;f.lunge=.25;if(Math.hypot(p.x-f.x,p.z-f.z)<reachOf(f)+.15&&!(f.kind===2&&p.y>.5))hurtMe(K.hit)}}
 else if(guard){}
 else if(!there&&!(f.hold&&f.s>=f.hold)){const sp=K.speed*Math.min(f.slow>0?.45:1,1-f.sticky);f.s+=sp*dt;f.step+=dt*sp*3.7}
 else if(there){f.face=Math.atan2(hall.lantern[0]-f.x,hall.lantern[1]-f.z);f.bite-=dt;if(f.bite<=0){f.bite=1.2;f.lunge=.25;lamp.hp=Math.max(0,lamp.hp-K.bite);play('lantern');pop(hall.lantern[0],1.5,hall.lantern[1],0xffc247,8)}}
 if(!f.free){const q=f.route.get(f.s);f.x=q.x-q.dz*f.lane;f.z=q.z+q.dx*f.lane;if(guard)f.face=toMe;else if(!f.warn&&!there)f.face=Math.atan2(q.dx,q.dz)}
 if(f.lunge>0){f.lunge-=dt;lean=.5}
 const now=f.g.rotation.y,to=K.shield?now+Math.max(-1.6*dt,Math.min(1.6*dt,Math.atan2(Math.sin(f.face-now),Math.cos(f.face-now)))):turn(now,f.face,dt*10);
 f.g.position.set(f.x,f.y+f.hop+(K.fly?0:Math.abs(Math.sin(f.step))*.22*f.k)+(f.knock>0?.8:0),f.z);f.g.rotation.set(lean,to,K.fly?0:Math.sin(f.step)*.12,'YXZ');
 if(f.wings.length){f.flap=(f.flap||f.turn)+dt*(f.mode==='down'?4:15);for(const w of f.wings)w.rotation.z=w.userData.side*(.15+Math.sin(f.flap)*.55)}
 f.g.scale.setScalar(f.k*(f.hit>0?1.14:1));f.spot.position.set(f.x,.125,f.z);
 f.bar.visible=f.hp<f.max;f.bar.position.set(f.x,mid(f)+1.25*f.k+.2+f.hop,f.z);f.bar.quaternion.copy(camera.quaternion);const h=f.hp/f.max;f.fg.scale.x=Math.max(.001,h);f.fg.position.x=-(1-h)/2;}

/* ---------- one step ---------- */
function update(dt,events){
 for(const n of ['safe','dodge','dodgeWait','blastWait','comboT','shake'])me[n]=Math.max(0,me[n]-dt);me.flash=Math.max(0,me.flash-dt*3);
 if(me.down){me.down-=dt;if(me.down<=0){home();wake()}}
 if(queue&&(queueT-=dt)>0)press(queue);else queue=null;
 for(const e of events)if(!me.down){play(e);DO[e]()}
 const m=hero.fighting();if(m&&m.name==='blast'&&m.t<.72&&Math.random()<dt*40){const o=V(rnd(-1,1),rnd(-.6,.8),rnd(-1,1)).normalize();fx.burstFlame(hero.tip().add(o),.2,.36,o.multiplyScalar(-3.2),.3)}
 if(!calm){
  if(!wave.on){if(wave.rest>0){wave.rest-=dt;if(wave.rest<BREAK-4)wave.note='';if(wave.rest<=0)start()}}
  else if(lamp.hp<=0){reset();wave.note='The lantern went out. Try wave '+wave.n+' again'}
  else if(foes.length&&foes.every(f=>f.gone)){clear();const pay=waveOil(wave.n);wave.on=false;wave.won=wave.n===WAVES;wave.n++;wave.rest=wave.won?0:BREAK;bank.oil+=pay;for(const t of towers)if(t.kind==='gate')t.held=t.up=0;wave.note=wave.won?'':'Wave cleared! +'+pay+' oil';if(!me.down)me.hp=me.max}}
 moves.update(dt);puddleTurn(dt);gateTurn(dt);for(const f of foes){const quiet=!f.warn;foeTurn(f,dt);if(quiet&&f.warn>0&&!f.dead)play('warn')}for(const t of towers){t.rung-=dt;towerTurn(t,dt)}
 for(let i=zaps.length-1;i>=0;i--)if((zaps[i].left-=dt)<=0){S.remove(zaps[i].m);zaps.splice(i,1)}
 for(let i=shots.length-1;i>=0;i--){const s=shots[i],d=V(s.f.x,mid(s.f),s.f.z).sub(s.m.position),L=d.length(),k=s.speed*dt;if(L<=k||s.f.dead>.3){if(!s.f.dead)s.land(s.f);pop(s.m.position.x,s.m.position.y,s.m.position.z,s.c,4,3);S.remove(s.m);shots.splice(i,1)}else{s.m.position.addScaledVector(d,k/L);s.m.rotation.x+=dt*9}}
 for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.t-=dt;if(b.t<=0){S.remove(b.m);bits.splice(i,1);continue}b.vy-=9*dt;b.m.position.x+=b.vx*dt;b.m.position.y+=b.vy*dt;b.m.position.z+=b.vz*dt;b.m.scale.setScalar(b.s*b.t/b.life)}
 fx.update(dt,camera)}
return{moves,mid,bank,space,why,sizeAt,build,sell,puddles,start,early,onward,me,lamp,wave,foes,towers,alive,press,reset,upgrade,power,update,hurtMe,stopped:()=>stopped,
 // for the tests
 hurt,calm(){calm=true;clear()},spawnAt(kind,s){spawn(kind,.001,0);const f=foes.at(-1);f.s=s;return f}};
}
