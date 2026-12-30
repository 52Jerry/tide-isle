import * as THREE from './vendor/three.module.js';
import {ROUND_SHELLS,roundPhase,roundContext,roundTarget} from './coop-round-rules.mjs';
export function createCoopRoundWorld({scene,pickables,height,getReducedMotion}){
 const group=new THREE.Group();group.name='cooperative-seashell-round';group.visible=false;scene.add(group);pickables.push(group);
 const porcelain=new THREE.MeshStandardMaterial({color:0xd2e4ee,roughness:.42,metalness:.15}),ribMaterial=new THREE.MeshStandardMaterial({color:0x7e9fb6,roughness:.55});
 const shells=ROUND_SHELLS.map((p,i)=>{
  const g=new THREE.Group();g.position.set(p.x,height(p.x,p.z)+.06,p.z);g.userData.interaction='coop:shell:'+i;group.add(g);
  const body=new THREE.Group();body.position.y=.55;g.add(body);
  const shell=new THREE.Mesh(new THREE.SphereGeometry(.29,24,12,0,Math.PI),porcelain);shell.scale.set(1,.28,1.1);shell.rotation.x=Math.PI/3;body.add(shell);
  for(let j=0;j<7;j++){const angle=-Math.PI*.43+j*Math.PI*.86/6,points=[0,.45,.8,1].map(t=>new THREE.Vector3(Math.sin(angle)*.26*t,.06*Math.sin(t*Math.PI),Math.cos(angle)*.29*t));const rib=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),10,.009,4,false),ribMaterial);rib.rotation.x=Math.PI/3;body.add(rib);}
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.40,.018,6,32),new THREE.MeshBasicMaterial({color:0x8db8d4,transparent:true,opacity:.65}));ring.rotation.x=-Math.PI/2;g.add(ring);return{g,body};
 });
 let state=null,received=0;
 const time=()=>state?state.clock+Math.max(0,performance.now()-received):0;
 function sync(value){state={...value,clock:value.clock??0};received=performance.now();group.visible=Boolean(value.round)&&['ready','offline'].includes(value.status)&&value.round.status==='active';}
 return{sync,active:()=>state?.round?.status==='active',context:p=>roundContext(state,p,time()),target:p=>roundTarget(state,p,time()),canCollect(slot,p){return roundContext(state,p,time())?.id==='coop:shell:'+slot;},update(t){shells.forEach((s,i)=>{s.g.visible=Boolean(state?.round)&&!state.round.pickups.some(p=>p.slot===i);if(!getReducedMotion()){s.body.position.y=.55+Math.sin(t*1.5+i)*.055;s.body.rotation.y=t*.15+i;}});},snapshot:()=>state?{phase:roundPhase(state.round,time()),round:state.round?.id,count:state.round?.pickups.length??0}:null};
}
