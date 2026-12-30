import {observeMotionPreference} from './motion-preference.mjs?v=assets-v4312';
import {prepareSceneShaders} from './shader-preparation.js?v=assets-v4312';
import {releaseSceneResources} from './scene-resources.js?v=assets-v4312';
import * as THREE from './vendor/three.module.js';
import {initializeResources} from './resource-initialization.mjs?v=assets-v4312';
import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';
import {architectureMaterials,createLandmark} from './landmark-models.js?v=assets-v4312';
import {createNaturalMaterials} from './natural-materials.js?v=assets-v4312';
import {loadDaylight} from './daylight.js?v=assets-v4312';
import {WORLD_COLORS} from './world-colors.js?v=assets-v4312';
import {createCompanion} from './companion-model.js?v=assets-v4312';
import {createAssetLoader} from './asset-loader.js?v=assets-v4312';
const $=id=>document.getElementById(id);
export async function createStudio({canvas,gallery=[],signal,isCurrent=()=>true,onFailure=()=>{},onProgress=()=>{},isActive=()=>true,initial='about'}){
 if(signal?.aborted)throw signal.reason;
 onProgress({phase:'transfer'});if(!isCurrent())throw new DOMException('Cancelled','AbortError');const assets=createAssetLoader({signal,onProgress});await assets.prepare();if(signal?.aborted||!isCurrent()){assets.release();throw new DOMException('Cancelled','AbortError');}
 const events=new AbortController();let disposed=false,natural,daylight,resolveReady,rejectReady;const cache=new Map(),ready=new Promise((a,b)=>{resolveReady=a;rejectReady=b});ready.catch(()=>{});let selected=initial;
 function on(target,type,listener,options={}){target.addEventListener(type,listener,{...options,signal:events.signal});}
 onProgress({phase:'context'});if(!isCurrent())throw new DOMException('Cancelled','AbortError');
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 const scene=new THREE.Scene(),sun=new THREE.DirectionalLight(0xffffff,2),ambient=new THREE.HemisphereLight(0xe6eff7,0xa3adb5,1),fill=new THREE.DirectionalLight(0xddeeff,.6);sun.position.set(-8,12,10);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-14,right:14,top:15,bottom:-12,near:.1,far:120});sun.shadow.normalBias=.025;sun.shadow.bias=-.0001;fill.position.set(10,8,10);scene.add(sun,ambient,fill);
 function dispose(){if(disposed)return;disposed=true;events.abort();assets.release();renderer.setAnimationLoop(null);rejectReady(new DOMException('Scene disposed','AbortError'));releaseSceneResources([scene,...[...cache.values()].map(model=>model.group)],[scene.background,scene.environment]);natural?.dispose();daylight?.dispose();renderer.dispose();renderer.forceContextLoss();scene.clear();cache.clear();}
 signal?.addEventListener('abort',dispose,{once:true});
 const motion=observeMotionPreference({signal:events.signal});
 onProgress({phase:'assets',complete:0,total:23,failed:0});if(disposed||!isCurrent()){dispose();throw new DOMException('Cancelled','AbortError');}
 try{[natural,daylight]=await initializeResources([()=>createNaturalMaterials(WORLD_COLORS,{assets}),()=>loadDaylight({scene,renderer,sun,ambient,fill,assets})],{signal,isCurrent:()=>!disposed&&isCurrent()});assets.release();if(signal?.aborted){natural.dispose();daylight.dispose();dispose();throw signal.reason;}}catch(error){dispose();throw error;}scene.background=new THREE.Color(0xe9f1f7);const faceLight=new THREE.DirectionalLight(0xffffff,.65);faceLight.position.set(3,7,10);scene.add(faceLight);
 onProgress({phase:'building'});if(disposed||!isCurrent()){dispose();throw new DOMException('Cancelled','AbortError');}
 const floor=new THREE.Mesh(new THREE.CircleGeometry(18,80),new THREE.MeshStandardMaterial({color:0xe7eef3,roughness:.98}));floor.rotation.x=-Math.PI/2;floor.position.y=.255;floor.receiveShadow=true;scene.add(floor);const grid=new THREE.GridHelper(30,30,0xc2d3e0,0xd4e0e9);grid.position.y=.258;grid.material.transparent=true;grid.material.opacity=.32;scene.add(grid);
 const mats=architectureMaterials(natural,WORLD_COLORS),companion=createCompanion({groundHeight:()=>.34,reducedMotion:true});scene.add(companion.group);
 const perspective=new THREE.PerspectiveCamera(40,1,.1,200),ortho=new THREE.OrthographicCamera(-10,10,10,-10,.1,200);let camera=perspective,current=null,view='orbit',yaw=.48,pitch=.30,zoom=1,width=1,height=1,last=null,drag=null;
 function updateCamera(){
  if(!current)return;const spec=ARCHITECTURE[selected],ratio=width/height,bounds=new THREE.Box3().setFromObject(current.group);
  if(companion.group.visible)bounds.expandByObject(companion.group);bounds.expandByPoint(new THREE.Vector3(0,spec.height,0));
  const target=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3()),corners=[];
  for(const x of[bounds.min.x,bounds.max.x])for(const y of[bounds.min.y,bounds.max.y])for(const z of[bounds.min.z,bounds.max.z])corners.push(new THREE.Vector3(x,y,z));
  camera=view==='orbit'?perspective:ortho;camera.up.set(0,1,0);
  if(view==='orbit'){
   perspective.aspect=ratio;const outward=new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)),right=new THREE.Vector3(outward.z,0,-outward.x).normalize(),up=new THREE.Vector3().crossVectors(outward,right).normalize(),tan=Math.tan(20*Math.PI/180);let distance=1;
   for(const point of corners){const q=point.clone().sub(target),depth=q.dot(outward);distance=Math.max(distance,depth+Math.abs(q.dot(right))/(tan*ratio),depth+Math.abs(q.dot(up))/tan);}camera.position.copy(target).addScaledVector(outward,distance*1.14/zoom);
  }else{
   const span=(view==='top'?Math.max(size.z,size.x/ratio):Math.max(size.y,(view==='side'?size.z:size.x)/ratio))*1.22/zoom;
   ortho.left=-span*ratio/2;ortho.right=span*ratio/2;ortho.top=span/2;ortho.bottom=-span/2;
   camera.position.copy(target);if(view==='front')camera.position.z+=40;if(view==='side')camera.position.x+=40;if(view==='top'){target.y=0;camera.position.set(target.x,40,target.z);camera.up.set(0,0,-1);}
  }
  camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld();canvas.dataset.view=view;canvas.dataset.zoom=zoom.toFixed(3);
  canvas.dataset.fit=Math.max(...corners.map(c=>{c=c.clone().project(camera);return Math.max(Math.abs(c.x),Math.abs(c.y))})).toFixed(3);
 }
 function resize(){width=Math.max(1,canvas.parentElement.clientWidth);height=Math.max(1,canvas.parentElement.clientHeight);renderer.setSize(width,height,false);updateCamera();}
 function select(id){selected=id;if(current)scene.remove(current.group);if(!cache.has(id))cache.set(id,createLandmark(id,mats,gallery));current=cache.get(id);scene.add(current.group);companion.group.position.set(-ARCHITECTURE[id].floor.w/2-1.3,.28,1.05);companion.group.rotation.y=.15;companion.group.visible=$('show-character').checked;zoom=1;updateCamera();canvas.dataset.building=id;canvas.setAttribute('aria-label',ARCHITECTURE[id].name+'的独立建筑模型');}
 document.querySelectorAll('[data-model-view]').forEach(b=>on(b,'click',()=>{view=b.dataset.modelView;zoom=1;document.querySelectorAll('[data-model-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));updateCamera()}));on($('show-character'),'change',()=>{companion.group.visible=$('show-character').checked;updateCamera()});
 on(canvas,'pointerdown',e=>{canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY};});on(canvas,'pointermove',e=>{if(!drag)return;view='orbit';yaw-=(e.clientX-drag.x)*.007;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-drag.y)*.005,.06,1.35);drag={x:e.clientX,y:e.clientY};document.querySelectorAll('[data-model-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.modelView===view)));updateCamera()});for(const event of['pointerup','pointercancel','lostpointercapture'])on(canvas,event,()=>drag=null);on(canvas,'wheel',e=>{e.preventDefault();zoom=THREE.MathUtils.clamp(zoom*Math.exp(-e.deltaY*.001),.65,2.2);updateCamera()},{passive:false});on(window,'resize',resize);
 on(canvas,'webglcontextlost',event=>{event.preventDefault();dispose();onFailure('context-lost');});
 on(canvas,'keydown',event=>{if(event.ctrlKey||event.metaKey||event.altKey||event.isComposing)return;const rotate={ArrowLeft:[-28,0],ArrowRight:[28,0],ArrowUp:[0,-22],ArrowDown:[0,22]}[event.code];if(rotate){event.preventDefault();view='orbit';yaw-=rotate[0]*.007;pitch=THREE.MathUtils.clamp(pitch+rotate[1]*.005,.06,1.35);setViewButtons();updateCamera();}else if(['Equal','Minus','NumpadAdd','NumpadSubtract'].includes(event.code)){event.preventDefault();changeZoom(['Minus','NumpadSubtract'].includes(event.code)?-.16:.16);}else if(event.code==='Home'){event.preventDefault();resetView();}});
 function setViewButtons(){document.querySelectorAll('[data-model-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.modelView===view)));}
 function changeZoom(amount){zoom=THREE.MathUtils.clamp(zoom*Math.exp(amount),.65,2.2);updateCamera();}
 function resetView(){view='orbit';yaw=.48;pitch=.30;zoom=1;setViewButtons();updateCamera();}
 document.querySelectorAll('[data-model-zoom]').forEach(button=>on(button,'click',()=>changeZoom(Number(button.dataset.modelZoom))));on($('model-reset'),'click',resetView);
 on(window,'blur',()=>drag=null);
 select(initial);resize();setViewButtons();
 try{onProgress({phase:'shaders'});const prepared=await prepareSceneShaders({renderer,scene,camera,signal,isDisposed:()=>disposed||!isCurrent()});canvas.dataset.shaderPreparationMs=String(prepared.durationMs);canvas.dataset.shaderPrograms=String(prepared.programs);}catch(error){dispose();throw error;}
 onProgress({phase:'first-frame'});if(disposed||!isCurrent()){dispose();throw new DOMException('Cancelled','AbortError');}
 renderer.setAnimationLoop(time=>{if(disposed)return;if(document.hidden||!isActive()){last=null;return;}try{const dt=last===null?0:Math.min((time-last)/1000,.035);last=time;current?.update(dt,motion.reduced(),false);companion.update(dt,0,time/1000);renderer.render(scene,camera);canvas.dataset.ready='true';resolveReady();}catch(error){dispose();onFailure('render-failed',error);}});await ready;if(disposed)throw new DOMException('Scene disposed','AbortError');return{select,resize,dispose};
}
