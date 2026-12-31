// Join the meshes under one group into a single mesh per material. Fewer draw calls, same picture.
import * as T from 'three';

export function merge(root,keep=[],skip=()=>false){
 root.updateMatrixWorld(true);
 const inv=root.matrixWorld.clone().invert(),sets=new Map(),gone=[];
 (function walk(o){for(const k of o.children){if(keep.includes(k)||k.isMesh&&skip(k))continue;
  if(k.isMesh){if(!sets.has(k.material))sets.set(k.material,{ink:k.userData.ink,list:[]});sets.get(k.material).list.push(k);gone.push(k)}
  walk(k)}})(root);
 const made=[];
 for(const [material,{ink,list}] of sets){
  const pos=[],nor=[],uv=[],idx=[],col=material.vertexColors&&[];
  for(const m of list){const g=m.geometry.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld)),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,from=pos.length/3;
   for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i));uv.push(u?u.getX(i):0,u?u.getY(i):0)}
   if(col)col.push(...g.attributes.color.array);
   if(g.index)for(const i of g.index.array)idx.push(from+i);else for(let i=0;i<p.count;i++)idx.push(from+i)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(col)g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);
  const o=new T.Mesh(g,material);o.userData.ink=ink;made.push(o)}
 // lift out anything kept that sat under a merged mesh
 for(const k of gone)for(const c of [...k.children])if(!gone.includes(c))k.parent.attach(c);
 for(const k of gone)k.removeFromParent();
 if(made.length)root.add(...made);
}
