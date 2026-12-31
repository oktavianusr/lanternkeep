// Plays the fight: each hit's damage, the blast in a line, dodging, knock-out, towers, waves, and tapping things.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=path.join(__dirname,'..'),three=path.join(__dirname,'../../node_modules/three'),shots=path.join(__dirname,'shots');
(async()=>{fs.mkdirSync(shots,{recursive:true});
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:884,height:780},hasTouch:true}),p=await c.newPage();const errs=[];let bad=0;
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!m.text().includes('ERR_FAILED')&&errs.push(m.text()));
const js=f=>({body:fs.readFileSync(f),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill(js(path.join(three,r.request().url().split('three@0.188.0/')[1]))));
await p.route('https://fonts.**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.route('http://lk.test/**',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';r.fulfill(f.endsWith('.js')?js(path.join(root,f)):{body:fs.readFileSync(path.join(root,f)),contentType:'text/html'})});
await p.goto('http://lk.test/');await p.waitForFunction(()=>window.lk,null,{timeout:60000});
const check=(name,ok,info='')=>{console.log(ok?'ok  ':'FAIL',name,info);if(!ok)bad=1},shot=n=>p.screenshot({path:`${shots}/${n}.png`});
await p.waitForTimeout(2500);check('debug panel shows speed and network',/Frames per second/.test(await p.textContent('#debug'))&&/Reply time/.test(await p.textContent('#debug')));
await p.evaluate(()=>{lk.hold(true);lk.fight.calm();for(const t of lk.fight.towers)t.wait=1e9;
 // a still monster d ahead of the hero, who stands on the road looking along it
 window.set=(kind,gaps)=>{lk.fight.calm();lk.fight.me.blastWait=0;const L=lk.hall.route,base=L.len-22;const fs=gaps.map(g=>lk.fight.spawnAt(kind,base+g));lk.run(.05);for(const f of fs){f.cool=99;f.slow=0}
  const q=L.get(base-.01);lk.hero.position.set(q.x-q.dx*2.2,0,q.z-q.dz*2.2);lk.hero.rotation.y=Math.atan2(q.dx,q.dz);window.fs=fs;window.freeze=()=>fs.forEach((f,i)=>{f.s=base+gaps[i];f.cool=99});return fs}
 window.play=s=>{for(let i=0;i<s*20;i++){freeze();lk.run(.05)}}});
const combo=await p.evaluate(()=>{const [f]=set(2,[0]),out=[];for(let i=0;i<3;i++){const h=f.hp;lk.do.attack();play(.45);out.push(h-f.hp);play(.15)}return out});
check('combo hits 20, 25, 45',combo.join()==='20,25,45',combo.join());
const kb=await p.evaluate(()=>{const [f]=set(1,[0]);lk.fight.me.combo=2;lk.fight.me.comboT=1;f.hp=f.max=500;const s=f.s;lk.do.attack();lk.run(.55);return s-f.s});
check('third hit knocks small monsters back',kb>1,kb.toFixed(1));
const line=await p.evaluate(()=>{const fs=set(1,[0,2,4]);fs.forEach(f=>f.hp=f.max=500);lk.do.blast();play(1.7);return[fs.map(f=>500-f.hp),lk.fight.me.blastWait]});
check('blast hits all in a line, then recharges',line[0].every(d=>d===120)&&line[1]>5,JSON.stringify(line));
await p.evaluate(()=>{set(1,[0,2,4]);lk.view(-1.2,.45,12);lk.do.blast();lk.run(.95)});await shot('blast');
const dodge=await p.evaluate(()=>{const m=lk.fight.me;lk.fight.calm();lk.run(1.2);m.hp=100;lk.do.dodge();lk.run(.05);lk.fight.hurtMe(25);const a=m.hp;lk.run(.4);lk.fight.hurtMe(25);return[a,m.hp]});
check('dodge is safe at first, then not',dodge.join()==='100,75',dodge.join());
const hit=await p.evaluate(()=>{const [f]=set(1,[0]);lk.fight.me.hp=100;f.cool=0;lk.hero.position.set(f.x+1,0,f.z+.5);lk.run(.45);const early=lk.fight.me.hp;lk.run(.4);return[early,lk.fight.me.hp]});
check('monster warns first, then hits for 12',hit.join()==='100,88',hit.join());
const down=await p.evaluate(()=>{lk.fight.calm();lk.fight.hurtMe(500);lk.run(1);const a=lk.fight.me.down>0;lk.run(4.5);const q=lk.hero.position;return[a,lk.fight.me.hp,Math.hypot(q.x-lk.hall.lantern[0],q.z-lk.hall.lantern[1])]});
check('knocked out, then back beside the lantern',down[0]&&down[1]===100&&down[2]<5,JSON.stringify(down));
// tapping: where things are on screen, then a real tap there
const spotOf=(x,y,z)=>p.evaluate(([x,y,z])=>{const v=lk.camera.position.clone().set(x,y,z).project(lk.camera);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]},[x,y,z]);
const tap=async(x,y,z)=>{await p.touchscreen.tap(...await spotOf(x,y,z));await p.evaluate(()=>lk.run(.05));return p.evaluate(()=>card.hidden?'':cTitle.textContent)};
await p.evaluate(()=>{lk.hero.position.set(1,0,4);lk.hero.rotation.y=3;lk.view(0,.6,17);lk.run(1)});
check('tap the hero',await tap(1,1.6,4)==='Drake Hunter');await shot('card-hero');
await p.tap('#cClose');check('tap the lantern',await tap(6.6,2.6,0)==='The lantern');
check('tap a tower',await tap(-1,1.6,-3.6)==='Bolt tower');
await p.tap('#cUp');await p.evaluate(()=>lk.run(.3));check('upgrade a tower',/Level 2/.test(await p.textContent('#cSub')),await p.textContent('#cRows'));await shot('card-tower');
await p.evaluate(()=>{const f=lk.fight.spawnAt(0,lk.hall.route.len-8);lk.run(.1);window.f=f});
const m=await p.evaluate(()=>[f.x,1.1,f.z]);check('tap a monster',await tap(...m)==='Small mushroom');
const stick=async(x,y)=>{const cdp=await c.newCDPSession(p),t=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts});const a=await p.evaluate(()=>[lk.hero.position.x,lk.hero.position.z]);await t('touchStart',[{x,y}]);await t('touchMove',[{x,y:y-50}]);await p.evaluate(()=>lk.run(.5));await t('touchEnd',[]);return p.evaluate(a=>Math.hypot(lk.hero.position.x-a[0],lk.hero.position.z-a[1]),a)};
await p.evaluate(()=>{lk.fight.calm();lk.run(.1)});
const q=[await stick(200,600),await stick(250,360),await stick(500,360),await stick(500,640)];
check('only the bottom-left quarter walks',q[0]>1&&q.slice(1).every(d=>d<.05),q.map(v=>v.toFixed(1)).join());
// a real wave, from a fresh page
await p.reload();await p.waitForFunction(()=>window.lk);await p.evaluate(()=>{lk.hold(true);lk.run(18)});
const w=await p.evaluate(()=>({alive:lk.fight.alive().length,stopped:lk.fight.stopped(),calls:lk.renderer.info.render.calls,tris:lk.renderer.info.render.triangles}));check('wave 1 walks in',w.alive>3,JSON.stringify(w));await shot('wave');
await p.tap('#menuBtn');await p.tap('#reset');const r=await p.evaluate(()=>{lk.run(.5);const a=[lk.fight.foes.length,lk.fight.wave.n,lk.fight.lamp.hp];lk.run(4);return[...a,lk.fight.alive().length>0]});
check('reset starts the same wave again',r.join()==='0,1,100,true',r.join());
const alone=await p.evaluate(()=>{lk.hero.position.set(-9,0,9);let t=0;while(lk.fight.wave.n===1&&!/went out/.test(lk.fight.wave.note)&&t<200){lk.run(1);t++}return[t,lk.fight.wave.note,lk.fight.lamp.hp]});
console.log('     with no hero help:',JSON.stringify(alone));
const tough=await p.evaluate(()=>[1,2,5].map(n=>{lk.fight.wave.n=n;lk.fight.reset();lk.run(2.2);return lk.fight.foes[0].max}));
check('monsters get tougher each wave',tough.join()==='60,81,144',tough.join());
await p.tap('#menuBtn');await p.tap('#debugBtn');await p.tap('#resume');check('debug switches off',await p.evaluate(()=>debug.hidden));
await p.setViewportSize({width:780,height:884});await p.waitForTimeout(400);await p.evaluate(()=>{lk.fight.reset();lk.run(16)});await p.waitForTimeout(200);await shot('portrait');
check('no page errors',!errs.length,errs.join(' | '));await b.close();process.exit(bad)})();
