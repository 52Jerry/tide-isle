import {BufferGeometry,Float32BufferAttribute} from './vendor/three.module.js';
import {WORLD_BOUNDS} from './island-data.mjs?v=assets-v4312';
import {GARDEN_POND,POND_SILT_GLSL} from './pond-site.mjs';

export const SHORE_SEGMENTS=160;
export const SEA_LEVEL=-2.5;
export const WATERLINE_STATION=.180;
export const PIER_LANDING=Object.freeze({x:-.9,z:20.2,width:2.2});
const SAND_TILE=2.5;
const WIDTH=[.91,.17,.12,.023];
const RIM=[.035,.018];
const SHORE_CHORD_RANGE=.17;
export const DEEP_WATER_RATIO=1.8;
const maxWidth=WIDTH.reduce((sum,amount)=>sum+Math.abs(amount),0);
const maxRim=1+RIM.reduce((sum,amount)=>sum+Math.abs(amount),0);
// Bound both the deep colour blend and the last station using beach chords.
export const WATER_DETAIL_RADIUS=maxRim*Math.max(DEEP_WATER_RATIO,1+maxWidth*(WATERLINE_STATION+SHORE_CHORD_RANGE))+.005;
const PIER_COVE_FALLOFF=35;
const SECTOR_ANGLE=2*Math.PI/SHORE_SEGMENTS;
const STATIONS=[
 [0,.28],[.034,.14],[.069,-.18],[.103,-.72],[.137,-1.38],[.161,-1.97],
 [WATERLINE_STATION,SEA_LEVEL],[.206,-3.35],[.234,-4.2]
];

export function coastRadius(a){return 1+RIM[0]*Math.sin(a*3)+RIM[1]*Math.cos(a*5);}
export function shoreWidth(a){
 const coast=WIDTH[0]+WIDTH[1]*Math.sin(a*4+.5)+WIDTH[2]*Math.cos(a*9-.7)+WIDTH[3]*Math.sin(a*17);
 // Keep the water close to the pier in the southern cove.
 return coast*(1-.40*Math.exp(-(1+Math.sin(a))*PIER_COVE_FALLOFF));
}
export function shorePoint(angle,station){
 const start=Math.floor(angle/SECTOR_ANGLE)*SECTOR_ANGLE,end=start+SECTOR_ANGLE;
 const r0=coastRadius(start)*(1+station*shoreWidth(start)),r1=coastRadius(end)*(1+station*shoreWidth(end));
 const radius=r0*r1*Math.sin(SECTOR_ANGLE)/(r1*Math.sin(end-angle)+r0*Math.sin(angle-start));
 return {x:Math.cos(angle)*WORLD_BOUNDS.radiusX*radius,z:-Math.sin(angle)*WORLD_BOUNDS.radiusZ*radius};
}
export function shoreHeight(station){
 for(let i=1;i<STATIONS.length;i++){
  const [distance,height]=STATIONS[i];
  if(station>distance)continue;
  const [start,high]=STATIONS[i-1];
  return high+(height-high)*Math.max(0,(station-start)/(distance-start));
 }
 return STATIONS.at(-1)[1];
}

// Reuse the terrain's final ring verbatim, including Float32 rounding. The
// grass/sand surface and the beach then share one edge at every longitude.
export function createShoreGeometry(terrain){
 const ground=terrain.attributes.position,stride=SHORE_SEGMENTS+1,first=ground.count-stride;
 const positions=[],uvs=[],indices=[];
 for(let ring=0;ring<STATIONS.length;ring++){
  const [station,height]=STATIONS[ring];
  for(let i=0;i<=SHORE_SEGMENTS;i++){
   const spread=1+station*shoreWidth(i/SHORE_SEGMENTS*Math.PI*2);
   const x=ground.getX(first+i)*spread,z=ground.getZ(first+i)*spread;
   positions.push(x,ring===0?ground.getY(first+i):height,z);
   uvs.push(x/SAND_TILE,z/SAND_TILE);
   if(ring<STATIONS.length-1&&i<SHORE_SEGMENTS){
    const k=ring*stride+i;
    indices.push(k,k+stride,k+1,k+1,k+stride,k+stride+1);
   }
  }
 }
 const geometry=new BufferGeometry();
 geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
 geometry.setAttribute('uv',new Float32BufferAttribute(uvs,2));
 geometry.setIndex(indices);geometry.computeVertexNormals();
 const normal=geometry.attributes.normal,groundNormal=terrain.attributes.normal;
 for(let i=0;i<stride;i++)normal.setXYZ(i,groundNormal.getX(first+i),groundNormal.getY(first+i),groundNormal.getZ(first+i));
 // Match the two rendered normals at the longitude seam too.
 for(let ring=1;ring<STATIONS.length;ring++){
  const a=ring*stride,b=a+SHORE_SEGMENTS,x=normal.getX(a)+normal.getX(b),y=normal.getY(a)+normal.getY(b),z=normal.getZ(a)+normal.getZ(b);
  const length=Math.hypot(x,y,z);
  normal.setXYZ(a,x/length,y/length,z/length);normal.setXYZ(b,x/length,y/length,z/length);
 }
 return geometry;
}

export const SHORE_PROFILE_GLSL=/* glsl */`
 const vec2 shoreScale=vec2(${WORLD_BOUNDS.radiusX},${WORLD_BOUNDS.radiusZ});
 const float shoreWaterline=${WATERLINE_STATION};
 float shoreAngle(vec2 p){return dot(p,p)<.00001?0.:atan(-p.y/shoreScale.y,p.x/shoreScale.x);}
 float shoreRim(float a){return 1.+${RIM[0]}*sin(a*3.)+${RIM[1]}*cos(a*5.);}
 float shoreWidth(float a){
   float profile=${WIDTH[0]}+${WIDTH[1]}*sin(a*4.+.5)+${WIDTH[2]}*cos(a*9.-.7)+${WIDTH[3]}*sin(a*17.);
   return profile*(1.-.40*exp(-(1.+sin(a))*${PIER_COVE_FALLOFF}.));
 }
 float shoreRatio(vec2 p,float a){return length(p/shoreScale)/shoreRim(a);}
 // Follow the beach mesh's waterline chords. Station sets the shallow-water
 // envelope; signed metres keep the crests equally spaced across the shore.
 vec2 shoreWaterOffset(vec2 p,float a,float r,float width){
   float station=(r-1.)/width-shoreWaterline;
   if(abs(station)>=${SHORE_CHORD_RANGE})return vec2(station,station*20.);
   const float stepAngle=${SECTOR_ANGLE};
   float begin=floor(a/stepAngle)*stepAngle,end=begin+stepAngle;
   float r0=shoreRim(begin)*(1.+shoreWaterline*shoreWidth(begin));
   float r1=shoreRim(end)*(1.+shoreWaterline*shoreWidth(end));
   float edgeRadius=r0*r1*sin(stepAngle)/(r1*sin(end-a)+r0*sin(a-begin));
   vec2 start=vec2(cos(begin),-sin(begin))*shoreScale*r0;
   vec2 finish=vec2(cos(end),-sin(end))*shoreScale*r1;
   vec2 edge=finish-start;
   float metres=dot(p-start,normalize(vec2(-edge.y,edge.x)));
   return vec2((length(p/shoreScale)-edgeRadius)/(shoreRim(a)*width),metres);
 }
`;

export const SHORE_WASH_GLSL=/* glsl */`
 float shoreWaveBend(float a){return .62*sin(a*8.+.62)+.33*sin(a*21.-.4)+.15*sin(a*47.);}
 float shoreWavePhase(float metres,float bend,float time){return 6.*metres+1.82*time+bend;}
 float shoreWaveDetail(float metres){return 1.-smoothstep(.06,.26,fwidth(metres));}
 float shoreWaveFoam(float a,float phase,float bend,float time){
   float crest=smoothstep(.81,.99,sin(phase));
   float patches=smoothstep(-.18,.78,sin(a*28.+bend*3.+phase*.37)+.44*sin(a*89.-.31*time));
   return crest*patches;
 }
`;

function worldVarying(shader){
 const declaration='varying vec3 shorePosition;\n';
 shader.vertexShader=declaration+shader.vertexShader.replace('#include <begin_vertex>',
  `#include <begin_vertex>
  vec4 shoreLocal=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    shoreLocal=instanceMatrix*shoreLocal;
  #endif
  shorePosition=(modelMatrix*shoreLocal).xyz;`);
 shader.fragmentShader=declaration+shader.fragmentShader;
}

const DRY_SAND_TINT='vec3(.91,.96,1.035)';
const SHORE_NORMAL_GLSL=/* glsl */`
 vec3 shoreMappedNormal(vec3 surface,vec3 mapped,vec3 dx,vec3 dy,vec2 du,vec2 dv){
   vec3 acrossX=cross(dy,surface),acrossY=cross(surface,dx);
   vec3 tangent=acrossX*du.x+acrossY*dv.x,bitangent=acrossX*du.y+acrossY*dv.y;
   float scale=inversesqrt(max(max(dot(tangent,tangent),dot(bitangent,bitangent)),1e-12));
   return normalize(surface*mapped.z+(tangent*mapped.x+bitangent*mapped.y)*scale);
 }
`;

export function blendSandIntoTurf(terrain,sand){
 const previous=terrain.onBeforeCompile,key=terrain.customProgramCacheKey();
 const mapNormal=Boolean(sand.normalMap),mapRoughness=Boolean(sand.roughnessMap);
 const {x,z,radiusX,radiusZ,waterY}=GARDEN_POND;
 terrain.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);
  worldVarying(shader);
  shader.uniforms.islandSand={value:sand.map};
  shader.uniforms.islandSandRoughness={value:sand.roughness};
  if(mapNormal){
   shader.uniforms.islandSandNormal={value:sand.normalMap};
   shader.uniforms.islandSandNormalScale={value:sand.normalScale};
  }
  if(mapRoughness)shader.uniforms.islandSandRoughnessMap={value:sand.roughnessMap};
  const normalUniforms=mapNormal?'uniform sampler2D islandSandNormal;\nuniform vec2 islandSandNormalScale;\n'+SHORE_NORMAL_GLSL:'';
  const roughnessUniforms=mapRoughness?'uniform sampler2D islandSandRoughnessMap;\n':'';
  shader.fragmentShader='uniform sampler2D islandSand;\nuniform float islandSandRoughness;\n'+normalUniforms+roughnessUniforms+SHORE_PROFILE_GLSL+POND_SILT_GLSL+
   shader.fragmentShader.replace('#include <color_fragment>',/* glsl */`#include <color_fragment>
   vec2 sandUv=shorePosition.xz/${SAND_TILE};
   vec2 sandDu=dFdx(sandUv),sandDv=dFdy(sandUv);
   float shoreA=shoreAngle(shorePosition.xz);
   float landRadius=shoreRatio(shorePosition.xz,shoreA);
   float sandBlend=0.;
   if(landRadius>.89){
    float grain=sin(shorePosition.x*1.8+sin(shorePosition.z*1.4))*.7
      +sin(shorePosition.z*5.3-shorePosition.x*2.1)*.3;
    float sandStart=1.-(.047+.028*shoreWidth(shoreA))+grain*.016;
    sandBlend=smoothstep(sandStart,.994,landRadius);
    vec3 sandColor=textureGrad(islandSand,sandUv,sandDu,sandDv).rgb*${DRY_SAND_TINT};
    diffuseColor.rgb=mix(diffuseColor.rgb,sandColor,sandBlend);
   }
   float pondDamp=0.;
   float pondLevel=shorePosition.y-${waterY};
   if(pondLevel<.029){
    vec2 pondLocal=(shorePosition.xz-vec2(${x.toFixed(2)},${z}))/vec2(${radiusX},${radiusZ.toFixed(2)});
    if(dot(pondLocal,pondLocal)<1.18){
     float sediment=pondSilt(shorePosition.xz);
     pondDamp=1.-smoothstep(.002,.018+.010*sediment,pondLevel);
     float turfValue=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
     vec3 dampSilt=mix(diffuseColor.rgb,turfValue*vec3(.85,.96,1.03),.60)*mix(.56,.76,sediment);
     diffuseColor.rgb=mix(diffuseColor.rgb,dampSilt,pondDamp*.86);
    }
   }
  `).replace('#include <roughnessmap_fragment>',/* glsl */`#include <roughnessmap_fragment>
   // Keep the turf matte while preserving the variation in its roughness map.
   // At the rim the sand still blends into the exact beach roughness.
   roughnessFactor=mix(.8,1.,roughnessFactor);
   roughnessFactor=mix(roughnessFactor,.64,pondDamp*.36);
   if(sandBlend>0.){
     float sandRoughness=islandSandRoughness${mapRoughness?'*textureGrad(islandSandRoughnessMap,sandUv,sandDu,sandDv).g':''};
     roughnessFactor=mix(roughnessFactor,sandRoughness,sandBlend);
   }
  `).replace('#include <normal_fragment_maps>',/* glsl */`#include <normal_fragment_maps>
   ${mapNormal?'vec3 sandDx=dFdx(-vViewPosition),sandDy=dFdy(-vViewPosition);':''}
   if(sandBlend>0.){
     vec3 sandNormal=nonPerturbedNormal;
     ${mapNormal?`vec3 sandTexel=textureGrad(islandSandNormal,sandUv,sandDu,sandDv).xyz*2.-1.;
     sandTexel.xy*=islandSandNormalScale;
     sandNormal=shoreMappedNormal(nonPerturbedNormal,sandTexel,sandDx,sandDy,sandDu,sandDv);`:''}
     normal=normalize(mix(normal,sandNormal,sandBlend));
   }
  `);
 };
 terrain.customProgramCacheKey=()=>`${key}|island-turf-to-sand-v4:${mapNormal}:${mapRoughness}`;
}

export function createWetShoreMaterial(sand,coastalTime={value:0}){
 const shore=sand.clone();
 shore.onBeforeCompile=shader=>{
  worldVarying(shader);
  shader.uniforms.coastalTime=coastalTime;
  shader.fragmentShader='uniform float coastalTime;\n'+SHORE_PROFILE_GLSL+SHORE_WASH_GLSL+
  shader.fragmentShader.replace('#include <color_fragment>',/* glsl */`#include <color_fragment>
   diffuseColor.rgb*=${DRY_SAND_TINT};
   float wetGrain=.5+.5*sin(shorePosition.x*2.+shorePosition.z*1.8)*sin(shorePosition.z*1.3-shorePosition.x*3.1);
   float shoreWetness=smoothstep(.28+wetGrain*.32,${-SEA_LEVEL},-shorePosition.y);
   float beachAngle=shoreAngle(shorePosition.xz);
   float metres=shoreWaterOffset(shorePosition.xz,beachAngle,shoreRatio(shorePosition.xz,beachAngle),shoreWidth(beachAngle)).y;
   float wash=(1.-smoothstep(.03,.16,metres))*smoothstep(-.46,-.18,metres)*shoreWaveDetail(metres);
   float bend=shoreWaveBend(beachAngle);
   float phase=shoreWavePhase(metres,bend,coastalTime);
   shoreWetness+=(1.-shoreWetness)*wash*smoothstep(-.18,.82,sin(phase-.42))*.77;
   vec3 darkSand=diffuseColor.rgb*vec3(.42,.52,.55);
   diffuseColor.rgb=mix(diffuseColor.rgb,darkSand,shoreWetness);
   float foam=wash*shoreWaveFoam(beachAngle,phase,bend,coastalTime);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.54,.65,.67),foam*.42);
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.64,shoreWetness*.52);');
 };
 shore.customProgramCacheKey=()=> 'island-wet-shore-v3';
 return shore;
}

export function createShoreStoneMaterial(stone){
 const rock=stone.clone();
 rock.onBeforeCompile=shader=>{
  worldVarying(shader);
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',/* glsl */`#include <color_fragment>
    float stoneLight=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
    vec3 slate=mix(diffuseColor.rgb,stoneLight*vec3(.76,.83,.89),.78);
    float stoneWet=smoothstep(.52,2.32,-shorePosition.y);
    diffuseColor.rgb=slate*mix(vec3(1.),vec3(.59,.69,.76),stoneWet);
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.68,stoneWet*.45);');
 };
 rock.customProgramCacheKey=()=> 'island-shore-slate-v1';
 return rock;
}
