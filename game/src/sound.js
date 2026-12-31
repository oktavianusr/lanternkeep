// The sounds. Browsers allow sound only after a tap, so begin() is called by "Tap to start". The files are in ../sounds/.
// how many takes, how loud, and the shortest time between two of the same kind in seconds, so a crowd doesn't turn into noise
const KINDS={shot:[4,.8,.05],sweep:[3,.5,.05],rise:[3,.55,.05],blast:[1,.9,.5],dodge:[3,.35,.1],hurt:[3,.65,.3],
 hit:[1,.75,.06],defeat:[4,.4,.09],warn:[3,.45,.25],lantern:[3,.45,.3],wave:[1,.6,1]},HALL=.7;

export function makeSound($){
let on=true;try{on=localStorage.getItem('lk-sound')!=='off'}catch{}
const played={},last={},takes={};let ctx=null,out=null;
const file=name=>fetch('./sounds/'+name).then(r=>r.arrayBuffer());
const files=Object.entries(KINDS).flatMap(([k,[n]])=>Array.from({length:n},(_,i)=>[k,file(k+'-'+(i+1)+'.mp3')])),hall=file('hall.ogg');
for(const f of [...files.map(f=>f[1]),hall])f.catch(()=>{}); // no connection: the game plays on without that sound
function source(buffer,loud,rate=1){const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buffer;s.playbackRate.value=rate;g.gain.value=loud;s.connect(g).connect(out);s.start();return s}
function begin(){if(ctx)return;ctx=new AudioContext();out=ctx.createGain();out.gain.value=on?1:0;
 // holds the loudest moments down when many sounds land together
 out.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
 for(const [k,f] of files)f.then(b=>ctx.decodeAudioData(b)).then(b=>(takes[k]??=[]).push(b)).catch(()=>{});
 hall.then(b=>ctx.decodeAudioData(b)).then(b=>{source(b,HALL).loop=true}).catch(()=>{})}
// another take than last time, and a slightly different pitch
function play(k){const now=performance.now()/1000,[,loud,gap]=KINDS[k],l=last[k];if(l&&now-l.at<gap)return;
 const all=takes[k]||[];let i=Math.floor(Math.random()*all.length);if(l&&i===l.i&&all.length>1)i=(i+1)%all.length;
 last[k]={at:now,i};played[k]=(played[k]||0)+1;if(all[i]&&on&&ctx.state==='running')source(all[i],loud,.93+Math.random()*.14)}
const show=()=>$('soundBtn').setAttribute('aria-pressed',on);show();
$('soundBtn').onclick=()=>{on=!on;try{localStorage.setItem('lk-sound',on?'on':'off')}catch{}if(out)out.gain.value=on?1:0;show()};
// quiet while the game is not on screen
document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():ctx.resume()});
return{begin,play,
 // for the tests
 played,kinds:KINDS,state:()=>({on,running:ctx?.state==='running',loud:out?.gain.value,ready:Object.fromEntries(Object.entries(takes).map(([k,t])=>[k,t.length]))})};
}
