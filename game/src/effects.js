// Flames, sparks, stars and the dragon head, copied from ../../hero/index.html.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export function makeEffects(scene){
const V=(x,y,z)=>new T.Vector3(x,y,z),PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a);
const flameU={t:{value:0}},fx=[];
const noise=`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
const fireColour=`vec3 rim=mix(vec3(.95,.62,1.),vec3(.45,.07,.86),smoothstep(0.,.13,d));vec3 col=mix(rim,vec3(.035,.0,.075),smoothstep(.11,.34,d));`;
const flameGeo=new T.PlaneGeometry(1,1);flameGeo.translate(0,.4,0);
function flameMat(seed){return new T.ShaderMaterial({uniforms:{t:flameU.t,seed:{value:seed},a:{value:1}},transparent:true,depthWrite:false,
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float t,seed,a;varying vec2 u;${noise}
 void main(){float y=u.y,x=(u.x-.5)*2.;float k=n(vec2(x*2.2+seed,y*3.-t*3.2))*.65+n(vec2(x*5.+seed*2.,y*7.-t*5.5))*.35;x+=(k-.5)*1.5*y+sin(y*8.-t*7.+seed)*.24*y;
  float w=sin(clamp(y*1.15+.05,0.,1.)*3.14159)*(1.-y*.55)*.8;float d=w-abs(x)+(k-.56)*(.35+1.7*y);if(d<0.)discard;${fireColour}
  gl_FragColor=vec4(col,a*smoothstep(0.,.05,d)*(1.-smoothstep(.62,1.,y))*.95);}`})}
function add(m,o){scene.add(m);fx.push({m,...o})}
function burstFlame(p,w,h,vel,life,grow=0){const m=new T.Mesh(flameGeo,flameMat(rnd(0,50)));m.position.copy(p);m.scale.set(w,h,1);m.renderOrder=4;add(m,{v:vel,l:life,L:life,bill:true,grow})}
function shards(p,n,col,sp){for(let i=0;i<n;i++){const m=new T.Mesh(new T.OctahedronGeometry(.06),new T.MeshBasicMaterial({color:col,transparent:true}));m.position.copy(p);m.scale.set(.45,2.6,.45);const v=V(rnd(-1,1),rnd(-.3,1),rnd(-1,.5)).normalize().multiplyScalar(rnd(.5,1)*sp);m.quaternion.setFromUnitVectors(V(0,1,0),v.clone().normalize());add(m,{v,l:.45,L:.45,g:3,fade:true})}}
function star(p,size,col,spikes,life){const s=new T.Shape();for(let i=0;i<=spikes*2;i++){const a=i/(spikes*2)*PI*2,r=i%2?.16:(i%4?.7:1);s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
 const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:col,transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide}));m.position.copy(p);m.renderOrder=6;add(m,{l:life,L:life,star:size,spin:rnd(0,3)})}
function shockRing(p,r){const m=new T.Mesh(new T.RingGeometry(.82,1,11,1),new T.MeshBasicMaterial({color:'#8a2be2',transparent:true,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(p.x,.03,p.z);add(m,{l:.5,L:.5,ring:r})}

function dragonHead(){const g=new T.Group(),skin=new T.MeshBasicMaterial({color:'#17052a'}),edge=new T.MeshBasicMaterial({color:'#8d2fe0',side:T.BackSide}),eye=new T.MeshBasicMaterial({color:'#ffc4ff'}),tooth=new T.MeshBasicMaterial({color:'#f4eaff'});
 const part=(geo,m,x,y,z,rx=0,glow=true)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.x=rx;if(glow){const e=new T.Mesh(geo,edge);e.scale.setScalar(1.12);o.add(e)}g.add(o);return o};
 part(new RoundedBoxGeometry(.4,.24,.34,4,.1),skin,0,.08,.12);part(new RoundedBoxGeometry(.28,.13,.38,4,.06),skin,0,.09,.42,-.1);part(new RoundedBoxGeometry(.26,.08,.46,3,.04),skin,0,-.15,.34,.34);
 for(const s of[-1,1]){part(new T.OctahedronGeometry(.05),eye,s*.2,.14,.3,0,false);for(const [y,z,len] of[[.26,-.04,.5],[.1,-.08,.34]]){const h=part(new T.ConeGeometry(.07,len,8),skin,s*.17,y,z,-1.3);h.rotation.z=-s*.35}for(const z of[.38,.5,.58])part(new T.ConeGeometry(.022,.09,6),tooth,s*.11,-.0,z,PI,false);part(new T.ConeGeometry(.028,.12,6),tooth,s*.09,-.1,.52,0,false)}
 return g}
function drop(e){scene.remove(e.m);e.m.traverse(o=>{if(o.isMesh){if(o.geometry!==flameGeo)o.geometry.dispose();o.material.dispose()}})}
function update(dt,camera){flameU.t.value+=dt;
 for(let i=fx.length-1;i>=0;i--){const e=fx[i];e.l-=dt;const k=1-Math.max(0,e.l)/(e.L||1);
  if(e.v){if(e.g)e.v.y-=e.g*dt;e.m.position.addScaledVector(e.v,dt)}
  if(e.bill){e.m.quaternion.copy(camera.quaternion);e.m.material.uniforms.a.value=Math.min(1,e.l/e.L*1.6);if(e.grow)e.m.scale.multiplyScalar(1+e.grow*dt)}
  if(e.ring){e.m.scale.setScalar(.1+k*e.ring);e.m.material.opacity=1-k}
  if(e.star){e.m.quaternion.copy(camera.quaternion);e.m.rotateZ(e.spin+k*.6);e.m.scale.setScalar(e.star*(.35+k*.65));e.m.material.opacity=1-k*k}
  if(e.spinY){e.m.rotation.z+=e.spinY*dt;e.m.material.opacity=1-k}
  if(e.fade)e.m.material.opacity=1-k;
  if(e.tick)e.tick(dt,e);
  if(e.l<=0){drop(e);fx.splice(i,1)}}}
const clear=()=>{for(const e of fx)drop(e);fx.length=0};
return{add,burstFlame,shards,star,shockRing,dragonHead,update,clear};
}
