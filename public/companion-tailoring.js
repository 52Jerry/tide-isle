import * as THREE from './vendor/three.module.js';
export {shoeSoleGeometry} from './shoe-outline.mjs?v=assets-v4312';

// Profiles run from top to bottom; each row is [height, width, depth, x, z].
export function profileGeometry(profile,segments=40,rows=40){
  const shape=new THREE.CatmullRomCurve3(profile.map(p=>new THREE.Vector3(p[1],p[0],p[2]))),centers=new THREE.CatmullRomCurve3(profile.map(p=>new THREE.Vector3(p[3]||0,0,p[4]||0))),positions=[],uvs=[],indices=[];
  for(let i=0;i<=rows;i++){const t=i/rows,p=shape.getPoint(t),c=centers.getPoint(t);for(let j=0;j<=segments;j++){const a=j/segments*Math.PI*2;positions.push(c.x+Math.sin(a)*Math.max(.001,p.x),p.y,c.z+Math.cos(a)*Math.max(.001,p.z));uvs.push(j/segments,t);if(i<rows&&j<segments){const n=i*(segments+1)+j;indices.push(n,n+segments+1,n+1,n+1,n+segments+1,n+segments+2);}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeVertexNormals();return g;
}

const shoeCurve=new THREE.CatmullRomCurve3([[-.105,.018,.065],[-.075,.052,.115],[0,.067,.145],[.065,.080,.130],[.14,.086,.093],[.225,.071,.064],[.265,.008,.018]].map(p=>new THREE.Vector3(...p)));
const OPEN_CENTER=.038,OPEN_DEPTH=.104,OPEN_WIDTH=.050,SOCK_INSET=.008;
const HEEL=-.105,TOE=.265,STRAP_Z=.087,STRAP_DEPTH=.032;
const OPEN_START=OPEN_CENTER-OPEN_DEPTH,OPEN_END=OPEN_CENTER+OPEN_DEPTH;
function sectionAt(z){
 let start=0,end=1;
 for(let i=0;i<22;i++){
  const mid=(start+end)/2;
  if(shoeCurve.getPoint(mid).x<z)start=mid;
  else end=mid;
 }
 const p=shoeCurve.getPoint((start+end)/2),width=Math.max(.006,p.y);
 const distance=(z-OPEN_CENTER)/OPEN_DEPTH;
 const opening=Math.abs(distance)>=1-1e-8?0:OPEN_WIDTH*Math.sqrt(1-distance*distance);
 return {z,width,arch:Math.max(.012,p.z),edge:Math.acos(Math.min(.77,opening/width))};
}
function upperPoint({z,width,arch},angle,lift=0){
 const rise=Math.sin(angle);
 return [Math.cos(angle)*width,-.14+rise*(rise>0?arch:.012)+lift,z];
}
function indexedGeometry(positions,uvs,indices){
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
 geometry.setIndex(indices);
 geometry.computeVertexNormals();
 return geometry;
}
// Shorter longitudinal steps around the ends keep the oval opening smooth.
const openingRows=Array.from({length:31},(_,i)=>sectionAt(OPEN_CENTER-OPEN_DEPTH*Math.cos(i/30*Math.PI)));
const heelRows=Array.from({length:11},(_,i)=>sectionAt(THREE.MathUtils.lerp(HEEL,OPEN_START,i/11)));
const toeRows=Array.from({length:19},(_,i)=>sectionAt(THREE.MathUtils.lerp(OPEN_END,TOE,(i+1)/19)));
const upperRows=[...heelRows,...openingRows,...toeRows];

export function shoeUpperGeometry(){
 const sides=40,stride=sides+1,positions=[],uvs=[],indices=[];
 upperRows.forEach((section,row)=>{
  const first=Math.PI-section.edge,span=Math.PI+2*section.edge;
  for(let side=0;side<=sides;side++){
   const u=side/sides;
   positions.push(...upperPoint(section,first+u*span));
   uvs.push(u,row/(upperRows.length-1));
   if(row<upperRows.length-1&&side<sides){
    const n=row*stride+side;
    indices.push(n,n+1,n+stride,n+1,n+stride+1,n+stride);
   }
  }
 });
 // Close the heel and toe, and bind the edges down to the inset sock.
 for(const [row,rear] of [[0,true],[upperRows.length-1,false]]){
  const c=positions.length/3;
  positions.push(0,-.14,upperRows[row].z);uvs.push(.5,Number(!rear));
  for(let side=0;side<sides;side++){
   const n=row*stride+side;
   if(rear)indices.push(c,n+1,n);else indices.push(c,n,n+1);
  }
 }
 for(const edge of [0,sides]){
  const drop=positions.length/3;
  for(let i=0;i<openingRows.length;i++){
   const top=(heelRows.length+i)*stride+edge;
   const [x,y,z]=positions.slice(top*3,top*3+3);
   positions.push(x,y-SOCK_INSET,z);uvs.push(edge/sides,i/(openingRows.length-1));
   if(i===openingRows.length-1)continue;
   const next=top+stride,n=drop+i;
   if(edge===0)indices.push(top,next,n,next,n+1,n);
   else indices.push(top,n,next,next,n,n+1);
  }
 }
 const geometry=indexedGeometry(positions,uvs,indices),normals=geometry.attributes.normal;
 const normal=new THREE.Vector3(),other=new THREE.Vector3();
 for(const [row,{edge}] of upperRows.entries()){
  if(edge!==Math.PI/2)continue;
  const a=row*stride,b=a+sides;
  normal.fromBufferAttribute(normals,a).add(other.fromBufferAttribute(normals,b)).normalize();
  normals.setXYZ(a,normal.x,normal.y,normal.z);normals.setXYZ(b,normal.x,normal.y,normal.z);
 }
 return geometry;
}

export function shoeSockInsetGeometry(){
 const sides=16,stride=sides+1,positions=[],uvs=[],indices=[];
 openingRows.forEach((section,row)=>{
  for(let side=0;side<=sides;side++){
   const u=side/sides,angle=section.edge+(Math.PI-2*section.edge)*u;
   positions.push(...upperPoint(section,angle,-SOCK_INSET));uvs.push(u,row/(openingRows.length-1));
   if(row===openingRows.length-1||side===sides)continue;
   const n=row*stride+side;
   if(row>0)indices.push(n,n+1,n+stride);
   if(row<openingRows.length-2)indices.push(n+1,n+stride+1,n+stride);
  }
 });
 return indexedGeometry(positions,uvs,indices);
}

export function shoeStrapGeometry(){
 const strap=new THREE.BoxGeometry(1,1,1,24,1,5),p=strap.attributes.position;
 const sections=Array.from({length:6},(_,i)=>sectionAt(STRAP_Z+STRAP_DEPTH*(i/5-.5)));
 for(let i=0;i<p.count;i++){
  const u=p.getX(i)+.5,section=sections[Math.round((p.getZ(i)+.5)*5)];
  const angle=Math.PI-.40-u*(Math.PI-.80);
  const lift=.003+.008*Math.sin(Math.PI*u)+p.getY(i)*.006;
  p.setXYZ(i,...upperPoint(section,angle,lift));
 }
 strap.computeVertexNormals();
 return strap;
}

export function shoeBucklePosition(side){
 const angle=side>0?.61:Math.PI-.61;
 const [x,y,z]=upperPoint(sectionAt(STRAP_Z),angle,.010);
 return [x+side*.005,y,z];
}
