import * as THREE from './vendor/three.module.js';

const ARM_SWING_LEAD=.20;
// Place the seated palms over the upper folds of the morphed apron.
const SEATED_ARM_POSES=[
 {pitch:-.116,spread:-.246,elbow:-.467},
 {pitch:-.295,spread:-.269,elbow:-.219},
];

// The foot planner remains authoritative. Skinning follows its hip and knee bones.
export function bindLegSkin(mesh,hip,shin,ankle){
 const geometry=mesh.geometry,positions=geometry.attributes.position,indices=[],weights=[];
 for(let i=0;i<positions.count;i++){const w=THREE.MathUtils.smoothstep(-positions.getY(i),.36,.53);indices.push(0,1,0,0);weights.push(1-w,w,0,0);}
 geometry.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(indices,4));geometry.setAttribute('skinWeight',new THREE.Float32BufferAttribute(weights,4));
 const skin=new THREE.SkinnedMesh(geometry,mesh.material);skin.name=mesh.name;skin.castShadow=skin.receiveShadow=true;skin.frustumCulled=false;mesh.parent.add(skin);mesh.removeFromParent();skin.bind(new THREE.Skeleton([hip,shin,ankle]));skin.normalizeSkinWeights();return skin;
}

export function createMotionLayers(group,arms,forearms){
 const mixer=new THREE.AnimationMixer(group),times=[0,.25,.5,.75,1];
 function clip(name,kind){
  const tracks=[];
  arms.forEach((arm,i)=>{
   const side=i===0?-1:1;
   const seated=SEATED_ARM_POSES[i];
   const restPitch=i===0?-.04:-.09;
   const restElbow=i===0?-.45:-.53;
   const pitch=kind==='walk'?[0,-.14*side,0,.14*side,0]
    :kind==='turn'?[restPitch,restPitch-.025*side,restPitch,restPitch+.025*side,restPitch]
    :times.map(()=>kind==='sit'?seated.pitch:restPitch);
   const spread=kind==='sit'?seated.spread:kind==='walk'?.07:i===0?.32:.34;
   const elbow=kind==='walk'?-.55:kind==='sit'?seated.elbow:restElbow;
   tracks.push(new THREE.NumberKeyframeTrack(arm.uuid+'.rotation[x]',times,pitch));
   tracks.push(new THREE.NumberKeyframeTrack(arm.uuid+'.rotation[z]',times,times.map(()=>side*spread)));
   tracks.push(new THREE.NumberKeyframeTrack(forearms[i].uuid+'.rotation[x]',times,times.map(()=>elbow)));
  });
  return new THREE.AnimationClip(name,1,tracks);
 }
 const clips={idle:clip('安静站立','idle'),walk:clip('轻步行走','walk'),turn:clip('转身过渡','turn'),sit:clip('坐下看海','sit')},actions={};
 for(const [key,value]of Object.entries(clips)){actions[key]=mixer.clipAction(value);actions[key].play();actions[key].setEffectiveWeight(key==='idle'?1:0);}
 actions.walk.timeScale=0;
 // The mixer skips writes when its cached result is unchanged. Restore its last
 // output before evaluating, so a later procedural reaction cannot feed back
 // into the next frame or remain after a reaction has finished.
 const channels=[...arms.flatMap(arm=>[['x',arm.rotation],['z',arm.rotation]]),...forearms.map(arm=>['x',arm.rotation])],base=channels.map(([key,rotation])=>rotation[key]);
 const armMotion=arms.map(arm=>({pitch:arm.rotation.x,correction:0}));
 function update(dt,phase,walk,sit,turn,reduced=false,rephased=false,direction=1){
  channels.forEach(([key,rotation],i)=>{rotation[key]=base[i];});
  const walking=walk*(1-sit),turning=(reduced?0:Math.min(.30,Math.abs(turn)*.12))*(1-walking)*(1-sit);
  actions.idle.setEffectiveWeight(Math.max(0,1-walking-sit-turning));
  actions.walk.setEffectiveWeight(walking);
  actions.turn.setEffectiveWeight(turning);
  actions.sit.setEffectiveWeight(sit);
  // The feet reach their widest separation before the arm clip's quarter-cycle peak.
  // Backward strides mirror the leg reach while keeping the body facing the same way.
  const armCycle=phase/(Math.PI*2)+ARM_SWING_LEAD+(direction<0?.5:0);
  actions.walk.time=armCycle-Math.floor(armCycle);
  mixer.update(reduced?0:dt);
  channels.forEach(([key,rotation],i)=>{base[i]=rotation[key];});
  // The foot planner can rephase on a reversal. Carry the last arm pose
  // across that frame and let it converge on the new stride over time.
  const decay=Math.exp(-10*dt);
  arms.forEach((arm,i)=>{
   const swing=armMotion[i];
   if(reduced)swing.correction=0;
   else if(rephased)swing.correction=swing.pitch-arm.rotation.x;
   else swing.correction*=decay;
   swing.pitch=arm.rotation.x+swing.correction;
   arm.rotation.x=swing.pitch;
  });
 }
 update(0,0,0,0,0);
 function reset(){
  armMotion.forEach(swing=>{swing.correction=0;});
  update(0,0,0,0,0);
 }
 return {clips:Object.values(clips),update,reset};
}
