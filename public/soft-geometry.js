import * as THREE from './vendor/three.module.js';

const cache=new Map();
// Round the actual mesh so silhouettes, shading and camera occlusion all agree.
export function roundedBox(w,h,d,r=Math.min(.36,Math.min(w,h,d)*.32),segments=4){
  const key=`${w}:${h}:${d}:${r}:${segments}`;
  if(cache.has(key))return cache.get(key);
  r=Math.max(.0001,Math.min(r,Math.min(w,h,d)*.49));
  const n=segments*2+1,geo=new THREE.BoxGeometry(w,h,d,n,n,n),axes=[w,h,d].map(size=>{
    const values=[];
    for(let i=0;i<=segments;i++)values.push(-size/2+r-r*Math.cos(i/segments*Math.PI/2));
    for(let i=0;i<=segments;i++)values.push(size/2-r+r*Math.sin(i/segments*Math.PI/2));
    return values;
  }),half=new THREE.Vector3(w/2-r,h/2-r,d/2-r),p=new THREE.Vector3(),inner=new THREE.Vector3(),normal=new THREE.Vector3();
  const pos=geo.attributes.position,norm=geo.attributes.normal,uv=geo.attributes.uv;
  for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i);
    p.set(axes[0][Math.round((p.x/w+.5)*n)],axes[1][Math.round((p.y/h+.5)*n)],axes[2][Math.round((p.z/d+.5)*n)]);
    inner.set(THREE.MathUtils.clamp(p.x,-half.x,half.x),THREE.MathUtils.clamp(p.y,-half.y,half.y),THREE.MathUtils.clamp(p.z,-half.z,half.z));
    normal.subVectors(p,inner).normalize();p.copy(inner).addScaledVector(normal,r);
    // Preserve even texel spacing after moving the bevel vertices.
    if(Math.abs(norm.getX(i))>.5)uv.setXY(i,p.z/d+.5,p.y/h+.5);
    else if(Math.abs(norm.getY(i))>.5)uv.setXY(i,p.x/w+.5,p.z/d+.5);
    else uv.setXY(i,p.x/w+.5,p.y/h+.5);
    pos.setXYZ(i,p.x,p.y,p.z);norm.setXYZ(i,normal.x,normal.y,normal.z);
  }
  geo.type='RoundedBoxGeometry';geo.computeBoundingBox();geo.computeBoundingSphere();cache.set(key,geo);return geo;
}

export function roundedSlab(w,h,d,r=.55){
  r=Math.min(r,w/2-.001,d/2-.001);const x=-w/2,y=-d/2,s=new THREE.Shape();
  s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);
  s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);
  s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);
  s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);s.closePath();
  const bevel=Math.min(h*.16,.035),g=new THREE.ExtrudeGeometry(s,{depth:h-bevel*2,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,curveSegments:12,steps:1});
  g.rotateX(-Math.PI/2);g.translate(0,-h/2+bevel,0);return g;
}

export function domeCap(radius,height){const geo=new THREE.SphereGeometry(radius,36,18,0,Math.PI*2,0,Math.PI/2);geo.scale(1,height/radius,1);return geo;}

export function smoothPebble(){
  const g=new THREE.SphereGeometry(1,22,16),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=1+.045*Math.sin(x*3.2+y*2.1)*Math.cos(z*3.7-y);p.setXYZ(i,x*r,y*r,z*r);}
  g.computeVertexNormals();return g;
}
