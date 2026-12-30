import * as THREE from './vendor/three.module.js';
import {createCompanion} from './companion-model.js?v=assets-v4312';
import {createRemotePresence} from './remote-presence.mjs';
import {releaseSceneResources} from './scene-resources.js?v=assets-v4312';
import {COAST_SEAT} from './seat-motion.mjs?v=assets-v4312';
import {batchRigidAvatar} from './rigid-avatar-batch.js';
import {layoutPresenceLabel} from './presence-label-layout.js';
import {fitPresenceName} from './presence-name.mjs';
import {createCameraActorProxy} from './camera-actor-proxy.js';
import {createContactShadow} from './companion-grounding.js?v=assets-v4312';
import {createCompanionShade} from './companion-shade.js';
export function createRemotePlayers({scene,height,getReducedMotion,sampleSunVisibility,now=()=>performance.now()}){
 const motion=createRemotePresence(),players=new Map(),labelBlockers=[],cameraActors=[];
 function remove(id){const player=players.get(id);if(!player)return;const index=cameraActors.indexOf(player.proxy.mesh);if(index>=0)cameraActors.splice(index,1);player.proxy.dispose();player.shadow.dispose();player.batch.dispose();scene.remove(player.root);releaseSceneResources([player.root]);players.delete(id);}
 function build(id,nickname){
  const root=new THREE.Group();root.name='remote-player-'+id;root.userData.remotePlayer=id;scene.add(root);const avatar=createCompanion({detail:'lite',groundHeight:height,getReducedMotion});root.add(avatar.group);
  const shadow=createContactShadow(root,height);
  const c=document.createElement('canvas');c.width=512;c.height=128;const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
  const label=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthWrite:false,transparent:true,fog:false,toneMapped:false}));label.scale.set(2.8,.7,1);label.frustumCulled=false;root.add(label);
  const batch=batchRigidAvatar(avatar.group),proxy=createCameraActorProxy(avatar.group),shade=sampleSunVisibility?createCompanionShade(avatar,sampleSunVisibility):null;
  const entry={root,avatar,batch,proxy,shade,shadow,label,c,texture,nickname:null,position:null,wave:null};cameraActors.push(proxy.mesh);players.set(id,entry);rename(entry,nickname);return entry;
 }
 function rename(entry,name){if(entry.nickname===name)return;entry.nickname=name;const ctx=entry.c.getContext('2d');ctx.clearRect(0,0,512,128);ctx.fillStyle='rgba(241,249,255,.96)';ctx.beginPath();ctx.roundRect(3,3,506,122,26);ctx.fill();ctx.fillStyle='#24547f';ctx.font='500 46px "Microsoft YaHei",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(fitPresenceName(name,text=>ctx.measureText(text).width),256,65);entry.texture.needsUpdate=true;}
 function sync(value){if(value?.status==='connected')motion.receive(value,now());else if(value?.status!=='offline')motion.clear();}
 function update(dt,time,paused,lite=true){
  const visible=motion.sample(now()),ids=new Set(visible.map(p=>p.id));for(const id of players.keys())if(!ids.has(id))remove(id);
  for(const p of visible){const entry=players.get(p.id)??build(p.id,p.nickname);rename(entry,p.nickname);const previous=entry.position??p,distance=Math.hypot(p.x-previous.x,p.z-previous.z),speed=dt>0?((p.x-previous.x)*Math.sin(p.heading)+(p.z-previous.z)*Math.cos(p.heading))/dt:0;
   if(distance>2){entry.avatar.resetMotion();entry.shade?.reset();}entry.avatar.group.position.set(p.x,height(p.x,p.z)-.06,p.z);entry.avatar.group.rotation.y=p.heading;
   const feet=p.seatBlend>0?[-.19,.19].map(side=>({x:COAST_SEAT.standingX,z:COAST_SEAT.z-side,planted:true})):null;
   if(p.waveAt&&p.waveAt!==entry.wave){entry.wave=p.waveAt;entry.avatar.pet();}
   entry.avatar.update(dt,distance,time,paused,{x:p.x,z:p.z,heading:p.heading,speed,pose:p.seatBlend>.5?'sit':'idle',seatBlend:p.seatBlend,seatFeet:feet});
   if(!paused)entry.shade?.update(dt);
   entry.batch.sync();entry.proxy.sync();
   entry.shadow.update(p,feet||entry.avatar.group.userData.footContacts,lite,p.seatBlend>.5);entry.label.position.set(p.x,height(p.x,p.z)+3.45-.35*p.seatBlend,p.z);entry.position=p;
  }
 }
 return{sync,update,getCameraActors:()=>cameraActors,frameLabels(camera,width,height,occluders,landmarkBoxes=[]){labelBlockers.length=0;labelBlockers.push(...occluders,...landmarkBoxes);const ordered=[...players.values()].sort((a,b)=>a.label.position.distanceToSquared(camera.position)-b.label.position.distanceToSquared(camera.position));for(const player of ordered){player.labelWidth=layoutPresenceLabel(player.label,camera,width,height,labelBlockers);if(player.labelWidth)labelBlockers.push(player.label.userData.screenBox);}},appendContactPoints(points){for(const player of players.values())if(player.position)points.push(player.position);},diagnostics:()=>[...players].map(([id,p])=>({id,nickname:p.nickname,x:p.position?.x,z:p.position?.z,heading:p.position?.heading,motion:p.avatar.group.userData.motion,sunVisibility:p.shade?.visibility()??1,labelWidth:p.labelWidth??0,batching:p.batch.diagnostics(),contactShadow:p.shadow.diagnostics()})),dispose(){motion.clear();for(const id of [...players.keys()])remove(id);}};
}
