import * as THREE from './vendor/three.module.js';
import {SHOE_START,SHOE_CURVES} from './shoe-outline.mjs?v=assets-v4312';

const PATCH_LIFT = .01;
const GRID_SIZE = 3;
const TILE_SIZE = 128;
export const SOLE_SHADOW=Object.freeze({center:.083,width:.30,depth:.51});

function shadowAtlas(){
 const canvas=document.createElement('canvas');canvas.width=TILE_SIZE*2;canvas.height=TILE_SIZE;
 const ctx=canvas.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,62);
 gradient.addColorStop(0,'rgba(19,32,46,.78)');gradient.addColorStop(.28,'rgba(19,32,46,.54)');gradient.addColorStop(.65,'rgba(19,32,46,.16)');gradient.addColorStop(1,'rgba(19,32,46,0)');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,TILE_SIZE,TILE_SIZE);
 const px=x=>(x/SOLE_SHADOW.width+.5)*TILE_SIZE;
 const py=z=>((z-SOLE_SHADOW.center)/SOLE_SHADOW.depth+.5)*TILE_SIZE;
 ctx.save();
 ctx.translate(TILE_SIZE,0);
 ctx.beginPath();
 ctx.moveTo(px(SHOE_START[0]),py(SHOE_START[1]));
 for(const [x1,z1,x2,z2,x3,z3]of SHOE_CURVES)ctx.bezierCurveTo(px(x1),py(z1),px(x2),py(z2),px(x3),py(z3));
 ctx.closePath();
 // Layer a few round penumbras around the same outline used by the shoe.
 ctx.lineJoin='round';
 for(const [width,alpha]of [[24,.06],[18,.095],[12,.15],[6,.20]]){
  ctx.lineWidth=width;ctx.strokeStyle=`rgba(19,32,46,${alpha})`;ctx.stroke();
 }
 ctx.fillStyle='rgba(19,32,46,.61)';ctx.fill();
 ctx.restore();
 const texture=new THREE.CanvasTexture(canvas);
 texture.colorSpace=THREE.SRGBColorSpace;
 texture.minFilter=THREE.LinearFilter;
 texture.generateMipmaps=false;
 return texture;
}

function projectPatch(rows, slot, origin, rotation, scale, height, point) {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let column = 0; column < GRID_SIZE; column++) {
      point.set(column / 2 - .5, row / 2 - .5, 0)
        .multiply(scale).applyQuaternion(rotation).add(origin);
      rows[row].setComponent(slot, column, height(point.x, point.z) + PATCH_LIFT - point.y);
    }
  }
}

// One soft atlas and one draw for the body and both shoe contacts. Standard
// mode adds only a restrained contact darkening below the real-time shadow.
export function createContactShadow(scene,height){
 const texture=shadowAtlas();
 const geometry=new THREE.PlaneGeometry(1,1,GRID_SIZE-1,GRID_SIZE-1),opacity=new THREE.InstancedBufferAttribute(new Float32Array(3),1);opacity.setUsage(THREE.DynamicDrawUsage);geometry.setAttribute('contactOpacity',opacity);
 geometry.setAttribute('contactTile',new THREE.InstancedBufferAttribute(new Float32Array([0,1,1]),1));
 const relief=Array.from({length:GRID_SIZE},(_,index)=>{
  const row=new THREE.InstancedBufferAttribute(new Float32Array(9),3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('contactRelief'+index,row);
  return row;
 });
 const material=new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 material.onBeforeCompile=shader=>{
  shader.vertexShader=`
   attribute float contactOpacity;
   attribute float contactTile;
   attribute vec3 contactRelief0;
   attribute vec3 contactRelief1;
   attribute vec3 contactRelief2;
   varying float vContactOpacity;
  `+shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
    #ifdef USE_MAP
      vMapUv.x = (vMapUv.x * 127.0 + 0.5 + 128.0 * contactTile) / 256.0;
    #endif`)
   .replace('#include <begin_vertex>',`#include <begin_vertex>
    ivec2 cell = ivec2(uv * 2.0 + 0.5);
    float dy = mat3(contactRelief0, contactRelief1, contactRelief2)[cell.y][cell.x];
    // Fade the portion below the support plane, such as grass beside a
    // raised paving edge. The broad body shadow still follows the terrain.
    float gap = max(0.0, -dy);
    vContactOpacity = contactOpacity * mix(1.0, 1.0 - smoothstep(0.018, 0.085, gap), contactTile);
    // Convert vertical displacement to the rotated, scaled patch coordinates.
    vec3 colX = instanceMatrix[0].xyz;
    vec3 colY = instanceMatrix[1].xyz;
    vec3 colZ = instanceMatrix[2].xyz;
    transformed += dy * vec3(colX.y / dot(colX, colX), colY.y / dot(colY, colY), colZ.y / dot(colZ, colZ));
   `);
  shader.fragmentShader='varying float vContactOpacity;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a *= vContactOpacity;');
 };
 material.customProgramCacheKey=()=> 'companion-contact-shadow-sole';
 const group=new THREE.Group();group.name='companion-contact-shadow';scene.add(group);
 const patches=new THREE.InstancedMesh(geometry,material,3);patches.name='companion-contact-patches';patches.instanceMatrix.setUsage(THREE.DynamicDrawUsage);patches.frustumCulled=false;patches.renderOrder=2;group.add(patches);
 const basis=new THREE.Matrix4(),matrix=new THREE.Matrix4(),right=new THREE.Vector3(),back=new THREE.Vector3(),up=new THREE.Vector3(),position=new THREE.Vector3(),scale=new THREE.Vector3(),rotation=new THREE.Quaternion(),flatRotation=new THREE.Euler();
 const point=new THREE.Vector3(),projection=[];
 let disposed=false,last=[],reliefChanged=false;
 function place(slot,x,y,z,yaw,w,d,alpha,surface){
  if(surface){right.set(surface.right.x,surface.right.y,surface.right.z);back.set(-surface.forward.x,-surface.forward.y,-surface.forward.z);up.set(surface.normal.x,surface.normal.y,surface.normal.z);rotation.setFromRotationMatrix(basis.makeBasis(right,back,up));}
  else rotation.setFromEuler(flatRotation.set(-Math.PI/2,0,yaw));
  position.set(x,y,z);scale.set(w,d,1);matrix.compose(position,rotation,scale);patches.setMatrixAt(slot,matrix);opacity.setX(slot,alpha);last[slot]={x,y,z,opacity:alpha,width:w,depth:d};
  const previous=projection[slot];
  if(alpha&&(!previous||previous.x!==x||previous.y!==y||previous.z!==z||previous.yaw!==yaw||previous.w!==w||previous.d!==d)){
   projectPatch(relief,slot,position,rotation,scale,height,point);
   projection[slot]={x,y,z,yaw,w,d};
   reliefChanged=true;
  }
 }
 return{update(player,contacts,lite,seated){
  if(disposed)return;
  const ground=height(player.x,player.z),yaw=player.heading||0;
  place(0,player.x,ground+.008,player.z,yaw,1.2,.82,(lite?.19:.045)*(seated?.6:1));
  for(let i=0;i<2;i++){
   const foot=contacts?.[i];if(!foot){place(i+1,player.x,ground+.01,player.z,yaw,SOLE_SHADOW.width,SOLE_SHADOW.depth,0);continue;}
   const surface=foot.surface,lift=Math.max(0,Number.isFinite(foot.lift)?foot.lift:foot.planted===false?.08:0),spread=1+Math.min(.2,lift)*3,heading=foot.yaw??yaw,forward=surface?.forward??{x:Math.sin(heading),y:0,z:Math.cos(heading)};
   // Follow the supporting sole plane, not the planner's raised ankle.
   const y=surface?.ground??height(foot.x,foot.z);
   const center=SOLE_SHADOW.center;
   place(i+1,foot.x+forward.x*center,y+.009+forward.y*center,foot.z+forward.z*center,heading,SOLE_SHADOW.width*spread,SOLE_SHADOW.depth*spread,(lite?.64:.22)*Math.exp(-lift/.06),surface);
  }
  opacity.needsUpdate=true;patches.instanceMatrix.needsUpdate=true;
  if(reliefChanged){for(const row of relief)row.needsUpdate=true;reliefChanged=false;}
 },diagnostics:()=>({draws:1,instances:3,patches:last.map(p=>({...p}))}),dispose(){if(disposed)return;disposed=true;scene.remove(group);patches.dispose();geometry.dispose();material.dispose();texture.dispose();}};
}
