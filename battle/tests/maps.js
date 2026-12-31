const fs0=require('fs');fs0.mkdirSync(__dirname+'/shots',{recursive:true});process.chdir(__dirname+'/shots');
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:844,height:390}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>(m.type()==='error'||m.type()==='warning')&&!m.text().includes('GPU stall')&&errs.push(m.text()));
await p.route('https://cdn.jsdelivr.net/**',r=>{const f=r.request().url().split('/').pop();r.fulfill({body:fs.readFileSync(__dirname+'/../../node_modules/three/build/'+f),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}})});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(8000);console.log(errs);
for(const[n,i]of[['Spiral',1],['Two paths',2],['Winding',0]]){await p.getByRole('button',{name:n}).click();await p.waitForTimeout(6000);await p.screenshot({path:`m${i}.png`});await p.getByRole('button',{name:'From above'}).click();await p.waitForTimeout(5000);await p.screenshot({path:`m${i}top.png`});console.log(n,await p.textContent('#hud'),errs)}
await b.close()})();
