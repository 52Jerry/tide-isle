import * as THREE from './vendor/three.module.js';

// The visible outsole contour: [x1,z1,x2,z2,x3,z3].
export const SHOE_START=[0,-.112];
export const SHOE_CURVES=[
 [-.055,-.112,-.073,-.045,-.073,.035],
 [-.086,.11,-.098,.20,-.065,.25],
 [-.03,.285,.055,.279,.079,.235],
 [.10,.18,.079,.09,.070,.01],
 [.067,-.07,.05,-.112,0,-.112]
];
export function shoeSoleGeometry(){
 const outline=new THREE.Shape();
 outline.moveTo(...SHOE_START);
 for(const curve of SHOE_CURVES)outline.bezierCurveTo(...curve);
 const geometry=new THREE.ExtrudeGeometry(outline,{depth:.022,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:3,curveSegments:24});
 geometry.translate(0,0,-.011);
 geometry.rotateX(Math.PI/2);
 return geometry;
}

let contactSamples;
export function shoeContactSamples(){
 if(contactSamples)return contactSamples;
 const geometry=shoeSoleGeometry(),positions=geometry.attributes.position,outline=new Map();
 for(let i=0;i<positions.count;i++){
  const y=positions.getY(i);
  // Sample the bottom face and the widest part of the lower bevel.
  const bottom=Math.abs(y+.017)<1e-6;
  if(!bottom&&Math.abs(y+.011)>1e-6)continue;
  const x=positions.getX(i),z=positions.getZ(i);
  outline.set(`${x},${y},${z}`,[x,bottom?.003:.009,z]);
 }
 geometry.dispose();
 // A raised path may also cross the middle of the sole.
 contactSamples=[...outline.values(),...[-.1,-.06,0,.05,.1,.15,.2,.245,.275].map(z=>[0,.003,z])];
 return contactSamples;
}
