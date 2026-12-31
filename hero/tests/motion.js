const fs0=require('fs');fs0.mkdirSync(__dirname+'/shots',{recursive:true});process.chdir(__dirname+'/shots');
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const TH=__dirname+'/../../node_modules/three';
(async()=>{const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-gl=swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:884,height:768}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(path.join(TH,r.request().url().split('three@0.188.0/')[1]))}));
await p.addInitScript('window.hold=true');await p.goto('file://'+__dirname+'/../index.html');await p.waitForFunction('window.lk',null,{timeout:60000}).catch(()=>{console.log(errs);process.exit(1)});
const go=async(n,code)=>{await p.evaluate(code);await p.screenshot({path:n+'.png'})};
const run=s=>`for(let i=0;i<${Math.round(s*60)};i++)lk.step(1/60);lk.draw()`;
await p.evaluate(`lk.calm();lk.view(.35,.1,5.6);${run(1)}`);
for(let i=0;i<8;i++)await go('m'+i,run(.35));
await p.evaluate(`lk.idle('look')`);for(let i=0;i<8;i++)await go('m'+(8+i),run(.38));
await p.evaluate(`lk.calm();${run(1)};lk.view(1.1,.16,6);document.getElementById('a2').click()`);for(let i=0;i<8;i++)await go('m'+(16+i),run(.2));
console.log(JSON.stringify(await p.evaluate(()=>{lk.calm();for(let i=0;i<60;i++)lk.step(1/60);lk.draw();const n=lk.renderer.info.render;
 let mx=0;const prev=new Map();for(let f=0;f<1200;f++){lk.step(1/60);lk.hero.updateMatrixWorld();lk.hero.traverse(o=>{if(!o.isMesh)return;const e=o.matrixWorld.elements,q=prev.get(o);if(q)mx=Math.max(mx,Math.hypot(e[12]-q[0],e[13]-q[1],e[14]-q[2]));prev.set(o,[e[12],e[13],e[14]])})}
 return {pieces:n.calls,triangles:n.triangles,biggestJumpPerFrame:+mx.toFixed(3)}})));
console.log(errs.join('\n')||'ok');await b.close()})();
