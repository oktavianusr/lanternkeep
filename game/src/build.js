// Building: pick a tower, walk to where it should stand, press Place. The preview is green where it fits.
import * as T from 'three';
import {TOWERS,OIL} from './fight.js';

export function makeBuild(hall,fight,hero,$){
let open=false,kind=null,ghost=null,at=null,reason=null;
const mat=new T.MeshBasicMaterial({color:0x5dff9a,transparent:true,opacity:.5,depthWrite:false}),made={},p=hero.position;
const ring=new T.Mesh(new T.RingGeometry(.98,1,72).rotateX(-Math.PI/2),mat);ring.visible=false;hall.scene.add(ring);
const cards=Object.entries(TOWERS).map(([id,t])=>{const b=document.createElement('button'),n=document.createElement('span'),o=document.createElement('b');b.className='pick';n.textContent=t.name;o.textContent=t.price+' oil';b.append(n,o);b.onclick=()=>choose(kind===id?null:id);$('picks').append(b);return{id,b,t}});
function choose(id){kind=id;if(ghost)ghost.visible=false;ghost=null;ring.visible=!!id;
 if(id){if(!made[id]){made[id]=hall.ghost(id,mat);hall.scene.add(made[id])}ghost=made[id];ghost.visible=true}update()}
function show(v){open=v;$('build').hidden=!v;document.body.classList.toggle('building',v);if(!v)choose(null)}
function place(){if(!kind||reason)return false;const t=fight.build(kind,...at);if(t&&fight.bank.oil<TOWERS[kind].price)choose(null);return!!t}
function spot(){let x=p.x+Math.sin(hero.rotation.y)*3.2,z=p.z+Math.cos(hero.rotation.y)*3.2;
 if(TOWERS[kind].road){let best=2.6,q0=null;for(const R of hall.routes)for(let d=0;d<=R.len;d+=.25){const q=R.get(d),s=Math.hypot(q.x-x,q.z-z);if(s<best){best=s;q0=q}}if(q0){x=q0.x;z=q0.z}}
 return[x,z]}
function update(){if(!open)return;for(const {id,b,t} of cards){b.disabled=fight.bank.oil<t.price||fight.space()+t.space>OIL.space;b.setAttribute('aria-pressed',id===kind)}
 if(kind){at=spot();reason=fight.why(kind,...at);ghost.position.set(at[0],0,at[1]);ghost.scale.setScalar(reason&&kind!=='gate'?1:fight.sizeAt(kind,...at));if(kind==='gate'){let b=9;for(const R of hall.routes)for(let d=0;d<=R.len;d+=.25){const q=R.get(d),s=Math.hypot(q.x-at[0],q.z-at[1]);if(s<b){b=s;ghost.rotation.y=Math.atan2(-q.dx,-q.dz)}}}ring.position.set(at[0],.17,at[1]);ring.scale.setScalar(TOWERS[kind].range);mat.color.setHex(reason?0xff5d73:0x5dff9a)}
 $('place').disabled=!kind||!!reason;$('place').textContent=!kind?'Pick a tower':reason||'Place it here'}
$('buildBtn').onclick=()=>show(true);$('buildDone').onclick=()=>show(false);$('place').onclick=place;
return{update,show,choose,place,open:()=>open,picked:()=>kind,ids:Object.keys(TOWERS)};
}
