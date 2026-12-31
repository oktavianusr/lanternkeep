// Tap a tower, the lantern, the hero or a monster to see its card.
import * as T from 'three';
import {MONSTERS,HITS,BLAST_WAIT,TOP_LEVEL} from './fight.js';

export function makeInfo(hall,hero,fight,camera,$){
let sel=null,shown='';
const thick=new T.RingGeometry(.92,1,48).rotateX(-Math.PI/2),thin=new T.RingGeometry(.98,1,72).rotateX(-Math.PI/2),ring=new T.Mesh(thick,new T.MeshBasicMaterial({color:0xffe28a,transparent:true,opacity:.85,depthWrite:false}));ring.visible=false;hall.scene.add(ring);
const p=hero.group.position,[lx,lz]=hall.lantern;
// everything that can be tapped: where its middle is, and how big it is
const all=()=>[{type:'hero',x:p.x,y:p.y+1.6,z:p.z,r:1.5},{type:'lantern',x:lx,y:2.6,z:lz,r:2.7},{type:'spikes',x:hall.spikes[0],y:.6,z:hall.spikes[1],r:1.2},
 ...fight.towers.map(t=>({type:'tower',ref:t,x:t.x,y:1.6,z:t.z,r:1.8})),...fight.alive().map(f=>({type:'monster',ref:f,x:f.x,y:1.1*f.k,z:f.z,r:1.2*f.k}))];
function pick(px,py){let best=null,score=1;const v=new T.Vector3();
 for(const o of all()){v.set(o.x,o.y,o.z);const d=v.distanceTo(camera.position);v.project(camera);if(v.z>1)continue;
  const r=Math.max(30,o.r*innerHeight/(2*Math.tan(camera.fov*Math.PI/360)*d)),s=Math.hypot((v.x+1)/2*innerWidth-px,(1-v.y)/2*innerHeight-py)/r;if(s<score){score=s;best=o}}
 sel=best;shown='';update();return best}
const n1=v=>String(+v.toFixed(1));
function card(){const f=sel.ref;
 if(sel.type==='tower')return{title:f.name,sub:'Level '+f.level+' of '+TOP_LEVEL,rows:[['Damage',n1(fight.power(f))],['Shoots every',n1(f.every)+' s'],['Reach',n1(f.range)]],text:f.does,button:f.level<TOP_LEVEL?'Upgrade: damage '+n1(fight.power(f)+f.dmg*.5):null};
 if(sel.type==='lantern')return{title:'The lantern',sub:'Defend this',bar:fight.lamp,rows:[['Health',fight.lamp.hp+' / '+fight.lamp.max],['Monsters stopped',fight.stopped()]],text:'If its light goes out, the wave starts again.'};
 if(sel.type==='hero')return{title:'Drake Hunter',sub:fight.me.down?'Knocked out':'Your hero',bar:fight.me,rows:[['Health',fight.me.hp+' / '+fight.me.max],['Combo hits',[HITS.shot,HITS.sweep,HITS.rise].join(' · ')],['Dragon blast',HITS.blast+', every '+BLAST_WAIT+' s']],text:'Wyrm Maw crossbow, legendary gear.'};
 if(sel.type==='spikes')return{title:'Spike trap',sub:'Always on',rows:[['Damage','6']],text:'Hurts every monster that walks over it.'};
 const K=MONSTERS[f.kind];return{title:K.name,sub:f.warn>0?'About to hit!':f.slow>0?'Slowed by frost':'Walking to the lantern',bar:f,rows:[['Health',Math.ceil(f.hp)+' / '+f.max],['Hits you for',K.hit],['Speed',n1(K.speed)]],text:f.kind===2?'Mini boss. Can\'t be knocked back.':'The third combo hit knocks it back.'}}
function update(){
 if(sel&&sel.type==='monster'&&(sel.ref.dead||!fight.foes.includes(sel.ref)))sel=null;
 $('card').hidden=!sel;ring.visible=!!sel;if(!sel)return;
 const at=sel.type==='hero'?p:sel.ref||sel;ring.position.set(at.x,.16,at.z);ring.geometry=sel.type==='tower'?thin:thick;ring.scale.setScalar(sel.type==='tower'?sel.ref.range:sel.r);
 const c=card(),key=JSON.stringify([c.title,c.sub,c.rows,c.button]);if(key===shown)return;shown=key;
 $('cTitle').textContent=c.title;$('cSub').textContent=c.sub;$('cText').textContent=c.text;$('cBar').hidden=!c.bar;if(c.bar)$('cFill').style.width=c.bar.hp/c.bar.max*100+'%';
 $('cRows').replaceChildren(...c.rows.flatMap(([a,b])=>{const x=document.createElement('dt'),y=document.createElement('dd');x.textContent=a;y.textContent=b;return[x,y]}));
 $('cUp').hidden=!c.button;$('cUp').textContent=c.button||''}
$('cUp').onclick=()=>{if(sel?.type==='tower')fight.upgrade(sel.ref)};
$('cClose').onclick=()=>{sel=null;update()};
return{pick,update,selected:()=>sel};
}
