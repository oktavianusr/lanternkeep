// Plays the six new monsters: what each does, that every attack warns first, that they take turns, and that no tower is ever hurt.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=path.join(__dirname,'..'),three=path.join(__dirname,'../../node_modules/three'),shots=path.join(__dirname,'shots');
(async()=>{fs.mkdirSync(shots,{recursive:true});
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:884,height:780},hasTouch:true}),p=await c.newPage();const errs=[];let bad=0;p.setDefaultTimeout(40000);
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!m.text().includes('ERR_FAILED')&&errs.push(m.text()));
const js=f=>({body:fs.readFileSync(f),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill(js(path.join(three,r.request().url().split('three@0.188.0/')[1]))));
await p.route('https://fonts.**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.route('http://lk.test/**',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';r.fulfill(f.endsWith('.js')?js(path.join(root,f)):{body:fs.readFileSync(path.join(root,f)),contentType:'text/html'})});
await p.goto('http://lk.test/');await p.waitForFunction(()=>window.lk&&(lk.begin(),true));
const check=(name,ok,info='')=>{console.log(ok?'ok  ':'FAIL',name,typeof info==='string'?info:JSON.stringify(info));if(!ok)bad=1},shot=n=>p.screenshot({path:`${shots}/${n}.png`});
await p.evaluate(()=>{lk.hold(true);debug.hidden=true;lk.build.show(false);const real=lk.renderer.render;window.draw=on=>{lk.renderer.render=on?real:()=>{}};draw(false);
 const F=window.F=lk.fight,H=window.H=lk.hero.position;F.calm();F.bank.oil=99999;window.R=lk.hall.route;window.HOUND=3;window.BEETLE=4;window.SLING=5;window.PRIEST=6;window.BAT=7;window.WISP=8;window.t1=1/60;
 // an empty hall, the hero healthy at x, z, and a monster s along the road
 window.fresh=(x,z)=>{F.calm();for(const t of [...F.towers])F.sell(t);Object.assign(F.me,{hp:2000,down:0,safe:0,dodge:0,flash:0});H.set(x,0,z)};
 window.nearS=(x,z)=>{let b=99,s=0;for(let d=0;d<=R.len;d+=.1){const q=R.get(d),k=Math.hypot(q.x-x,q.z-z);if(k<b){b=k;s=d}}return s};
 window.spawn=(kind,s)=>{const f=F.spawnAt(kind,s);lk.run(t1);return f};
 // runs until `ok` or for that many seconds; answers the time it took
 window.until=(ok,sec)=>{let t=0;while(t<sec&&!ok()){lk.run(t1);t+=t1}return t}});
/* the Hound */
const hound=await p.evaluate(()=>{const o={},s=nearS(0,-17);fresh(1,-13.2);const f=spawn(HOUND,s);o.hunts=until(()=>f.free,2)<1;until(()=>f.mode==='crouch',4);o.warned=f.warn>0&&F.me.hp===2000;const t=until(()=>F.me.hp<2000,2);o.lead=+t.toFixed(2);o.hit=2000-F.me.hp;until(()=>f.mode==='rest',1);const x=f.x,z=f.z;lk.run(.8);o.still=Math.hypot(f.x-x,f.z-z)<.01;
 // jumping over it, and going back to the road when you leave
 fresh(1,-13.2);const g=spawn(HOUND,s);until(()=>g.mode==='leap',5);H.y=1.5;for(let i=0;i<30;i++){H.y=1.5;lk.run(t1)}o.jumped=F.me.hp;H.y=0;H.set(9,0,9);const back=until(()=>!g.free,12);o.back=back<11;const a=g.s;lk.run(1);o.walks=g.s>a;return o});
check('the Hound leaves the road, crouches, then leaps for 200',hound.hunts&&hound.warned&&hound.lead>=.5&&hound.hit===200,hound);check('it stands still after the leap, can be jumped, and goes back to the road',hound.still&&hound.jumped===2000&&hound.back&&hound.walks);
/* the Beetle */
const beetle=await p.evaluate(()=>{const o={},s=nearS(0,-17),q=R.get(s);fresh(9,9);const f=spawn(BEETLE,s);lk.run(.3);f.hp=f.max=1e6;const ry=f.g.rotation.y,at=(k)=>({x:f.x+Math.sin(ry)*k,z:f.z+Math.cos(ry)*k});const lose=fn=>{const h=f.hp;fn();return h-f.hp};
 o.front=lose(()=>F.hurt(f,400,'#fff',false,at(3)));o.behind=lose(()=>F.hurt(f,400,'#fff',false,at(-3)));o.floor=lose(()=>F.hurt(f,150,'#fff'));
 // the real thing: the blast from the front, then from behind
 const blast=k=>{F.calm();F.me.blastWait=0;const g=spawn(BEETLE,s);lk.run(.3);g.hp=g.max=1e6;g.cool=99;const r=g.g.rotation.y;H.set(g.x+Math.sin(r)*k,0,g.z+Math.cos(r)*k);lk.hero.rotation.y=k>0?r+Math.PI:r;lk.do.blast();for(let i=0;i<110;i++){g.cool=99;g.g.rotation.y=r;lk.run(t1)}return g.max-g.hp};o.blast=[blast(4),blast(-4)];
 // half a turn takes about two seconds
 fresh(9,9);const g=spawn(BEETLE,s);lk.run(.3);g.cool=99;const r=g.g.rotation.y;H.set(g.x-Math.sin(r)*2.4,0,g.z-Math.cos(r)*2.4);o.turn=+until(()=>{g.cool=99;return Math.cos(g.g.rotation.y-r)<-.95},5).toFixed(1);return o});
check('the shield stops hits from the front, not from behind or from the floor',beetle.front===0&&beetle.behind===400&&beetle.floor===150&&beetle.blast.join()==='0,2400',beetle);check('it needs about 2 seconds to turn around',beetle.turn>1.4&&beetle.turn<2.4,beetle.turn+' s');
/* the Slinger */
const sling=await p.evaluate(()=>{const o={},s=nearS(0,-17);const go=(move,far)=>{const q=R.get(s);fresh(q.x,q.z+far);const f=spawn(SLING,s);let ring=0,first=0;const t=until(()=>{if(move&&F.moves.rings.length)H.x=q.x+3;if(!ring&&F.moves.rings.length)ring=1;return F.me.hp<2000},3);return[2000-F.me.hp,ring,+t.toFixed(1)]};o.still=go(false,5);o.steps=go(true,5);
 const q=R.get(s);fresh(q.x,q.z+1.5);const f=spawn(SLING,s);let shot=0;for(let i=0;i<120;i++){f.s=s;lk.run(t1);shot+=F.moves.balls.length}o.close=shot;return o});
check('the Slinger shows a ring, then hits for 180; stepping out is safe',sling.still[0]===180&&sling.still[1]===1&&sling.still[2]>1.5&&sling.steps[0]===0&&sling.steps[1]===1,sling);check('it cannot shoot up close',sling.close===0);
/* the Priest */
const priest=await p.evaluate(()=>{const o={},s=nearS(0,-17);fresh(9,9);const f=spawn(PRIEST,s),m=spawn(0,s-2);m.hp=300;f.heal=0;until(()=>f.cast>0,2);o.casting=f.cast>0;until(()=>m.hp>300,2);o.healed=m.hp-300;
 fresh(9,9);const g=spawn(PRIEST,s),n=spawn(0,s-2);n.hp=300;g.heal=0;until(()=>g.cast>.5,2);F.hurt(g,10,'#fff',false,H);lk.run(2);o.stopped=n.hp;
 // a tower's shot doesn't stop it
 g.heal=0;until(()=>g.cast>.5,2);F.hurt(g,10,'#fff',false,{x:0,z:0});until(()=>n.hp>300,2);o.tower=n.hp;
 const q=R.get(s);fresh(q.x,q.z+4);const w=spawn(PRIEST,s);w.heal=99;o.wax=[+until(()=>F.me.hp<2000,4).toFixed(1),2000-F.me.hp];return o});
check('the Priest heals 15%; a hit from the hero stops it, a tower does not',priest.casting&&priest.healed===180&&priest.stopped===300&&priest.tower===480,priest);check('its wax hits for 140, slowly',priest.wax[1]===140&&priest.wax[0]>1);
/* the Bats */
const bats=await p.evaluate(()=>{const o={},s=nearS(0,-17);fresh(0,-13);const fs=[0,1,2,3].map(i=>spawn(BAT,s-i*.5));let most=0,low=9,hits=0,hp=2000;for(let i=0;i<900;i++){F.me.hp=Math.max(F.me.hp,1000);const h=F.me.hp;lk.run(t1);if(F.me.hp<h)hits++;most=Math.max(most,fs.filter(f=>f.warn>0).length);low=Math.min(low,...fs.map(f=>f.y))}o.most=most;o.low=+low.toFixed(1);o.hits=hits;
 // a sweep misses them in the air and catches one that dives; shots reach them
 fresh(0,-13);const f=spawn(BAT,s);f.hp=f.max=1e6;f.cool=99;until(()=>f.free&&Math.hypot(f.x-H.x,f.z-H.z)<3.5,6);const swing=()=>{F.me.combo=1;F.me.comboT=1;const h=f.hp;lk.do.attack();lk.run(.45);return h-f.hp};o.air=swing();lk.run(1);F.me.combo=0;F.me.comboT=0;f.cool=99;const h=f.hp;lk.do.attack();lk.run(.9);o.shot=h-f.hp;
 lk.run(1);f.cool=0;until(()=>f.mode==='down'&&f.y<1,5);const k=f.hp;f.y=.5;const real=f.mode;F.me.combo=1;F.me.comboT=1;lk.do.attack();for(let i=0;i<30&&f.hp===k;i++){f.t=.5;lk.run(t1)}o.dive=k-f.hp;return o});
check('Bats dive one at a time, and hit',bats.most===1&&bats.low<.4&&bats.hits>=2,bats);check('a sweep misses them in the air and catches a dive; shots reach them',bats.air===0&&bats.shot===400&&bats.dive===500);
/* the Wisp */
const wisp=await p.evaluate(()=>{const o={},s=nearS(0,-17),q=R.get(s);fresh(q.x,q.z+5);const f=spawn(WISP,s);o.t=+until(()=>F.me.hp<2000,4).toFixed(1);o.hit=2000-F.me.hp;o.patch=F.moves.patches.length;f.cool=99;const h=F.me.hp;lk.run(2.05);o.burn=h-F.me.hp;const k=F.me.hp;H.x+=4;lk.run(1);o.away=k-F.me.hp;lk.run(2);o.gone=F.moves.patches.length;return o});
check('the Wisp warns, hits for 220, and the floor burns 60 a second for 4 seconds',wisp.t>1.4&&wisp.hit===220&&wisp.patch===1&&wisp.burn>=90&&wisp.burn<=150&&wisp.away===0&&wisp.gone===0,wisp);
/* flying over the gate, the spikes and the tar; which towers can reach them */
const fly=await p.evaluate(()=>{const o={},s=nearS(0,-17);fresh(9,9);F.build('gate',2.4,-17);F.build('spikes',-1.5,-17);const f=spawn(WISP,s-6),g=spawn(0,s-6);f.hp=f.max=g.hp=g.max=1e6;lk.run(7);o.over=f.s>nearS(2.4,-17)+1;o.unhurt=f.max-f.hp;o.held=g.s<nearS(2.4,-17);o.pricked=g.max-g.hp>0;
 const hit=kind=>{fresh(9,9);const t=F.build(kind,0,-13);if(!t)return'no spot';const f=spawn(BAT,s);f.hp=f.max=1e6;t.wait=0;for(let i=0;i<120;i++){f.s=s;lk.run(t1)}return f.max-f.hp>0};o.bolt=hit('bolt');o.frost=hit('frost');o.bell=hit('bell');o.cannon=hit('cannon');o.tar=hit('tar');return o});
check('flying ones pass gate and spikes, ground ones do not',fly.over&&fly.unhurt===0&&fly.held&&fly.pricked,fly);check('Bolt, Frost and Bell reach flying ones; Cannon and Tar Pot do not',fly.bolt===true&&fly.frost===true&&fly.bell===true&&fly.cannon===false&&fly.tar===false);
/* fair fights, and towers are safe */
const crowd=await p.evaluate(()=>{const s=nearS(0,-17),q=R.get(s);fresh(q.x,q.z+2);F.build('bolt',-1.8,-20);F.build('gate',2.4,-17);const before=JSON.stringify(F.towers.map(t=>[t.kind,t.x,t.z,t.level]));for(let i=0;i<4;i++){for(const k of [0,1,HOUND,SLING,PRIEST,BAT,WISP,BEETLE]){const f=F.spawnAt(k,s-i*.7);f.hp=f.max=1e6}}
 const most={close:0,shot:0};let worst=0,hp=2000;for(let i=0;i<1500;i++){F.me.hp=2000;F.me.down=0;lk.run(t1);worst=Math.max(worst,2000-F.me.hp);const w=F.foes.filter(f=>f.warn>0);most.close=Math.max(most.close,w.filter(f=>!f.K.shoots).length);most.shot=Math.max(most.shot,w.filter(f=>f.K.shoots).length)}
 const ok=JSON.stringify(F.towers.map(t=>[t.kind,t.x,t.z,t.level]))===before,inHall=F.foes.every(f=>Math.abs(f.x)<13&&f.z>-30&&f.z<13&&isFinite(f.x+f.z+f.y));return{...most,worst,towers:ok,inHall}});
check('at most one close hit and two shots at once, in a crowd of 32',crowd.close===1&&crowd.shot<=2&&crowd.shot>0,crowd);check('no tower is touched, and nobody leaves the hall',crowd.towers&&crowd.inHall);
const lamp=await p.evaluate(()=>{fresh(-9,-20);const f=spawn(BAT,R.len-6),g=spawn(HOUND,R.len-6);lk.run(6);return F.lamp.hp});check('they do hurt the lantern',lamp<100,lamp+' of 100');
/* the first three waves bring them in slowly, and the cards tell what they do */
const names=await p.evaluate(()=>{const F=lk.fight;fresh(9,9);const out=[];for(let n=1;n<=12;n++){F.clear?.();F.wave.on=false;F.wave.n=n;F.start();const k=new Set(F.foes.map(f=>f.K.name));out.push([...k].filter(x=>!x.includes('mushroom')).length);F.calm()}F.wave.on=false;return out});
check('wave 1 has only mushrooms, new ones join after',names[0]===0&&names.slice(1).every(n=>n>0),names.join());
await p.evaluate(()=>{fresh(1.5,-12.6);draw(true);lk.hero.rotation.y=Math.PI;const s=nearS(0,-17);[[HOUND,-1],[BEETLE,2.5],[SLING,5],[PRIEST,-4]].forEach(([k,d])=>{const f=F.spawnAt(k,s+d);f.cool=99;f.K.move&&0;window['m'+k]=f});for(const d of [0,1.5])F.spawnAt(BAT,s+d).cool=99;F.spawnAt(WISP,s+4).cool=99;lk.view(0,.35,10);lk.run(.7)});await shot('monsters');
const tap=await p.evaluate(()=>{const f=m6,v=lk.camera.position.clone().set(f.x,F.mid(f),f.z).project(lk.camera);lk.info.pick((v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight);return[cTitle.textContent,cText.textContent]});check('its card says what it does',/Priest/.test(tap[0])&&/Heals/.test(tap[1]),tap.join(': '));
await p.evaluate(()=>{fresh(0,-12.6);lk.hero.rotation.y=Math.PI;const s=nearS(0,-17);const a=F.spawnAt(SLING,s+3),b=F.spawnAt(WISP,s-3),c=F.spawnAt(PRIEST,s),d=F.spawnAt(1,s+1);d.hp=400;c.heal=0;c.cool=99;F.me.hp=2000;lk.view(.2,.75,13);lk.run(106/60)});await shot('monsters-shoot');
const heavy=await p.evaluate(()=>{fresh(1.5,2.4);F.wave.on=false;F.wave.n=6;F.start();lk.view(0,.55,14);H.set(0,0,-10);lk.run(15);const r=lk.renderer.info.render;return[F.alive().length,r.calls,r.triangles]});await shot('wave-6');console.log('     wave 6 on screen: '+heavy[0]+' monsters, '+heavy[1]+' pieces, '+heavy[2]+' triangles');
check('no page errors',!errs.length,errs.slice(0,4).join(' | '));await b.close();process.exit(bad)})();
