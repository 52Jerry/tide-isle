import * as THREE from './vendor/three.module.js';
import {STAMPS} from './adventure-data.mjs?v=assets-v4312';
import {entranceAt} from './architecture-spec.mjs?v=assets-v4312';
export function createExpeditionMarkers({scene,pickables,height,reducedMotion=false,getReducedMotion=()=>reducedMotion}){
 let collected=new Set(),repeat=new Set(),guide=false,enabled=true,ready=null;
 const geometry=new THREE.CircleGeometry(.57,36),markers=STAMPS.map(stamp=>{
  const canvas=document.createElement('canvas');canvas.width=canvas.height=192;const c=canvas.getContext('2d');c.fillStyle='rgba(236,247,255,.94)';c.beginPath();c.arc(96,96,91,0,Math.PI*2);c.fill();c.strokeStyle='#5d8db4';c.lineWidth=3;c.beginPath();c.arc(96,96,84,0,Math.PI*2);c.stroke();c.save();c.translate(42,42);c.scale(4.5,4.5);c.strokeStyle='#356d9a';c.lineWidth=1.35;c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(stamp.icon));c.restore();
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;const material=new THREE.MeshBasicMaterial({map:texture,transparent:true,opacity:.84,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}),mesh=new THREE.Mesh(geometry,material);mesh.rotation.x=-Math.PI/2;mesh.position.set(stamp.target.x,height(stamp.target.x,stamp.target.z)+.038,stamp.target.z);mesh.name='wind-stamp-'+stamp.id;mesh.userData.interaction='stamp:'+stamp.id;mesh.renderOrder=2;scene.add(mesh);pickables.push(mesh);return{...stamp,mesh};
 });
 const readyRim=new THREE.Mesh(new THREE.RingGeometry(.524,.615,40),
  new THREE.MeshBasicMaterial({color:0x2972ab,transparent:true,opacity:.92,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));
 readyRim.name='wind-stamp-ready-rim';
 readyRim.rotation.x=-Math.PI/2;
 readyRim.renderOrder=3;
 readyRim.visible=false;
 scene.add(readyRim);
 const available=id=>STAMPS.some(s=>s.id===id)&&(!collected.has(id)||repeat.has(id));
 function refresh(){
  if(ready&&(!enabled||!available(ready.id))){ready.mesh.material.opacity=.84;ready=null;}
  for(const marker of markers)marker.mesh.visible=enabled&&available(marker.id);
  readyRim.visible=Boolean(ready?.mesh.visible);
 }
 function inReach(stamp,player){
  return Boolean(stamp&&available(stamp.id)&&Math.hypot(player.x-stamp.target.x,player.z-stamp.target.z)<2.15);
 }
 return {
  setState(state){collected=new Set(state.stamps);repeat=new Set(state.repeat);guide=!!state.guide;refresh();},
  available,guide:()=>guide,
  nearest(player){
   const id=entranceAt(player),marker=markers.find(point=>point.id===id);
   return inReach(marker,player)?marker:null;
  },
  canCollect(id,player){return entranceAt(player)===id&&inReach(STAMPS.find(stamp=>stamp.id===id),player);},
  setReadyStamp(id,player){
   // An entrance plate should only light up when its own action is available.
   const next=enabled&&id&&player&&entranceAt(player)===id?markers.find(marker=>marker.id===id):null;
   const marker=inReach(next,player)?next:null;
   if(marker===ready)return;
   if(ready)ready.mesh.material.opacity=.84;
   ready=marker;
   if(ready){
    ready.mesh.material.opacity=.98;
    readyRim.position.copy(ready.mesh.position);
    readyRim.position.y+=.004;
   }
   refresh();
  },
  collect(id){collected.add(id);repeat.delete(id);refresh();},
  update(time,visible=true){
   enabled=visible;refresh();
   const reduced=getReducedMotion();
   for(const marker of markers)if(marker.mesh.visible){
    marker.mesh.material.opacity=marker===ready ? .98 : reduced ? .84 : .8+Math.sin(time*1.5+marker.number)*.06;
   }
  }
 };
}
