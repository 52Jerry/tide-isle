import * as THREE from './vendor/three.module.js';
import {SEA_LEVEL} from './shore-profile.mjs';

const PROFILES=[
 {center:[-105,-120],size:[36,22],turn:.35,phase:.6,
  hills:[[-.32,.12,13,.40,.42],[.30,-.14,10,.38,.47],[-.61,-.28,6,.25,.38]]},
 {center:[115,80],size:[46,31],turn:-.22,phase:2.48,
  hills:[[-.27,.29,11.6,.37,.34],[.17,-.17,9.7,.33,.34],[.46,-.41,7.1,.30,.30]]},
 {center:[80,-150],size:[32,23],turn:-.40,phase:4.2,
  hills:[[-.39,-.24,9,.38,.47],[.18,.14,13,.42,.45],[.57,-.12,5,.25,.31]]},
];
const SEGMENTS=64,RINGS=18;
const smooth=THREE.MathUtils.smoothstep;

function ridgeHeight(x,z,r,phase,hills){
 let crest=0,peak=0;
 for(const [cx,cz,height,width,depth] of hills){
  const dx=(x-cx)/width,dz=(z-cz)/depth;
  const hill=height*Math.exp(-(dx*dx+dz*dz));
  crest+=hill;
  peak=Math.max(peak,hill);
 }
 const roughness=.46*Math.sin(x*19+z*8+phase)*Math.cos(z*17-x*6)+.20*Math.sin(z*35+x*13);
 return SEA_LEVEL-.72+.92*(1-smooth(r,.72,1))+(1-smooth(r,.50,1))*(1.45+.86*peak+.14*crest+roughness);
}

function islandGeometry({size:[rx,rz],phase,hills}){
 const points=[0,ridgeHeight(0,0,0,phase,hills),0],indices=[];
 const ringIndex=(ring,sector)=>1+(ring-1)*SEGMENTS+sector%SEGMENTS;
 for(let ring=1;ring<=RINGS;ring++){
  const r=ring/RINGS;
  for(let sector=0;sector<SEGMENTS;sector++){
   const a=sector/SEGMENTS*Math.PI*2;
   // Broad headlands and smaller coves share the same shape at every height.
   const edge=1+.15*Math.sin(a*3+phase)+.09*Math.cos(a*5-phase)+.035*Math.sin(a*9+phase);
   const x=Math.cos(a)*r*edge,z=Math.sin(a)*r*edge;
   points.push(x*rx,ridgeHeight(x,z,r,phase,hills),z*rz);
   const here=ringIndex(ring,sector),next=ringIndex(ring,sector+1);
   if(ring===1)indices.push(0,next,here);
   else{
    const inner=ringIndex(ring-1,sector),innerNext=ringIndex(ring-1,sector+1);
    indices.push(inner,innerNext,here,innerNext,next,here);
   }
  }
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
 geometry.setIndex(indices);
 geometry.computeVertexNormals();
 const normals=geometry.getAttribute('normal');
 const heath=new THREE.Color(0x53645c),grass=new THREE.Color(0x77847b);
 const rock=new THREE.Color(0x80868a),shingle=new THREE.Color(0x8e9694),tint=new THREE.Color();
 const colors=[];
 for(let i=0;i<normals.count;i++){
  const x=points[i*3],altitude=points[i*3+1]-SEA_LEVEL,z=points[i*3+2];
  const patch=.5+.32*Math.sin(x*.42+z*.18+phase)+.18*Math.sin(x*.68-z*.59);
  const exposed=smooth(1-normals.getY(i),.10+patch*.10,.42);
  const shore=1-smooth(altitude,.20,1.43+patch*.66);
  tint.copy(heath).lerp(grass,.24+patch*.52).lerp(rock,exposed*.8).lerp(shingle,shore*.85);
  colors.push(tint.r,tint.g,tint.b);
 }
 geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 return geometry;
}

export function addDistantCoast(scene){
 const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1});
 for(const profile of PROFILES){
  const island=new THREE.Mesh(islandGeometry(profile),material);
  island.name='distant-coastal-island';
  island.position.set(profile.center[0],0,profile.center[1]);
  island.rotation.y=profile.turn;
  scene.add(island);
 }
}
