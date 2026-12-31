// The debug panel: speed, how heavy a frame is, touch delay and network. On at first; the button remembers your choice.
export function makeDebug(renderer,count,$){
let on=true;try{on=localStorage.getItem('lk-debug')!=='off'}catch{}
let frames=0,time=0,worst=0,logic=0,draw=0,touch=null,touches=[],ping='…';
const show=()=>{$('debug').hidden=!on;$('debugBtn').setAttribute('aria-pressed',on)};show();
$('debugBtn').onclick=()=>{on=!on;try{localStorage.setItem('lk-debug',on?'on':'off')}catch{}show()};
addEventListener('pointerdown',e=>{touch??=e.timeStamp},true);
async function test(){if(on&&!document.hidden){const t=performance.now();try{await fetch('./index.html',{method:'HEAD',cache:'no-store'});ping=Math.round(performance.now()-t)+' ms'}catch{ping='no connection'}}setTimeout(test,5000)}test();
const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.round(n/1024)+' KB';
function report(){const r=renderer.info,net=navigator.connection,load=performance.getEntriesByType('navigation')[0],files=performance.getEntriesByType('resource').filter(f=>!f.name.includes('index.html')),mem=performance.memory,c=count();
 const slow=files.reduce((a,b)=>!a||b.duration>a.duration?b:a,null),wide=renderer.domElement;
 const fps=frames/time,rows=[
 ['SPEED'],['Frames per second',Math.round(fps)+(fps>=55?' smooth':fps>=30?' ok':' slow')],['Slowest frame',Math.round(worst*1000)+' ms'],['Game thinking',(logic/frames).toFixed(1)+' ms'],['Sending the picture',(draw/frames).toFixed(1)+' ms'],
 ['Touch to screen',touches.length?Math.round(touches.reduce((a,b)=>a+b)/touches.length)+' ms':'tap to measure'],
 ['WEIGHT'],['Pieces drawn',r.render.calls],['Triangles',Math.round(r.render.triangles/1000)+'k'],['Monsters · parts',c],['Picture size',wide.width+' × '+wide.height],['Shapes · textures',r.memory.geometries+' · '+r.memory.textures],...(mem?[['Memory',kb(mem.usedJSHeapSize)]]:[]),
 ['NETWORK'],['Reply time',ping],...(net?[['Connection',(net.effectiveType||'?')+(net.downlink?', '+net.downlink+' Mbps':'')]]:[]),['Loaded',files.length+' files, '+kb(files.reduce((a,f)=>a+(f.transferSize||0),load?.transferSize||0))],...(slow?[['Slowest file',slow.name.split('/').pop().split('?')[0].slice(0,18)+', '+Math.round(slow.duration)+' ms']]:[])];
 $('debug').replaceChildren(...rows.map(([a,b])=>{const d=document.createElement('div');if(b===undefined){d.className='head';d.textContent=a}else{const x=document.createElement('span'),y=document.createElement('b');x.textContent=a;y.textContent=b;d.append(x,y)}return d}))}
// call once per frame, right after drawing
return{frame(raw,a,b){if(touch!==null){touches.push(performance.now()-touch);if(touches.length>10)touches.shift();touch=null}
 frames++;time+=raw;worst=Math.max(worst,raw);logic+=a;draw+=b;if(time>=.5){if(on)report();frames=time=worst=logic=draw=0}}};
}
