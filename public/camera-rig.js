import {createCameraCollision} from './camera-obstruction.js?v=assets-v4312';
import {createCameraBoom} from './camera-boom.js?v=assets-v4312';
import * as THREE from './vendor/three.module.js';
import {normalizeCameraLook} from './camera-view-state.mjs';
export const CAMERA_MODES=['portrait','first','third','follow','overview','bird','free','rest'];
const SEAT_AIM_SECONDS=.36;
const WALK_VIEWS=new Set(['first','third']);
export function createCameraRig({camera:orthographic,initial,reducedMotion=false,getReducedMotion=()=>reducedMotion,onChange=()=>{},cameraBlockers=[],getViewportInsets=()=>({})}){
  const collision=createCameraCollision(cameraBlockers);
  const boom=createCameraBoom(collision);
  const perspective=new THREE.PerspectiveCamera(68,1,.1,600);perspective.name='island-perspective-camera';
  let camera=orthographic,lookYaw=0,lookPitch=-.035,thirdElevation=.32,viewFov=68;
  const eye=new THREE.Vector3(),lookAt=new THREE.Vector3(),desiredEye=new THREE.Vector3(),direction=new THREE.Vector3(),anticipatedLookAt=new THREE.Vector3();
  const seatAimOffset=new THREE.Vector3(),seatAimOrigin=new THREE.Vector3();
  let seatAimRemaining=0,seatLensFov=null;
  const portraitFrame={xMin:-1,xMax:1,xOffset:0,tanX:1,tanY:1};
  let width=1,height=1,mode='portrait',zoom=1,azimuth=.73,elevation=.82,insetLeft=0,insetRight=0;
  const center=new THREE.Vector3(initial.x,0,initial.z),freeCenter=center.clone();
  let player={...initial};
  let firstGround=null,firstGroundGuide=0;
  const facingYaw=next=>(next.heading||0)+lookYaw;
  function updateFirstGround(y,dt,reducedMotion){
    if(firstGround===null||reducedMotion){
      firstGround=firstGroundGuide=y;
    }else if(dt>0){
      // Two cascaded height responses soften the step without a rebound.
      // Mouse look and zoom can update the camera without advancing them.
      const time=24*dt,decay=Math.exp(-time);
      firstGround=y+(firstGround-y+(firstGroundGuide-y)*time)*decay;
      firstGroundGuide=y+(firstGroundGuide-y)*decay;
    }
    return firstGround;
  }
  function easeSeatAim(dt,snap){
    seatAimRemaining=snap?0:Math.max(0,seatAimRemaining-dt);
    if(seatAimRemaining===0)return;
    seatAimOrigin.set(player.x,player.y||0,player.z).add(seatAimOffset);
    lookAt.lerp(seatAimOrigin,THREE.MathUtils.smoothstep(seatAimRemaining,0,SEAT_AIM_SECONDS));
  }
  function easeSeatLens(dt,snap){
    if(snap)seatLensFov=null;
    if(seatLensFov===null)return;
    // Dampen the displayed lens after the boom's distance compensation.
    // The nominal viewFov stays independent of that compensation.
    const target=camera.fov;
    seatLensFov=THREE.MathUtils.damp(seatLensFov,target,9,dt);
    if(seatAimRemaining===0&&Math.abs(seatLensFov-target)<.01)seatLensFov=null;
    else camera.fov=seatLensFov;
  }
  function update(dt,next=player,snap=false){
    const reducedMotion=getReducedMotion();
    player=next;
    if(mode==='rest'){
      camera=perspective;camera.aspect=width/height;const targetFov=THREE.MathUtils.clamp(52/zoom,32,75);viewFov=snap||reducedMotion?targetFov:THREE.MathUtils.damp(viewFov,targetFov,9,dt);camera.fov=viewFov;const yaw=facingYaw(player),fx=Math.sin(yaw),fz=Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);
      lookAt.set(player.x+fx*.7,1.45+(player.y||0),player.z+fz*.7);easeSeatAim(dt,snap||reducedMotion);desiredEye.set(player.x+fx*1.6-rx*5.2,2.45+(player.y||0)+Math.sin(thirdElevation-.32)*4,player.z+fz*1.6-rz*5.2);collision.adjustCanopies(lookAt,desiredEye);boom.move(camera,lookAt,desiredEye,{dt,rate:7,snap,reduced:reducedMotion,orbit:true,maxSpeed:16});easeSeatLens(dt,snap||reducedMotion);camera.lookAt(lookAt);camera.updateProjectionMatrix();camera.updateMatrixWorld();return;
    }
    if(mode==='portrait'||mode==='first'||mode==='third'){
      camera=perspective;camera.aspect=width/height;const targetFov=THREE.MathUtils.clamp((mode==='portrait'?42:mode==='first'?72:62)/zoom,32,95);viewFov=snap||reducedMotion?targetFov:THREE.MathUtils.damp(viewFov,targetFov,9,dt);camera.fov=viewFov;
      const yaw=facingYaw(player),forwardX=Math.sin(yaw),forwardZ=Math.cos(yaw);
      if(mode==='first'){
        const ground=updateFirstGround(player.y||0,dt,reducedMotion);
        eye.set(player.x,2.3-.36*(player.seatBlend||0)+ground,player.z);camera.position.copy(eye);direction.set(forwardX*Math.cos(lookPitch),Math.sin(lookPitch),forwardZ*Math.cos(lookPitch));lookAt.copy(eye).addScaledVector(direction,12);
      }else if(mode==='portrait'){
        const distance=(width<=700?7.6:6.8)/Math.sqrt(zoom);
        const y=(player.y||0)-.3*(player.seatBlend||0);
        lookAt.set(player.x,1.65+y,player.z);
        desiredEye.set(player.x+forwardX*distance,2+y+Math.sin(thirdElevation-.32)*distance,player.z+forwardZ*distance);
        portraitFrame.tanY=Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
        portraitFrame.tanX=portraitFrame.tanY*camera.aspect;
        const frameWidth=distance*portraitFrame.tanX*((insetLeft||insetRight)?.85:.7)*Math.max(.1,1-(insetLeft+insetRight)/width);
        collision.adjustCanopies(lookAt,desiredEye);
        boom.move(camera,lookAt,desiredEye,{dt,rate:8,snap,reduced:reducedMotion,orbit:true,subjectHeight:1.1,frameWidth,portraitFrame});
      }else{
        const distance=(width<=700?8:7)/Math.sqrt(zoom);lookAt.set(player.x,1.4+(player.y||0),player.z);easeSeatAim(dt,snap||reducedMotion);desiredEye.set(player.x-forwardX*distance*Math.cos(thirdElevation),1.4+(player.y||0)+distance*Math.sin(thirdElevation),player.z-forwardZ*distance*Math.cos(thirdElevation));
        collision.adjustActors(lookAt,desiredEye);collision.adjustCanopies(lookAt,desiredEye);
        const lead=(player.speed||0)*.55,heading=player.heading||0;
        anticipatedLookAt.set(lookAt.x+Math.sin(heading)*lead,lookAt.y,lookAt.z+Math.cos(heading)*lead);
        collision.adjustThirdPerson(lookAt,desiredEye,Math.min(3.2,distance*.73),snap?null:camera.position,lead===0?null:anticipatedLookAt);
        boom.move(camera,lookAt,desiredEye,{dt,rate:9,snap,reduced:reducedMotion,maxSpeed:16});
        // Preserve the intended subject scale when an obstacle shortens the
        // boom. Keep nominal FOV separate so compensation cannot feed itself.
        const actualDistance=camera.position.distanceTo(lookAt);
        if((snap||reducedMotion||dt>0)&&actualDistance<distance-.0001)camera.fov=Math.min(95,THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(viewFov)/2)*distance/Math.max(actualDistance,.1))));
        easeSeatLens(dt,snap||reducedMotion);
      }
      camera.lookAt(lookAt);camera.updateProjectionMatrix();camera.updateMatrixWorld();return;
    }
    camera=orthographic;
    const destination=mode==='overview'?new THREE.Vector3():mode==='free'?freeCenter:new THREE.Vector3(player.x,0,player.z);
    center.lerp(destination,snap||reducedMotion?1:1-Math.exp(-dt*5));
    const mobile=width<=700,ratio=width/height;
    const base=mode==='overview'?(mobile?70/ratio:58):mode==='bird'?(mobile?30/ratio:35):mode==='follow'?(mobile?24/ratio:26):(mobile?39/ratio:38);
    const vh=base/zoom,vw=vh*ratio,offsetX=insetLeft||insetRight?vw*(insetLeft-insetRight)/(2*width):mobile?0:vw*.13,offsetY=mobile?vh*.08:0;
    camera.left=-vw/2-offsetX;camera.right=vw/2-offsetX;camera.top=vh/2+offsetY;camera.bottom=-vh/2+offsetY;
    camera.position.set(center.x+Math.sin(azimuth)*100*Math.cos(elevation),100*Math.sin(elevation),center.z+Math.cos(azimuth)*100*Math.cos(elevation));
    camera.lookAt(center);camera.updateProjectionMatrix();camera.updateMatrixWorld();
  }
  function notify(){onChange({mode,zoom});}
  function setMode(next,{smooth=false,zoom:zoomLevel=1,look,keepWalkLook=false}={}){
    if(!CAMERA_MODES.includes(next))return;
    collision.resetThirdPerson();
    if(!smooth){seatAimRemaining=0;seatLensFov=null;}
    if(next==='free'){
      freeCenter.copy(center);
      if(mode==='first'||mode==='third')freeCenter.set(player.x,0,player.z);
    }
    mode=next;firstGround=null;zoom=THREE.MathUtils.clamp(zoomLevel,.6,2.5);
    if(!keepWalkLook){lookYaw=0;lookPitch=-.035;thirdElevation=.32;}
    if(mode==='bird'){elevation=1.49;azimuth=0;}
    else if(mode!=='free'){elevation=.82;azimuth=.73;}
    const saved=normalizeCameraLook(mode,look);
    if(saved){
      if(mode==='free'){
        azimuth=saved.azimuth;elevation=saved.elevation;freeCenter.set(saved.x,0,saved.z);
      }else{
        lookYaw=saved.yaw;
        if(mode==='first')lookPitch=saved.pitch;
        else thirdElevation=saved.elevation;
      }
    }
    update(0,player,!smooth);notify();
  }
  function selectMode(next){
    if(next===mode)return;
    // Both walking views share a bearing and zoom, with separate tilt controls.
    if(WALK_VIEWS.has(mode)&&WALK_VIEWS.has(next))setMode(next,{zoom,keepWalkLook:true});
    else setMode(next);
  }
  function setResting(resting){
    if(resting?mode!=='third'&&mode!=='portrait':mode!=='rest')return;
    // Continue from the scene's current composition, including any lens
    // compensation already applied by a nearby obstruction.
    seatLensFov=perspective.fov;
    seatAimOffset.set(lookAt.x-player.x,lookAt.y-(player.y||0),lookAt.z-player.z);
    seatAimRemaining=SEAT_AIM_SECONDS;
    setMode(resting?'rest':'third',{smooth:true,zoom});
  }
  function snapshotLook(){
    if(mode==='first')return {yaw:lookYaw,pitch:lookPitch};
    if(mode==='portrait'||mode==='third')return {yaw:lookYaw,elevation:thirdElevation};
    if(mode==='free')return {azimuth,elevation,x:freeCenter.x,z:freeCenter.z};
    return null;
  }
  function zoomBy(amount){zoom=THREE.MathUtils.clamp(zoom*Math.exp(amount),.6,2.5);update(0);notify();}
  function enterFree(){if(mode==='free')return;if(mode==='portrait'||mode==='first'||mode==='third'){setMode('free');return;}const oldHeight=camera.top-camera.bottom;freeCenter.copy(center);mode='free';const base=width<=700?39/(width/height):38;zoom=THREE.MathUtils.clamp(base/oldHeight,.6,2.5);update(0,player,true);notify();}
  function rotate(dx,dy){
    if(mode==='portrait'||mode==='first'||mode==='third'||mode==='rest'){
      lookYaw-=dx*.005;
      if(mode==='first')lookPitch=THREE.MathUtils.clamp(lookPitch-dy*.004,-1.1,.8);
      else thirdElevation=THREE.MathUtils.clamp(thirdElevation+dy*.004,mode==='portrait'?.20:.08,mode==='portrait'?.55:1.05);
      // Orbit drags update the target. The frame loop moves the boom through
      // its collision checks and keeps the lens matched to the actual eye.
      if(mode==='first'||getReducedMotion())update(0,player,true);
      return;
    }
    enterFree();azimuth-=dx*.006;elevation=THREE.MathUtils.clamp(elevation+dy*.004,.4,1.5);update(0);
  }
  function pan(dx,dy){enterFree();const scale=(camera.top-camera.bottom)/height;const depth=scale/Math.max(Math.sin(elevation),.45);freeCenter.x=THREE.MathUtils.clamp(freeCenter.x-dx*Math.cos(azimuth)*scale-dy*Math.sin(azimuth)*depth,-29,29);freeCenter.z=THREE.MathUtils.clamp(freeCenter.z+dx*Math.sin(azimuth)*scale-dy*Math.cos(azimuth)*depth,-23,23);update(0,player,true);}
  function resize(w,h){
    width=Math.max(1,w);height=Math.max(1,h);
    const insets=getViewportInsets({width,height})||{},safe=value=>Number.isFinite(value)?THREE.MathUtils.clamp(value,0,width*.45):0;
    insetLeft=safe(insets.left);insetRight=safe(insets.right);
    portraitFrame.xMin=-1+2*insetLeft/width;
    portraitFrame.xMax=1-2*insetRight/width;
    portraitFrame.xOffset=(insetLeft-insetRight)/width;
    if(insetLeft||insetRight)perspective.setViewOffset(width,height,(insetRight-insetLeft)/2,0,width,height);
    else perspective.clearViewOffset();
    update(0,player,true);
  }
  function reset(next){const previousMode=mode;player=next;center.set(next.x,0,next.z);freeCenter.copy(center);setMode(previousMode);}
  notify();
  function orientMovement(next,moving){if(mode==='portrait'&&moving)setMode('third',{smooth:true});if(mode==='first'&&moving){next.heading=facingYaw(next);lookYaw=0;}}
  // In first person, forward movement takes its heading from the view.
  function navigationHeading(next){return mode==='first'?facingYaw(next):next.heading;}
  return {update,resize,setMode,selectMode,setResting,zoomBy,rotate,pan,reset,orientMovement,navigationHeading,snapshotLook,setActors:actors=>collision.setActors(actors),getCamera:()=>camera,getState:()=>({mode,zoom,actorAvoidance:collision.actorDiagnostics(mode==='portrait'||mode==='third'||mode==='rest'),canopyAvoidance:{...collision.canopyDiagnostics(mode==='third'||mode==='portrait'||mode==='rest'),clearance:(mode==='third'||mode==='portrait'||mode==='rest')?collision.canopyClearance(camera.position):null},eye:{x:camera.position.x,y:camera.position.y,z:camera.position.z},lookAt:{x:camera.isPerspectiveCamera?lookAt.x:center.x,y:camera.isPerspectiveCamera?lookAt.y:center.y,z:camera.isPerspectiveCamera?lookAt.z:center.z},center:{x:center.x,z:center.z},rotation:{yaw:lookYaw,pitch:lookPitch,azimuth,elevation:thirdElevation}})};
}
