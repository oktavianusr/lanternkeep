// Every map: the hero can walk from the start, monsters come along every way, and they reach the lantern.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=path.join(__dirname,'..'),three=path.join(__dirname,'../../node_modules/three'),shots=path.join(__dirname,'shots');
(async()=>{fs.mkdirSync(shots,{recursive:true});let bad=0;const check=(name,ok,info='')=>{console.log(ok?'ok  ':'FAIL',name,info);if(!ok)bad=1};
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const js=f=>({body:fs.readFileSync(f),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});
await Promise.all([['winding',1],['spiral',1],['two-paths',2]].map(async([map,ways])=>{const c=await b.newContext({viewport:{width:884,height:780},hasTouch:true}),p=await c.newPage(),errs=[];p.setDefaultTimeout(90000);
p.on('pageerror',e=>errs.push(e.message));
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill(js(path.join(three,r.request().url().split('three@0.188.0/')[1]))));
await p.route('https://fonts.**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.route('http://lk.test/**',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';r.fulfill(f.endsWith('.js')?js(path.join(root,f)):{body:fs.readFileSync(path.join(root,f)),contentType:'text/html'})});
const asked=[];p.on('request',r=>r.url().includes('/src/')&&asked.push(r.url()));
await p.goto('http://lk.test/');await p.waitForFunction(()=>window.lk&&(lk.begin(),true));
if(map==='winding')check('every script carries the version',asked.length>8&&asked.every(u=>/\?v=\w{8}$/.test(u)),asked.length);
// choose the map the way a player does
await p.tap('#menuBtn');const w0=await p.evaluate(()=>{const a=lk.fight.wave.rest;return new Promise(r=>setTimeout(()=>r(a===lk.fight.wave.rest),400))});
if(map!=='winding'){await Promise.all([p.waitForNavigation(),p.tap(`#maps button:nth-child(${map==='spiral'?2:3})`)]);await p.waitForFunction(()=>window.lk&&(lk.begin(),true))}else{check('menu pauses the game',w0);await shotMenu(p);await p.tap('#resume')}
const r=await p.evaluate(()=>{lk.hold(true);lk.build.show(false);const spots=lk.hall.spots.length;lk.fight.bank.oil=9999;const fit=lk.hall.spots.filter(s=>lk.fight.build(...s)).length;const h=lk.hero.position,a=[h.x,h.z],clear=Math.min(...lk.hall.solids.map(s=>Math.hypot(s.x-h.x,s.z-h.z)-s.r));let far=0;for(const k of ['KeyW','KeyA','KeyS','KeyD']){h.set(a[0],0,a[1]);lk.keys.add(k);lk.run(.5);lk.keys.delete(k);far=Math.max(far,Math.hypot(h.x-a[0],h.z-a[1]))}h.set(a[0],0,a[1]);
 lk.fight.start();lk.run(14);const out={fit,spots,clear,far,ways:new Set(lk.fight.alive().map(f=>f.route)).size,calls:lk.renderer.info.render.calls};return out});
check(map+': hero starts free and can walk',r.clear>=.6&&r.far>2,r.clear.toFixed(1)+', '+r.far.toFixed(1));check(map+': the preview\'s tower spots can all be built on',r.fit===r.spots,r.fit+' of '+r.spots);check(map+': monsters use every way',r.ways===ways,r.ways+' ('+r.calls+' pieces drawn)');
await p.waitForTimeout(150);await p.screenshot({path:`${shots}/map-${map}.png`});
const end=await p.evaluate(()=>{for(const t of lk.fight.towers)t.wait=1e9;lk.fight.towers.forEach(t=>t.wait=1e9);let t=0;while(lk.fight.lamp.hp===100&&t<120){lk.run(3);t+=3}return t});
check(map+': monsters reach the lantern',end<120,end+' s');
check(map+': no errors',!errs.length,errs.join(' | '))}));
await b.close();process.exit(bad)})();
function shotMenu(p){return p.screenshot({path:`${shots}/menu.png`})}
