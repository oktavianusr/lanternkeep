const fs0=require('fs');fs0.mkdirSync(__dirname+'/shots',{recursive:true});process.chdir(__dirname+'/shots');
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const TH=__dirname+'/../../node_modules/three';
(async()=>{const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-gl=swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:600,height:640}});
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(path.join(TH,r.request().url().split('three@0.188.0/')[1]))}));
await p.addInitScript('window.hold=true');await p.goto('file://'+__dirname+'/../index.html');await p.waitForFunction('window.lk',null,{timeout:60000});
await p.evaluate('lk.calm()');await p.addStyleTag({content:'.bar,#gear,#stats{display:none!important}'});
const shot=async(n,code)=>{await p.evaluate('lk.calm();lk.face("calm");'+code+';for(let i=0;i<30;i++)lk.step(1/30);lk.draw()');fs.writeFileSync(n+'.jpg',await p.screenshot({type:'jpeg',quality:92}))};
await shot('s_front','lk.view(.3,.1,6.6)');await shot('s_side','lk.view(1.45,.1,6.6)');await shot('s_back','lk.view(2.65,.16,6.6)');
await shot('s_common','lk.setTier(false);lk.view(.55,.12,6.6)');
let i=0;for(const w of ['Drake wings','Raven plumes','Frost crystals','Moon moth'])await shot('w'+i++,`lk.setTier(true);lk.setWing('${w}');lk.view(2.5,.18,6.4)`);
const img=n=>'data:image/jpeg;base64,'+fs.readFileSync(n+'.jpg').toString('base64');
const card=(n,t,x,y,w,h)=>`<figure style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;margin:0;border:3px solid #e8b84a;border-radius:18px;overflow:hidden"><img src="${img(n)}" style="width:100%;height:100%;object-fit:cover"><figcaption style="position:absolute;left:10px;bottom:10px;background:#241c38;padding:4px 12px;border-radius:10px;font-size:18px">${t}</figcaption></figure>`;
const s=await b.newPage({viewport:{width:1440,height:1080},deviceScaleFactor:2});
await s.setContent(`<body style="margin:0;width:1440px;height:1080px;background:#241c38;color:#f4efe4;font-family:system-ui,sans-serif;position:relative"><h1 style="position:absolute;left:40px;top:14px;margin:0;color:#ffd77a;font-size:38px">5 · Drake Hunter, new style</h1><p style="position:absolute;left:40px;top:66px;margin:0;font-size:18px;color:#cfc6e4">Soft face, gold-trimmed hood and long robe, swappable back wings, black dragon flames on the legendary crossbow and cape.</p>`
+card('s_front','Legendary, front',30,106,330,470)+card('s_side','Side',380,106,330,470)+card('s_back','Back',730,106,330,470)+card('s_common','Common: no flames',1080,106,330,470)
+['Drake wings','Raven plumes','Frost crystals','Moon moth'].map((t,i)=>card('w'+i,t,30+i*350,600,330,450)).join(''));
fs.writeFileSync('style.png',await s.screenshot());await b.close()})();
