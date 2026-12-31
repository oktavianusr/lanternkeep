// Walks the hero around, checks what stops them and what hides, and counts what the phone has to draw.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=path.join(__dirname,'..'),three=path.join(__dirname,'../../node_modules/three'),shots=path.join(__dirname,'shots');
(async()=>{fs.mkdirSync(shots,{recursive:true});
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:884,height:780},hasTouch:true}),p=await c.newPage();const errs=[];let bad=0;
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
const js=f=>({body:fs.readFileSync(f),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill(js(path.join(three,r.request().url().split('three@0.188.0/')[1]))));
await p.route('https://fonts.**',r=>r.abort());
await p.route('http://lk.test/**',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';r.fulfill(f.endsWith('.js')?js(path.join(root,f)):{body:fs.readFileSync(path.join(root,f)),contentType:'text/html'})});
await p.goto('http://lk.test/');await p.waitForFunction(()=>window.lk&&(lk.begin(),true),null,{timeout:60000});p.setDefaultTimeout(60000);
const check=(name,ok,info='')=>{console.log(ok?'ok  ':'FAIL',name,info);if(!ok)bad=1};
const at=()=>p.evaluate(()=>[+lk.hero.position.x.toFixed(2),+lk.hero.position.z.toFixed(2)]);
const run=s=>p.evaluate(s=>lk.run(s),s),shot=n=>p.screenshot({path:`${shots}/${n}.png`});
const put=(x,z)=>p.evaluate(([x,z])=>{lk.hero.position.set(x,0,z);lk.run(1)},[x,z]);
await p.evaluate(()=>{lk.hold(true);lk.build.show(false);lk.fight.calm();lk.fight.bank.oil=9999;for(const s of lk.hall.spots)lk.fight.build(...s);lk.run(1)});await shot('start');
for(const [key,i,limit] of [['KeyA',0,-10.6],['KeyD',0,10.6],['KeyW',1,-27],['KeyS',1,10.8]]){
 await put(key==='KeyW'?3.5:0,key[3]==='A'||key[3]==='D'?3.5:0);await p.keyboard.down(key);await run(6);await p.keyboard.up(key);const q=await at();
 check(`wall ${key}`,i?Math.abs(q[1])<=Math.abs(limit)+.01:Math.abs(q[0])<=10.61,JSON.stringify(q))}
const through=await p.evaluate(()=>{let worst=9;for(const s of lk.hall.solids){const p=lk.hero.position;p.set(s.x,0,s.z+s.r+1.5);lk.keys.add('KeyW');lk.run(.5);lk.keys.delete('KeyW');if(Math.abs(s.x)<9)worst=Math.min(worst,Math.hypot(p.x-s.x,p.z-s.z)-s.r)}return worst});
check('nothing walks through towers or the lantern',through>=.59,through.toFixed(2));
// stick and view at the same time, with two thumbs
await put(0,3.5);const cdp=await c.newCDPSession(p),touch=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],id)=>({x,y,id}))});
const yaw0=await p.evaluate(()=>lk.camera.position.x);
await touch('touchStart',[[150,600],[700,400]]);await touch('touchMove',[[150,545],[640,400]]);await run(.5);const q=await at();
const yaw1=await p.evaluate(()=>lk.camera.position.x-lk.hero.position.x);await shot('two-thumbs');await touch('touchEnd',[]);
check('two thumbs: walk and turn together',Math.hypot(q[0],q[1]-3.5)>1&&Math.abs(yaw1-yaw0)>1,JSON.stringify(q));
const d=()=>p.evaluate(()=>lk.camera.position.distanceTo(lk.hero.position));const d0=await d();
await touch('touchStart',[[520,400],[640,400]]);await touch('touchMove',[[470,400],[690,400]]);await touch('touchMove',[[420,400],[740,400]]);await run(.5);await touch('touchEnd',[]);
check('pinch zooms',await d()<d0-1);
const jumped=await p.evaluate(()=>{lk.jump();lk.run(.3);const up=lk.hero.position.y;lk.run(1);return[up,lk.hero.position.y]});
check('jumps and lands',jumped[0]>1&&jumped[1]===0,JSON.stringify(jumped.map(v=>+v.toFixed(2))));
await touch('touchStart',[[150,600],[828,712]]);await touch('touchMove',[[150,545],[828,712]]);await run(.2);
check('jump button works while walking',await p.evaluate(()=>lk.hero.position.y>.5));await shot('jump');await touch('touchEnd',[]);await run(1);
const moved=await p.evaluate(()=>{const a=lk.hall.moving.map(m=>m.o.rotation.y+m.o.rotation.z);lk.run(.5);return lk.hall.moving.filter((m,i)=>Math.abs(m.o.rotation.y+m.o.rotation.z-a[i])>.1).length});
check('crystals turn',moved>=4,moved);
// from beyond each wall the wall is gone and the hero is in view
for(const [n,x,z,yaw] of [['west',-8,-8,-1.57],['east',8,-8,1.57],['door',0,8,0],['back',0,-24,3.14]]){
 await put(x,z);await p.evaluate(y=>{lk.view(y,.45,14);lk.run(1.5)},yaw);
 check(`wall ${n} hides`,await p.evaluate(n=>lk.hall.sides[n].k===0,n));await shot('behind-'+n)}
await put(0,-13);await put(6.6,-3.5);await p.evaluate(()=>{lk.view(0,.3,12);lk.run(1.5)});await shot('behind-lantern');
check('lantern turns see-through in front of the hero',await p.evaluate(()=>lk.hall.occ.some(o=>o.k<.5)));
await put(0,3.5);
await p.evaluate(()=>{lk.view(0,.55,14);lk.run(1)});
const cost=await p.evaluate(()=>{lk.run(.02);const r=lk.renderer.info.render,all={calls:r.calls,triangles:r.triangles};let n=0,t=0;
 lk.hero.traverseVisible(o=>{if(o.isMesh){n++;t+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3}});return{hero:{pieces:n,triangles:t},frame:all}});
console.log(JSON.stringify(cost));check('hero is light enough',cost.hero.pieces<=70&&cost.hero.triangles<=80000);
// close-up for comparing with sheet 5
await p.evaluate(()=>{lk.hero.rotation.y=0;lk.view(.5,.12,5.5);lk.run(1)});await shot('hero-close');
await p.evaluate(()=>{lk.view(3.14,.2,6);lk.run(1)});await shot('hero-back');
check('no page errors',!errs.length,errs.join(' | '));await b.close();process.exit(bad)})();
