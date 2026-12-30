import * as THREE from './vendor/three.module.js';
import {createAssetLoader} from './asset-loader.js?v=assets-v4312';
import {LANDSCAPE_GLSL,LANDSCAPE_FRAGMENT} from './landscape-polish.mjs';
import {COAST_GLSL,COAST_FRAGMENT} from './coast-polish.mjs';
import {createGrassFootContact,GRASS_FOOT_UNIFORMS,GRASS_FOOT_BEND} from './grass-foot-contact.js';
import {COASTAL_BREEZE_GLSL} from './coastal-breeze.mjs';

function random(seed=1927){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
function texture(kind){
  const c=document.createElement('canvas');c.width=c.height=512;
  const ctx=c.getContext('2d'),rand=random();
  ctx.fillStyle=kind==='grass'?'#bcc2a8':kind==='wood'?'#bba98d':'#d8d3c7';ctx.fillRect(0,0,512,512);
  for(let i=0;i<23000;i++){
    const v=60+Math.floor(rand()*150);ctx.fillStyle=`rgba(${v},${v},${v},${.04+rand()*.14})`;
    const x=rand()*512,y=rand()*512;
    if(kind==='grass'){ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.5+rand();ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(rand()-.5)*5,y-2-rand()*6);ctx.stroke();}
    else ctx.fillRect(x,y,rand()*3+1,rand()*3+1);
  }
  if(kind==='paving'){
    ctx.lineWidth=3;ctx.strokeStyle='#928d80';
    for(let y=0;y<512;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(512,y);ctx.stroke();for(let x=(y/64%2)*64;x<512;x+=128){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+64);ctx.stroke();}}
    ctx.lineWidth=1;ctx.strokeStyle='#eee7d9';for(let y=3;y<512;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(512,y);ctx.stroke();}
  }
  if(kind==='wood'||kind==='bark'){
    for(let i=0;i<300;i++){const x=rand()*512;ctx.strokeStyle=`rgba(55,39,18,${rand()*.22})`;ctx.lineWidth=rand()*2;ctx.beginPath();ctx.moveTo(x,0);for(let y=0;y<=512;y+=16)ctx.lineTo(x+Math.sin(y*.024+i)*3,y);ctx.stroke();}
    if(kind==='wood'){ctx.strokeStyle='#776b54';ctx.lineWidth=2;for(let x=0;x<512;x+=128){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,512);ctx.stroke();}}
  }
  if(kind==='roof'){
    for(let y=0;y<512;y+=48)for(let x=-32;x<512;x+=64){const dx=x+(y/48%2)*32;ctx.fillStyle=`rgba(90,60,40,${.1+rand()*.14})`;ctx.fillRect(dx+2,y+3,61,44);ctx.strokeStyle='#f1d1b1';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(dx+2,y+45);ctx.lineTo(dx+62,y+45);ctx.stroke();}
  }
  const map=new THREE.CanvasTexture(c);map.wrapS=map.wrapT=THREE.RepeatWrapping;map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  return map;
}
function foliageTexture(){
  const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),rand=random(701);
  const lamina=ctx.createLinearGradient(0,0,256,0);
  lamina.addColorStop(0,'#cbd3c9');lamina.addColorStop(.48,'#e3e8df');lamina.addColorStop(.57,'#dce4da');lamina.addColorStop(1,'#d0d9d0');
  ctx.fillStyle=lamina;ctx.fillRect(0,0,256,256);
  for(let i=0;i<1400;i++){
    const x=rand()*256,y=rand()*256,v=Math.floor(163+rand()*87);
    ctx.fillStyle='rgba('+v+','+(v+3)+','+v+',.23)';
    ctx.beginPath();ctx.ellipse(x,y,1.5+rand()*3,1+rand()*1.5,rand()*Math.PI,0,Math.PI*2);ctx.fill();
  }
  // Leaf UVs run from the stem at the bottom to the tip at the top.
  ctx.strokeStyle='rgba(241,247,234,.48)';ctx.lineWidth=2.2;
  ctx.beginPath();ctx.moveTo(129,251);ctx.bezierCurveTo(122,170,134,87,128,5);ctx.stroke();
  ctx.strokeStyle='rgba(237,244,232,.28)';ctx.lineWidth=1.25;
  for(let i=0;i<6;i++)for(const side of[-1,1]){
    const y=216-i*31+(side===1?6:0),reach=51+30*Math.sin((i+.8)*Math.PI/7);
    ctx.beginPath();ctx.moveTo(128,y);ctx.quadraticCurveTo(128+side*reach*.66,y-12,128+side*reach,y-35);ctx.stroke();
  }
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;return map;
}

// Add a little transmitted daylight after the sun's real shadow factor has
// already been applied. Fill lights and leaves behind an occluder stay subdued.
const foliageLighting=THREE.ShaderChunk.lights_fragment_begin.replace(
  /(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?)(\t\tRE_Direct)/,
  (_match,lightSetup,direct)=>lightSetup+`
    #if UNROLLED_LOOP_INDEX == 0
      float leafBack=max(0.,-dot(geometryNormal,directLight.direction));
      float leafView=max(0.,-dot(geometryViewDir,directLight.direction));
      reflectedLight.directDiffuse+=material.diffuseColor*directLight.color*vec3(.79,1.05,.91)*RECIPROCAL_PI*leafBack*(.12+.28*leafView*leafView);
    #endif
    `+direct
);

export async function createNaturalMaterials(C,{assets}={}){
  const ownsAssets=!assets;assets??=createAssetLoader({total:21});
  let disposed=false,leafMap=null,bark=null,grass=null;const maps={},cache=new Map(),pbr={},foliageCache=new Map(),plainCache=new Map();
  function dispose(){if(disposed)return;disposed=true;for(const mat of [...cache.values(),...plainCache.values(),...foliageCache.values(),bark,grass])mat?.dispose();const textures=new Set([...Object.values(maps),leafMap,...Object.values(pbr).flatMap(Object.values)]);textures.forEach(t=>t?.dispose());}
  const wind={value:0},closeCanopy={value:0};
  const grassContacts=createGrassFootContact();
  try{
  await Promise.all(['grass','paving','wood','bark','stone','plaster','sand'].map(async kind=>{
    const bundle={};await Promise.all([['map','diff'],['normalMap','nor_gl'],['roughnessMap','rough']].map(async([slot,channel])=>{
      try{const url=`./assets/materials/${kind}-${channel}.webp`,t=await assets.texture(url);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(slot==='map')t.colorSpace=THREE.SRGBColorSpace;bundle[slot]=t;}catch{ /* The procedural surface remains available on a failed asset request. */ }
    }));pbr[kind]=bundle;if(bundle.map)maps[kind]=bundle.map;
  }));
  function make(color,roughness=.82){
    const key=`${color}:${roughness}`;if(cache.has(key))return cache.get(key);
    const kind=color===C.ground?'grass':color===C.road?'paving':color===C.wood?'wood':color===C.coral?'roof':color===C.edge||color===0x8d9084||color===0x928674?'stone':color===C.sand?'sand':color===C.white||color===C.peach?'plaster':null;
    const mat=new THREE.MeshStandardMaterial({color,roughness,metalness:0});
    if(kind){
      mat.map=maps[kind]||(maps[kind]=texture(kind));
      if(pbr[kind]?.normalMap){mat.normalMap=pbr[kind].normalMap;mat.normalScale.setScalar(kind==='plaster'?.12:kind==='grass'?.22:.32);mat.roughnessMap=pbr[kind].roughnessMap;}
      else {mat.bumpMap=maps[kind];mat.bumpScale=.025;}
      if(kind==='grass'){
        mat.color.set(0x839e84);
        mat.onBeforeCompile=shader=>{
          shader.vertexShader='varying vec2 meadowPosition;\n'+shader.vertexShader;
          shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmeadowPosition=(modelMatrix*vec4(transformed,1.)).xz;');
          shader.fragmentShader='varying vec2 meadowPosition;\n'+LANDSCAPE_GLSL+COAST_GLSL+shader.fragmentShader;
          shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat meadow=sin(meadowPosition.x*.19+sin(meadowPosition.y*.31)*.7)*sin(meadowPosition.y*.23-meadowPosition.x*.11);\ndiffuseColor.rgb*=1.+meadow*.09;\n'+LANDSCAPE_FRAGMENT+COAST_FRAGMENT);
        };mat.customProgramCacheKey=()=> 'coastal-grass-v6-meadow-to-coast';
      }
      if(kind==='paving'||kind==='wood'||kind==='sand'||kind==='stone')mat.color.set(0xffffff);
    }
    if(color===C.glass){mat.roughness=.16;mat.metalness=.25;mat.envMapIntensity=.8;}
    if(color===C.steel){mat.roughness=.43;mat.metalness=.5;}
    cache.set(key,mat);return mat;
  }
  leafMap=foliageTexture();
  const breezeProject=THREE.ShaderChunk.project_vertex.replace('gl_Position =',
    'mvPosition.xyz+=(viewMatrix*vec4(coastalBend,0.)).xyz;\ngl_Position =');
  const breezeWorld=THREE.ShaderChunk.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;',
    'worldPosition = modelMatrix * worldPosition;\nworldPosition.xyz+=coastalBend;');
  function breeze(mat,amplitude,{translucent=false,crown=false,footContact=false}={}){
    mat.onBeforeCompile=shader=>{
      shader.uniforms.islandWind=wind;
      shader.vertexShader='uniform float islandWind;\n'+COASTAL_BREEZE_GLSL+shader.vertexShader;
      if(footContact){
        Object.assign(shader.uniforms,grassContacts.uniforms);
        shader.vertexShader=GRASS_FOOT_UNIFORMS+shader.vertexShader;
      }
      if(crown){
        shader.uniforms.closeCanopy=closeCanopy;
        shader.vertexShader='uniform float closeCanopy;\n'+shader.vertexShader;
      }
      shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vec3 coastalBend=vec3(0.);
#ifdef USE_INSTANCING
${footContact?GRASS_FOOT_BEND:''}
${crown?`
// Leave the trunk, shadow, and distant crown intact. The near-plane sweep
// contracts all vertices of a leaf together in the companion cameras.
if(closeCanopy>0.5){
  vec3 leafCenter=(modelViewMatrix*instanceMatrix[3]).xyz;
  transformed*=smoothstep(.42,2.45,length(leafCenter));
}
`:''}
vec2 breezeRoot=(modelMatrix*instanceMatrix[3]).xz;
float breezeScale=length(mat3(modelMatrix)*instanceMatrix[1].xyz);
coastalBend=coastalBreezeDirection*coastalBreeze(breezeRoot,islandWind)
  *${amplitude.toFixed(3)}*max(transformed.y,0.)*breezeScale;
#endif`);
      shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',breezeProject)
        .replace('#include <worldpos_vertex>',breezeWorld);
      if(translucent)shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_begin>',foliageLighting);
    };
    mat.customProgramCacheKey=()=> 'coastal-wind-v2:'+(footContact?'grass-shoe-contact:':crown?'close-canopy:':translucent?'leaf-sun-v1:':'island-breeze:')+amplitude;
    return mat;
  }
  function foliage(color,{crown=false}={}){
    const key=crown?`crown:${color}`:color;
    if(!foliageCache.has(key)){
      const mat=new THREE.MeshStandardMaterial({color,map:leafMap,bumpMap:leafMap,bumpScale:.0032,roughness:.92,side:THREE.DoubleSide,envMapIntensity:.3,emissive:color,emissiveIntensity:.035});
      mat.color.multiplyScalar(1.04);
      foliageCache.set(key,breeze(mat,.025,{translucent:true,crown}));
    }
    return foliageCache.get(key);
  }
  bark=new THREE.MeshStandardMaterial({color:0xe0d2bd,...pbr.bark,roughness:.96,normalScale:new THREE.Vector2(.7,.7)});
  grass=breeze(new THREE.MeshStandardMaterial({color:0x75977e,roughness:1,side:THREE.DoubleSide}),.18,{footContact:true});
  function plain(color){if(!plainCache.has(color))plainCache.set(color,new THREE.MeshStandardMaterial({color,roughness:.85}));return plainCache.get(color);}
  return {material:make,plain,maps,bark,foliage,grass,grassContacts,dispose,update(time,reduced){wind.value=reduced?0:time;},setCanopyView(mode){closeCanopy.value=Number(mode==='third'||mode==='portrait'||mode==='rest');}};
  }catch(error){dispose();throw error;}
  finally{if(ownsAssets)assets.release();}
}
export {random};
