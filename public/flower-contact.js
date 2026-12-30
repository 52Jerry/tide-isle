import * as THREE from './vendor/three.module.js';
import {BREEZE_DIRECTION,breezeStrength} from './coastal-breeze.mjs';

const BREEZE_HZ=30;
const BREEZE_RANGE=10;
const BREEZE_FULL_RANGE=6;
const BREEZE_TILT=.08;

// Rotate complete flowers about their soil anchors. Original matrices stay
// immutable, so repeated contact cannot drift or detach petals from their stem.
export function createFlowerContact({flowers,stems,hearts,leaflets,petals}){
 const states=flowers.map((f,i)=>{
  const parts=[[stems,i],[hearts,i],[leaflets,i*2],[leaflets,i*2+1],...Array.from({length:6},(_,p)=>[petals[f.color],f.firstPetal+p])].map(([mesh,index])=>{const rest=new THREE.Matrix4();mesh.getMatrixAt(index,rest);return{mesh,index,rest};});
  return{...f,parts,bx:0,bz:0,vx:0,vz:0,breeze:0,appliedX:0,appliedZ:0};
 });
 const axis=new THREE.Vector3(),rotation=new THREE.Quaternion(),pivot=new THREE.Matrix4(),matrix=new THREE.Matrix4(),dirty=new Set();
 let active=0,uploads=0,maxBend=0,lastBreezeTick=-1;
 function spring(s,key,velocity,target,rate,dt){const delta=s[key]-target,j=s[velocity]+rate*delta,decay=Math.exp(-rate*dt);s[key]=target+(delta+j*dt)*decay;s[velocity]=(s[velocity]-rate*j*dt)*decay;}
 return{
  update(dt,visitors=[],paused=false,reduced=false,decorativeTime){
   if(paused||!Number.isFinite(dt)||dt<=0)return active;
   dt=Math.min(dt,.1);dirty.clear();active=0;maxBend=0;
   const local=visitors[0];
   const breezeTick=!reduced&&Number.isFinite(decorativeTime)?Math.floor(decorativeTime*BREEZE_HZ):-1;
   const sampleBreeze=breezeTick>=0&&breezeTick!==lastBreezeTick;
   lastBreezeTick=breezeTick;
   for(const s of states){
    let tx=0,tz=0,nearest=.85;
    for(const visitor of visitors){if(!Number.isFinite(visitor?.x)||!Number.isFinite(visitor?.z))continue;const dx=s.x-visitor.x,dz=s.z-visitor.z,distance=Math.hypot(dx,dz);if(distance>=nearest)continue;nearest=distance;
     // A pressed flower retains its lean until the visitor clears its crown.
     // Otherwise crossing the root flips its target through the visitor's feet.
     const length=Math.hypot(s.bx,s.bz),held=distance<.55&&length>.1,radial=distance>.04&&!held,ux=radial?dx/distance:length>1e-5?s.bx/length:1,uz=radial?dz/distance:length>1e-5?s.bz/length:0;
     const t=Math.max(0,Math.min(1,(.85-distance)/.5)),angle=.85*t*t*(3-2*t);tx=ux*angle;tz=uz*angle;
    }
    const beforeX=s.bx,beforeZ=s.bz;
    if(reduced){s.bx=tx===0?0:Math.abs(tx-beforeX)<1e-12?beforeX:tx;s.bz=tz===0?0:Math.abs(tz-beforeZ)<1e-12?beforeZ:tz;s.vx=s.vz=0;}else{const rate=nearest<.85?11:6;spring(s,'bx','vx',tx,rate,dt);spring(s,'bz','vz',tz,rate,dt);}
    if(!tx&&!tz&&Math.hypot(s.bx,s.bz,s.vx,s.vz)<1e-5)s.bx=s.bz=s.vx=s.vz=0;
    const bend=Math.hypot(s.bx,s.bz);if(bend>1e-4)active++;maxBend=Math.max(maxBend,bend);
    if(sampleBreeze){
     const distance=local?Math.hypot(s.x-local.x,s.z-local.z):Infinity;
     const fade=Number.isFinite(distance)?1-THREE.MathUtils.smoothstep(distance,BREEZE_FULL_RANGE,BREEZE_RANGE):0;
     s.breeze=fade?BREEZE_TILT*fade*breezeStrength(s.x,s.z,breezeTick/BREEZE_HZ):0;
    }
    // Nearby flowers share the grass breeze, including their petals and
    // centers. A visitor brushing the flower still controls the main lean.
    const ambient=s.breeze*(1-Math.min(1,bend/.18));
    const leanX=s.bx+BREEZE_DIRECTION.x*ambient,leanZ=s.bz+BREEZE_DIRECTION.z*ambient;
    if(leanX===s.appliedX&&leanZ===s.appliedZ)continue;
    s.appliedX=leanX;s.appliedZ=leanZ;
    const angle=Math.hypot(leanX,leanZ);
    if(angle){axis.set(leanZ/angle,0,-leanX/angle);rotation.setFromAxisAngle(axis,angle);}else rotation.identity();
    pivot.makeRotationFromQuaternion(rotation);axis.set(s.x,s.root,s.z);axis.applyQuaternion(rotation);pivot.setPosition(s.x-axis.x,s.root-axis.y,s.z-axis.z);
    for(const part of s.parts){matrix.multiplyMatrices(pivot,part.rest);part.mesh.setMatrixAt(part.index,matrix);dirty.add(part.mesh);}
   }
   for(const mesh of dirty){mesh.instanceMatrix.needsUpdate=true;uploads++;}
   return active;
  },
  diagnostics:()=>({plants:states.length,active,maxBend,uploads}),
 };
}
