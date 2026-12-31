// The minimap: the monsters' ways, towers, spikes, lantern, monsters and the hero. Redrawn ten times a second.
export function makeMinimap(hall,fight,hero,canvas){
const c=canvas.getContext('2d'),X=x=>(x+13)*10,Y=z=>(z+31)*10,[lx,lz]=hall.lantern;
const dot=(x,z,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(X(x),Y(z),r,0,7);c.fill()};
let wait=0,clock=0;
return dt=>{clock+=dt;if((wait-=dt)>0)return;wait=.1;
 c.clearRect(0,0,260,440);c.lineJoin=c.lineCap='round';
 for(const [col,w,dash] of [['#d9b894',30,[]],['#ff3f7e',4,[10,12]]])for(const R of hall.routes){c.beginPath();for(let d=0;d<=R.len;d+=.5){const q=R.get(d);c.lineTo(X(q.x),Y(q.z))}c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.lineDashOffset=-clock*40;c.stroke()}
 c.setLineDash([]);for(const R of hall.routes)dot(R.get(0).x,-28,16,'#c86bff');
 c.fillStyle='#8d86a8';c.fillRect(X(hall.spikes[0])-9,Y(hall.spikes[1])-9,18,18);
 dot(lx,lz,17,'#ffc247');c.fillStyle='#5cc8ff';for(const t of fight.towers)c.fillRect(X(t.x)-8,Y(t.z)-8,16,16);
 for(const f of fight.alive())dot(f.x,f.z,f.k>1.5?14:8,'#e0264f');
 // the hero is an arrow pointing where they face
 c.save();c.translate(X(hero.position.x),Y(hero.position.z));c.rotate(PI_-hero.rotation.y);c.beginPath();c.moveTo(0,-19);c.lineTo(13,14);c.lineTo(0,7);c.lineTo(-13,14);c.closePath();c.fillStyle='#2fd36b';c.strokeStyle='#fff';c.lineWidth=5;c.stroke();c.fill();c.restore()}
}
const PI_=Math.PI;
