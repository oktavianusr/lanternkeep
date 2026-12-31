// Draws every defense in the painted look into img/, then saves sheets 10 to 15 and 18 from defenses.html, and sheet 20 (flat and painted side by side).
// Run: node sheets/source/render-defenses.js. Add `flat` to redraw the old flat pictures into img/flat/ instead: they are kept only as a reference.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{DEFENSES}=require('./defenses.js');
const ROOT=path.join(__dirname,'../..'),flat=process.argv[2]==='flat',IMG=path.join(__dirname,'img'),OUT=flat?path.join(IMG,'flat'):IMG;fs.mkdirSync(OUT,{recursive:true});
// the game's own painted pieces, opened up for this page only
const OPEN='\nexport{put,block,cyl,ball,tor,spin,E,grp,horn,rivets,stones,plinth,stone,wood,gold,iron,steel,bone,flesh,leather,glow,soft,shiny,tint,paint,emblem,shieldT,slateT,pick};';
(async()=>{const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage(),errs=[];
const watch=q=>{q.on('pageerror',e=>errs.push(e.message));q.on('console',m=>{if(m.type()==='error')errs.push(m.text())})};watch(p);
await p.route('http://x/**',r=>{const u=new URL(r.request().url()).pathname;
 if(u==='/')return r.fulfill({contentType:'text/html',body:`<link rel="icon" href="data:,"><body><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><script type="module" src="/${flat?'defenses3d':'defenses-painted3d'}.js"></script>`});
 const f=u.startsWith('/three/')?path.join(ROOT,'node_modules',u):['/look.js','/merge.js'].includes(u)?path.join(ROOT,'game/src',u):path.join(__dirname,u);r.fulfill({contentType:'text/javascript',body:fs.readFileSync(f,'utf8')+(u==='/look.js'?OPEN:'')})});
await p.goto('http://x/');await p.waitForFunction('window.ready',null,{timeout:30000}).catch(()=>{});
if(!errs.length)for(const d of DEFENSES)for(let k=0;k<4;k++)fs.writeFileSync(`${OUT}/${d.id}${k}.webp`,Buffer.from((await p.evaluate(async([i,k])=>{const m=new Image();m.src=[shot(i,k)].flat()[0];await m.decode();const c=document.createElement('canvas');c.width=560;c.height=525;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(m,0,0,560,525);return c.toDataURL('image/webp',.9)},[d.id,k])).split(',')[1],'base64'));
if(!errs.length&&!flat){const pages=await chromium.launch(),save=async(url,list,scale=2)=>{const q=await pages.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:scale});watch(q);await q.goto('file://'+path.join(__dirname,url));await q.evaluate(()=>document.fonts.ready);await q.waitForTimeout(400);for(const [id,n] of list)await q.locator(id).screenshot({path:path.join(__dirname,'..',n+'.jpg'),type:'jpeg',quality:86})};
 await save('defenses.html',[['#overview','10-defenses'],['#sheet11','11-tar-pot-boar-gate'],['#sheet12','12-storm-bell-mimic-chest'],['#sheet13','13-dragon-bellows-ember-lens'],['#sheet14','14-war-drum-moth-roost'],['#teams','15-defense-combos-and-prices'],['#sheet18','18-clockwork-knight']]);
 await save('defenses-flat.html',[['body','20-painted-defenses']],1.6);await pages.close()}
console.log(errs.join('\n')||'ok');await b.close();process.exit(errs.length?1:0)})();
