require('fs').mkdirSync(__dirname+'/shots',{recursive:true});
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const TH=__dirname+'/../../node_modules/three';
(async()=>{const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-gl=swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.route('http://x/**',r=>{const u=new URL(r.request().url()).pathname;
 if(u==='/')return r.fulfill({contentType:'text/html',body:`<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><script type="module" src="/hero3d.js"></script>`});
 const f=u.startsWith('/three/')?path.join(TH,u.slice(7)):path.join(__dirname,u);r.fulfill({contentType:'text/javascript',body:fs.readFileSync(f)})});
await p.goto('http://x/');await p.waitForFunction('window.ready',null,{timeout:60000}).catch(()=>{console.log(errs);process.exit(1)});
const save=async(n,expr)=>{const d=await p.evaluate(expr);fs.writeFileSync(__dirname+'/shots/'+n+'.png',Buffer.from(d.split(',')[1],'base64'))};
const only=process.argv[2];
const jobs={};
for(let s=0;s<4;s++)for(const [n,yaw] of [['front',-.28],['side',1.12],['back',Math.PI+.28]])jobs[`look${s}${n}`]=`figure(${s},{pose:'stand'},${yaw},600,440,3.35,1.52)`;
const pal=[['#2f2647','#d9a545','#b25cff'],['#2a1f42','#e0ac4a','#ff4fa0'],['#363a48','#d08a3e','#ff8a2a'],['#163744','#a9d0dc','#35e0c8'],['#3a1c28','#e6ac62','#ff4038'],['#241e3c','#eec75e','#6fb8ff']];
pal.forEach(([body,trim,glow],i)=>{for(const f of[0,1])jobs[`bow${i}_${f}`]=`bowShot(${i},{fire:${!!f},body:'${body}',trim:'${trim}',glow:'${glow}'},660,460)`});
const tiers=[[1,{coat:'#9a8872',coat2:'#6f604f',trim:'#c3baa8',accent:'#b0a088',boot:'#66503c'},['#75634e','#bdb4a2','#d8d2c4']],
 [1,{coat:'#40784a',coat2:'#2a5034',trim:'#d3c88c',accent:'#6fe08a'},['#304c38','#b6c296','#6fe08a']],
 [2,{coat:'#2f55a0',coat2:'#1f3870',trim:'#d3def2',accent:'#55acff'},['#1f3660','#d3def2','#55acff']],
 [3,{coat:'#5a3288',coat2:'#3a1c60',trim:'#eab84c',accent:'#c977ff'},['#34204f','#eab84c','#c977ff']],
 [4,{coat:'#2a1f3c',coat2:'#181122',trim:'#ffbc3a',accent:'#ff5a22',boot:'#3a1a28'},['#1c1428','#ffbc3a','#ff6a22']]];
tiers.forEach(([lvl,colors,[body,trim,glow]],i)=>jobs[`tier${i}`]=`figure(0,{pose:'stand',tier:{lvl:${lvl},colors:${JSON.stringify(colors)}},bowOpt:{body:'${body}',trim:'${trim}',glow:'${glow}'}},-.25,576,720,4.0,1.45)`);
tiers.forEach(([lvl,colors,[body,trim,glow]],i)=>jobs[`tbow${i}`]=`bowShot(0,{fire:${i===4},body:'${body}',trim:'${trim}',glow:'${glow}'},660,460)`);
for(const [n,pose,yaw,extra] of [['idle','stand',.55],['run','run',1.25],['dodge','dodge',1.3],['c1','aim',1.15],['c2','bash',.8],['c3','rise',1.15],['big','kneel',1.15,',bow:2,bowOpt:{body:"#363a48",trim:"#d08a3e",glow:"#ff8a2a"}']])jobs[n]=`figure(0,{pose:'${pose}'${extra||''}},${yaw},760,540,3.15,1.22,true,.42)`;
jobs.fold=`fold(1080,928)`;
for(const [n,e] of Object.entries(jobs))if(!only||n.startsWith(only))await save(n,e);
console.log(errs.join('\n')||'ok');await b.close()})();
