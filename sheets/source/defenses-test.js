// Rough fight on the Winding map, to compare prices: same route, speeds and health as game/src/fight.js, no hero.
// Run: node sheets/source/defenses-test.js. It prints the damage each defense adds to a team of two Bolts and a Cannon.
const {WAY:W,DEFENSES,TEAMS,RULES,costs}=require('./defenses.js');
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],L=a=>Math.hypot(...a);
function route(W){const pts=[];W.forEach((b,i)=>{if(!i||i===W.length-1){pts.push(b);return}const a=W[i-1],c=W[i+1],r=Math.min(2.2,L(sub(a,b))/2,L(sub(c,b))/2),u=sub(a,b),v=sub(c,b),s=[b[0]+u[0]/L(u)*r,b[1]+u[1]/L(u)*r],e=[b[0]+v[0]/L(v)*r,b[1]+v[1]/L(v)*r];for(let k=0;k<=10;k++){const t=k/10,q=1-t;pts.push([q*q*s[0]+2*q*t*b[0]+t*t*e[0],q*q*s[1]+2*q*t*b[1]+t*t*e[1]])}});
 const at=[0];for(let i=1;i<pts.length;i++)at.push(at[i-1]+L(sub(pts[i],pts[i-1])));const len=at.at(-1);
 return{len,get(d){d=Math.max(0,Math.min(len,d));let i=1,h=pts.length-1;while(i<h){const m=(i+h)>>1;if(at[m]<d)i=m+1;else h=m}const t=(d-at[i-1])/(at[i]-at[i-1]||1);return[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*t,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*t]}}}
let ways=[route(W)];
const near=(R,x,z)=>{let m=99,s=0;for(let d=0;d<=R.len;d+=.1){const q=R.get(d),k=Math.hypot(q[0]-x,q[1]-z);if(k<m){m=k;s=d}}return[m,s]},away=(x,z)=>ways.map(R=>near(R,x,z)).sort((a,b)=>a[0]-b[0])[0];
const K=[{hp:1200,v:2.3,hit:160,fly:0},{hp:1800,v:1.9,hit:240},{hp:8400,v:1.15,hit:500,boss:1}];
function run(team,{n=32,bosses=2,gap=.8,fly=0,real=0}={}){
 const F=[];for(let i=0;i<n;i++)F.push({k:K[real?+(i%3===2):+(i%4===3)],w:i*gap,lane:((i*7)%5-2)*.4,fly:fly&&i%3===0});for(let i=0;i<bosses;i++)F.push({k:K[2],w:n*gap*(i+.5)/bosses,lane:0});
 F.forEach((f,i)=>f.R=ways[i%ways.length]);for(const f of F)Object.assign(f,{hp:f.k.hp,s:0,slowT:0,slow:1,tar:0,burn:0,burnD:0,stun:0,push:0,cool:0});
 const T=team.map(t=>({cd:0,bites:t.bites||0,...t,road:new Map(t.id==='gate'?ways.map(R=>[R,near(R,t.x,t.z)]).filter(q=>q[1][0]<1).map(q=>[q[0],q[1][1]]):[])}));const pud=[];let dealt=0,leak=0,leakHp=0;const by={};
 const hurt=(f,d,t,fire)=>{if(f.hp<=0)return;if(f.weakT>0)d*=1+f.weak;const r=Math.min(f.hp,d);f.hp-=r;dealt+=r;by[t]=(by[t]||0)+r;if(fire&&f.tar>0){f.burn=4;f.burnD=fire}};
 const tarBurn=Math.max(0,...T.filter(t=>t.id==='tar').map(t=>t.burn));
 const dt=.05;let now=0;for(;now<400;now+=dt){
  const A=F.filter(f=>f.w<=now&&f.hp>0&&!f.out);if(!A.length&&F.every(f=>f.w<=now))break;
  for(const f of A){f.p=f.R.get(f.s)}
  const D=(t,f)=>Math.hypot(f.p[0]-t.x,f.p[1]-t.z);
  const haste=t=>1+Math.max(0,...T.filter(d=>d.id==='drum'&&Math.hypot(d.x-t.x,d.z-t.z)<=d.r).map(d=>d.haste));
  for(const t of T){if(t.id==='gate'){if(t.up>0)t.up-=dt;else if(now-t.now<dt*1.5&&(t.held=(t.held||0)+dt)>=t.hold){t.held=0;t.up=t.open}continue}
   if(t.id==='drum')continue;
   if(t.id!=='lens'){t.cd-=dt*haste(t);if(t.cd>0)continue}
   const ok=A.filter(f=>f.hp>0&&D(t,f)<=t.r&&(!f.fly||t.air)).sort((a,b)=>t.id==='mimic'?b.k.hp-a.k.hp:D(t,a)-D(t,b));
   if(t.id==='lens'){if(t.beams){for(const f of ok.slice(0,t.beams))hurt(f,t.flat*dt*haste(t),t.id,tarBurn);continue}
    if(!ok.includes(t.f)){t.f=ok.find(f=>f.k.boss)||ok[0];t.on=0}if(t.f){t.on+=dt;hurt(t.f,Math.min(t.max,t.step*(1+Math.floor(t.on)))*dt*haste(t),t.id,tarBurn)}continue}
   if(!ok.length)continue;const f=ok[0];
   if(t.id==='mimic'){if(!t.bites)continue;t.bites--;t.cd=t.every;for(const g of ok.slice(0,t.jaws||1))hurt(g,g.k.boss?t.boss:1e5,t.id);continue}
   t.cd=t.every;
   if(t.id==='bolt')hurt(f,t.d,t.id);
   if(t.id==='frost'){hurt(f,t.d,t.id);f.slowT=2.2;f.slow=.45}
   if(t.id==='cannon')for(const g of A)if(!g.fly&&Math.hypot(g.p[0]-f.p[0],g.p[1]-f.p[1])<2.6)hurt(g,t.d,t.id,tarBurn);
   if(t.id==='knight')for(const g of ok){hurt(g,t.d,t.id);g.weak=t.weak;g.weakT=t.weakT}
   if(t.id==='spikes')for(const g of ok)hurt(g,t.d,t.id);
   if(t.id==='tar')pud.push({p:f.p,t:t.last,r:t.pr,slow:t.slow,lit:t.lit&&(t.n=(t.n||0)+1)%3===0});
   if(t.id==='bell'){let c=f;const done=[];for(let i=0;i<t.jumps&&c;i++){done.push(c);hurt(c,t.d*(c.slowT>0&&c.slow<.5?1.5:1),t.id);if(t.stun)c.stun=c.k.boss?t.stun/2:t.stun;c=A.filter(g=>g.hp>0&&!done.includes(g)).map(g=>[Math.hypot(g.p[0]-c.p[0],g.p[1]-c.p[1]),g]).filter(q=>q[0]<=3).sort((a,b)=>a[0]-b[0])[0]?.[1]}}
   if(t.id==='bellows')for(const g of ok){if(t.d)hurt(g,t.d,t.id,tarBurn);if(g.k.boss){g.slowT=2;g.slow=Math.min(g.slowT>0?g.slow:1,.75)}else if(g.push<3){g.push++;g.s=Math.max(0,g.s-t.back)}}
   if(t.id==='moth')for(let i=0;i<t.moths;i++){const g=ok.find((g,j)=>j===i)||f;hurt(g,g.fly?t.d*4:t.d,t.id)}
  }
  for(const u of pud){u.t-=dt}
  for(const f of A){if(f.hp<=0)continue;let v=1;f.slowT-=dt;f.weakT-=dt;f.tar-=dt;f.stun-=dt;if(f.slowT>0)v=f.slow;
   if(!f.fly)for(const u of pud)if(u.t>0&&Math.hypot(u.p[0]-f.p[0],u.p[1]-f.p[1])<u.r){v=Math.min(v,1-u.slow);f.tar=4;if(u.lit){f.burn=4;f.burnD=tarBurn}}
   if(f.burn>0){f.burn-=dt;hurt(f,f.burnD*dt,'tar')}
   const g=!f.fly&&T.find(t=>t.id==='gate'&&!(t.up>0)&&f.s<=t.road.get(f.R)&&t.road.get(f.R)-f.s<1.3);
   if(g){if(g.now!==now){g.now=now;g.n=0}if(g.n++<4&&g.prick)hurt(f,g.prick*dt,'gate');continue}
   if(f.stun>0)continue;f.s+=f.k.v*v*dt;if(f.s>=f.R.len-2.8){f.out=1;leak++;leakHp+=f.hp}}
 }
 return{dealt,leak,leakHp,by,total:F.reduce((a,f)=>a+f.k.hp,0),time:now}}
const [,,PART,WAVE]=process.argv;
const base=[{id:'bolt',x:-1,z:-20,d:225,every:.9,r:9.5,air:1},{id:'bolt',x:-1,z:-3.6,d:225,every:.9,r:9.5,air:1},{id:'cannon',x:0,z:-13,d:500,every:3,r:11}];
const waves=[['crowd',{n:90,bosses:5,gap:.5}],['flyers',{n:90,bosses:5,gap:.5,fly:1}],['bosses',{n:12,bosses:14,gap:4}]],b=waves.map(w=>run(base,w[1]).dealt);
const row=(n,c,t)=>console.log(n.padEnd(12),String(c).padStart(4),...waves.map((w,i)=>{const r=run([...base,t],w[1]),a=r.dealt-b[i];return `${w[0]} +${String(a|0).padStart(4)} (${String(a/c*100|0).padStart(4)}/100)`}));
if(!PART){row('bolt',120,{...base[0],x:9.9,z:-12});row('frost',130,{id:'frost',x:3.4,z:-13,d:125,every:1.4,r:9.5,air:1});row('cannon',240,{...base[2],x:3.4,z:-20});row('spikes',120,{id:'spikes',x:0,z:-17,d:150,every:.6,r:1.4});
for(const d of DEFENSES){const c=costs(d.price),k=[c.l1,c.l1+c.l2,c.all,c.all];console.log('--',d.name,JSON.stringify(c),'from road',away(...d.spot)[0].toFixed(1));d.sim.forEach((s,i)=>row(['L1','L2','A','B'][i],k[i],{id:d.id,x:d.spot[0],z:d.spot[1],...s}))}

// can each starting team, bought with the first oil, stop the game's first wave without the hero?
const D=Object.fromEntries(DEFENSES.map(d=>[d.id,{id:d.id,x:d.spot[0],z:d.spot[1],...d.sim[0],price:d.price}]));
Object.assign(D,{bolt:{...base[1],price:120},cannon:{...base[2],price:240},frost:{id:'frost',x:0,z:-13,d:125,every:1.4,r:9.5,air:1,price:130}});
for(const t of TEAMS){const list=t.first.map(i=>D[i]),r=run(list,{n:9,bosses:1,gap:1.1,real:1});console.log('team',t.name,'oil',list.reduce((a,x)=>a+x.price,0),'of',RULES.start,'reach the lantern',r.leak,'with health',r.leakHp|0,'of',r.total)}
let oil=RULES.start;for(let w=1;w<=RULES.waves;w++){const n=8+Math.min(w,6),m=Math.floor(n/3),e=(n-m)*RULES.small+m*RULES.medium+RULES.boss+RULES.wave+RULES.more*(w-1);console.log('wave',w,'oil so far',oil,'earns',e);oil+=e}
}
// The other two maps, from battle/index.html: each defense on the best of many free spots, next to that map's own two Bolts and a Cannon.
// Slow, so each map and wave is its own process and they all run at the same time. Spiral's road is long, so its waves are heavier.
const HEAVY={crowd:{n:150,bosses:8,gap:.25},flyers:{n:150,bosses:8,gap:.25,fly:1},bosses:{n:12,bosses:24,gap:3}};
const MORE=[['Spiral',[[[0,-28],[0,-25],[-8.5,-25],[-8.5,7],[8.5,7],[8.5,-19],[-2.5,-19],[-2.5,1],[3,1],[3,-10]]],[-5.5,-22],[5,-14],[5.5,-22]],
 ['Two paths',[[[-7,-28],[-7,-23],[-2.5,-23],[-2.5,-17],[-8,-17],[-8,-11],[0,-11],[0,-5],[5,-5],[5,2],[0,2],[0,8]],[[7,-28],[7,-22],[3,-18],[7,-14],[7,-11],[0,-11],[0,-5],[5,-5],[5,2],[0,2],[0,8]]],[-5.5,-20],[4,-8],[-4,-7.5]]];
const L1=[...DEFENSES.map(d=>({id:d.id,price:d.price,...d.sim[0]})),{...base[0],price:120},{id:'frost',d:125,every:1.4,r:9.5,air:1,price:130},{...base[2],price:240},{id:'spikes',d:150,every:.6,r:1.4,price:120}],ROAD=['gate','mimic','spikes'];
if(PART){const [name,W2,b1,b2,cn]=MORE.find(m=>m[0]===PART),w=PART==='Spiral'?HEAVY[WAVE]:waves.find(x=>x[0]===WAVE)[1];ways=W2.map(route);
 const own=[{...base[0],x:b1[0],z:b1[1]},{...base[1],x:b2[0],z:b2[1]},{...base[2],x:cn[0],z:cn[1]}],b0=run(own,w),off=[],on=[];
 for(let x=-10;x<=10;x+=2)for(let z=-26;z<=8;z+=2)if(away(x,z)[0]>2.5&&own.every(t=>Math.hypot(t.x-x,t.z-z)>2.4))off.push([x,z]);
 for(const R of ways)for(let d=6;d<R.len-5;d+=4)on.push(R.get(d));
 const out=L1.map(t=>[t.id,Math.max(...(ROAD.includes(t.id)?on:off).map(q=>run([...own,{...t,x:q[0],z:q[1]}],w).dealt))-b0.dealt]);
 console.log(`== ${name}, ${WAVE}: wave health ${b0.total}, left over ${b0.total-b0.dealt|0}, added per 100 oil\n`+out.map(([i,v],k)=>[i,v/L1[k].price*100|0]).sort((a,b)=>b[1]-a[1]).map(q=>q.join(' ')).join(', '))}
else for(const m of MORE)for(const w of waves)require('child_process').execFile(process.execPath,[__filename,m[0],w[0]],(e,o,err)=>{console.log(e?err:o.trim());if(e)process.exitCode=1});
