// Draws what is in the game now, in both looks: one line of monsters, one of towers, and the pieces no other sheet shows.
// Run: node sheets/source/render-game.js, then node sheets/source/make-pages.js.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'../..'),IMG=path.join(__dirname,'img');
const page=look=>`<link rel="icon" href="data:,"><body><script>window.LK_LOOK='${look}'</script><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><script type="module">
import * as T from 'three';import {makeHall} from '/hall.js';
const hall=makeHall(0),R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
const get={monster:k=>hall.monster(k),tower:k=>{const g=hall.place(k,0,0,1,0,0).group;g.removeFromParent();return g}};
window.draw=(kind,list,w,h,span,bg)=>{const s=new T.Scene();if(bg)s.background=new T.Color(bg);s.add(new T.HemisphereLight(0xe6e0ff,0x6a5070,2.1));const d=new T.DirectionalLight(0xfff0dc,2.4);d.position.set(-3,6,6);s.add(d);
 let x=0;const g=new T.Group();s.add(g);for(const [k,room,y=0] of list){const m=get[kind](k);const q=new T.Group();q.add(m);m.position.y+=y;q.position.x=x+room/2;q.rotation.y=-.35;x+=room;g.add(q);const o=new T.Mesh(new T.CircleGeometry(room*.36,32).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x140a22,transparent:true,opacity:.3,depthWrite:false}));o.position.set(q.position.x,-.01,0);g.add(o)}g.position.x=-x/2;
 const v=span||x+1,cam=new T.PerspectiveCamera(14,w/h,.1,400),dist=v/2/Math.tan(7*Math.PI/180)/(w/h);cam.position.set(0,1.6+dist*.2,dist);cam.lookAt(0,list.length>1?1.75:1.6,0);R.setSize(w,h,false);R.render(s,cam);R.render(s,cam);return R.domElement.toDataURL(bg?'image/jpeg':'image/webp',.9)};window.ready=1</script>`;
const M=[[0,2.6],[1,2.6],[2,4.8],[3,3],[4,3.4],[5,3],[6,3],[7,3.4,1],[8,3.2,.7]],TW=['bolt','frost','cannon','spikes','tar','bell','gate'].map(k=>[k,k==='gate'?4.6:k==='bell'?4:3.4]);
(async()=>{const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-gl=angle','--ignore-gpu-blocklist']}),errs=[];
await Promise.all(['old','new'].map(async look=>{const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.route('http://x/**',r=>{const u=new URL(r.request().url()).pathname;if(u==='/')return r.fulfill({contentType:'text/html',body:page(look)});r.fulfill({contentType:'text/javascript',body:fs.readFileSync(u.startsWith('/three/')?path.join(ROOT,'node_modules',u):path.join(ROOT,'game/src',u))})});
 await p.goto('http://x/');await p.waitForFunction('window.ready',null,{timeout:30000}).catch(()=>errs.push(look+' did not load'));if(errs.length)return;
 const save=async(file,...a)=>fs.writeFileSync(file,Buffer.from((await p.evaluate(a=>draw(...a),a)).split(',')[1],'base64'));
 await save(path.join(__dirname,`../monsters/in-the-game-${look}.jpg`),'monster',M,2200,560,0,'#33264f');await save(path.join(__dirname,`../towers/in-the-game-${look}.jpg`),'tower',TW,2200,560,0,'#33264f');
 for(const [i,n] of ['mushroom-small','mushroom-medium','mushroom-big'].entries())await save(`${IMG}/${n}-${look}.webp`,'monster',[[i,2.6]],560,525,i===2?6.4:3.6);
 for(const k of ['bolt','frost','cannon','spikes'])await save(`${IMG}/${k}-${look}.webp`,'tower',[[k,3]],560,525,5.4)}));
console.log(errs.join('\n')||'ok');await b.close();process.exit(errs.length?1:0)})();
