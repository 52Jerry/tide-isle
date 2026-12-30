import * as THREE from './vendor/three.module.js';
import {createHallStroll,HALL_SCRAPS,HALL_LAMPS} from './hall-stroll.mjs';
import {applyWorldPavingUVs} from './paving-network.js';
import {layoutPresenceLabel} from './presence-label-layout.js';
import {hallPalette,normalizeHallTheme} from './hall-appearance.mjs';

const LANTERN_BULB_Y=1.06;
function shadeLanternGround(materials,height){
 const active=new THREE.Vector3(),color=new THREE.Color();
 const centers=HALL_LAMPS.map(({x,z})=>new THREE.Vector3(x,height(x,z)+LANTERN_BULB_Y,z));
 const shared='varying vec3 hallGroundPoint;\n';
 // Add reflected light on the existing stone and grass surfaces, in world space.
 for(const material of materials){
  const previous=material.onBeforeCompile,cacheKey=material.customProgramCacheKey();
  material.onBeforeCompile=function(shader,renderer){
   previous.call(this,shader,renderer);
   shader.uniforms.hallLampActive={value:active};
   shader.uniforms.hallLampColor={value:color};
   shader.uniforms.hallLampCenters={value:centers};
   shader.vertexShader=shared+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nhallGroundPoint=(modelMatrix*vec4(transformed,1.)).xyz;');
   shader.fragmentShader=shared+`uniform vec3 hallLampActive,hallLampColor,hallLampCenters[3];\n`+
    shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     const float hallLampReach=1.72;
     if(dot(hallLampActive,hallLampActive)>0. &&
        abs(hallGroundPoint.z-hallLampCenters[0].z)<hallLampReach &&
        hallGroundPoint.x>hallLampCenters[0].x-hallLampReach &&
        hallGroundPoint.x<hallLampCenters[2].x+hallLampReach){
       float hallWash=0.;
       for(int i=0;i<3;i++){
        vec3 delta=hallGroundPoint-hallLampCenters[i];
        float edge=1.-smoothstep(.38,hallLampReach,length(delta.xz));
        float facing=max(0.,-delta.y)*inversesqrt(max(.001,dot(delta,delta)));
        hallWash+=hallLampActive[i]*edge*facing/(.66+dot(delta,delta));
       }
       totalEmissiveRadiance+=diffuseColor.rgb*hallLampColor*hallWash*1.9;
     }
    `);
  };
  material.customProgramCacheKey=()=>cacheKey+'|hall-lantern-ground';
  material.needsUpdate=true;
 }
 return {active,color};
}

export function createHallIslandWorld({scene,pickables,obstacles,height,paving,terrainMaterial,getReducedMotion,onChange}){
 const game=createHallStroll(),group=new THREE.Group();group.name='shared-hall-lantern-plaza';group.visible=false;scene.add(group);pickables.push(group);
 const white=new THREE.MeshStandardMaterial({roughness:.72}),steel=new THREE.MeshStandardMaterial({roughness:.38,metalness:.65});
 function mesh(geometry,material,x,y,z,parent=group){const object=new THREE.Mesh(geometry,material);object.position.set(x,y,z);object.castShadow=true;object.receiveShadow=true;parent.add(object);return object;}
 // Share stone maps and its shader while giving the hall its own material color.
 const plazaPaving=paving.clone(),pavingTint=new THREE.Color();
 plazaPaving.onBeforeCompile=paving.onBeforeCompile;
 plazaPaving.customProgramCacheKey=paving.customProgramCacheKey;
 const groundLight=shadeLanternGround(new Set([paving,plazaPaving,terrainMaterial].filter(Boolean)),height);
 const ground=mesh(new THREE.CircleGeometry(1,64),plazaPaving,-6.4,height(-6.4,10.7)+.018,10.7);ground.name='hall-plaza-paving';ground.rotation.x=-Math.PI/2;ground.scale.set(4,1.35,1);ground.castShadow=false;applyWorldPavingUVs(group,plazaPaving);
 const labelSize={width:168,height:42},labelBlockers=[],labelBoxes=[];
 const lamps=HALL_LAMPS.map((point,i)=>{
  const g=new THREE.Group();g.position.set(point.x,height(point.x,point.z),point.z);g.userData.interaction='hall:lamp:'+i;group.add(g);obstacles.push({...point,r:.35});
  mesh(new THREE.CylinderGeometry(.35,.42,.14,24),white,0,.07,0,g);mesh(new THREE.CylinderGeometry(.045,.06,.62,12),steel,0,.42,0,g);
  const glass=new THREE.MeshStandardMaterial({roughness:.28,metalness:.12,transparent:true,opacity:.88,emissiveIntensity:0});
  const body=mesh(new THREE.CapsuleGeometry(.26,.40,6,16),glass,0,1.05,0,g);body.castShadow=false;
  mesh(new THREE.CylinderGeometry(.30,.30,.07,24),steel,0,1.49,0,g);const handle=mesh(new THREE.TorusGeometry(.13,.022,6,20),steel,0,1.66,0,g);
  const light=mesh(new THREE.OctahedronGeometry(.15),new THREE.MeshBasicMaterial({toneMapped:false}),0,LANTERN_BULB_Y,0,g);light.visible=false;
  const c=document.createElement('canvas');c.width=512;c.height=128;const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
  const label=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthWrite:false,fog:false,toneMapped:false}));label.name='hall-lamp-label-'+(i+1);label.frustumCulled=false;label.position.set(0,2.05,0);label.scale.set(1.75,.44,1);g.add(label);
  return{g,body,glass,light,handle,c,texture,label,key:null};
 });
 const scraps=HALL_SCRAPS.map((p,i)=>{
  const g=new THREE.Group();g.position.set(p.x,height(p.x,p.z),p.z);g.userData.interaction='hall:scrap:'+i;group.add(g);
  const crystal=mesh(new THREE.OctahedronGeometry(.19),new THREE.MeshStandardMaterial({emissiveIntensity:.65,roughness:.24}),0,.95,0,g);crystal.castShadow=false;
  const ring=mesh(new THREE.TorusGeometry(.36,.025,6,32),new THREE.MeshBasicMaterial({transparent:true,opacity:.68}),0,.055,0,g);ring.rotation.x=-Math.PI/2;ring.castShadow=false;return{g,crystal,ring};
 });
 let last='',suspended=false,theme;
 function recolor(palette){
  plazaPaving.color.copy(paving.color).multiply(pavingTint.setHex(palette.paving));
  white.color.setHex(palette.ceramic);
  steel.color.setHex(palette.metal);
  groundLight.color.setHex(palette.emission);
  for(const {glass,light} of lamps){
   glass.color.setHex(palette.glass);
   glass.emissive.setHex(palette.emission);
   light.material.color.setHex(palette.core);
  }
  for(const {crystal,ring} of scraps){
   crystal.material.color.setHex(palette.shard);
   crystal.material.emissive.setHex(palette.shardGlow);
   ring.material.color.setHex(palette.shardRing);
  }
 }
 function notify(){const value=game.snapshot(),key=JSON.stringify(value);if(last!==key){last=key;onChange(value);}}
 function sync(value){
  game.sync(value);
  group.visible=Boolean(value.data)&&['ready','offline'].includes(value.status);
  const nextTheme=normalizeHallTheme(value.data?.hall?.theme),palette=hallPalette(nextTheme);
  if(theme!==nextTheme){theme=nextTheme;recolor(palette);}
  const state=game.snapshot();
  for(let i=0;i<lamps.length;i++){
   const lamp=lamps[i],lit=group.visible&&state.lanterns.some(l=>l.slot===i);
   lamp.light.visible=lit;
   lamp.glass.emissiveIntensity=lit?.75:0;
   groundLight.active.setComponent(i,Number(lit));
   const key=theme+':'+lit;
   if(lamp.key===key)continue;
   lamp.key=key;
   const ctx=lamp.c.getContext('2d');
   ctx.clearRect(0,0,512,128);
   ctx.fillStyle=palette.label;ctx.beginPath();ctx.roundRect(3,3,506,122,24);ctx.fill();
   ctx.fillStyle=palette.ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 54px "Microsoft YaHei",sans-serif';
   ctx.fillText('海风灯 '+(i+1)+(lit?' · 已亮':''),256,66);
   lamp.texture.needsUpdate=true;
  }
  notify();
 }
 function update(time){const state=game.snapshot();scraps.forEach((s,i)=>{s.g.visible=!suspended&&state.phase==='collect'&&!state.collected.includes(i);if(!getReducedMotion()){s.crystal.position.y=.95+Math.sin(time*1.7+i)*.09;s.crystal.rotation.y=time*.45;}});notify();}
 function frameLabels(camera,width,height,occluders=[],landmarkBoxes=[]){labelBoxes.length=0;labelBlockers.length=0;labelBlockers.push(...occluders,...landmarkBoxes);if(!group.visible){lamps.forEach(lamp=>lamp.label.visible=false);return labelBoxes;}const ordered=[...lamps].sort((a,b)=>a.g.position.distanceToSquared(camera.position)-b.g.position.distanceToSquared(camera.position));for(const lamp of ordered){const visible=layoutPresenceLabel(lamp.label,camera,width,height,labelBlockers,labelSize);if(visible){labelBlockers.push(lamp.label.userData.screenBox);labelBoxes.push(lamp.label.userData.screenBox);}}return labelBoxes;}
 return{sync,update,frameLabels,labelDiagnostics:()=>lamps.map((lamp,slot)=>({slot,visible:group.visible&&lamp.label.visible,box:lamp.label.userData.screenBox??null})),suspend(value){suspended=value;},context:player=>suspended?null:game.context(player),collect(index,player){if(suspended)return false;const result=game.collect(index,player);if(result)notify();return result;},canLight:(index,player)=>!suspended&&game.canLight(index,player),snapshot:game.snapshot};
}
