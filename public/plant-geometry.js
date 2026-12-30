import * as THREE from './vendor/three.module.js';

function surface(rows,cols,sample,up=false,pinched=false){
 const p=[],uv=[],indices=[];
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
  p.push(...sample(i/rows,j/cols));uv.push(j/cols,i/rows);
  if(i<rows&&j<cols){
   const n=i*(cols+1)+j;
   if(up)indices.push(n,n+cols+1,n+1,n+1,n+cols+1,n+cols+2);
   else{
    if(!pinched||i>0)indices.push(n,n+1,n+cols+1);
    if(!pinched||i<rows-1)indices.push(n+1,n+cols+2,n+cols+1);
   }
  }
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();return g;
}

// A small central fold and curved edges give leaves volume without thick blobs.
export const leafGeometry=surface(6,2,(t,u)=>{
 const side=u*2-1,round=t===1?0:Math.sin(t*Math.PI);
 const width=round**.78*(.565-.085*t);
 return[side*width,t*1.8-.9,.145*(1-side*side)*round+.069*Math.sin(t*Math.PI*1.5)];
},false,true);
// The crown leaves have a narrow tip and a shallow twist along the vein.
export const treeLeafGeometry=surface(6,2,(t,u)=>{
 const side=u*2-1,belly=t===1?0:Math.sin(t*Math.PI);
 const width=belly**.88*(.55-.16*t);
 const camber=belly*(.13*(1-side*side)+.044*side*Math.sin(t*Math.PI*2));
 return [side*width,t*1.86-.93,camber-.075*t*t];
},false,true);
export const petalGeometry=surface(5,2,(t,u)=>{const s=u*2-1;return[s*Math.sin(t*Math.PI)**.7*.40,.10*t*t+.045*(1-s*s)*Math.sin(t*Math.PI),t];},true);

// All five petals are one mesh so flowering trees need only one extra draw call.
export const blossomGeometry=(()=>{
 const positions=[],indices=[],source=petalGeometry.attributes.position;
 for(let petal=0;petal<5;petal++){
  const a=petal/5*Math.PI*2,base=positions.length/3;
  for(let i=0;i<source.count;i++){const x=source.getX(i)*.075,z=source.getZ(i)*.075;positions.push(x*Math.cos(a)+z*Math.sin(a),source.getY(i)*.075,x*-Math.sin(a)+z*Math.cos(a));}
  for(const index of petalGeometry.index.array)indices.push(base+index);
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();return g;
})();
