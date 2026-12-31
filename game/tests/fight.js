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
check('start with no towers and 400 oil',await p.evaluate(()=>!lk.fight.towers.length&&lk.fight.bank.oil===400&&!lk.fight.wave.on));
await p.waitForTimeout(2500);check('debug panel shows speed and network',/Frames per second/.test(await p.textContent('#debug'))&&/Reply time/.test(await p.textContent('#debug')));
await p.evaluate(()=>{lk.hold(true);lk.build.show(false);lk.fight.calm();
 // a still monster d ahead of the hero, who stands on the road looking along it
 window.set=(kind,gaps)=>{lk.fight.calm();lk.fight.me.blastWait=0;const L=lk.hall.route,base=L.len-22;const fs=gaps.map(g=>lk.fight.spawnAt(kind,base+g));lk.run(.05);for(const f of fs){f.cool=99;f.slow=0}
  const q=L.get(base-.01);lk.hero.position.set(q.x-q.dx*2.2,0,q.z-q.dz*2.2);lk.hero.rotation.y=Math.atan2(q.dx,q.dz);window.fs=fs;window.freeze=()=>fs.forEach((f,i)=>{f.s=base+gaps[i];f.cool=99});return fs}
 window.play=s=>{for(let i=0;i<s*20;i++){freeze();lk.run(.05)}}});
const combo=await p.evaluate(()=>{const [f]=set(2,[0]),out=[];for(let i=0;i<3;i++){const h=f.hp;lk.do.attack();play(.45);out.push(h-f.hp);play(.15)}return out});
check('combo hits 400, 500, 900',combo.join()==='400,500,900',combo.join());
const kb=await p.evaluate(()=>{const [f]=set(1,[0]);lk.fight.me.combo=2;lk.fight.me.comboT=1;f.hp=f.max=9000;const s=f.s;lk.do.attack();lk.run(.55);return s-f.s});
check('third hit knocks small monsters back',kb>1,kb.toFixed(1));
const line=await p.evaluate(()=>{const fs=set(1,[0,2,4]);fs.forEach(f=>f.hp=f.max=9000);lk.do.blast();play(1.7);return[fs.map(f=>9000-f.hp),lk.fight.me.blastWait]});
check('blast hits all in a line, then recharges',line[0].every(d=>d===2400)&&line[1]>5,JSON.stringify(line));
await p.evaluate(()=>{set(1,[0,2,4]);lk.view(-1.2,.45,12);lk.do.blast();lk.run(.95)});await shot('blast');
const dodge=await p.evaluate(()=>{const m=lk.fight.me;lk.fight.calm();lk.run(1.2);m.hp=2000;lk.do.dodge();lk.run(.05);lk.fight.hurtMe(500);const a=m.hp;lk.run(.4);lk.fight.hurtMe(500);return[a,m.hp]});
check('dodge is safe at first, then not',dodge.join()==='2000,1500',dodge.join());
const hit=await p.evaluate(()=>{const [f]=set(1,[0]);lk.fight.me.hp=2000;f.cool=0;lk.hero.position.set(f.x+1,0,f.z+.5);lk.run(.45);const early=lk.fight.me.hp;lk.run(.4);return[early,lk.fight.me.hp]});
check('monster warns first, then hits for 240',hit.join()==='2000,1760',hit.join());
const down=await p.evaluate(()=>{lk.fight.calm();lk.fight.hurtMe(9999);lk.run(1);const a=lk.fight.me.down>0;lk.run(4.5);const q=lk.hero.position;return[a,lk.fight.me.hp,Math.hypot(q.x-lk.hall.lantern[0],q.z-lk.hall.lantern[1])]});
check('knocked out, then back beside the lantern',down[0]&&down[1]===2000&&down[2]<5,JSON.stringify(down));
// tapping: where things are on screen, then a real tap there
const spotOf=(x,y,z)=>p.evaluate(([x,y,z])=>{const v=lk.camera.position.clone().set(x,y,z).project(lk.camera);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]},[x,y,z]);
const tap=async(x,y,z)=>{await p.touchscreen.tap(...await spotOf(x,y,z));await p.evaluate(()=>lk.run(.05));return p.evaluate(()=>card.hidden?'':cTitle.textContent)};
// building: price, space, places that are refused, and taking the money back
const b1=await p.evaluate(()=>{const F=lk.fight,out={};F.bank.oil=400;out.road=F.why('bolt',0,-17);out.floor=F.why('spikes',0,-13);out.lamp=F.why('bolt',6.6,2);const t=F.build('bolt',-1,-3.6);out.after=F.bank.oil;out.twice=F.why('bolt',-1,-3.6);F.build('spikes',0,-17);out.two=F.bank.oil;F.build('spikes',-7,-20);out.poor=F.why('bolt',0,-13);const s=F.towers[1];F.sell(s);out.sold=F.bank.oil;F.towers[1].fresh=0;F.sell(F.towers[1]);out.old=F.bank.oil;return out});
check('selling gives all back before the next wave, 70% after',b1.after===280&&b1.two===160&&b1.sold===160&&b1.old===245,JSON.stringify(b1));
check('bad spots are refused',b1.road&&b1.floor&&b1.lamp&&b1.twice&&b1.poor==='Not enough oil');
const pay=await p.evaluate(()=>{const F=lk.fight,a=F.bank.oil,f=F.spawnAt(1,30);lk.run(.05);f.hp=1;f.max=1800;F.towers[0].wait=0;f.s=lk.hall.route.len-28;for(let i=0;i<60&&!f.dead;i++)lk.run(.05);const got=F.bank.oil-a,y0=f.dead;lk.run(.6);lk.hero.position.set(f.x+2.5,0,f.z+2);lk.view(.3,.4,9);lk.run(.05);const lying=f.g.visible&&f.g.rotation.x<-1.2;window.fallen=f;return[got,lying]});await shot('fallen');pay.push(await p.evaluate(()=>{lk.run(1.2);return fallen.g.visible}));
check('a stopped monster pays, falls, lies there, then goes',pay.join()==='9,true,false',pay.join());
await p.evaluate(()=>{lk.fight.bank.oil=500;lk.hero.position.set(1,0,4);lk.hero.rotation.y=3;lk.view(0,.6,17);lk.run(1)});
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
// tower aim, jumping over the mini boss, knock-outs, and the oil for starting early
const aims=await p.evaluate(()=>{const F=lk.fight;F.calm();lk.run(.1);const t=F.towers[0],len=lk.hall.route.len,near=F.spawnAt(0,len-20),big=F.spawnAt(2,len-26);lk.run(.05);const go=strong=>{t.strong=strong;t.wait=0;near.hp=1200;big.hp=8400;near.s=len-20;big.s=len-26;for(let i=0;i<30;i++){near.cool=big.cool=9;lk.run(1/60)}return[near.hp<1200,big.hp<8400].join()};return[go(false),go(true)]});
check('towers aim at the one closest to the lantern, or the most health',aims.join('|')==='true,false|false,true',aims.join('|'));
const hop=await p.evaluate(()=>{const F=lk.fight,H=lk.hero.position,go=(kind,y)=>{F.calm();lk.run(1);F.me.hp=2000;const f=F.spawnAt(kind,30);lk.run(.05);f.cool=0;const s=f.s;for(let i=0;i<50;i++){f.s=s;H.set(f.x+(kind?2.6:1.6),y,f.z);lk.run(1/60)}return 2000-F.me.hp};const r=[go(2,0),go(2,1.5),go(0,1.5)];F.calm();H.y=0;return r});
check('a jump clears the mini boss hit only',hop.join()==='500,0,160',hop.join());
const falls=await p.evaluate(()=>{const m=lk.fight.me;lk.fight.wave.falls=0;const r=[];for(let i=0;i<6;i++){m.hp=2000;m.down=0;m.safe=0;lk.fight.hurtMe(9999);r.push(m.down)}m.down=0;m.hp=2000;return r});
check('each knock-out in a wave lasts longer, up to 15 s',falls.join()==='5,8,11,14,15,15',falls.join());
const soon=await p.evaluate(()=>{const F=lk.fight;F.wave.rest=12.3;lk.run(0);F.bank.oil=100;lk.run(1/60);const label=go.textContent;F.start();const a=F.bank.oil,again=F.early();F.reset();return[label,a,again,F.bank.oil,F.early()]});
check('starting early pays 1 oil a second, once',soon.join()==='Start wave 1 · +13 oil,113,0,113,0',soon.join());
// a real wave, from a fresh page
await p.reload();await p.waitForFunction(()=>window.lk);await p.evaluate(()=>{lk.hold(true);lk.run(1);lk.build.choose('bolt')});await shot('build');const placed=await p.evaluate(()=>{lk.hero.position.set(-1,0,-.8);lk.hero.rotation.y=Math.PI;lk.run(.2);place.click();return[lk.fight.towers.length,lk.fight.bank.oil,lk.fight.wave.on]});check('the Place button builds in front of the hero, and no wave starts by itself',placed.join()==='1,280,false',placed.join());
await p.tap('#go');await p.evaluate(()=>{lk.run(16)});
const w=await p.evaluate(()=>({alive:lk.fight.alive().length,stopped:lk.fight.stopped(),calls:lk.renderer.info.render.calls,tris:lk.renderer.info.render.triangles}));check('wave 1 walks in',w.alive>5,JSON.stringify(w));await shot('wave');
await p.tap('#menuBtn');await p.tap('#reset');const r=await p.evaluate(()=>{lk.run(.5);const F=lk.fight;return[F.foes.length,F.wave.n,F.lamp.hp,F.bank.oil,F.towers.length,F.wave.on]});
check('reset goes back to just before the wave, with its oil and towers',r.join()==='0,1,100,280,1,false',r.join());
const tough=await p.evaluate(()=>[1,2,5].map(n=>{lk.fight.wave.n=n;lk.fight.reset();lk.fight.start();lk.run(.1);const m=lk.fight.foes[0].max;return m}));
check('monsters get tougher each wave',tough.join()==='1200,1620,2880',tough.join());
// the preview tells the truth, waves pay more each time, and wave 6 wins the map
const said=await p.evaluate(()=>{const F=lk.fight;F.reset();F.wave.n=6;lk.run(1/60);const box=[...nextRows.children].map(e=>e.textContent).join(),title=nextTitle.textContent;F.start();lk.run(1/60);const n={};for(const f of F.foes){const k=[0,1].includes(f.kind)?['Small mushroom','Medium mushroom'][f.kind]:f.boss?'Boss mushroom':'Big mushroom';n[k]=(n[k]||0)+1}return[title,box,Object.entries(n).flat().join(),next.hidden,F.foes.find(f=>f.boss).max]});
check('the preview shows what really comes, and hides in the wave',said[0]==='Wave 6 brings'&&said[1]===said[2]&&said[3]===true,said.join(' | '));
check('the boss has twice the health',said[4]===46200,said[4]);
const kill=()=>p.evaluate(()=>{const F=lk.fight,a=F.bank.oil;let owed=0;for(const f of F.foes)if(!f.dead){f.dead=5;f.gone=true}lk.run(1/60);return[F.bank.oil-a,F.wave.won,win.hidden,F.wave.n]});
const w6=await kill();await shot('win');check('wave 6 pays 175 and wins the map',w6.join()==='175,true,false,7',w6.join());
await p.tap('#onward');const on=await p.evaluate(()=>{lk.run(1/60);return[lk.fight.wave.won,win.hidden,Math.ceil(lk.fight.wave.rest),nextTitle.textContent]});check('Keep going leads to wave 7 after a break',on.join()==='false,true,30,Wave 7 brings',on.join());
const w1=await p.evaluate(()=>{lk.fight.reset();lk.fight.wave.n=1;lk.fight.start();lk.run(1/60)}).then(kill),w2=await p.evaluate(()=>{lk.fight.wave.rest=0;lk.fight.start();lk.run(1/60)}).then(kill);
check('waves pay 50, then 75',w1[0]===50&&w2[0]===75&&!w1[1]&&!w2[1],w1+' | '+w2);
await p.evaluate(()=>{lk.fight.reset();lk.run(1/60)});
await p.tap('#menuBtn');await p.tap('#debugBtn');await p.tap('#resume');check('debug switches off',await p.evaluate(()=>debug.hidden));
await p.setViewportSize({width:780,height:884});await p.waitForTimeout(400);await p.evaluate(()=>{lk.fight.reset();lk.build.show(true);lk.build.choose('cannon');lk.run(1)});await p.waitForTimeout(200);await shot('portrait');
check('no page errors',!errs.length,errs.join(' | '));await b.close();process.exit(bad)})();
