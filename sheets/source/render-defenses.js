// Draws every defense into img/, then saves sheets 10 to 15 and 18 from defenses.html. Run: node sheets/source/render-defenses.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{DEFENSES}=require('./defenses.js');
const TH=path.join(__dirname,'../../node_modules/three'),OUT=path.join(__dirname,'img');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.route('http://x/**',r=>{const u=new URL(r.request().url()).pathname;
 if(u==='/')return r.fulfill({contentType:'text/html',body:'<link rel="icon" href="data:,"><body><script type="importmap">{"imports":{"three":"/three/build/three.module.js"}}</script><script type="module" src="/defenses3d.js"></script>'});
 r.fulfill({contentType:'text/javascript',body:fs.readFileSync(u.startsWith('/three/')?path.join(TH,u.slice(7)):path.join(__dirname,u))})});
await p.goto('http://x/');await p.waitForFunction('window.ready',null,{timeout:60000}).catch(()=>{});
if(!errs.length)for(const d of DEFENSES)for(let k=0;k<4;k++)fs.writeFileSync(`${OUT}/${d.id}${k}.webp`,Buffer.from((await p.evaluate(async([i,k])=>{const m=new Image();m.src=shot(i,k);await m.decode();const c=document.createElement('canvas');c.width=560;c.height=525;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(m,0,0,560,525);return c.toDataURL('image/webp',.88)},[d.id,k])).split(',')[1],'base64'));
const q=await b.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:2});q.on('pageerror',e=>errs.push(e.message));await q.goto('file://'+path.join(__dirname,'defenses.html'));await q.evaluate(()=>document.fonts.ready);await q.waitForTimeout(400);
for(const [id,n] of [['overview','10-defenses'],['sheet11','11-tar-pot-boar-gate'],['sheet12','12-storm-bell-mimic-chest'],['sheet13','13-dragon-bellows-ember-lens'],['sheet14','14-war-drum-moth-roost'],['teams','15-defense-combos-and-prices'],['sheet18','18-clockwork-knight']])await q.locator('#'+id).screenshot({path:path.join(__dirname,'..',n+'.jpg'),type:'jpeg',quality:86});

console.log(errs.join('\n')||'ok');await b.close();process.exit(errs.length?1:0)})();
