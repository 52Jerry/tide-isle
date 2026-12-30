import {DataTexture, LinearFilter, MathUtils, RGFormat, Vector2} from './vendor/three.module.js';

export const SHOULDER_GRID=Object.freeze({width:640,height:512,cell:.1,range:.6});

function rasterizeFootprints(meshes){
 const {width,height,cell}=SHOULDER_GRID,inside=new Uint8Array(width*height);
 for(const mesh of meshes){
  mesh.updateWorldMatrix(true,false);
  const matrix=mesh.matrixWorld.elements,{position}=mesh.geometry.attributes,index=mesh.geometry.index;
  const pixels=new Float32Array(position.count*2);
  for(let i=0;i<position.count;i++){
   const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
   pixels[2*i]=(matrix[0]*x+matrix[4]*y+matrix[8]*z+matrix[12])/cell+(width-1)/2;
   pixels[2*i+1]=(matrix[2]*x+matrix[6]*y+matrix[10]*z+matrix[14])/cell+(height-1)/2;
  }
  const count=index?.count??position.count;
  for(let i=0;i<count;i+=3){
   const a=2*(index?index.getX(i):i),b=2*(index?index.getX(i+1):i+1),c=2*(index?index.getX(i+2):i+2);
   const ax=pixels[a],az=pixels[a+1],bx=pixels[b],bz=pixels[b+1],cx=pixels[c],cz=pixels[c+1];
   const area=(bx-ax)*(cz-az)-(bz-az)*(cx-ax);
   if(Math.abs(area)<1e-6)continue;
   const facing=Math.sign(area);
   const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(width-1,Math.floor(Math.max(ax,bx,cx)));
   const z0=Math.max(0,Math.ceil(Math.min(az,bz,cz))),z1=Math.min(height-1,Math.floor(Math.max(az,bz,cz)));
   for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
    const pixel=z*width+x;
    if(inside[pixel])continue;
    if(facing*((bx-ax)*(z-az)-(bz-az)*(x-ax))<-.001)continue;
    if(facing*((cx-bx)*(z-bz)-(cz-bz)*(x-bx))<-.001)continue;
    if(facing*((ax-cx)*(z-cz)-(az-cz)*(x-cx))<-.001)continue;
    inside[pixel]=1;
   }
  }
 }
 return inside;
}

function stampContactShades(pixels,contacts){
 const {width,height,cell}=SHOULDER_GRID;
 for(const {x,z,radius,strength} of contacts){
  const centerX=x/cell+(width-1)/2,centerZ=z/cell+(height-1)/2,reach=radius/cell;
  const minX=Math.max(0,Math.ceil(centerX-reach)),maxX=Math.min(width-1,Math.floor(centerX+reach));
  const minZ=Math.max(0,Math.ceil(centerZ-reach)),maxZ=Math.min(height-1,Math.floor(centerZ+reach));
  for(let row=minZ;row<=maxZ;row++)for(let col=minX;col<=maxX;col++){
   const distance=Math.hypot(col-centerX,row-centerZ)*cell;
   const shade=strength*(1-MathUtils.smoothstep(distance,.045,radius));
   const contact=2*(row*width+col)+1;
   pixels[contact]=Math.max(pixels[contact],Math.round(255*shade));
  }
 }
}

export function createPavingShoulderTexture(meshes,contacts=[]){
 const {width,height,cell,range}=SHOULDER_GRID;
 const inside=rasterizeFootprints(meshes),distance=new Float32Array(inside.length),far=range/cell;
 // Measure the perimeter of the union. Overlapping roads and entrances form
 // one paved patch, so their internal triangle edges leave no artificial seam.
 for(let z=0;z<height;z++)for(let x=0;x<width;x++){
  const i=z*width+x,v=inside[i];
  const edge=(x>0&&inside[i-1]!==v)||(x<width-1&&inside[i+1]!==v)||
    (z>0&&inside[i-width]!==v)||(z<height-1&&inside[i+width]!==v);
  distance[i]=edge?.5:far;
 }
 // A two-pass eight-neighbor distance is sufficient for this narrow strip.
 // Clamp at the texture extent so opposite sides cannot wrap into each other.
 for(const direction of [1,-1]){
  const start=direction===1?0:inside.length-1,end=direction===1?inside.length:-1;
  for(let i=start;i!==end;i+=direction){
   const x=i%width,previousRow=i-direction*width;
   const before=direction===1?x>0:x<width-1,after=direction===1?x<width-1:x>0;
   let d=distance[i];
   if(before)d=Math.min(d,distance[i-direction]+1);
   if(previousRow>=0&&previousRow<inside.length){
    d=Math.min(d,distance[previousRow]+1);
    if(before)d=Math.min(d,distance[previousRow-direction]+Math.SQRT2);
    if(after)d=Math.min(d,distance[previousRow+direction]+Math.SQRT2);
   }
   distance[i]=d;
  }
 }
 // Share a lookup with the receiver's paving distance. The shade follows
 // the visible grass and stone triangles without separate shadow planes.
 const pixels=new Uint8Array(inside.length*2);
 for(let i=0;i<inside.length;i++)pixels[2*i]=Math.round(127.5+127.5*(inside[i]?1:-1)*distance[i]/far);
 stampContactShades(pixels,contacts);
 const texture=new DataTexture(pixels,width,height,RGFormat);
 texture.name='island-paving-and-contact';texture.minFilter=texture.magFilter=LinearFilter;texture.needsUpdate=true;
 return texture;
}

const common=/* glsl */`
  uniform sampler2D islandPavingShoulder;
  uniform vec2 islandPavingExtent;
  varying vec2 islandPavingPosition;
  float shoulderGrain(vec2 p){
    return .5+.5*sin(p.x+sin(p.y*.71))*sin(p.y-p.x*.43);
  }
`;
const grassFinish=/* glsl */`
  float roadside=1.-smoothstep(.026,.19+.155*coarse,-roadDistance);
  roadside*=1.-smoothstep(.02,.10,roadDistance);
  vec3 dampSoil=diffuseColor.rgb*vec3(.64,.65,.68);
  diffuseColor.rgb=mix(diffuseColor.rgb,dampSoil,roadside*(.38+.30*coarse+.12*speckle));
`;
const pavingFinish=/* glsl */`
  float weathered=(1.-smoothstep(.024,.13+.19*coarse,roadDistance))*smoothstep(-.12,-.03,roadDistance);
  vec3 mossStone=diffuseColor.rgb*vec3(.57,.69,.61);
  diffuseColor.rgb=mix(diffuseColor.rgb,mossStone,weathered*(.30+.31*coarse+.29*speckle));
`;

// Damp and dry groups of stones vary gently in world space so the same
// tiled image does not repeat at every entrance or side of the island.
const stoneFace=/* glsl */`
  vec2 stonePosition=islandPavingPosition;
  float stoneDry=.63*shoulderGrain(stonePosition*.81)+.37*shoulderGrain(vec2(stonePosition.x+.37*stonePosition.y,stonePosition.y-.21*stonePosition.x)*2.08);
  diffuseColor.rgb*=mix(vec3(.865,.905,.935),vec3(1.055,1.039,1.02),stoneDry);
`;

export function applyPavingShoulders(terrain,roads,contacts=[]){
 const texture=createPavingShoulderTexture(roads,contacts),{width,height,cell,range}=SHOULDER_GRID;
 const extent=new Vector2(width*cell,height*cell);
 const materials=new Map(roads.map(road=>[road.material,pavingFinish]));
 materials.set(terrain.material,grassFinish);
 for(const [material,finish] of materials){
  const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.onBeforeCompile=function(shader,renderer){
   previous.call(this,shader,renderer);
   shader.uniforms.islandPavingShoulder={value:texture};
   shader.uniforms.islandPavingExtent={value:extent};
   shader.vertexShader='varying vec2 islandPavingPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nislandPavingPosition=(modelMatrix*vec4(transformed,1.)).xz;');
   shader.fragmentShader=common+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec2 pavingAndContact=texture2D(islandPavingShoulder,islandPavingPosition/islandPavingExtent+.5).rg;
    float roadDistance=(pavingAndContact.r-.5)*${(2*range).toFixed(2)};
    float footprint=length(fwidth(islandPavingPosition));
    ${finish===pavingFinish?stoneFace:''}
    if(abs(roadDistance)<.36){
      float coarse=shoulderGrain(islandPavingPosition*8.);
      float speckle=mix(shoulderGrain(islandPavingPosition*46.),.5,smoothstep(.025,.08,footprint));
      ${finish}
    }
    diffuseColor.rgb*=1.-pavingAndContact.g;
   `);
  };
  material.customProgramCacheKey=()=>`${key}|island-path-shoulder-contact:${finish===grassFinish?'grass':'stone'}`;
  material.needsUpdate=true;
 }
 return texture;
}
