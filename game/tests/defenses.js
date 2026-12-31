// Plays the three defenses that change shape: Tar Pot, Storm Bell and Boar Gate. What each does, its upgrades, its card, and going back to before a wave.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=path.join(__dirname,'..'),three=path.join(__dirname,'../../node_modules/three'),shots=path.join(__dirname,'shots');
(async()=>{fs.mkdirSync(shots,{recursive:true});
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:884,height:780},hasTouch:true}),p=await c.newPage();const errs=[];let bad=0;p.setDefaultTimeout(30000);
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!m.text().includes('ERR_FAILED')&&errs.push(m.text()));
const js=f=>({body:fs.readFileSync(f),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill(js(path.join(three,r.request().url().split('three@0.188.0/')[1]))));
await p.route('https://fonts.**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.route('http://lk.test/**',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';r.fulfill(f.endsWith('.js')?js(path.join(root,f)):{body:fs.readFileSync(path.join(root,f)),contentType:'text/html'})});
await p.goto('http://lk.test/');await p.waitForFunction(()=>window.lk&&(lk.begin(),true));
const check=(name,ok,info='')=>{console.log(ok?'ok  ':'FAIL',name,info);if(!ok)bad=1},shot=n=>p.screenshot({path:`${shots}/${n}.png`});
await p.evaluate(()=>{lk.hold(true);debug.hidden=true;
 // no drawing while only the rules are tested: a picture for every small step takes minutes
 const real=lk.renderer.render;window.draw=on=>{lk.renderer.render=on?real:()=>{}};draw(false);const F=lk.fight;F.calm();F.bank.oil=99999;lk.hero.position.set(9,0,9);
 window.R=lk.hall.route;window.nearS=(x,z)=>{let b=9,s=0;for(let d=0;d<=R.len;d+=.1){const q=R.get(d),k=Math.hypot(q.x-x,q.z-z);if(k<b){b=k;s=d}}return s};
 // monsters that don't fall over, at given places on the road
 window.put=(kind,ss)=>{F.calm();const fs=ss.map(s=>F.spawnAt(kind,s));lk.run(1/60);for(const f of fs)f.hp=f.max=1e6;return fs};
 window.fresh=()=>{F.calm();for(const t of [...F.towers])F.sell(t)}});
/* tar */
const tar=await p.evaluate(()=>{const F=lk.fight,out={},s=nearS(0,-17);const t=F.build('tar',-3.4,-13);t.wait=99;const [f]=put(0,[s]);
 const a=f.s;lk.run(1);out.free=f.s-a;f.s=s;t.wait=0;for(let i=0;i<120&&!F.puddles.length;i++){f.s=s;lk.run(1/60)}const c=f.s;lk.run(.5);out.slow=(f.s-c)*2;out.hpTar=f.max-f.hp;out.tarred=f.tarred>0;
 t.wait=99;f.s=s;const g=F.build('cannon',3.4,-20);g.wait=0;const h=f.hp;for(let i=0;i<300&&!(f.fire>0);i++){f.s=s;lk.run(1/60)}out.lit=f.fire>0;g.wait=99;const k=f.hp;for(const u of F.puddles)u.left=0;f.tarred=0;lk.run(4.6);out.burn=k-f.hp;fresh();return out});
check('tar slows by 30% and does no damage by itself',Math.abs(tar.slow/tar.free-.7)<.04&&tar.hpTar===0&&tar.tarred,JSON.stringify(tar));
check('a cannon lights it: about 500 burn damage',tar.lit&&tar.burn>=430&&tar.burn<=570,tar.burn);
const blast=await p.evaluate(()=>{const F=lk.fight,s=nearS(0,-17),[f]=put(0,[s]);f.tarred=4;f.burn=125;const q=R.get(s);lk.hero.position.set(q.x-3,0,q.z);lk.hero.rotation.y=Math.PI/2;lk.do.blast();for(let i=0;i<100&&!(f.fire>0);i++){f.tarred=4;f.s=s;lk.run(1/60)}lk.hero.position.set(9,0,9);return f.fire>0});
check('the dragon blast lights tar',blast);
/* bell */
const bell=await p.evaluate(()=>{const F=lk.fight,s=nearS(2,-17),t=F.build('bell',3.4,-20);const fs=put(0,[s,s-1,s-2,s-3]);t.wait=0;lk.run(1/60);const a=fs.map(f=>f.max-f.hp);
 for(const f of fs){f.hp=f.max;f.slow=2}t.wait=0;lk.run(1/60);const fr=fs.map(f=>f.max-f.hp);
 for(const f of fs){f.hp=f.max;f.slow=0}t.wait=99;t.rung=0;lk.hero.position.set(3.4,0,-21.6);lk.hero.rotation.y=0;lk.fight.me.combo=1;lk.fight.me.comboT=1;lk.do.attack();lk.run(.6);const rung=fs.some(f=>f.max-f.hp>=300),w=t.rung;lk.hero.position.set(9,0,9);
 F.upgrade(t);F.upgrade(t,'b');for(const f of fs){f.hp=f.max;f.s=s}t.wait=0;lk.run(1/60);const st=fs.map(f=>+f.stun.toFixed(1)),d=fs.map(f=>f.max-f.hp);const at=fs[0].s;lk.run(.4);const still=fs.filter(f=>f.stun>0).length>0;fresh();return{a,fr,rung,w,st,d,still}});
check('lightning hits 3 monsters for 300',bell.a.filter(n=>n===300).length===3&&bell.a.filter(n=>n===0).length===1,bell.a.join());
check('frosted monsters take 450',bell.fr.filter(n=>n===450).length===3,bell.fr.join());
check('hitting the bell rings it, then it rests',bell.rung&&bell.w>4,bell.w.toFixed(1));
check('Deep Toll: 600, and stops them',bell.d.filter(n=>n===600).length===3&&bell.st.filter(n=>n>.5).length===3&&bell.still,JSON.stringify(bell.st));
/* gate */
const gate=await p.evaluate(()=>{const F=lk.fight,out={};out.floor=F.why('gate',0,-13);const t=F.build('gate',2.4,-17),g=nearS(2.4,-17);const fs=put(0,[g-4,g-4.5,g-5,g-5.5,g-6,g-6.5]);
 let first=0,wait=0;for(let i=0;i<60*30;i++){lk.run(1/60);if(!first&&t.held>0)first=i;if(fs[0].s>g+.5){wait=(i-first)/60;break}}out.held=wait;out.up=t.up>0;lk.run(3);out.through=fs.filter(f=>f.s>g).length;
 for(let i=0;i<60*8&&t.up>0;i++)lk.run(1/60);out.shut=t.up<=0;const [n]=put(2,[g-5]);for(let i=0;i<60*5;i++)lk.run(1/60);out.boss=n.s<g&&t.held>0;out.towers=F.towers.length;out.keys='hp' in t;
 F.calm();const q=R.get(g);lk.hero.position.set(q.x-3,0,q.z);lk.view(-Math.PI/2,.5,14);lk.keys.add('KeyW');lk.run(1.2);lk.keys.delete('KeyW');out.hero=lk.hero.position.x>q.x+1;lk.hero.position.set(9,0,9);
 F.build('gate',-3,-17);out.third=F.why('gate',-5.8,-3);fresh();return out});
check('the gate goes on the road, two at most',gate.floor==='Goes on the road'&&gate.third==='Only 2 on a map',gate.floor+' / '+gate.third);
check('it holds a queue for 6 seconds, then lets them through',gate.held>6&&gate.held<7.6&&gate.up&&gate.through>=4,JSON.stringify(gate));
check('it closes again and holds a mini boss',gate.shut&&gate.boss);
check('nothing damages it, and the hero walks through',gate.towers===1&&!gate.keys&&gate.hero);
const spiky=await p.evaluate(()=>{const F=lk.fight,t=F.build('gate',2.4,-17),g=nearS(2.4,-17);F.upgrade(t);F.upgrade(t,'a');const fs=put(0,[g-3,g-3,g-3,g-3,g-3]);for(let i=0;i<60*4;i++)lk.run(1/60);const d=fs.map(f=>f.max-f.hp);fresh();return d});
check('Bristleback hurts the four in front',spiky.filter(n=>n>=300).length===4&&spiky.filter(n=>n===0).length===1,spiky.join());
/* upgrades, cards, going back */
const up=await p.evaluate(()=>{const F=lk.fight,out=[];fresh();for(const [kind,x,z,b] of [['tar',-3.4,-13,'b'],['bell',3.4,-20,'a'],['gate',2.4,-17,'b']]){const o=F.bank.oil,t=F.build(kind,x,z);F.upgrade(t);F.upgrade(t,b);out.push([t.level,t.branch,o-F.bank.oil])}
 F.start();F.sell(F.towers[0]);const n=F.towers.length;F.reset();out.push(F.towers.map(t=>t.kind+t.level+t.branch).join(),n);return out});
check('prices up to level 3: 395, 480, 275',up[0][2]===395&&up[1][2]===480&&up[2][2]===275,JSON.stringify(up));
check('going back to before the wave keeps the choices',up[3]==='tar3b,bell3a,gate3b'&&up[4]===2,up[3]);
const card=await p.evaluate(async()=>{const F=lk.fight;fresh();const t=F.build('bell',3.4,-20);lk.hero.position.set(3,0,-9);lk.view(0,.5,14);lk.run(.5);const tap=()=>{const v=lk.camera.position.clone().set(t.x,1.6,t.z).project(lk.camera);lk.info.pick((v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight)};tap();const a=[cTitle.textContent,cUp.textContent,cUp2.hidden];cUp.click();lk.run(.05);const b=[cTitle.textContent,cUp.textContent,cUp2.textContent,cText.textContent];cUp2.click();lk.run(.05);return[a,b,[cTitle.textContent,cUp.hidden,cUp2.hidden]]});
check('its card: one upgrade, then a choice of two',card[0][0]==='Storm Bell'&&card[0][2]===true&&card[1][1].startsWith('A: Long Peal')&&card[1][2].startsWith('B: Deep Toll')&&card[2][0]==='Deep Toll'&&card[2][1]&&card[2][2],JSON.stringify(card));
check('seven towers to build',await p.evaluate(()=>{lk.build.show(true);return document.querySelectorAll('.pick').length===7&&lk.build.ids.length===7}));
const weight=await p.evaluate(()=>{draw(true);const F=lk.fight,out={};fresh();lk.view(0,1.2,28);const n=()=>{draw(false);lk.run(1.5);draw(true);lk.run(.02);const i=lk.renderer.info.render;return[i.triangles,i.calls]};const at={bolt:[-1,-13],cannon:[-1,-13],tar:[-1,-13],bell:[-1,-13],gate:[2.4,-17]};lk.hero.position.set(0,0,-6);const z=n();for(const k in at){const t=F.build(k,...at[k]);const a=n();if(t.looks){F.upgrade(t);F.upgrade(t,'b')}const c=n();out[k]=[a[0]-z[0],a[1]-z[1],c[0]-z[0]];F.sell(t)}return out});
console.log('     weight [triangles, draws, triangles at level 3]',JSON.stringify(weight));
/* pictures */
await p.evaluate(()=>{const F=lk.fight;fresh();lk.info.pick(-99,-99);lk.build.show(false);F.build('tar',-3.4,-13);F.build('bell',3.4,-20);F.build('gate',2.4,-17);F.build('cannon',0,-13);lk.hero.position.set(1,0,-9.8);lk.hero.rotation.y=Math.PI;const g=nearS(2.4,-17);const fs=[g-2.5,g-3,g-3.4,g-4,g-5,g-6].map((s,i)=>F.spawnAt(i%3?0:1,s));lk.view(.15,.5,13);lk.run(2.6)});await shot('defenses');
await p.evaluate(()=>{const F=lk.fight;for(const t of F.towers)if(t.looks){F.upgrade(t);F.upgrade(t,'b')}lk.run(.6)});await shot('defenses-3b');
await p.evaluate(()=>{fresh();lk.hero.position.set(0,0,-12);lk.build.show(true);lk.build.choose('gate');lk.hero.rotation.y=Math.PI;lk.view(0,.55,14);lk.run(.1)});await shot('build-gate');
check('no page errors',!errs.length,errs.join(' | '));await b.close();process.exit(bad)})();
