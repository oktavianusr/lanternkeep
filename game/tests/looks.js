// The graphics switch: the game opens in the old look, the menu changes it, the choice is remembered, and every map plays in both.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const root=path.join(__dirname,'..'),three=path.join(__dirname,'../../node_modules/three'),shots=path.join(__dirname,'shots');
(async()=>{fs.mkdirSync(shots,{recursive:true});let bad=0;const check=(name,ok,info='')=>{console.log(ok?'ok  ':'FAIL',name,info);if(!ok)bad=1};
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const js=f=>({body:fs.readFileSync(f),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});
const c=await b.newContext({viewport:{width:884,height:780},hasTouch:true}),p=await c.newPage(),errs=[];p.setDefaultTimeout(90000);
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>/error|warning/.test(m.type())&&/THREE|shader/i.test(m.text())&&errs.push(m.text().slice(0,200)));
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill(js(path.join(three,r.request().url().split('three@0.188.0/')[1]))));
await p.route('https://fonts.**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.route('http://lk.test/**',r=>{const f=new URL(r.request().url()).pathname.slice(1)||'index.html';r.fulfill(f.endsWith('.js')?js(path.join(root,f)):{body:fs.readFileSync(path.join(root,f)),contentType:'text/html'})});
let asked=[];p.on('request',r=>asked.push(r.url()));
const ready=()=>p.waitForFunction(()=>window.lk&&(lk.begin(),true)),chosen=()=>p.evaluate(()=>[...document.querySelectorAll('#looks button')].find(b=>b.getAttribute('aria-pressed')==='true').textContent);
const painted=()=>p.evaluate(()=>{let n=0;lk.scene.traverse(o=>{if(o.material?.isMeshToonMaterial)n++});return n===0});
await p.goto('http://lk.test/');await ready();
check('opens in the old look',await chosen()==='Old'&&!await painted());
await p.tap('#menuBtn');await p.waitForTimeout(500);const f0=await p.evaluate(()=>lk.renderer.info.render.frame);await p.waitForTimeout(500);
check('a paused picture is not drawn again',await p.evaluate(()=>lk.renderer.info.render.frame)===f0);
asked=[];await Promise.all([p.waitForNavigation(),p.tap('#looks button:nth-child(2)')]);await ready();
check('the menu changes it to the new look',await chosen()==='New'&&await painted());
check('the old look is not loaded then',!asked.some(u=>u.includes('look-old')));
await p.reload();await ready();check('the choice is remembered',await chosen()==='New');
for(const look of ['new','old'])for(const map of ['','#spiral','#two-paths']){
 await p.evaluate(l=>localStorage.setItem('lk-look',l),look);await p.goto('about:blank');await p.goto('http://lk.test/'+map);await ready();
 const r=await p.evaluate(()=>{lk.hold(true);lk.build.show(false);lk.fight.bank.oil=9999;lk.hall.spots.forEach((s,i)=>lk.fight.build(['bolt','frost','cannon','tar','bell'][i%5],...s.slice(1)));const seen=new Set();
  for(let k=0;k<9;k++){const m=lk.hall.monster(k);m.position.set(-9+k*2.2,0,9);lk.scene.add(m);seen.add(m.children.length>0)}lk.run(.2);const i=lk.renderer.info.render,o={calls:i.calls,tris:i.triangles,all:seen.size===1&&seen.has(true)};lk.fight.start();lk.run(10);return o});
 check(`${look} look ${map||'#winding'}: towers, monsters and a wave`,r.all,`${r.calls} pieces, ${Math.round(r.tris/1000)}k triangles`);
 if(!map)await p.screenshot({path:`${shots}/look-${look}.png`})}
check('no errors',!errs.length,errs.join(' | '));
await b.close();process.exit(bad)})();
