// Draws the monsters into img/, then saves their sheet from monsters.html. Run: node sheets/source/render-monsters.js [monster ids to redraw]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{MONSTERS}=require('./monsters.js');
const TH=path.join(__dirname,'../../node_modules/three'),GAME=path.join(__dirname,'../../game/src'),OUT=path.join(__dirname,'img'),SHOTS=path.join(__dirname,'shots');fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(SHOTS,{recursive:true});
const only=process.argv.slice(2),LINE=[3800,520];
// the painted look keeps these pieces to itself; opened here so the game's file stays as it is
const INNER='\nexport{put,horn,block,ball,cyl,tor,spin,stone,wood,gold,iron,steel,bone,flesh,leather,glow,soft,paint,capT,shieldT,stoneT,GREYS,E};';
(async()=>{const b=await chromium.launch({args:process.platform==='darwin'?['--use-angle=metal','--ignore-gpu-blocklist','--enable-gpu']:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage(),errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.route('http://x/**',r=>{const u=new URL(r.request().url()).pathname;
 if(u==='/')return r.fulfill({contentType:'text/html',body:`<link rel="icon" href="data:,"><body><script>window.LK_LOOK='new'</script><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><script type="module" src="/monsters-painted3d.js"></script>`});
 r.fulfill({contentType:'text/javascript',body:['/look.js','/merge.js','/style.js'].includes(u)?fs.readFileSync(path.join(GAME,u),'utf8')+(u==='/look.js'?INNER:''):fs.readFileSync(u.startsWith('/three/')?path.join(TH,u.slice(7)):path.join(__dirname,u))})});
await p.goto('http://x/');await p.waitForFunction('window.ready',null,{timeout:20000}).catch(()=>errs.push('models did not load'));
const save=async(name,code,w,h)=>fs.writeFileSync(`${OUT}/${name}.webp`,Buffer.from((await p.evaluate(async([code,w,h])=>{const m=new Image();m.src=eval(code);await m.decode();const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(m,0,0,w,h);return c.toDataURL('image/webp',.9)},[code,w,h])).split(',')[1],'base64'));
if(!errs.length){for(const m of MONSTERS)if(!only.length||only.includes(m.id))for(const k of[0,1])await save(m.id+k,`shot('${m.id}',${k})`,560,525);await save('monsters-lineup',`lineup(${JSON.stringify([['mushroom',2.8],...MONSTERS.map(m=>[m.id,m.room])])},${LINE})`,...LINE)}
// the sheet, and the page at phone width and at the unfolded Fold's width: nothing may stick out
await Promise.all([[2100,1.6],[884,1],[360,1]].map(async([w,k])=>{const q=await b.newPage({viewport:{width:w,height:1000},deviceScaleFactor:k});q.on('pageerror',e=>errs.push(e.message));await q.goto('file://'+path.join(__dirname,'monsters.html'));await q.evaluate(()=>document.fonts.ready);await q.waitForTimeout(400);
 const over=await q.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(over>0)errs.push(`${w}px wide: ${over}px sticks out`);
 await q.locator('#sheet').screenshot({path:w===2100?path.join(__dirname,'../monsters/17-monsters.jpg'):`${SHOTS}/monsters-${w}.jpg`,type:'jpeg',quality:86})}));
console.log(errs.join('\n')||'ok');await b.close();process.exit(errs.length?1:0)})();
