// Tap a tower, the lantern, the hero or a monster to see its card.
import * as T from 'three';
import {MONSTERS,HITS,BLAST_WAIT,TOP_LEVEL,big,power,sellPrice,upgradePrice} from './fight.js';

export function makeInfo(hall,hero,fight,camera,$){
let sel=null,shown='';
const thick=new T.RingGeometry(.92,1,48).rotateX(-Math.PI/2),thin=new T.RingGeometry(.98,1,72).rotateX(-Math.PI/2),ring=new T.Mesh(thick,new T.MeshBasicMaterial({color:0xffe28a,transparent:true,opacity:.85,depthWrite:false}));ring.visible=false;hall.scene.add(ring);
const p=hero.group.position,[lx,lz]=hall.lantern;
// everything that can be tapped: where its middle is, and how big it is
const all=()=>[{type:'hero',x:p.x,y:p.y+1.6,z:p.z,r:1.5},{type:'lantern',x:lx,y:2.6,z:lz,r:2.7},
 ...fight.towers.map(t=>({type:'tower',ref:t,x:t.x,y:t.kind==='spikes'?.6:1.6,z:t.z,r:t.kind==='spikes'?1.2:1.8})),...fight.alive().map(f=>({type:'monster',ref:f,x:f.x,y:1.1*f.k,z:f.z,r:1.2*f.k}))];
function pick(px,py){let best=null,score=1;const v=new T.Vector3();
 for(const o of all()){v.set(o.x,o.y,o.z);const d=v.distanceTo(camera.position);v.project(camera);if(v.z>1)continue;
  const r=Math.max(30,o.r*innerHeight/(2*Math.tan(camera.fov*Math.PI/360)*d)),s=Math.hypot((v.x+1)/2*innerWidth-px,(1-v.y)/2*innerHeight-py)/r;if(s<score){score=s;best=o}}
 sel=best;shown='';update();return best}
const n1=v=>String(+v.toFixed(1));
function card(){const f=sel.ref;
 if(sel.type==='tower')return{title:f.name,sub:'Level '+f.level+' of '+TOP_LEVEL,rows:[['Damage',big(power(f))],['Shoots every',n1(f.every)+' s'],['Reach',n1(f.range)]],text:f.does,button:f.level<TOP_LEVEL?'Upgrade to '+big(power(f,f.level+1))+' damage · '+upgradePrice(f)+' oil':null,poor:f.level<TOP_LEVEL&&fight.bank.oil<upgradePrice(f),aim:f.kind==='spikes'?null:'Aims at: '+(f.strong?'most health':'closest to lantern'),sell:'Sell · +'+sellPrice(f)+' oil'};
 if(sel.type==='lantern')return{title:'The lantern',sub:'Defend this',bar:fight.lamp,rows:[['Health',fight.lamp.hp+' / '+fight.lamp.max],['Monsters stopped',fight.stopped()]],text:'If its light goes out, the wave starts again.'};
 if(sel.type==='hero')return{title:'Drake Hunter',sub:fight.me.down?'Knocked out':'Your hero',bar:fight.me,rows:[['Health',big(fight.me.hp)+' / '+big(fight.me.max)],['Combo hits',[HITS.shot,HITS.sweep,HITS.rise].map(big).join(' · ')],['Dragon blast',big(HITS.blast)+', every '+BLAST_WAIT+' s']],text:'Wyrm Maw crossbow, legendary gear.'};
 const K=MONSTERS[f.kind];return{title:f.boss?'Boss mushroom':K.name,sub:f.warn>0?'About to hit!':f.slow>0?'Slowed by frost':'Walking to the lantern',bar:f,rows:[['Health',big(f.hp)+' / '+big(f.max)],['Hits you for',big(K.hit)],['Speed',n1(K.speed)],['Pays',K.oil+' oil']],text:f.kind===2?(f.boss?'The boss.':'Mini boss.')+' Can\'t be knocked back. Jump over its hit.':'The third combo hit knocks it back.'}}
function update(){
 if(sel&&(sel.type==='monster'&&(sel.ref.dead||!fight.foes.includes(sel.ref))||sel.type==='tower'&&!fight.towers.includes(sel.ref)))sel=null;
 $('card').hidden=!sel;ring.visible=!!sel;if(!sel)return;
 const at=sel.type==='hero'?p:sel.ref||sel;ring.position.set(at.x,.16,at.z);ring.geometry=sel.type==='tower'?thin:thick;ring.scale.setScalar(sel.type==='tower'?sel.ref.range:sel.r);
 const c=card(),key=JSON.stringify([c.title,c.sub,c.rows,c.button,c.poor,c.sell,c.aim]);if(key===shown)return;shown=key;
 $('cTitle').textContent=c.title;$('cSub').textContent=c.sub;$('cText').textContent=c.text;$('cBar').hidden=!c.bar;if(c.bar)$('cFill').style.width=c.bar.hp/c.bar.max*100+'%';
 $('cRows').replaceChildren(...c.rows.flatMap(([a,b])=>{const x=document.createElement('dt'),y=document.createElement('dd');x.textContent=a;y.textContent=b;return[x,y]}));
 $('cUp').hidden=!c.button;$('cUp').textContent=c.button||'';$('cUp').disabled=!!c.poor;$('cAim').hidden=!c.aim;$('cAim').textContent=c.aim||'';$('cSell').hidden=!c.sell;$('cSell').textContent=c.sell||''}
$('cUp').onclick=()=>{if(sel?.type==='tower')fight.upgrade(sel.ref)};
$('cAim').onclick=()=>{if(sel?.type==='tower')sel.ref.strong=!sel.ref.strong};
$('cSell').onclick=()=>{if(sel?.type==='tower')fight.sell(sel.ref)};
$('cClose').onclick=()=>{sel=null;update()};
return{pick,update,selected:()=>sel};
}
